'use client';
import { useState } from 'react';
import { useToast } from '@/components/Toast/ToastProvider';
import { staffData, staffPositions } from '@/lib/mockData';
import { useStoredList, styles } from '@/components/ClassroomActivity/ClassroomActivity';

export default function StaffPositionPage() {
  const toast = useToast();
  const [tab, setTab] = useState('add');
  const [name, setName] = useState('');
  // Same list the Position dropdown on Staff Add/Edit uses.
  const [positions, setPositions] = useStoredList('dps_staff_positions', staffPositions);
  const [staff] = useStoredList('dps_staff', staffData);

  const submit = (e) => {
    e.preventDefault();
    const value = name.trim();
    if (positions.some((p) => p.toLowerCase() === value.toLowerCase())) {
      toast.error(`"${value}" already exists.`);
      return;
    }
    setPositions([...positions, value]);
    setName('');
    toast.success('Staff position added.');
    setTab('list');
  };

  const remove = (position) => {
    const inUse = staff.filter((s) => s.position === position).length;
    if (inUse) {
      toast.error(`${inUse} staff member(s) have the position "${position}". Change their position first.`);
      return;
    }
    if (!window.confirm(`Delete position "${position}"?`)) return;
    setPositions(positions.filter((p) => p !== position));
    toast.success('Staff position deleted.');
  };

  return (
    <div className={styles.container}>
      <div className={styles.tabsContainer}>
        <button className={`${styles.tab} ${tab === 'add' ? styles.activeTab : ''}`} onClick={() => setTab('add')}>Add Staff Position</button>
        <button className={`${styles.tab} ${tab === 'list' ? styles.activeTab : ''}`} onClick={() => setTab('list')}>Staff Position List</button>
      </div>
      <div className={styles.contentArea}>
        {tab === 'add' ? (
          <form onSubmit={submit} className={styles.formContainer}>
            <div className={styles.formGroup}>
              <label className={styles.label} htmlFor="position">
                Add Staff Position (this will get displayed in mobile app. eg: Director, Primary-level-teacher, etc)
              </label>
              <input id="position" className={styles.inputField} value={name} onChange={(e) => setName(e.target.value)} placeholder="Add level" required />
            </div>
            <button type="submit" className={styles.submitBtn}>Submit</button>
          </form>
        ) : (
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead><tr><th>S.N.</th><th>Position</th><th>Staff</th><th>Action</th></tr></thead>
              <tbody>
                {positions.map((p, i) => (
                  <tr key={p}>
                    <td>{i + 1}</td>
                    <td>{p}</td>
                    <td>{staff.filter((s) => s.position === p).length}</td>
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
