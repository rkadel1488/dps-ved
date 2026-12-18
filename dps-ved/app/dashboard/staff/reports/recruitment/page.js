'use client';
import { useState } from 'react';
import * as XLSX from 'xlsx';
import { schoolInfo, staffData } from '@/lib/mockData';
import { officialEmailOf } from '@/lib/staff';
import { useToast } from '@/components/Toast/ToastProvider';
import { useStoredList, styles } from '@/components/ClassroomActivity/ClassroomActivity';
import sheet from '../print-data/print.module.css';

const COLS = [
  { key: 'name', label: 'Staff Name' },
  { key: 'position', label: 'Position' },
  { key: 'joinedDate', label: 'Joined Date' },
  { key: 'permanentAddress', label: 'Address' },
  { key: 'email', label: 'Email', get: (s) => s.personalEmail || officialEmailOf(s) },
  { key: 'phone', label: 'Mobile No' },
];
const valueOf = (s, c) => String((c.get ? c.get(s) : s[c.key]) ?? '');
const iso = (d) => d.toISOString().slice(0, 10);
const twoYearsAgo = () => { const d = new Date(); d.setFullYear(d.getFullYear() - 2); return iso(d); };

// Everyone who joined between From and To (inclusive), including staff disabled since.
export default function RecruitmentReportPage() {
  const toast = useToast();
  const [staff] = useStoredList('dps_staff', staffData);
  const [from, setFrom] = useState(twoYearsAgo);
  const [to, setTo] = useState(() => iso(new Date()));
  const [sort, setSort] = useState({ key: 'name', dir: 1 });

  const col = COLS.find((c) => c.key === sort.key);
  const rows = staff
    .filter((s) => s.joinedDate && (!from || s.joinedDate >= from) && (!to || s.joinedDate <= to))
    .sort((a, b) => sort.dir * valueOf(a, col).toLowerCase().localeCompare(valueOf(b, col).toLowerCase()));
  const badRange = from && to && from > to;

  const exportExcel = () => {
    if (!rows.length) return toast.error('No staff joined in this period.');
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([
      ['S.N', ...COLS.map((c) => c.label)], ...rows.map((s, i) => [i + 1, ...COLS.map((c) => valueOf(s, c))]),
    ]), 'Recruitment');
    XLSX.writeFile(wb, `recruitment-report-${from}-to-${to}.xlsx`);
  };

  return (
    <div className={styles.container}>
      <div className={styles.tabsContainer}>
        <button className={`${styles.tab} ${styles.activeTab}`}>Recruitment Report</button>
      </div>
      <div className={styles.contentArea}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 380px))', gap: '8px 32px' }}>
          <div>
            <label className={styles.label} htmlFor="rr-from">From</label>
            <input id="rr-from" type="date" className={styles.inputField} value={from} onChange={(e) => setFrom(e.target.value)} />
          </div>
          <div>
            <label className={styles.label} htmlFor="rr-to">To</label>
            <input id="rr-to" type="date" className={styles.inputField} value={to} onChange={(e) => setTo(e.target.value)} />
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 24, flexWrap: 'wrap', margin: '16px 0' }}>
          <span>Total Recruited Staff: <strong>{rows.length}</strong></span>
          <button type="button" className={styles.submitBtn} style={{ background: '#16a34a' }} onClick={exportExcel}>Export</button>
          <button type="button" className={styles.submitBtn} onClick={() => window.print()}>Print</button>
        </div>
        {badRange && <p style={{ color: '#b91c1c' }}>&quot;From&quot; is after &quot;To&quot;, so no staff can match.</p>}

        <div className={sheet.printArea}>
          <h2 className={sheet.printOnly}>
            {schoolInfo.name}, {schoolInfo.address.split(',')[0]}: Recruitment Report {from} to {to} ({rows.length} staff)
          </h2>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>S.N</th>
                  {COLS.map((c) => (
                    <th key={c.key} aria-sort={sort.key === c.key ? (sort.dir > 0 ? 'ascending' : 'descending') : 'none'}>
                      <button type="button" onClick={() => setSort((s) => ({ key: c.key, dir: s.key === c.key ? -s.dir : 1 }))}
                        style={{ all: 'unset', cursor: 'pointer', textTransform: 'uppercase', fontSize: 12, fontWeight: 600 }}>
                        {c.label} {sort.key === c.key ? (sort.dir > 0 ? '▲' : '▼') : '⇅'}
                      </button>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((s, i) => (
                  <tr key={s.id}><td>{i + 1}</td>{COLS.map((c) => <td key={c.key}>{valueOf(s, c)}</td>)}</tr>
                ))}
                {!rows.length && <tr><td colSpan={COLS.length + 1} style={{ textAlign: 'center', color: '#6b7280' }}>No staff joined in this period.</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
