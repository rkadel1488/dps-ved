'use client';
import { useState } from 'react';
import { schoolInfo, staffData } from '@/lib/mockData';
import { STAFF_TYPES, USERNAME_PREFIX, GENDERS, officialEmailOf } from '@/lib/staff';
import { useStoredList, styles } from '@/components/ClassroomActivity/ClassroomActivity';
import sheet from './print.module.css';

const userId = (s) => (s.username ? USERNAME_PREFIX + s.username : '-');
const col = (label, get) => ({ label, get });
const NAME = col('Name', (s) => s.name);
const POSITION = col('Position', (s) => s.position || '-');
const PHONE = col('Contact Number', (s) => s.phone || '-');
const USER = col('User Id', userId);
const PASSWORD = col('Password', (s) => s.dummyPassword || '-');

// Each format: its columns, and whether it lists disabled staff too.
const FORMATS = {
  'Name & Position': { cols: [NAME, POSITION] },
  'Name & Contact Number': { cols: [NAME, PHONE] },
  'Name, Contact Number & User Id': { cols: [NAME, PHONE, USER] },
  'Staff detail with credentials': { cols: [NAME, POSITION, col('Department', (s) => s.department || '-'), PHONE, col('Email', (s) => officialEmailOf(s) || '-'), USER, PASSWORD] },
  'Credential-All': { cols: [NAME, USER, PASSWORD] },
  // shortcut: staff sign-ins aren't recorded yet, so everyone counts as not signed in until staff logins are connected.
  'Credential Not Signed In': { cols: [NAME, USER, PASSWORD], filter: (s) => !s.lastSignIn },
  'Gender Format': { cols: [NAME, POSITION, col('Gender', (s) => s.gender || '-')] },
  'Join & Disable Date Report': {
    cols: [NAME, POSITION, col('Joined Date', (s) => s.joinedDate || '-'), col('Disabled Date', (s) => s.disabledDate || '-'), col('Status', (s) => s.status)],
    includeDisabled: true,
  },
};
const TYPE_LABELS = { 'Non-Teaching': 'Non Teaching' };

export default function PrintDataPage() {
  const [staff] = useStoredList('dps_staff', staffData);
  const [format, setFormat] = useState('');
  const [type, setType] = useState('');
  const f = FORMATS[format];

  const rows = !f || !type ? [] : staff
    .filter((s) => f.includeDisabled || s.status === 'Active')
    .filter((s) => type === 'All' || s.staffType === type)
    .filter(f.filter || (() => true))
    .sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div className={styles.container}>
      <div className={styles.tabsContainer}>
        <button className={`${styles.tab} ${styles.activeTab}`}>Staff List</button>
      </div>
      <div className={styles.contentArea}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 380px))', gap: 16 }}>
          <select className={styles.inputField} aria-label="Format" value={format} onChange={(e) => setFormat(e.target.value)}>
            <option value="">Select Format</option>
            {Object.keys(FORMATS).map((k) => <option key={k}>{k}</option>)}
          </select>
          <select className={styles.inputField} aria-label="Staff Type" value={type} onChange={(e) => setType(e.target.value)}>
            <option value="">Select Staff Type</option>
            <option>All</option>
            {STAFF_TYPES.map((t) => <option key={t} value={t}>{TYPE_LABELS[t] || t}</option>)}
          </select>
        </div>
        <div style={{ textAlign: 'right', marginTop: 16 }}>
          <button type="button" className={styles.submitBtn} disabled={!f || !type} style={{ opacity: f && type ? 1 : 0.5 }} onClick={() => window.print()}>
            Print 🖨
          </button>
        </div>

        {!f || !type ? (
          <p style={{ marginTop: 8 }}>Select Format &amp; Staff Type</p>
        ) : (
          <div className={sheet.sheet}>
            <h2>{schoolInfo.name}, {schoolInfo.address.split(',')[0]}</h2>
            <p className={sheet.sub}>
              Staff List: {format} ({type === 'All' ? 'All Staff' : TYPE_LABELS[type] || type}) · Printed {new Date().toISOString().slice(0, 10)}
            </p>
            {rows.length === 0 ? <p>No staff match this staff type.</p> : (
              <table>
                <thead><tr><th>SN</th>{f.cols.map((c) => <th key={c.label}>{c.label}</th>)}</tr></thead>
                <tbody>
                  {rows.map((s, i) => (
                    <tr key={s.id}><td>{i + 1}</td>{f.cols.map((c) => <td key={c.label}>{c.get(s)}</td>)}</tr>
                  ))}
                </tbody>
              </table>
            )}
            {format === 'Gender Format' && rows.length > 0 && (
              <p style={{ marginTop: 12, fontWeight: 600 }}>
                {[...GENDERS, ''].map((g) => [g || 'Not set', rows.filter((s) => (s.gender || '') === g).length])
                  .filter(([, n]) => n).map(([g, n]) => `${g}: ${n}`).join(' · ')} · Total: {rows.length}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
