'use client';
import { useStudents } from '@/lib/StudentContext';
import { useToast } from '@/components/Toast/ToastProvider';
import { staffData } from '@/lib/mockData';
import { useStoredList, styles } from '@/components/ClassroomActivity/ClassroomActivity';

// Stored as { "Class|Section": [staffId, ...] }; a class can have more than one class teacher.
export default function ClassTeacherPage() {
  const { classes } = useStudents();
  const toast = useToast();
  const [staff] = useStoredList('dps_staff', staffData);
  const [assigned, setAssigned] = useStoredList('dps_class_teachers', {});

  const teachers = staff.filter((s) => s.status === 'Active' && s.staffType !== 'Non-Teaching');
  const nameOf = (id) => staff.find((s) => s.id === id)?.name || id;
  const rows = classes.flatMap((c) => c.sections.map((sec) => ({ cls: c.name, sec, key: `${c.name}|${sec}` })));

  const add = (row, id) => {
    if (!id) return;
    setAssigned({ ...assigned, [row.key]: [...(assigned[row.key] || []), id] });
    toast.success(`${nameOf(id)} is now class teacher of ${row.cls}, ${row.sec}.`);
  };
  const remove = (row, id) => {
    if (!window.confirm(`Remove ${nameOf(id)} as class teacher of ${row.cls}, ${row.sec}?`)) return;
    setAssigned({ ...assigned, [row.key]: assigned[row.key].filter((t) => t !== id) });
  };

  return (
    <div className={styles.container}>
      <div className={styles.tabsContainer}>
        <button className={`${styles.tab} ${styles.activeTab}`}>Class Teacher</button>
      </div>
      <div className={styles.contentArea}>
        <div className={styles.tableWrap} style={{ maxHeight: 640, overflowY: 'auto' }}>
          <table className={styles.table}>
            <thead><tr><th>SN</th><th>Class/Section</th><th>Teachers</th><th>Add Teacher</th></tr></thead>
            <tbody>
              {rows.map((row, i) => {
                const ids = assigned[row.key] || [];
                return (
                  <tr key={row.key}>
                    <td>{i + 1}</td>
                    <td>{row.cls}, {row.sec}</td>
                    <td>
                      {ids.map((id) => (
                        <span key={id} style={{ display: 'inline-flex', alignItems: 'center', gap: 4, margin: '2px 6px 2px 0', padding: '2px 8px', background: '#eff6ff', borderRadius: 12, fontSize: 13 }}>
                          {nameOf(id)}
                          <button type="button" aria-label={`Remove ${nameOf(id)} from ${row.cls}, ${row.sec}`} onClick={() => remove(row, id)}
                            style={{ border: 'none', background: 'none', color: '#dc2626', cursor: 'pointer', padding: 0 }}>×</button>
                        </span>
                      ))}
                    </td>
                    <td>
                      <select className={styles.inputField} aria-label={`Add teacher to ${row.cls}, ${row.sec}`} value=""
                        onChange={(e) => add(row, e.target.value)}>
                        <option value="">Select Teacher</option>
                        {teachers.filter((t) => !ids.includes(t.id)).map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
                      </select>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
