'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useToast } from '@/components/Toast/ToastProvider';
import { useStoredList, ClassSectionFields, styles } from '@/components/ClassroomActivity/ClassroomActivity';

export default function AssignEvaluationAreasPage() {
  const toast = useToast();
  const [areas] = useStoredList('dps_eval_areas');
  const [assigned, setAssigned] = useStoredList('dps_eval_assigned', {});
  const [sel, setSel] = useState({});
  const [picked, setPicked] = useState([]);
  const key = sel.class && sel.section ? `${sel.class}-${sel.section}` : '';

  const choose = (v) => {
    setSel(v);
    setPicked(v.class && v.section ? assigned[`${v.class}-${v.section}`] || [] : []);
  };
  const toggle = (id) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  const save = () => {
    setAssigned((a) => ({ ...a, [key]: picked }));
    toast.success(`${picked.length} area(s) assigned to ${sel.class} - ${sel.section}.`);
  };

  if (areas.length === 0) {
    return (
      <div className={styles.contentArea}>
        <p className={styles.emptyState}>
          No evaluation areas yet. <Link href="/dashboard/academic/class-evaluation/areas">Add evaluation areas</Link> first.
        </p>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.contentArea}>
        <div className={styles.filterRow}>
          <ClassSectionFields value={sel} onChange={choose} />
        </div>
        {!key ? (
          <p className={styles.emptyState}>Select a class and section.</p>
        ) : (
          <>
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>
                      <input
                        type="checkbox"
                        aria-label="Select all areas"
                        checked={picked.length === areas.length}
                        onChange={(e) => setPicked(e.target.checked ? areas.map((a) => a.id) : [])}
                      />
                    </th>
                    <th>Area</th><th>Description</th>
                  </tr>
                </thead>
                <tbody>
                  {areas.map((a) => (
                    <tr key={a.id}>
                      <td>
                        <input
                          type="checkbox"
                          aria-label={a.name}
                          checked={picked.includes(a.id)}
                          onChange={() => toggle(a.id)}
                        />
                      </td>
                      <td>{a.name}</td>
                      <td>{a.description || '-'}</td>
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
