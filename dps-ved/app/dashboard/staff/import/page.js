'use client';
import { useState } from 'react';
import Link from 'next/link';
import * as XLSX from 'xlsx';
import { useToast } from '@/components/Toast/ToastProvider';
import { staffData, staffPositions, staffDepartments } from '@/lib/mockData';
import { useStoredList, styles } from '@/components/ClassroomActivity/ClassroomActivity';
import { IMPORT_FIELDS, USERNAME_PREFIX, validateStaffRows, createStaff, mergeNames } from '@/lib/staff';

const PREFIX_NOTE = (
  <>[Note: Please include the school&apos;s prefix in the Excel file. Your school&apos;s prefix is <strong>&apos;{USERNAME_PREFIX}&apos;</strong>.]</>
);

function downloadSample() {
  const example = {
    Name: 'Ram Bahadur Thapa', 'Name (Nepali)': 'राम बहादुर थापा', Email: 'ram@gmail.com',
    'Official Email': 'ram.thapa@dps.edu.np', Phone: '9800000000', 'SMS Number': '9800000000',
    Username: `${USERNAME_PREFIX}ramthapa`, Department: 'Academics', Position: 'Teacher',
    'Employment Type': 'Permanent', 'Residency Type': 'Non-Resident', Gender: 'Male',
    'Staff Type': 'Teaching', 'School Joined Date': '2026-04-14',
  };
  const ws = XLSX.utils.json_to_sheet([example], { header: IMPORT_FIELDS.map((f) => f.label) });
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Staff');
  XLSX.writeFile(wb, 'staff-import-sample.xlsx');
}

async function readExcel(file) {
  const wb = XLSX.read(await file.arrayBuffer());
  const ws = wb.Sheets[wb.SheetNames[0]];
  const rows = XLSX.utils.sheet_to_json(ws, { defval: '' });
  const headers = (XLSX.utils.sheet_to_json(ws, { header: 1 })[0] || []).map(String).filter(Boolean);
  return { headers, rows };
}

const simplify = (s) => String(s).toLowerCase().replace(/[^a-z]/g, '');
// Matches each field to the column whose header looks like the field's label or key.
const guessMapping = (headers, exactOnly) => Object.fromEntries(IMPORT_FIELDS.map((f) => {
  const col = headers.find((h) => (exactOnly
    ? h.trim().toLowerCase() === f.label.toLowerCase()
    : [simplify(f.label), simplify(f.key)].includes(simplify(h))));
  return [f.key, col || ''];
}));

function useStaffImporter() {
  const toast = useToast();
  const [staff, setStaff] = useStoredList('dps_staff', staffData);
  const [departments, setDepartments] = useStoredList('dps_staff_departments', staffDepartments);
  const [positions, setPositions] = useStoredList('dps_staff_positions', staffPositions);

  const importRecords = (records) => {
    if (!records.length) return 0;
    setStaff((list) => [...list, ...createStaff(records, list)]);
    // New departments/positions in the file become options on Add/Edit and the list filters.
    setDepartments(mergeNames(departments, records.map((r) => r.department)));
    setPositions(mergeNames(positions, records.map((r) => r.position)));
    toast.success(`${records.length} staff imported.`);
    return records.length;
  };
  return { staff, importRecords, toast };
}

function isExcel(file) {
  return /\.(xlsx|xls)$/i.test(file?.name || '');
}

function ErrorList({ rows }) {
  const bad = rows.filter((r) => r.errors.length);
  if (!bad.length) return null;
  return (
    <div style={{ marginTop: 16, color: '#b91c1c', fontSize: 14 }}>
      <strong>{bad.length} row(s) were not imported:</strong>
      <ul style={{ margin: '8px 0 0', paddingLeft: 20 }}>
        {bad.map((r) => <li key={r.line}>Row {r.line}: {r.errors.join('; ')}</li>)}
      </ul>
    </div>
  );
}

function SimpleImport() {
  const { staff, importRecords, toast } = useStaffImporter();
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);

  const run = async () => {
    if (!file) return toast.error('Choose an Excel file first.');
    if (!isExcel(file)) return toast.error('Only .xls and .xlsx files are accepted.');
    try {
      const { headers, rows } = await readExcel(file);
      if (!rows.length) return toast.error('The file has no data rows.');
      const mapping = guessMapping(headers, true);
      const missing = IMPORT_FIELDS.filter((f) => f.required && !mapping[f.key]).map((f) => f.label);
      if (missing.length) {
        return toast.error(`Missing columns: ${missing.join(', ')}. Use the sample file or Advance Staff Import.`);
      }
      const checked = validateStaffRows(rows, mapping, staff);
      const count = importRecords(checked.filter((r) => !r.errors.length).map((r) => r.record));
      setResult({ count, rows: checked });
    } catch {
      toast.error('Could not read that file. Is it a valid Excel file?');
    }
  };

  return (
    <>
      <label className={styles.label} htmlFor="staff-file">Add Excel file for staff detail {PREFIX_NOTE}</label>
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
        <input id="staff-file" type="file" accept=".xls,.xlsx" className={styles.inputField} style={{ flex: 1, minWidth: 260 }}
          onChange={(e) => { setFile(e.target.files[0]); setResult(null); }} />
        <button type="button" className={styles.submitBtn} style={{ background: '#16a34a' }} onClick={run}>Import</button>
        <button type="button" className={styles.submitBtn} onClick={downloadSample}>Download Sample</button>
      </div>
      {result && (
        <>
          <p style={{ marginTop: 16 }}>
            Imported {result.count} of {result.rows.length} row(s).{' '}
            {result.count > 0 && <Link href="/dashboard/staff">View Staff List</Link>}
          </p>
          <ErrorList rows={result.rows} />
        </>
      )}
    </>
  );
}

const STEPS = [['1. Upload', 'Choose and parse Excel'], ['2. Map', 'Match columns to fields'], ['3. Review & Import', 'Confirm then import']];

function AdvancedImport() {
  const { staff, importRecords, toast } = useStaffImporter();
  const [step, setStep] = useState(1);
  const [sheet, setSheet] = useState(null);
  const [mapping, setMapping] = useState({});
  const [checked, setChecked] = useState([]);
  const [imported, setImported] = useState(null);
  const [inputKey, setInputKey] = useState(0);

  const startOver = () => {
    setStep(1); setSheet(null); setMapping({}); setChecked([]); setImported(null); setInputKey((k) => k + 1);
  };

  const pick = async (e) => {
    const file = e.target.files[0];
    setSheet(null);
    if (!file) return;
    if (!isExcel(file)) return toast.error('Only .xls and .xlsx files are accepted.');
    try {
      const parsed = await readExcel(file);
      if (!parsed.rows.length) return toast.error('The file has no data rows.');
      setSheet(parsed);
      setMapping(guessMapping(parsed.headers, false));
    } catch {
      toast.error('Could not read that file. Is it a valid Excel file?');
    }
  };

  const missing = IMPORT_FIELDS.filter((f) => f.required && !mapping[f.key]);
  const toReview = () => {
    setChecked(validateStaffRows(sheet.rows, mapping, staff));
    setStep(3);
  };
  const valid = checked.filter((r) => !r.errors.length);

  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 16 }}>
        <h3 style={{ margin: 0 }}>Upload Excel File</h3>
        <div style={{ display: 'flex', gap: 8 }}>
          <button type="button" className={styles.submitBtn} style={{ background: '#f87171' }} onClick={startOver}>Start Over</button>
          <button type="button" className={styles.submitBtn} onClick={downloadSample}>Download Sample</button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 20 }}>
        {STEPS.map(([title, sub], i) => (
          <div key={title} aria-current={step === i + 1 ? 'step' : undefined} style={{
            padding: 12, textAlign: 'center', borderRadius: 6, border: '1px solid #e5e7eb',
            background: step === i + 1 ? '#0b74de' : '#f3f4f6', color: step === i + 1 ? 'white' : '#374151',
          }}>
            <strong>{title}</strong><div style={{ fontSize: 13 }}>{sub}</div>
          </div>
        ))}
      </div>

      <div style={{ border: '1px solid #e5e7eb', borderRadius: 6, padding: 20 }}>
        {step === 1 && (
          <>
            <label className={styles.label} htmlFor="adv-file">Add Excel file</label>
            <input key={inputKey} id="adv-file" type="file" accept=".xls,.xlsx" className={styles.inputField} onChange={pick} />
            <p style={{ fontSize: 13, color: '#6b7280' }}>Accepted file formats: .xls, .xlsx</p>
            <p style={{ fontSize: 13, color: '#2563eb' }}>{PREFIX_NOTE}</p>
            {sheet && <p style={{ fontSize: 13 }}>Found {sheet.rows.length} row(s) and {sheet.headers.length} column(s).</p>}
            <div style={{ textAlign: 'right' }}>
              <button type="button" className={styles.submitBtn} disabled={!sheet} style={{ opacity: sheet ? 1 : 0.5 }} onClick={() => setStep(2)}>
                Next: Map Columns
              </button>
            </div>
          </>
        )}

        {step === 2 && sheet && (
          <>
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead><tr><th>Field</th><th>Excel Column</th><th>First Row Value</th></tr></thead>
                <tbody>
                  {IMPORT_FIELDS.map((f) => (
                    <tr key={f.key}>
                      <td>{f.label}{f.required && <span style={{ color: '#dc2626' }}>*</span>}</td>
                      <td>
                        <select className={styles.inputField} aria-label={`Column for ${f.label}`} value={mapping[f.key] || ''}
                          onChange={(e) => setMapping({ ...mapping, [f.key]: e.target.value })}>
                          <option value="">— Not in file —</option>
                          {sheet.headers.map((h) => <option key={h}>{h}</option>)}
                        </select>
                      </td>
                      <td>{mapping[f.key] ? String(sheet.rows[0][mapping[f.key]] ?? '') : '-'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {missing.length > 0 && <p style={{ color: '#b91c1c', fontSize: 14 }}>Map the required fields: {missing.map((f) => f.label).join(', ')}</p>}
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 16 }}>
              <button type="button" className={styles.submitBtn} style={{ background: '#6b7280' }} onClick={() => setStep(1)}>« Back</button>
              <button type="button" className={styles.submitBtn} disabled={missing.length > 0} style={{ opacity: missing.length ? 0.5 : 1 }} onClick={toReview}>
                Next: Review
              </button>
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <p>
              <strong>{valid.length}</strong> row(s) ready to import, <strong>{checked.length - valid.length}</strong> with problems (these will be skipped).
            </p>
            <div className={styles.tableWrap} style={{ maxHeight: 420, overflowY: 'auto' }}>
              <table className={styles.table}>
                <thead><tr><th>Row</th><th>Name</th><th>Official Email</th><th>Department</th><th>Position</th><th>Status</th></tr></thead>
                <tbody>
                  {checked.map((r) => (
                    <tr key={r.line} style={{ background: r.errors.length ? '#fef2f2' : undefined }}>
                      <td>{r.line}</td>
                      <td>{r.record.name || '-'}</td>
                      <td>{r.record.officialEmail || '-'}</td>
                      <td>{r.record.department || '-'}</td>
                      <td>{r.record.position || '-'}</td>
                      <td style={{ color: r.errors.length ? '#b91c1c' : '#15803d' }}>{r.errors.length ? r.errors.join('; ') : 'OK'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {imported === null ? (
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 16 }}>
                <button type="button" className={styles.submitBtn} style={{ background: '#6b7280' }} onClick={() => setStep(2)}>« Back</button>
                <button type="button" className={styles.submitBtn} style={{ background: '#16a34a', opacity: valid.length ? 1 : 0.5 }} disabled={!valid.length}
                  onClick={() => setImported(importRecords(valid.map((r) => r.record)))}>
                  Import {valid.length} Staff
                </button>
              </div>
            ) : (
              <p style={{ marginTop: 16 }}>
                Imported {imported} staff. <Link href="/dashboard/staff">View Staff List</Link> or{' '}
                <button type="button" onClick={startOver} style={{ background: 'none', border: 'none', color: '#2563eb', cursor: 'pointer', padding: 0 }}>import another file</button>.
              </p>
            )}
          </>
        )}
      </div>
    </>
  );
}

export default function ImportStaffPage() {
  const [tab, setTab] = useState('simple');
  return (
    <div className={styles.container}>
      <div className={styles.tabsContainer}>
        <button className={`${styles.tab} ${tab === 'simple' ? styles.activeTab : ''}`} onClick={() => setTab('simple')}>Staff Import</button>
        <button className={`${styles.tab} ${tab === 'advanced' ? styles.activeTab : ''}`} onClick={() => setTab('advanced')}>Advance Staff Import</button>
      </div>
      <div className={styles.contentArea}>
        {tab === 'simple' ? <SimpleImport /> : <AdvancedImport />}
      </div>
    </div>
  );
}
