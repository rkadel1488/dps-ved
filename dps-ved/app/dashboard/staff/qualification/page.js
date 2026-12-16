'use client';
import { useState } from 'react';
import { useToast } from '@/components/Toast/ToastProvider';
import { useStoredList, styles } from '@/components/ClassroomActivity/ClassroomActivity';

// Level "Yes" = main qualification (eg: Bachelor's); "No" = sub-qualification under one (eg: B.Ed.).
export default function StaffQualificationPage() {
  const toast = useToast();
  const [tab, setTab] = useState('add');
  const [items, setItems] = useStoredList('dps_staff_qualifications');
  const [form, setForm] = useState({ name: '', level: true, parentId: '' });

  const levels = items.filter((q) => q.level);
  const subs = items.filter((q) => !q.level);
  const parentName = (id) => levels.find((q) => q.id === id)?.name || '-';

  const submit = (e) => {
    e.preventDefault();
    const name = form.name.trim();
    const siblings = form.level ? levels : subs.filter((q) => q.parentId === form.parentId);
    if (siblings.some((q) => q.name.toLowerCase() === name.toLowerCase())) {
      toast.error(`"${name}" already exists${form.level ? '' : ` under ${parentName(form.parentId)}`}.`);
      return;
    }
    const item = { id: Date.now(), name, level: form.level, parentId: form.level ? null : form.parentId };
    setItems([...items, item]);
    setForm({ name: '', level: form.level, parentId: form.parentId });
    toast.success(`${form.level ? 'Qualification' : 'Sub-qualification'} added.`);
    setTab(form.level ? 'levels' : 'subs');
  };

  const remove = (q) => {
    if (q.level && subs.some((s) => s.parentId === q.id)) {
      toast.error(`"${q.name}" has sub-qualifications. Delete those first.`);
      return;
    }
    if (!window.confirm(`Delete "${q.name}"?`)) return;
    setItems(items.filter((i) => i.id !== q.id));
    toast.success('Deleted.');
  };

  const tabBtn = (key, label) => (
    <button className={`${styles.tab} ${tab === key ? styles.activeTab : ''}`} onClick={() => setTab(key)}>{label}</button>
  );

  const table = (rows, withParent) => (rows.length === 0 ? (
    <p className={styles.emptyState}>Nothing added yet.</p>
  ) : (
    <div className={styles.tableWrap}>
      <table className={styles.table}>
        <thead><tr><th>S.N.</th><th>Name</th>{withParent && <th>Qualification</th>}{!withParent && <th>Sub-qualifications</th>}<th>Action</th></tr></thead>
        <tbody>
          {rows.map((q, i) => (
            <tr key={q.id}>
              <td>{i + 1}</td>
              <td>{q.name}</td>
              <td>{withParent ? parentName(q.parentId) : subs.filter((s) => s.parentId === q.id).length}</td>
              <td><button className={styles.deleteBtn} onClick={() => remove(q)}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  ));

  return (
    <div className={styles.container}>
      <div className={styles.tabsContainer}>
        {tabBtn('add', 'Staff Qualification')}
        {tabBtn('levels', 'Qualification List')}
        {tabBtn('subs', 'Sub-qualification List')}
      </div>
      <div className={styles.contentArea}>
        {tab === 'add' && (
          <form onSubmit={submit} className={styles.formContainer} style={{ maxWidth: 620 }}>
            <div className={styles.formGroup}>
              <label className={styles.label} htmlFor="q-name">Name</label>
              <input id="q-name" className={styles.inputField} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            </div>
            <div className={styles.formGroup} style={{ flexDirection: 'row', gap: 20, alignItems: 'center' }} role="radiogroup" aria-label="Level">
              <span className={styles.label} style={{ margin: 0 }}>Level</span>
              <label><input type="radio" name="level" checked={form.level} onChange={() => setForm({ ...form, level: true })} /> Yes</label>
              <label><input type="radio" name="level" checked={!form.level} onChange={() => setForm({ ...form, level: false })} /> No</label>
            </div>
            {!form.level && (
              <div className={styles.formGroup}>
                <label className={styles.label} htmlFor="q-parent">Parent Qualification</label>
                {levels.length === 0 ? (
                  <p className={styles.emptyState} style={{ margin: 0 }}>Add a qualification with Level &quot;Yes&quot; first.</p>
                ) : (
                  <select id="q-parent" className={styles.inputField} value={form.parentId} required
                    onChange={(e) => setForm({ ...form, parentId: Number(e.target.value) || '' })}>
                    <option value="">Select Qualification</option>
                    {levels.map((q) => <option key={q.id} value={q.id}>{q.name}</option>)}
                  </select>
                )}
              </div>
            )}
            <button type="submit" className={styles.submitBtn} disabled={!form.level && levels.length === 0}>Submit</button>
          </form>
        )}
        {tab === 'levels' && table(levels, false)}
        {tab === 'subs' && table(subs, true)}
      </div>
    </div>
  );
}
