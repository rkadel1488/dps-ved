'use client';
import { useState } from 'react';
import { useToast } from '@/components/Toast/ToastProvider';
import { subjects } from '@/lib/mockData';
import { EXAM_TYPES, EXAM_YEARS, initialExams } from '@/lib/exams';
import { ClassOptions } from '@/components/ClassOptions/ClassOptions';
import { useStoredList, styles } from '@/components/ClassroomActivity/ClassroomActivity';

const ROLES = [
  ['Primary', 'Primary Exam', 'The main exam used for report card publication and student performance analysis.'],
  ['Linked', 'Linked Exam', 'An exam maintained as a separate record and associated with the Primary Exam.'],
];
const blank = { name: '', type: 'Normal', role: 'Primary', primaryId: '' };

function AddExam({ exams, setExams, editing, done }) {
  const toast = useToast();
  const [form, setForm] = useState(editing || blank);
  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v }));
  const primaries = exams.filter((e) => e.role === 'Primary' && e.id !== form.id);

  const submit = (e) => {
    e.preventDefault();
    const name = form.name.trim();
    if (!name) return toast.error('Enter the exam name.');
    if (exams.some((x) => x.id !== form.id && x.name.toLowerCase() === name.toLowerCase())) return toast.error(`"${name}" already exists.`);
    const linked = form.type === 'Normal' && form.role === 'Linked';
    if (linked && !form.primaryId) return toast.error('Choose the Primary Exam this exam is linked to.');
    if (editing && form.role === 'Linked' && exams.some((x) => x.primaryId === form.id)) {
      return toast.error('Other exams are linked to this one, so it must stay a Primary Exam.');
    }
    const record = { ...form, name, role: form.type === 'Normal' ? form.role : 'Primary', primaryId: linked ? form.primaryId : '' };
    if (editing) {
      setExams(exams.map((x) => (x.id === editing.id ? record : x)));
      toast.success(`${name} updated.`);
    } else {
      setExams([...exams, { ...record, id: `EX${Date.now()}`, visible: true }]);
      toast.success(`${name} added.`);
    }
    setForm(blank);
    done();
  };

  return (
    <form onSubmit={submit} className={styles.formContainer} style={{ maxWidth: 'none' }}>
      <div className={styles.formGroup}>
        <label className={styles.label} htmlFor="exam-name">Exam Name</label>
        <input id="exam-name" className={styles.inputField} placeholder="Add Name" value={form.name} onChange={(e) => set('name')(e.target.value)} />
      </div>
      <fieldset style={{ border: 'none', padding: 0, margin: '0 0 12px' }}>
        <legend className={styles.label}>Exam Type</legend>
        <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
          {EXAM_TYPES.map((t) => (
            <label key={t} style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
              <input type="radio" name="exam-type" checked={form.type === t} onChange={() => set('type')(t)} /> {t}
            </label>
          ))}
        </div>
      </fieldset>
      {form.type === 'Normal' && (
        <fieldset aria-label="Primary or linked exam" style={{ border: '1px solid #e5e7eb', borderRadius: 8, padding: '6px 16px', maxWidth: 740 }}>
          {ROLES.map(([value, title, help], i) => (
            <label key={value} style={{ display: 'flex', gap: 12, padding: '12px 0', borderTop: i ? '1px solid #e5e7eb' : 'none', cursor: 'pointer' }}>
              <input type="radio" name="exam-role" checked={form.role === value} onChange={() => set('role')(value)} />
              <span><strong style={{ fontSize: 14 }}>{title}</strong><br /><span style={{ fontSize: 13 }}>{help}</span></span>
            </label>
          ))}
          {form.role === 'Linked' && (
            <div style={{ padding: '0 0 12px 28px' }}>
              <label className={styles.label} htmlFor="exam-primary">Linked to Primary Exam</label>
              <select id="exam-primary" className={styles.inputField} value={form.primaryId} onChange={(e) => set('primaryId')(e.target.value)}>
                <option value="">Select Primary Exam</option>
                {primaries.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>
            </div>
          )}
        </fieldset>
      )}
      <div style={{ display: 'flex', gap: 8, marginTop: 20 }}>
        <button type="submit" className={styles.submitBtn}>{editing ? 'Update' : 'Submit'}</button>
        {editing && <button type="button" className={styles.submitBtn} style={{ background: '#6b7280' }} onClick={done}>Cancel</button>}
      </div>
    </form>
  );
}

function ExamsList({ exams, setExams, onEdit, details, setDetails }) {
  const toast = useToast();
  const [show, setShow] = useState('Visible');
  const list = exams.filter((e) => show === 'All' || e.visible === (show === 'Visible'));
  const nameOf = (id) => exams.find((e) => e.id === id)?.name;

  const remove = (exam) => {
    const linked = exams.filter((x) => x.primaryId === exam.id);
    if (linked.length) return toast.error(`${linked.map((x) => x.name).join(', ')} ${linked.length > 1 ? 'are' : 'is'} linked to ${exam.name}. Remove or change ${linked.length > 1 ? 'them' : 'it'} first.`);
    const detailKeys = Object.keys(details).filter((k) => k.startsWith(exam.id + '|'));
    if (!window.confirm(`Delete ${exam.name}?${detailKeys.length ? ` Its exam details for ${detailKeys.length} class(es) are deleted too.` : ''}`)) return;
    setExams(exams.filter((x) => x.id !== exam.id));
    if (detailKeys.length) setDetails(Object.fromEntries(Object.entries(details).filter(([k]) => !detailKeys.includes(k))));
    toast.success(`${exam.name} deleted.`);
  };

  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 6, marginBottom: 8 }}>
        <label htmlFor="exam-status">Exam Status:</label>
        <select id="exam-status" className={styles.inputField} style={{ width: 140 }} value={show} onChange={(e) => setShow(e.target.value)}>
          <option>Visible</option><option>Hidden</option><option>All</option>
        </select>
      </div>
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead><tr><th>Name</th><th>Exam Type</th><th>Action</th></tr></thead>
          <tbody>
            {list.map((e) => (
              <tr key={e.id}>
                <td>{e.name}{e.role === 'Linked' && <div style={{ fontSize: 12, color: '#6b7280' }}>Linked to {nameOf(e.primaryId)}</div>}</td>
                <td>{e.type}</td>
                <td style={{ whiteSpace: 'nowrap' }}>
                  <button type="button" title={`Click to ${e.visible ? 'hide' : 'show'} this exam`}
                    onClick={() => setExams(exams.map((x) => (x.id === e.id ? { ...x, visible: !x.visible } : x)))}
                    style={{ border: `1px solid ${e.visible ? '#86efac' : '#d1d5db'}`, background: e.visible ? '#dcfce7' : '#f3f4f6', borderRadius: 4, padding: '2px 8px', fontSize: 12, cursor: 'pointer' }}>
                    {e.visible ? 'Visible' : 'Hidden'}
                  </button>
                  <button type="button" aria-label={`Edit ${e.name}`} onClick={() => onEdit(e)} style={{ border: 'none', background: 'none', color: '#2563eb', cursor: 'pointer', marginLeft: 12, fontSize: 16 }}>✎</button>
                  <button type="button" aria-label={`Delete ${e.name}`} onClick={() => remove(e)} style={{ border: 'none', background: 'none', color: '#2563eb', cursor: 'pointer', fontSize: 16 }}>⊗</button>
                </td>
              </tr>
            ))}
            {!list.length && <tr><td colSpan={3} className={styles.emptyState}>No {show === 'All' ? '' : show.toLowerCase() + ' '}exams.</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  );
}

// shortcut: the subject columns are a best guess at the exam-detail form; adjust once its screenshot arrives.
function AddExamDetail({ exams, details, setDetails }) {
  const toast = useToast();
  const [sel, setSel] = useState({ exam: '', cls: '', year: '' });
  const [draft, setDraft] = useState({});
  const key = sel.exam && sel.cls && sel.year ? `${sel.exam}|${sel.cls}|${sel.year}` : '';

  const choose = (k, v) => {
    const next = { ...sel, [k]: v };
    setSel(next);
    const nk = next.exam && next.cls && next.year ? `${next.exam}|${next.cls}|${next.year}` : '';
    setDraft(nk ? details[nk] || {} : {});
  };
  const setCell = (subject, field, value) => setDraft((d) => ({ ...d, [subject]: { ...d[subject], [field]: value } }));

  const save = () => {
    const rows = Object.entries(draft).filter(([, r]) => r && Object.values(r).some(Boolean));
    for (const [subject, r] of rows) {
      const full = Number(r.full), pass = Number(r.pass);
      if (r.full && !(full > 0)) return toast.error(`${subject}: Full Marks must be more than 0.`);
      if (r.pass && !(pass >= 0)) return toast.error(`${subject}: Pass Marks can't be negative.`);
      if (r.full && r.pass && pass > full) return toast.error(`${subject}: Pass Marks can't be more than Full Marks.`);
    }
    setDetails({ ...details, [key]: Object.fromEntries(rows) });
    toast.success(`Exam details saved for ${rows.length} subject(s).`);
  };

  const field = { className: styles.inputField, style: { minWidth: 110 } };
  return (
    <>
      <div style={{ display: 'grid', gap: 12, maxWidth: 230 }}>
        <div>
          <label className={styles.label} htmlFor="ed-exam">Exam</label>
          <select id="ed-exam" className={styles.inputField} value={sel.exam} onChange={(e) => choose('exam', e.target.value)}>
            <option value="">Select Exam</option>
            {exams.filter((e) => e.visible).map((e) => <option key={e.id} value={e.id}>{e.name}</option>)}
          </select>
        </div>
        <div>
          <label className={styles.label} htmlFor="ed-class">Class</label>
          <select id="ed-class" className={styles.inputField} value={sel.cls} onChange={(e) => choose('cls', e.target.value)}>
            <option value="">Select Class</option>
            <ClassOptions />
          </select>
        </div>
        <div>
          <label className={styles.label} htmlFor="ed-year">Exam Year</label>
          <select id="ed-year" className={styles.inputField} value={sel.year} onChange={(e) => choose('year', e.target.value)}>
            <option value="">Select Year</option>
            {EXAM_YEARS.map((y) => <option key={y}>{y}</option>)}
          </select>
        </div>
      </div>
      {key && (
        <>
          <div className={styles.tableWrap} style={{ marginTop: 20 }}>
            <table className={styles.table}>
              <thead><tr><th>Subject</th><th>Exam Date</th><th>Start Time</th><th>Full Marks</th><th>Pass Marks</th></tr></thead>
              <tbody>
                {subjects.map((s) => (
                  <tr key={s}>
                    <td>{s}</td>
                    <td><input type="date" aria-label={`${s} exam date`} {...field} value={draft[s]?.date || ''} onChange={(e) => setCell(s, 'date', e.target.value)} /></td>
                    <td><input type="time" aria-label={`${s} start time`} {...field} value={draft[s]?.time || ''} onChange={(e) => setCell(s, 'time', e.target.value)} /></td>
                    <td><input type="number" min="1" aria-label={`${s} full marks`} {...field} value={draft[s]?.full || ''} onChange={(e) => setCell(s, 'full', e.target.value)} /></td>
                    <td><input type="number" min="0" aria-label={`${s} pass marks`} {...field} value={draft[s]?.pass || ''} onChange={(e) => setCell(s, 'pass', e.target.value)} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={{ fontSize: 13, color: '#6b7280' }}>Leave a subject blank if it isn&apos;t part of this exam.</p>
          <button type="button" className={styles.submitBtn} onClick={save}>Save Exam Detail</button>
        </>
      )}
    </>
  );
}

const TABS = ['Add Exam', 'Exams List', 'Add Exam Detail'];

export default function AddExamPage() {
  const [tab, setTab] = useState('Add Exam');
  const [exams, setExams] = useStoredList('dps_exams', initialExams);
  const [details, setDetails] = useStoredList('dps_exam_details', {});
  const [editing, setEditing] = useState(null);

  return (
    <div className={styles.container}>
      <div className={styles.tabsContainer}>
        {TABS.map((t) => (
          <button key={t} className={`${styles.tab} ${tab === t ? styles.activeTab : ''}`} onClick={() => { setTab(t); setEditing(null); }}>{t}</button>
        ))}
      </div>
      <div className={styles.contentArea}>
        {tab === 'Add Exam' && (
          <AddExam key={editing?.id || 'new'} exams={exams} setExams={setExams} editing={editing}
            done={() => { if (editing) { setEditing(null); setTab('Exams List'); } }} />
        )}
        {tab === 'Exams List' && (
          <ExamsList exams={exams} setExams={setExams} details={details} setDetails={setDetails}
            onEdit={(e) => { setEditing(e); setTab('Add Exam'); }} />
        )}
        {tab === 'Add Exam Detail' && <AddExamDetail exams={exams} details={details} setDetails={setDetails} />}
      </div>
    </div>
  );
}
