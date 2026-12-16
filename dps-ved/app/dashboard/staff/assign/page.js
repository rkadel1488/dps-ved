'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useToast } from '@/components/Toast/ToastProvider';
import { staffData } from '@/lib/mockData';
import { useStoredList, styles } from '@/components/ClassroomActivity/ClassroomActivity';

export default function AssignUserTypePage() {
  const toast = useToast();
  const [staff, setStaff] = useStoredList('dps_staff', staffData);
  const [userTypes] = useStoredList('dps_user_types');
  const [userId, setUserId] = useState('');
  const [userType, setUserType] = useState('');

  const active = staff.filter((s) => s.status === 'Active');
  const user = staff.find((s) => s.id === userId);

  const pickUser = (id) => {
    setUserId(id);
    setUserType(staff.find((s) => s.id === id)?.userType || '');
  };

  const submit = (e) => {
    e.preventDefault();
    setStaff((list) => list.map((s) => (s.id === userId ? { ...s, userType } : s)));
    toast.success(`${user.name} is now "${userType}".`);
  };

  return (
    <div className={styles.container}>
      <div className={styles.tabsContainer}>
        <button className={`${styles.tab} ${styles.activeTab}`}>Assign User Type</button>
      </div>
      <div className={styles.contentArea}>
        {userTypes.length === 0 ? (
          <p className={styles.emptyState}>
            No user types yet. <Link href="/dashboard/staff/usertype">Add a user type</Link> first.
          </p>
        ) : (
          <form onSubmit={submit} className={styles.formContainer} style={{ maxWidth: 620 }}>
            <div className={styles.formGroup}>
              <label className={styles.label} htmlFor="a-user">User</label>
              <select id="a-user" className={styles.inputField} value={userId} onChange={(e) => pickUser(e.target.value)} required>
                <option value="">Select User</option>
                {active.map((s) => <option key={s.id} value={s.id}>{s.name} ({s.position})</option>)}
              </select>
              {user && (
                <small style={{ marginTop: 6, color: '#6b7280' }}>
                  Current user type: {user.userType || 'none'}
                </small>
              )}
            </div>
            <div className={styles.formGroup}>
              <label className={styles.label} htmlFor="a-type">User Type</label>
              <select id="a-type" className={styles.inputField} value={userType} onChange={(e) => setUserType(e.target.value)} required>
                <option value="">Select User Type</option>
                {userTypes.map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
            <button type="submit" className={styles.submitBtn}>Submit</button>
          </form>
        )}
      </div>
    </div>
  );
}
