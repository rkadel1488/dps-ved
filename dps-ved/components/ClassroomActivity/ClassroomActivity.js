'use client';
import { useEffect, useState } from 'react';
import { useStudents } from '@/lib/StudentContext';
import { useToast } from '@/components/Toast/ToastProvider';
import { subjects } from '@/lib/mockData';
import styles from './ClassroomActivity.module.css';

export { styles };

// shortcut: saved in this browser's localStorage only, move to Firestore once Firebase is connected.
// Reading localStorage during render is safe: the dashboard layout renders nothing on the server.
export function useStoredList(key, initial = []) {
  const [items, setItems] = useState(() => {
    try {
      const saved = typeof window !== 'undefined' && localStorage.getItem(key);
      return saved ? JSON.parse(saved) : initial;
    } catch {
      return initial; // corrupt entry: start fresh rather than crash the page
    }
  });
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(items));
  }, [key, items]);
  return [items, setItems];
}

export function ClassSectionFields({ value, onChange, required = true }) {
  const { classes } = useStudents();
  const sections = classes.find((c) => c.name === value.class)?.sections || [];
  return (
    <>
      <div className={styles.formGroup}>
        <label className={styles.label}>Class</label>
        <select
          className={styles.inputField}
          value={value.class || ''}
          onChange={(e) => onChange({ ...value, class: e.target.value, section: '' })}
          required={required}
        >
          <option value="">Select Class</option>
          {classes.map((c) => <option key={c.id} value={c.name}>{c.name}</option>)}
        </select>
      </div>
      <div className={styles.formGroup}>
        <label className={styles.label}>Section</label>
        <select
          className={styles.inputField}
          value={value.section || ''}
          onChange={(e) => onChange({ ...value, section: e.target.value })}
          disabled={!value.class}
          required={required}
        >
          <option value="">Select Section</option>
          {sections.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>
    </>
  );
}

function Field({ field, value, onChange }) {
  const common = {
    className: styles.inputField,
    value: value ?? '',
    onChange: (e) => onChange(e.target.value),
    required: field.required,
    placeholder: field.placeholder,
  };
  if (field.type === 'textarea') return <textarea rows={4} {...common} />;
  if (field.type === 'subject' || field.type === 'select') {
    const options = field.type === 'subject' ? subjects : field.options;
    return (
      <select {...common}>
        <option value="">Select {field.label}</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    );
  }
  return <input type={field.type || 'text'} {...common} />;
}

const today = () => new Date().toISOString().slice(0, 10);

/**
 * Add/List page used by Assignment, Homework, Reading Materials and Daily Report.
 * fields: [{ name, label, type, required, placeholder, options, full }]; class + section always come first.
 */
export default function ClassroomActivity({ storageKey, itemLabel, fields, columns }) {
  const toast = useToast();
  const [tab, setTab] = useState('add');
  const [items, setItems] = useStoredList(storageKey);
  const blank = () => Object.fromEntries(fields.filter((f) => f.type === 'date').map((f) => [f.name, today()]));
  const [form, setForm] = useState(blank);

  const handleSubmit = (e) => {
    e.preventDefault();
    const due = form.dueDate, assigned = form.assignedDate;
    if (due && assigned && due < assigned) {
      toast.error('Due date cannot be before the assigned date.');
      return;
    }
    setItems((prev) => [{ id: Date.now(), ...form }, ...prev]);
    setForm(blank());
    toast.success(`${itemLabel} added.`);
    setTab('list');
  };

  const remove = (id) => {
    if (!window.confirm(`Delete this ${itemLabel.toLowerCase()}?`)) return;
    setItems((prev) => prev.filter((i) => i.id !== id));
    toast.success(`${itemLabel} deleted.`);
  };

  return (
    <div className={styles.container}>
      <div className={styles.tabsContainer}>
        <button className={`${styles.tab} ${tab === 'add' ? styles.activeTab : ''}`} onClick={() => setTab('add')}>
          Add {itemLabel}
        </button>
        <button className={`${styles.tab} ${tab === 'list' ? styles.activeTab : ''}`} onClick={() => setTab('list')}>
          {itemLabel} List ({items.length})
        </button>
      </div>

      <div className={styles.contentArea}>
        {tab === 'add' ? (
          <form onSubmit={handleSubmit} className={styles.formContainer}>
            <div className={styles.grid}>
              <ClassSectionFields value={form} onChange={setForm} />
              {fields.map((f) => (
                <div key={f.name} className={`${styles.formGroup} ${f.full || f.type === 'textarea' ? styles.full : ''}`}>
                  <label className={styles.label}>{f.label}</label>
                  <Field field={f} value={form[f.name]} onChange={(v) => setForm({ ...form, [f.name]: v })} />
                </div>
              ))}
            </div>
            <button type="submit" className={styles.submitBtn}>Submit</button>
          </form>
        ) : items.length === 0 ? (
          <div className={styles.listContainer}>
            <p className={styles.emptyState}>No {itemLabel.toLowerCase()} added yet.</p>
          </div>
        ) : (
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>S.N.</th>
                  <th>Class</th>
                  {columns.map((c) => <th key={c}>{fields.find((f) => f.name === c)?.label}</th>)}
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item, i) => (
                  <tr key={item.id}>
                    <td>{i + 1}</td>
                    <td>{item.class} - {item.section}</td>
                    {columns.map((c) => (
                      <td key={c}>
                        {fields.find((f) => f.name === c)?.type === 'url' && item[c]
                          ? <a href={item[c]} target="_blank" rel="noopener noreferrer">Open</a>
                          : item[c] || '-'}
                      </td>
                    ))}
                    <td><button className={styles.deleteBtn} onClick={() => remove(item.id)}>Delete</button></td>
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
