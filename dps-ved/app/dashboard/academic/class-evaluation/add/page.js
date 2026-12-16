'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useStudents } from '@/lib/StudentContext';
import { useToast } from '@/components/Toast/ToastProvider';
import { useStoredList, ClassSectionFields, styles } from '@/components/ClassroomActivity/ClassroomActivity';

const GRADES = ['Excellent', 'Very Good', 'Good', 'Satisfactory', 'Needs Improvement'];
const today = () => new Date().toISOString().slice(0, 10);

export default function AddEvaluationPage() {
  const toast = useToast();
  const { students } = useStudents();
  const [areas] = useStoredList('dps_eval_areas');
  const [assigned] = useStoredList('dps_eval_assigned', {});
  const [evaluations, setEvaluations] = useStoredList('dps_evaluations', {});
  const [sel, setSel] = useState({ date: today() });
  const [draft, setDraft] = useState({});

  const classKey = sel.class && sel.section ? `${sel.class}-${sel.section}` : '';
  const evalKey = classKey && `${classKey}-${sel.date}`;
  const classAreas = areas.filter((a) => (assigned[classKey] || []).includes(a.id));
  const classStudents = students
    .filter((s) => s.class === sel.class && s.section === sel.section)
    .sort((a, b) => a.rollNo - b.rollNo);

  // Changing class, section or date loads whatever was saved for that combination.
  const choose = (v) => {
    setSel(v);
    setDraft(v.class && v.section ? evaluations[`${v.class}-${v.section}-${v.date}`] || {} : {});
  };
  const grade = (sid, aid, val) => setDraft((d) => ({ ...d, [sid]: { ...d[sid], [aid]: val } }));

  const save = () => {
    setEvaluations((e) => ({ ...e, [evalKey]: draft }));
    toast.success(`Evaluation saved for ${sel.class} - ${sel.section} on ${sel.date}.`);
  };

  return (
    <div className={styles.container}>
      <div className={styles.contentArea}>
        <div className={styles.filterRow}>
          <ClassSectionFields value={sel} onChange={choose} />
          <div className={styles.formGroup}>
            <label className={styles.label}>Date</label>
            <input
              type="date"
              className={styles.inputField}
              value={sel.date}
              onChange={(e) => e.target.value && choose({ ...sel, date: e.target.value })}
            />
          </div>
        </div>

        {!classKey ? (
          <p className={styles.emptyState}>Select a class and section.</p>
        ) : classAreas.length === 0 ? (
          <p className={styles.emptyState}>
            No evaluation areas assigned to {classKey}.{' '}
            <Link href="/dashboard/academic/class-evaluation/assign">Assign evaluation areas</Link> first.
          </p>
        ) : classStudents.length === 0 ? (
          <p className={styles.emptyState}>No students found in {classKey}.</p>
        ) : (
          <>
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Roll</th><th>Student</th>
                    {classAreas.map((a) => <th key={a.id}>{a.name}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {classStudents.map((s) => (
                    <tr key={s.id}>
                      <td>{s.rollNo}</td>
                      <td>{s.name}</td>
                      {classAreas.map((a) => (
                        <td key={a.id}>
                          <select
                            className={styles.inputField}
                            style={{ minWidth: 150 }}
                            aria-label={`${s.name} ${a.name}`}
                            value={draft[s.id]?.[a.id] || ''}
                            onChange={(e) => grade(s.id, a.id, e.target.value)}
                          >
                            <option value="">-</option>
                            {GRADES.map((g) => <option key={g}>{g}</option>)}
                          </select>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <button className={styles.submitBtn} style={{ marginTop: 20 }} onClick={save}>Save Evaluation</button>
          </>
        )}
      </div>
    </div>
  );
}
