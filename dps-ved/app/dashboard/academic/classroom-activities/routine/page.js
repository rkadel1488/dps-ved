'use client';
import { useState } from 'react';
import { useToast } from '@/components/Toast/ToastProvider';
import { subjects } from '@/lib/mockData';
import { useStoredList, ClassSectionFields, styles } from '@/components/ClassroomActivity/ClassroomActivity';

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const PERIODS = [1, 2, 3, 4, 5, 6, 7, 8];

export default function RoutinePage() {
  const toast = useToast();
  const [routines, setRoutines] = useStoredList('dps_routines', {});
  const [sel, setSel] = useState({});
  const [draft, setDraft] = useState({});
  const key = sel.class && sel.section ? `${sel.class}-${sel.section}` : '';

  const choose = (v) => {
    setSel(v);
    setDraft(v.class && v.section ? routines[`${v.class}-${v.section}`] || {} : {});
  };

  const save = () => {
    setRoutines((r) => ({ ...r, [key]: draft }));
    toast.success(`Routine saved for ${sel.class} - ${sel.section}.`);
  };

  return (
    <div className={styles.container}>
      <div className={styles.contentArea}>
        <div className={styles.filterRow}>
          <ClassSectionFields value={sel} onChange={choose} />
        </div>

        {!key ? (
          <p className={styles.emptyState}>Select a class and section to view or edit its routine.</p>
        ) : (
          <>
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr><th>Day</th>{PERIODS.map((p) => <th key={p}>Period {p}</th>)}</tr>
                </thead>
                <tbody>
                  {DAYS.map((d) => (
                    <tr key={d}>
                      <td><strong>{d}</strong></td>
                      {PERIODS.map((p) => (
                        <td key={p}>
                          <select
                            className={styles.inputField}
                            style={{ minWidth: 120 }}
                            value={draft[`${d}-${p}`] || ''}
                            onChange={(e) => setDraft({ ...draft, [`${d}-${p}`]: e.target.value })}
                          >
                            <option value="">-</option>
                            {subjects.map((s) => <option key={s}>{s}</option>)}
                          </select>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <button className={styles.submitBtn} style={{ marginTop: 20 }} onClick={save}>Save Routine</button>
          </>
        )}
      </div>
    </div>
  );
}
