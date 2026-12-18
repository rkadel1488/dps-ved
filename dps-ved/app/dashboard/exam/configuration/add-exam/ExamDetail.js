'use client';
import { useState } from 'react';
import { useToast } from '@/components/Toast/ToastProvider';
import { useStudents } from '@/lib/StudentContext';
import { subjects } from '@/lib/mockData';
import { EXAM_YEARS } from '@/lib/exams';
import { ClassOptions } from '@/components/ClassOptions/ClassOptions';
import { styles } from '@/components/ClassroomActivity/ClassroomActivity';

// Saved per exam + class + year as { settings, subjects: { [subject]: {...} }, savedAt }.
const DEFAULT_SETTINGS = {
  attendance: 'manual', workingDays: '', published: 'No', optionalSubject: 'No', publishFormat: '', builderFormat: false,
  canEdit: 'Yes', displayRoutine: 'Yes', previousExams: [], issueDate: '', remarks: '', subjectRemarks: false,
  grading: 'Default', resultType: 'Default', nebGrading: false, customization: { title: '', footer: '' },
};
const MARKS = [['th', 'Theory'], ['pr', 'Practical'], ['cas', 'CAS']];
const CREDITS = [['thCredit', 'Theory Credit Hour'], ['prCredit', 'Practical Credit Hour'], ['casCredit', 'CAS Credit Hour']];
// "Copy to all class" links: which settings each one carries.
const SHARED = [
  ['Attendance Setting - Copy to all class', ['attendance', 'workingDays']],
  ['Published Setting - Apply to all class', ['published']],
  ['Can Edit Result Setting - Apply to all class', ['canEdit']],
  ['Issue Date - Copy to all class', ['issueDate']],
  ['Customization - Copy to all class', ['customization']],
];
const NOT_CLASSES = ['Left', 'Pass-out'];

const read = (saved) => {
  if (!saved) return { settings: DEFAULT_SETTINGS, subjects: {} };
  if (saved.settings) return { settings: { ...DEFAULT_SETTINGS, ...saved.settings }, subjects: saved.subjects || {} };
  // Earlier version stored { subject: { date, time, full, pass } }.
  return {
    settings: DEFAULT_SETTINGS,
    subjects: Object.fromEntries(Object.entries(saved).map(([s, r]) => [s, { start: r.date ? `${r.date}T${r.time || '00:00'}` : '', thFull: r.full || '', thPass: r.pass || '' }])),
  };
};

/** Problems with a detail before saving; [] when it can be saved. Exported for the self-check. */
export function checkDetail({ settings, subjects: rows }) {
  const errors = [];
  if (settings.attendance === 'manual' && settings.workingDays !== '' && !(Number.isInteger(Number(settings.workingDays)) && Number(settings.workingDays) > 0)) {
    errors.push('Manual attendance days must be a whole number above 0.');
  }
  for (const [subject, r] of Object.entries(rows)) {
    for (const [k, label] of MARKS) {
      const full = r[`${k}Full`], pass = r[`${k}Pass`];
      if (full !== undefined && full !== '' && !(Number(full) > 0)) errors.push(`${subject}: ${label} Full Marks must be more than 0.`);
      if (pass !== undefined && pass !== '' && !(Number(pass) >= 0)) errors.push(`${subject}: ${label} Pass Marks can't be negative.`);
      if (pass && !full) errors.push(`${subject}: enter ${label} Full Marks too.`);
      if (full && pass && Number(pass) > Number(full)) errors.push(`${subject}: ${label} Pass Marks can't be more than Full Marks.`);
    }
    for (const [k] of CREDITS) if (r[k] && !(Number(r[k]) >= 0)) errors.push(`${subject}: credit hours can't be negative.`);
    if (r.start && r.end && r.end <= r.start) errors.push(`${subject}: the exam must end after it starts.`);
  }
  return errors;
}

const filled = (r) => r && Object.values(r).some((v) => v !== '' && v !== undefined);

function YesNo({ label, value, onChange, order = ['No', 'Yes'] }) {
  return (
    <fieldset style={{ border: 'none', padding: 0, margin: '0 0 12px' }}>
      <legend style={{ fontSize: 14, marginBottom: 4 }}>{label}</legend>
      {order.map((o) => (
        <label key={o} style={{ marginRight: 14 }}>
          <input type="radio" name={label} checked={value === o} onChange={() => onChange(o)} /> {o}
        </label>
      ))}
    </fieldset>
  );
}

export default function AddExamDetail({ exams, details, setDetails }) {
  const toast = useToast();
  const { classes } = useStudents();
  const [sel, setSel] = useState({ exam: '', cls: '', year: '' });
  const [draft, setDraft] = useState(read());
  const [source, setSource] = useState('all');
  const [copying, setCopying] = useState(null);
  const [open, setOpen] = useState({});
  const keyOf = (s) => (s.exam && s.cls && s.year ? `${s.exam}|${s.cls}|${s.year}` : '');
  const key = keyOf(sel);
  const exam = exams.find((e) => e.id === sel.exam);
  const allClasses = classes.filter((c) => !NOT_CLASSES.includes(c.name)).map((c) => c.name);

  const choose = (k, v) => {
    const next = { ...sel, [k]: v };
    setSel(next); setCopying(null);
    setDraft(read(details[keyOf(next)]));
  };
  const setSetting = (k) => (v) => setDraft((d) => ({ ...d, settings: { ...d.settings, [k]: v } }));
  const setCell = (subject, k, v) => setDraft((d) => ({ ...d, subjects: { ...d.subjects, [subject]: { ...d.subjects[subject], [k]: v } } }));

  const cleaned = () => ({ settings: draft.settings, subjects: Object.fromEntries(Object.entries(draft.subjects).filter(([, r]) => filled(r))) });
  const valid = (d) => { const errs = checkDetail(d); if (errs.length) toast.error(errs[0]); return !errs.length; };

  const save = () => {
    const d = cleaned();
    if (!valid(d)) return;
    setDetails({ ...details, [key]: { ...d, savedAt: Date.now() } });
    toast.success(`Exam detail saved for Class ${sel.cls} (${Object.keys(d.subjects).length} subject(s)).`);
  };

  const applyToAll = (label, keys) => {
    if (!window.confirm(`${label.split(' - ')[0]} of Class ${sel.cls} will be used for every class in ${exam.name} (${sel.year}). Continue?`)) return;
    const next = { ...details };
    for (const cls of allClasses) {
      const k = `${sel.exam}|${cls}|${sel.year}`;
      const cur = read(next[k]);
      next[k] = { ...cur, settings: { ...cur.settings, ...Object.fromEntries(keys.map((x) => [x, draft.settings[x]])) } };
    }
    setDetails(next);
    toast.success(`Applied to all ${allClasses.length} classes.`);
  };

  const copyTo = () => {
    const d = cleaned();
    if (!copying.length) return toast.error('Choose at least one class.');
    if (!valid(d)) return;
    const overwrite = copying.filter((c) => details[`${sel.exam}|${c}|${sel.year}`]);
    if (overwrite.length && !window.confirm(`Class ${overwrite.join(', ')} already ${overwrite.length > 1 ? 'have' : 'has'} exam details. Replace them?`)) return;
    setDetails({ ...details, ...Object.fromEntries(copying.map((c) => [`${sel.exam}|${c}|${sel.year}`, { ...d, savedAt: Date.now() }])) });
    toast.success(`Copied to Class ${copying.join(', ')}.`);
    setCopying(null);
  };

  const usePrevious = () => {
    const prev = Object.entries(details)
      .filter(([k]) => k !== key && k.split('|')[1] === sel.cls)
      .sort(([, a], [, b]) => (b.savedAt || 0) - (a.savedAt || 0))[0];
    if (!prev) return toast.error(`No other exam has details for Class ${sel.cls} yet.`);
    setDraft(read(prev[1]));
    const from = exams.find((e) => e.id === prev[0].split('|')[0])?.name || 'the previous exam';
    toast.success(`Filled from ${from} (${prev[0].split('|')[2]}). Check it, then Save.`);
  };

  const s = draft.settings;
  const input = { className: styles.inputField };
  const btn = (bg, color = '#fff') => ({ background: bg, color, border: 'none', borderRadius: 6, padding: '8px 14px', cursor: 'pointer', fontSize: 14 });
  const collapse = (id, title, children) => (
    <div style={{ background: '#eee', padding: '12px 10px', margin: '12px 0', borderRadius: 4 }}>
      <button type="button" aria-expanded={!!open[id]} onClick={() => setOpen({ ...open, [id]: !open[id] })}
        style={{ all: 'unset', cursor: 'pointer', color: '#3b82c4', fontWeight: 600 }}>{title} {open[id] ? '▴' : '▾'}</button>
      {open[id] && <div style={{ marginTop: 10 }}>{children}</div>}
    </div>
  );

  return (
    <>
      <div style={{ display: 'grid', gap: 12, maxWidth: 230 }}>
        {[['ed-exam', 'Exam', 'exam', 'Select Exam', exams.filter((e) => e.visible).map((e) => <option key={e.id} value={e.id}>{e.name}</option>)],
          ['ed-class', 'Class', 'cls', 'Select Class', <ClassOptions key="c" />],
          ['ed-year', 'Exam Year', 'year', 'Select Year', EXAM_YEARS.map((y) => <option key={y}>{y}</option>)],
        ].map(([id, label, k, placeholder, options]) => (
          <div key={id}>
            <label className={styles.label} htmlFor={id}>{label}</label>
            <select id={id} className={styles.inputField} value={sel[k]} onChange={(e) => choose(k, e.target.value)}>
              <option value="">{placeholder}</option>
              {options}
            </select>
          </div>
        ))}
      </div>

      {key && exam && (
        <div style={{ marginTop: 24 }}>
          <div role="tablist" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', border: '1px solid #e5e7eb', borderRadius: 6, overflow: 'hidden' }}>
            {[['all', 'All Subjects'], ['routine', 'Subjects from Class Routine']].map(([v, label]) => (
              <button key={v} type="button" role="tab" aria-selected={source === v} onClick={() => setSource(v)}
                style={{ padding: 10, border: 'none', cursor: 'pointer', background: source === v ? '#6b8afd' : '#f9fafb', color: source === v ? '#fff' : '#374151' }}>☰ {label}</button>
            ))}
          </div>

          {source === 'routine' ? (
            <p className={styles.emptyState}>There is no class routine in the app yet, so use All Subjects.</p>
          ) : (
            <div style={{ border: '1px solid #e5e7eb', borderTop: 'none', padding: 20 }}>
              <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', marginBottom: 20 }}>
                <button type="button" style={btn('#38bdf8')} onClick={() => setCopying(copying ? null : [])}>✎ Copy Exam Detail</button>
                <button type="button" style={btn('#f59e0b')} onClick={usePrevious}>✔ Set Previous Default</button>
                <button type="button" style={btn('#6b8afd')} onClick={() => toast.error('Marks entry isn\'t built yet, so there are no exam marks to sync.')}>⟳ Sync Exam Marks</button>
              </div>
              {copying && (
                <div role="group" aria-label="Copy to classes" style={{ border: '1px solid #bae6fd', background: '#f0f9ff', padding: 12, borderRadius: 6, marginBottom: 20 }}>
                  <p style={{ margin: '0 0 8px' }}>Copy this exam detail (settings and subjects) of Class {sel.cls} to:</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 16px' }}>
                    {allClasses.filter((c) => c !== sel.cls).map((c) => (
                      <label key={c}><input type="checkbox" checked={copying.includes(c)} onChange={(e) => setCopying(e.target.checked ? [...copying, c] : copying.filter((x) => x !== c))} /> {c}</label>
                    ))}
                  </div>
                  <button type="button" className={styles.submitBtn} style={{ marginTop: 10 }} onClick={copyTo}>Copy</button>
                </div>
              )}

              <div style={{ display: 'grid', gridTemplateColumns: 'minmax(280px, 1fr) minmax(240px, 1fr)', gap: 32 }}>
                <div>
                  <div style={{ marginBottom: 12 }}>
                    {[['daily', 'Use Daily Attendance'], ['manual', 'Use Manual Attendance']].map(([v, label]) => (
                      <label key={v} style={{ marginRight: 20 }}><input type="radio" name="attendance" checked={s.attendance === v} onChange={() => setSetting('attendance')(v)} /> {label}</label>
                    ))}
                    {s.attendance === 'manual' && (
                      <input type="number" min="1" aria-label="Total attendance days" placeholder="Total days" {...input} style={{ maxWidth: 220, marginTop: 8, display: 'block' }}
                        value={s.workingDays} onChange={(e) => setSetting('workingDays')(e.target.value)} />
                    )}
                  </div>
                  <YesNo label="Published" value={s.published} onChange={setSetting('published')} />
                  <YesNo label="Optional Subject" value={s.optionalSubject} onChange={setSetting('optionalSubject')} />
                  <div style={{ marginBottom: 12 }}>
                    <label htmlFor="ed-format">Publish Format</label>
                    <label style={{ marginLeft: 12, fontSize: 14 }}><input type="checkbox" checked={s.builderFormat} onChange={(e) => setSetting('builderFormat')(e.target.checked)} /> Use Builder Format</label>
                    <select id="ed-format" {...input} style={{ maxWidth: 320 }} value={s.publishFormat} onChange={(e) => setSetting('publishFormat')(e.target.value)}>
                      <option value="">Select Format</option><option>Format 1</option><option>Format 2</option>
                    </select>
                  </div>
                  <YesNo label="Can Edit Result" value={s.canEdit} onChange={setSetting('canEdit')} order={['Yes', 'No']} />
                  <YesNo label="Display Routine(Mobile App)" value={s.displayRoutine} onChange={setSetting('displayRoutine')} order={['Yes', 'No']} />
                  {collapse('prev', 'Include Previous Exam', (
                    <div style={{ display: 'grid', gap: 4 }}>
                      {exams.filter((e) => e.id !== sel.exam).map((e) => (
                        <label key={e.id}><input type="checkbox" checked={s.previousExams.includes(e.id)}
                          onChange={(ev) => setSetting('previousExams')(ev.target.checked ? [...s.previousExams, e.id] : s.previousExams.filter((x) => x !== e.id))} /> {e.name}</label>
                      ))}
                    </div>
                  ))}
                  <label htmlFor="ed-issue">Report Card Issue Date (in Report Card)</label>
                  <input id="ed-issue" type="date" {...input} style={{ maxWidth: 220, display: 'block', marginBottom: 12 }} value={s.issueDate} onChange={(e) => setSetting('issueDate')(e.target.value)} />
                  <label htmlFor="ed-remarks">Remarks</label>
                  <select id="ed-remarks" {...input} style={{ maxWidth: 220, display: 'block' }} value={s.remarks} onChange={(e) => setSetting('remarks')(e.target.value)}>
                    <option value="">Please select</option><option>Selective Remarks</option><option>Student Specific Remarks</option>
                  </select>
                  <label style={{ display: 'block', margin: '6px 0 12px' }}><input type="checkbox" checked={s.subjectRemarks} onChange={(e) => setSetting('subjectRemarks')(e.target.checked)} /> Include subject specific Remarks (Additional)</label>
                  <div style={{ fontWeight: 700, marginBottom: 4 }}>Grading System</div>
                  <div style={{ display: 'flex', gap: 12, marginBottom: 12 }}>
                    {['Default', 'Custom'].map((g) => (
                      <button key={g} type="button" aria-pressed={s.grading === g} onClick={() => setSetting('grading')(g)}
                        style={{ padding: '6px 14px', borderRadius: 4, cursor: 'pointer', background: '#fff', border: `1px solid ${s.grading === g ? '#2563eb' : '#d1d5db'}`, color: s.grading === g ? '#2563eb' : '#374151', fontWeight: s.grading === g ? 700 : 400 }}>{g}</button>
                    ))}
                  </div>
                  <label htmlFor="ed-result" style={{ fontWeight: 700 }}>Result Type</label>
                  <select id="ed-result" {...input} style={{ maxWidth: 260, display: 'block' }} value={s.resultType} onChange={(e) => setSetting('resultType')(e.target.value)}>
                    <option>Default</option><option>GPA</option><option>Percentage</option>
                  </select>
                  <div style={{ background: '#eee', padding: 10, margin: '16px 0', borderRadius: 4 }}>
                    <label><input type="checkbox" checked={s.nebGrading} onChange={(e) => setSetting('nebGrading')(e.target.checked)} /> Follow NEB new grading system</label>
                    <div><a href="https://www.neb.gov.np" target="_blank" rel="noopener noreferrer" style={{ color: '#6b8afd' }}>Learn More</a></div>
                  </div>
                  {collapse('custom', 'Customization', (
                    <>
                      <p style={{ color: '#6b7280', margin: '0 0 8px' }}>all fields are optional.</p>
                      <label htmlFor="ed-title">Report Card Title</label>
                      <input id="ed-title" {...input} value={s.customization.title} onChange={(e) => setSetting('customization')({ ...s.customization, title: e.target.value })} />
                      <label htmlFor="ed-footer">Report Card Footer Note</label>
                      <input id="ed-footer" {...input} value={s.customization.footer} onChange={(e) => setSetting('customization')({ ...s.customization, footer: e.target.value })} />
                    </>
                  ))}
                </div>
                <div style={{ borderLeft: '1px solid #d1d5db', paddingLeft: 32 }}>
                  <p>Other Settings of &apos;{exam.name}&apos;</p>
                  {SHARED.map(([label, keys]) => (
                    <button key={label} type="button" onClick={() => applyToAll(label, keys)}
                      style={{ all: 'unset', display: 'block', cursor: 'pointer', color: '#3b82c4', margin: '0 0 24px' }}>✎ {label}</button>
                  ))}
                </div>
              </div>

              <p>If there are practical marks please add full marks and pass marks of practical subjects otherwise leave blank.</p>
              <div className={styles.tableWrap}>
                <table className={styles.table}>
                  <thead><tr><th>Subjects</th><th>Exam Start and End Date-Time</th><th>Full Marks</th><th>Pass Marks</th></tr></thead>
                  <tbody>
                    {subjects.map((subject) => {
                      const r = draft.subjects[subject] || {};
                      const cell = (k, label, type = 'number') => (
                        <input type={type} min="0" aria-label={`${subject} ${label}`} placeholder={type === 'number' ? label : undefined}
                          {...input} style={{ marginBottom: 8 }} value={r[k] || ''} onChange={(e) => setCell(subject, k, e.target.value)} />
                      );
                      return (
                        <tr key={subject} style={{ verticalAlign: 'top' }}>
                          <td style={{ minWidth: 220 }}>
                            <div style={{ marginBottom: 4 }}>{subject}</div>
                            <input aria-label={`${subject} Subject Code`} placeholder="Subject Code" {...input} style={{ marginBottom: 4 }}
                              value={r.code || ''} onChange={(e) => setCell(subject, 'code', e.target.value)} />
                            {CREDITS.map(([k, label]) => (
                              <div key={k}><span style={{ fontSize: 13, color: '#4b5563' }}>{label}</span>{cell(k, label)}</div>
                            ))}
                          </td>
                          <td style={{ minWidth: 220 }}>
                            <span style={{ fontSize: 13 }}>🕒 Start</span>{cell('start', 'exam start', 'datetime-local')}
                            <span style={{ fontSize: 13 }}>End</span>{cell('end', 'exam end', 'datetime-local')}
                          </td>
                          <td>{MARKS.map(([k, label]) => <div key={k}>{cell(`${k}Full`, `${label} Full Marks`)}</div>)}</td>
                          <td>{MARKS.map(([k, label]) => <div key={k}>{cell(`${k}Pass`, `${label} Pass Marks`)}</div>)}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <div style={{ textAlign: 'right', marginTop: 16 }}>
                <button type="button" className={styles.submitBtn} onClick={save}>Save Exam Detail</button>
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );
}
