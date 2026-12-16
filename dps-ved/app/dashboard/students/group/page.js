'use client';
import { useState } from 'react';
import { HiOutlineSearch, HiOutlinePlus, HiOutlinePencil, HiOutlineTrash, HiOutlineUsers } from 'react-icons/hi';
import styles from './group.module.css';

export default function StudentGroupPage() {
  const [searchTerm, setSearchTerm] = useState('');

  // Mock groups data
  const groups = [
    { id: 1, name: 'Science Club', description: 'Students interested in science and technology', members: 45, status: 'Active' },
    { id: 2, name: 'Sports Team (Football)', description: 'School football team members', members: 22, status: 'Active' },
    { id: 3, name: 'Debate Society', description: 'Inter-school debate participants', members: 15, status: 'Active' },
    { id: 4, name: 'Music Band', description: 'School band and choir', members: 30, status: 'Active' },
    { id: 5, name: 'Summer Camp 2026', description: 'Registered students for summer camp', members: 0, status: 'Inactive' },
  ];

  return (
    <div className={styles.groupPage}>
      <div className="page-header">
        <div>
          <h1>Student Groups</h1>
          <p>Manage extracurricular and academic student groups</p>
        </div>
        <div className="header-actions">
          <button className="btn btn-primary">
            <HiOutlinePlus size={18} /> Add New Group
          </button>
        </div>
      </div>

      <div className={styles.tableCard}>
        <div className={styles.cardHeader}>
          <h2 className={styles.cardTitle}>Groups List</h2>
          <div className={styles.searchBox}>
            <HiOutlineSearch size={18} />
            <input 
              type="text" 
              placeholder="Search groups..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className={styles.tableContainer}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>S.N.</th>
                <th>Group Details</th>
                <th>Members</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {groups.map((group, index) => (
                <tr key={group.id}>
                  <td>{index + 1}</td>
                  <td>
                    <div className={styles.groupName}>{group.name}</div>
                    <div className={styles.groupDesc}>{group.description}</div>
                  </td>
                  <td>
                    <span className={styles.memberCount}>
                      <HiOutlineUsers size={14} style={{ marginRight: '4px' }} />
                      {group.members}
                    </span>
                  </td>
                  <td>
                    <span className={`${styles.statusBadge} ${group.status === 'Active' ? styles.statusActive : styles.statusInactive}`}>
                      {group.status}
                    </span>
                  </td>
                  <td>
                    <div className={styles.actions}>
                      <button className={`${styles.actionBtn} ${styles.edit}`} title="Edit Group">
                        <HiOutlinePencil size={18} />
                      </button>
                      <button className={`${styles.actionBtn} ${styles.delete}`} title="Delete Group">
                        <HiOutlineTrash size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
