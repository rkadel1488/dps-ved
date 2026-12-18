'use client';
import { useState } from 'react';
import * as XLSX from 'xlsx';
import { schoolInfo, staffData } from '@/lib/mockData';
import { STAFF_TYPES, USERNAME_PREFIX, officialEmailOf } from '@/lib/staff';
import { useToast } from '@/components/Toast/ToastProvider';
import { useStoredList, styles } from '@/components/ClassroomActivity/ClassroomActivity';
import sheet from '../print-data/print.module.css';

// Every column the list can show. Date of Birth and Permanent Address fill in once the
// Add/Edit form's "Other Details" section exists; until then they are blank.
const FIELDS = [
  { key: 'name', label: 'Name' },
  { key: 'nameNepali', label: 'Devanagari Name' },
  { key: 'gender', label: 'Gender' },
  { key: 'username', label: 'Username', get: (s) => (s.username ? USERNAME_PREFIX + s.username : '') },
  { key: 'position', label: 'Position' },
  { key: 'permanentAddress', label: 'Permanent Address' },
  { key: 'department', label: 'Department' },
  { key: 'phone', label: 'Contact Number' },
  { key: 'smsNumber', label: 'SMS Number' },
  { key: 'personalEmail', label: 'Email' },
  { key: 'officialEmail', label: 'Official Email', get: officialEmailOf },
  { key: 'employmentType', label: 'Employment Type' },
  { key: 'residencyType', label: 'Residency Type' },
  { key: 'staffType', label: 'Staff Type' },
  { key: 'joinedDate', label: 'School Joined Date' },
  { key: 'dob', label: 'Date of Birth' },
  { key: 'status', label: 'Status' },
  { key: 'disabledDate', label: 'Disabled Date' },
];
const FIELD = Object.fromEntries(FIELDS.map((f) => [f.key, f]));
const valueOf = (s, key) => String((FIELD[key].get ? FIELD[key].get(s) : s[key]) ?? '');

const FORMATS = {
  'Default Import Format': ['name', 'nameNepali', 'gender', 'username', 'position', 'permanentAddress'],
  'Detail Format': ['name', 'nameNepali', 'gender', 'username', 'position', 'department', 'phone', 'smsNumber', 'personalEmail', 'officialEmail', 'employmentType', 'residencyType', 'staffType', 'joinedDate', 'status'],
  'Birthday List': ['name', 'position', 'dob', 'phone'],
};
// Birthdays sort by month and day, so the list reads through the year.
const sortValue = (s, key) => (key === 'dob' ? valueOf(s, key).slice(5) : valueOf(s, key).toLowerCase());

export default function DownloadDataPage() {
  const toast = useToast();
  const [staff] = useStoredList('dps_staff', staffData);
  const [format, setFormat] = useState('Default Import Format');
  const [extra, setExtra] = useState([]);
  const [type, setType] = useState('All');
  const [status, setStatus] = useState('Active');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState({ key: 'name', dir: 1 });
  const [showCols, setShowCols] = useState(false);

  const cols = [...FORMATS[format], ...extra.filter((k) => !FORMATS[format].includes(k))];
  const q = search.trim().toLowerCase();
  const rows = staff
    .filter((s) => type === 'All' || s.staffType === type)
    .filter((s) => status === 'All' || (status === 'Active') === (s.status === 'Active'))
    .filter((s) => !q || cols.some((k) => valueOf(s, k).toLowerCase().includes(q)))
    .sort((a, b) => sort.dir * sortValue(a, sort.key).localeCompare(sortValue(b, sort.key)));

  const pickFormat = (f) => {
    setFormat(f); setExtra([]);
    setSort({ key: f === 'Birthday List' ? 'dob' : 'name', dir: 1 });
  };
  const toggleSort = (key) => setSort((s) => ({ key, dir: s.key === key ? -s.dir : 1 }));

  const table = () => [['S.N', ...cols.map((k) => FIELD[k].label)], ...rows.map((s, i) => [i + 1, ...cols.map((k) => valueOf(s, k))])];
  const fileName = `staff-${format.toLowerCase().replace(/\s+/g, '-')}`;
  const download = (bookType) => {
    if (!rows.length) return toast.error('No staff to download.');
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(table()), 'Staff');
    XLSX.writeFile(wb, `${fileName}.${bookType}`, { bookType });
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(table().map((r) => r.join('\t')).join('\n'));
      toast.success(`Copied ${rows.length} row(s). Paste into Excel or Sheets.`);
    } catch {
      toast.error('Your browser blocked copying. Use Excel or CSV instead.');
    }
  };

  const btn = { padding: '6px 14px', border: '1px solid #d1d5db', borderRadius: 6, background: '#fff', cursor: 'pointer', fontSize: 13, color: '#4b5563' };

  return (
    <div className={styles.container}>
      <div className={styles.contentArea}>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
          {[['Select Format', format, pickFormat, Object.keys(FORMATS)],
            ['Staff Type', type, setType, ['All', ...STAFF_TYPES]],
            ['Status', status, setStatus, ['Active', 'Disabled', 'All']]].map(([label, value, set, opts]) => (
            <div key={label} style={{ minWidth: 220, flex: label === 'Select Format' ? '0 1 370px' : '0 1 220px' }}>
              <label className={styles.label} htmlFor={`dl-${label}`}>{label}</label>
              <select id={`dl-${label}`} className={styles.inputField} value={value} onChange={(e) => set(e.target.value)}>
                {opts.map((o) => <option key={o}>{o}</option>)}
              </select>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap', margin: '24px 0 12px' }}>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', position: 'relative' }}>
            <button type="button" style={btn} onClick={() => download('xlsx')}>Excel</button>
            <button type="button" style={btn} onClick={copy}>Copy</button>
            <button type="button" style={btn} onClick={() => download('csv')}>CSV</button>
            <button type="button" style={btn} title="Opens the print window: choose Save as PDF" onClick={() => window.print()}>PDF</button>
            <button type="button" style={btn} aria-expanded={showCols} onClick={() => setShowCols((v) => !v)}>+ Add Columns ▾</button>
            {showCols && (
              <div role="group" aria-label="Add columns" style={{ position: 'absolute', top: '110%', right: 0, zIndex: 10, background: '#fff', border: '1px solid #e5e7eb', borderRadius: 6, padding: 10, boxShadow: '0 4px 12px rgba(0,0,0,.1)', display: 'grid', gap: 6, minWidth: 220 }}>
                {FIELDS.filter((f) => !FORMATS[format].includes(f.key)).map((f) => (
                  <label key={f.key} style={{ display: 'flex', gap: 8, fontSize: 13 }}>
                    <input type="checkbox" checked={extra.includes(f.key)}
                      onChange={(e) => setExtra(e.target.checked ? [...extra, f.key] : extra.filter((k) => k !== f.key))} />
                    {f.label}
                  </label>
                ))}
              </div>
            )}
          </div>
          <input type="search" aria-label="Search staff" placeholder="🔍" className={styles.inputField} style={{ maxWidth: 240 }}
            value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>

        <div className={sheet.printArea}>
          <h2 className={sheet.printOnly}>{schoolInfo.name}, {schoolInfo.address.split(',')[0]}: Staff {format}</h2>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>S.N</th>
                  {cols.map((k) => (
                    <th key={k} aria-sort={sort.key === k ? (sort.dir > 0 ? 'ascending' : 'descending') : 'none'}>
                      <button type="button" onClick={() => toggleSort(k)} style={{ all: 'unset', cursor: 'pointer', textTransform: 'uppercase', fontSize: 12, fontWeight: 600 }}>
                        {FIELD[k].label} {sort.key === k ? (sort.dir > 0 ? '▲' : '▼') : '⇅'}
                      </button>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((s, i) => (
                  <tr key={s.id}>
                    <td>{i + 1}</td>
                    {cols.map((k) => <td key={k} style={k === 'username' ? { fontWeight: 700 } : undefined}>{valueOf(s, k)}</td>)}
                  </tr>
                ))}
                {!rows.length && <tr><td colSpan={cols.length + 1} style={{ textAlign: 'center', color: '#6b7280' }}>No staff found.</td></tr>}
              </tbody>
            </table>
          </div>
          <p style={{ fontSize: 13, color: '#6b7280' }}>Showing {rows.length} of {staff.length} staff.</p>
        </div>
      </div>
    </div>
  );
}
