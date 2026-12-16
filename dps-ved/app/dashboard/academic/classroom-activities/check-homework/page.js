'use client';
import { useState } from 'react';
import { useStudents } from '@/lib/StudentContext';
import { useToast } from '@/components/Toast/ToastProvider';
import { useStoredList, styles } from '@/components/ClassroomActivity/ClassroomActivity';

const STATUSES = ['Done', 'Incomplete', 'Not Done'];

export default function CheckHomeworkPage() {
  const toast = useToast();
  const { students } = useStudents();
  const [homework] = useStoredList('dps_homework');
  const [checks, setChecks] = useStoredList('dps_homework_checks', {});
  const [hwId, setHwId] = useState('');
  const [draft, setDraft] = useState({});

  const hw = homework.find((h) => String(h.id) === hwId);
  const classStudents = hw
    ? students.filter((s) => s.class === hw.class && s.section === hw.section).sort((a, b) => a.rollNo - b.rollNo)
    : [];

  const pick = (id) => {
    setHwId(id);
    setDraft(checks[id] || {});
  };
  const set = (sid, key, val) => setDraft((d) => ({ ...d, [sid]: { ...d[sid], [key]: val } }));

  const save = () => {
    setChecks((c) => ({ ...c, [hwId]: draft }));
    toast.success('Homework check saved.');
  };

  const done = classStudents.filter((s) => draft[s.id]?.status === 'Done').length;

  return (
    <div className={styles.container}>
      <div className={styles.contentArea}>
        <div className={styles.filterRow}>
          <div className={styles.formGroup} style={{ flex: 1 }}>
            <label className={styles.label}>Select Homework</label>
            <select className={styles.inputField} value={hwId} onChange={(e) => pick(e.target.value)}>
              <option value="">Select Homework</option>
              {homework.map((h) => (
                <option key={h.id} value={h.id}>
                  {h.class}-{h.section} | {h.subject} | {h.title} (due {h.dueDate})
                </option>
              ))}
            </select>
          </div>
        </div>

        {homework.length === 0 && (
          <p className={styles.emptyState}>No homework yet. Add homework first from the Homework page.</p>
        )}
        {hw && classStudents.length === 0 && (
          <p className={styles.emptyState}>No students found in {hw.class} - {hw.section}.</p>
        )}
        {classStudents.length > 0 && (
          <>
            <p className={styles.label}>Done: {done} / {classStudents.length}</p>
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr><th>Roll</th><th>Student</th><th>Status</th><th>Remarks</th></tr>
                </thead>
                <tbody>
                  {classStudents.map((s) => (
                    <tr key={s.id}>
                      <td>{s.rollNo}</td>
                      <td>{s.name}</td>
                      <td>
                        <select
                          className={styles.inputField}
                          value={draft[s.id]?.status || ''}
                          onChange={(e) => set(s.id, 'status', e.target.value)}
                        >
                          <option value="">Not checked</option>
                          {STATUSES.map((st) => <option key={st}>{st}</option>)}
                        </select>
                      </td>
                      <td>
                        <input
                          className={styles.inputField}
                          value={draft[s.id]?.remarks || ''}
                          onChange={(e) => set(s.id, 'remarks', e.target.value)}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <button className={styles.submitBtn} style={{ marginTop: 20 }} onClick={save}>Save</button>
          </>
        )}
      </div>
    </div>
  );
}
