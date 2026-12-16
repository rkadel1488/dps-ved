'use client';
import { useState } from 'react';
import { useToast } from '@/components/Toast/ToastProvider';
import { useStoredList, styles } from '@/components/ClassroomActivity/ClassroomActivity';

/**
 * "Add X / X List" page for a plain list of names (Staff Position, User Type).
 * usage(name) returns how many records use the name; names in use can't be deleted.
 */
export default function NameListPage({ storageKey, initial = [], itemLabel, fieldLabel, placeholder, usage = () => 0, usageLabel }) {
  const toast = useToast();
  const [tab, setTab] = useState('add');
  const [name, setName] = useState('');
  const [items, setItems] = useStoredList(storageKey, initial);

  const submit = (e) => {
    e.preventDefault();
    const value = name.trim();
    if (items.some((p) => p.toLowerCase() === value.toLowerCase())) {
      toast.error(`"${value}" already exists.`);
      return;
    }
    setItems([...items, value]);
    setName('');
    toast.success(`${itemLabel} added.`);
    setTab('list');
  };

  const remove = (item) => {
    const used = usage(item);
    if (used) {
      toast.error(`"${item}" is used by ${used} ${usageLabel}. Change those first.`);
      return;
    }
    if (!window.confirm(`Delete ${itemLabel.toLowerCase()} "${item}"?`)) return;
    setItems(items.filter((p) => p !== item));
    toast.success(`${itemLabel} deleted.`);
  };

  return (
    <div className={styles.container}>
      <div className={styles.tabsContainer}>
        <button className={`${styles.tab} ${tab === 'add' ? styles.activeTab : ''}`} onClick={() => setTab('add')}>Add {itemLabel}</button>
        <button className={`${styles.tab} ${tab === 'list' ? styles.activeTab : ''}`} onClick={() => setTab('list')}>{itemLabel} List</button>
      </div>
      <div className={styles.contentArea}>
        {tab === 'add' ? (
          <form onSubmit={submit} className={styles.formContainer}>
            <div className={styles.formGroup}>
              <label className={styles.label} htmlFor="name-input">{fieldLabel}</label>
              <input id="name-input" className={styles.inputField} value={name} onChange={(e) => setName(e.target.value)} placeholder={placeholder} required />
            </div>
            <button type="submit" className={styles.submitBtn}>Submit</button>
          </form>
        ) : items.length === 0 ? (
          <p className={styles.emptyState}>No {itemLabel.toLowerCase()} added yet.</p>
        ) : (
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead><tr><th>S.N.</th><th>{itemLabel}</th>{usageLabel && <th>{usageLabel[0].toUpperCase() + usageLabel.slice(1)}</th>}<th>Action</th></tr></thead>
              <tbody>
                {items.map((p, i) => (
                  <tr key={p}>
                    <td>{i + 1}</td>
                    <td>{p}</td>
                    {usageLabel && <td>{usage(p)}</td>}
                    <td><button className={styles.deleteBtn} onClick={() => remove(p)}>Delete</button></td>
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
