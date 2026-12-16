'use client';
import { useState } from 'react';
import { useToast } from '@/components/Toast/ToastProvider';
import { useStoredList, styles } from '@/components/ClassroomActivity/ClassroomActivity';

export default function EvaluationAreasPage() {
  const toast = useToast();
  const [areas, setAreas] = useStoredList('dps_eval_areas');
  const [form, setForm] = useState({ name: '', description: '' });

  const submit = (e) => {
    e.preventDefault();
    const name = form.name.trim();
    if (areas.some((a) => a.name.toLowerCase() === name.toLowerCase())) {
      toast.error(`"${name}" already exists.`);
      return;
    }
    setAreas((prev) => [...prev, { id: Date.now(), name, description: form.description.trim() }]);
    setForm({ name: '', description: '' });
    toast.success('Evaluation area added.');
  };

  const remove = (id) => {
    if (!window.confirm('Delete this evaluation area?')) return;
    setAreas((prev) => prev.filter((a) => a.id !== id));
  };

  return (
    <div className={styles.container}>
      <div className={styles.contentArea}>
        <form onSubmit={submit} className={styles.formContainer}>
          <div className={styles.grid}>
            <div className={styles.formGroup}>
              <label className={styles.label}>Area Name</label>
              <input
                className={styles.inputField}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="eg: Discipline"
                required
              />
            </div>
            <div className={styles.formGroup}>
              <label className={styles.label}>Description</label>
              <input
                className={styles.inputField}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="eg: Follows class rules"
              />
            </div>
          </div>
          <button type="submit" className={styles.submitBtn}>Add Area</button>
        </form>
      </div>

      <div className={styles.contentArea} style={{ marginTop: 24 }}>
        {areas.length === 0 ? (
          <p className={styles.emptyState}>No evaluation areas yet.</p>
        ) : (
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead><tr><th>S.N.</th><th>Area</th><th>Description</th><th>Action</th></tr></thead>
              <tbody>
                {areas.map((a, i) => (
                  <tr key={a.id}>
                    <td>{i + 1}</td>
                    <td>{a.name}</td>
                    <td>{a.description || '-'}</td>
                    <td><button className={styles.deleteBtn} onClick={() => remove(a.id)}>Delete</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
