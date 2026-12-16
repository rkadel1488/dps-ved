'use client';
import { useState } from 'react';
import styles from './settings.module.css';
import { useToast } from '@/components/Toast/ToastProvider';
import { sidebarMenuItems } from '@/lib/mockData';

// Initial dummy permissions data
const initialRoles = {
  Admin: sidebarMenuItems.map(item => item.id), // Admin has all by default
  Teacher: ['dashboard', 'students', 'attendance', 'homework', 'exams', 'classes'],
  Accountant: ['dashboard', 'fees', 'reports'],
  Receptionist: ['dashboard', 'students', 'attendance', 'notices', 'bus'],
};

const roleDescriptions = {
  Admin: 'Full access to all modules and configurations.',
  Teacher: 'Access to student management, academics, and attendance.',
  Accountant: 'Access to fee management, billing, and financial reports.',
  Receptionist: 'Access to front-desk tools, notices, and basic student info.',
};

export default function SettingsPage() {
  const { success } = useToast();
  const [activeTab, setActiveTab] = useState('permissions');
  const [activeRole, setActiveRole] = useState('Admin');
  
  // State to hold current permissions for all roles
  const [permissions, setPermissions] = useState(initialRoles);

  const handleToggle = (moduleId) => {
    setPermissions(prev => {
      const rolePerms = prev[activeRole] || [];
      const hasPerm = rolePerms.includes(moduleId);
      return {
        ...prev,
        [activeRole]: hasPerm 
          ? rolePerms.filter(id => id !== moduleId)
          : [...rolePerms, moduleId]
      };
    });
  };

  const handleSave = () => {
    success(`Permissions saved successfully for ${activeRole}!`);
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Settings</h1>
        <p className={styles.subtitle}>Manage application settings and user permissions</p>
      </div>

      <div className={styles.card}>
        <div className={styles.tabs}>
          <button 
            className={`${styles.tab} ${activeTab === 'general' ? styles.active : ''}`}
            onClick={() => setActiveTab('general')}
          >
            General Settings
          </button>
          <button 
            className={`${styles.tab} ${activeTab === 'permissions' ? styles.active : ''}`}
            onClick={() => setActiveTab('permissions')}
          >
            User Permissions
          </button>
          <button 
            className={`${styles.tab} ${activeTab === 'security' ? styles.active : ''}`}
            onClick={() => setActiveTab('security')}
          >
            Account Security
          </button>
        </div>

        {activeTab === 'permissions' && (
          <div className={styles.contentRow}>
            {/* Roles Sidebar */}
            <div className={styles.sidebar}>
              <h3 className={styles.sidebarTitle}>User Roles</h3>
              <div className={styles.roleList}>
                {Object.keys(roleDescriptions).map(role => (
                  <button 
                    key={role}
                    className={`${styles.roleBtn} ${activeRole === role ? styles.active : ''}`}
                    onClick={() => setActiveRole(role)}
                  >
                    {role}
                  </button>
                ))}
              </div>
            </div>

            {/* Permissions Main Content */}
            <div className={styles.mainContent}>
              <h2 className={styles.mainTitle}>{activeRole} Permissions</h2>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '24px', fontSize: '14px' }}>
                {roleDescriptions[activeRole]}
              </p>

              <div className={styles.permissionGrid}>
                {sidebarMenuItems.map(module => {
                  const isGranted = (permissions[activeRole] || []).includes(module.id);
                  return (
                    <div key={module.id} className={styles.permissionCard}>
                      <div className={styles.permissionInfo}>
                        <h4>{module.label}</h4>
                        <p>Allow access to {module.label.toLowerCase()}</p>
                      </div>
                      <label className={styles.switch}>
                        <input 
                          type="checkbox" 
                          checked={isGranted} 
                          onChange={() => handleToggle(module.id)} 
                        />
                        <span className={styles.slider}></span>
                      </label>
                    </div>
                  );
                })}
              </div>

              <button className={styles.saveBtn} onClick={handleSave}>
                Save Changes
              </button>
            </div>
          </div>
        )}

        {activeTab === 'general' && (
          <div style={{ padding: '40px 0', textAlign: 'center', color: 'var(--text-secondary)' }}>
            General school settings (Name, Logo, Academic Year) will be configured here.
          </div>
        )}

        {activeTab === 'security' && (
          <div className={styles.contentRow}>
            <div className={styles.mainContent} style={{ maxWidth: '500px', margin: '0 auto' }}>
              <h2 className={styles.mainTitle}>Change Password</h2>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '24px', fontSize: '14px' }}>
                Update your account password to maintain security.
              </p>

              <form onSubmit={(e) => { e.preventDefault(); success('Password changed successfully!'); e.target.reset(); }}>
                <div style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>Current Password</label>
                  <input type="password" required style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid var(--border-color)' }} />
                </div>
                <div style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>New Password</label>
                  <input type="password" required minLength={8} style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid var(--border-color)' }} />
                </div>
                <div style={{ marginBottom: '24px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>Confirm New Password</label>
                  <input type="password" required minLength={8} style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid var(--border-color)' }} />
                </div>
                <button type="submit" className={styles.saveBtn} style={{ width: '100%' }}>
                  Update Password
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
