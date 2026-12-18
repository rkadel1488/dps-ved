'use client';
import { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useStoredList } from '@/components/ClassroomActivity/ClassroomActivity';
import { useToast } from '@/components/Toast/ToastProvider';
import { staffData, staffPositions, staffDepartments } from '@/lib/mockData';
import styles from './page.module.css';
import {
  HiOutlineIdentification, HiOutlineUpload, HiOutlineBell,
  HiOutlineDocumentAdd, HiOutlineChatAlt2, HiOutlineEye,
  HiOutlineEyeOff, HiOutlineRefresh
} from 'react-icons/hi';

// Search params are empty while the page is prerendered, so read them inside Suspense (client-rendered).
export default function StaffManagementPage() {
  return <Suspense><StaffList /></Suspense>;
}

function StaffList() {
  const tab = useSearchParams().get('tab');
  const toast = useToast();
  const [staffList, setStaffList] = useStoredList('dps_staff', staffData);
  const [departments] = useStoredList('dps_staff_departments', staffDepartments);
  const [positions] = useStoredList('dps_staff_positions', staffPositions);
  const [activeTab, setActiveTab] = useState(tab === 'disabled' ? 'disabled' : 'active');

  const toggleStatus = (staff) => {
    const enable = staff.status !== 'Active';
    if (!window.confirm(`${enable ? 'Enable' : 'Disable'} ${staff.name}?`)) return;
    setStaffList((list) => list.map((s) => (s.id === staff.id ? { ...s, status: enable ? 'Active' : 'Disabled', disabledDate: enable ? '' : new Date().toISOString().slice(0, 10) } : s)));
    toast.success(`${staff.name} ${enable ? 'enabled' : 'disabled'}.`);
  };
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPosition, setSelectedPosition] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('');
  const [entriesLimit, setEntriesLimit] = useState('10');
  const [visiblePasswords, setVisiblePasswords] = useState({});

  const togglePasswordVisibility = (id) => {
    setVisiblePasswords(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // Filter Data
  let displayData = staffList.filter(staff => {
    // Basic Tab filter (assuming Active / Disabled logic)
    if (activeTab === 'active' && staff.status !== 'Active') return false;
    if (activeTab === 'disabled' && staff.status === 'Active') return false;

    // Search filter
    if (searchTerm && !staff.name.toLowerCase().includes(searchTerm.toLowerCase()) && 
        !staff.email.toLowerCase().includes(searchTerm.toLowerCase())) {
      return false;
    }

    // Dropdown filters
    if (selectedPosition && staff.position !== selectedPosition) return false;
    if (selectedDepartment && staff.department !== selectedDepartment) return false;

    return true;
  });

  return (
    <div className={styles.staffPage}>
      {/* Header and Tabs */}
      <div className={styles.pageHeader}>
        <div className={styles.tabs}>
          <button 
            className={`${styles.tab} ${activeTab === 'active' ? styles.active : ''}`}
            onClick={() => setActiveTab('active')}
          >
            Staff List
          </button>
          <button 
            className={`${styles.tab} ${activeTab === 'disabled' ? styles.active : ''}`}
            onClick={() => setActiveTab('disabled')}
          >
            Disabled List
          </button>
        </div>
        
        <div className={styles.actionButtons}>
          <button className={`${styles.btnAction} ${styles.btnBlue}`}>
            <HiOutlineIdentification size={18} /> ID Card
          </button>
          <button className={`${styles.btnAction} ${styles.btnGreen}`}>
            <HiOutlineUpload size={18} /> Upload Files
          </button>
          <button className={`${styles.btnAction} ${styles.btnGreen}`}>
            <HiOutlineBell size={18} /> Send Notification
          </button>
          <button className={`${styles.btnAction} ${styles.btnBlue}`}>
            <HiOutlineDocumentAdd size={18} /> Add Leave Note
          </button>
          <button className={`${styles.btnAction} ${styles.btnGreen}`}>
            <HiOutlineChatAlt2 size={18} /> Send SMS
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className={styles.filtersBar}>
        <div className={styles.filterGroup}>
          <select 
            className={styles.selectInput}
            value={selectedPosition}
            onChange={(e) => setSelectedPosition(e.target.value)}
          >
            <option value="">Filter by Position</option>
            {positions.map(pos => <option key={pos} value={pos}>{pos}</option>)}
          </select>

          <select 
            className={styles.selectInput}
            value={selectedDepartment}
            onChange={(e) => setSelectedDepartment(e.target.value)}
          >
            <option value="">Filter by Department</option>
            {departments.map(dep => <option key={dep} value={dep}>{dep}</option>)}
          </select>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Show</span>
            <select 
              className={styles.selectInput} 
              style={{ width: '70px' }}
              value={entriesLimit}
              onChange={(e) => setEntriesLimit(e.target.value)}
            >
              <option value="10">10</option>
              <option value="25">25</option>
              <option value="50">50</option>
              <option value="100">100</option>
            </select>
            <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>entries</span>
          </div>
        </div>

        <div>
          <input 
            type="text" 
            placeholder="Search" 
            className={styles.searchInput}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Data Table */}
      <div className={styles.tableContainer}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th><input type="checkbox" /></th>
              <th>Image</th>
              <th>Name</th>
              <th>Department</th>
              <th>Position</th>
              <th>Access Level</th>
              <th>Email/Username</th>
              <th>Dummy Password</th>
              <th>Phone No.</th>
              <th>Shown in app</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {displayData.length > 0 ? (
              displayData.map((staff) => (
                <tr key={staff.id}>
                  <td><input type="checkbox" /></td>
                  <td>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={staff.avatar} alt={staff.name} className={styles.avatar} />
                  </td>
                  <td style={{ fontWeight: 500 }}>{staff.name}</td>
                  <td>{staff.department}</td>
                  <td>{staff.position}</td>
                  <td>
                    {staff.accessLevel}
                    {staff.userType && <div style={{ fontSize: 12, color: '#6b7280' }}>{staff.userType}</div>}
                    {staff.accessLevel !== 'No Access' && (
                      <button style={{ marginLeft: 8, color: '#3b82f6', background: 'none', border: 'none', fontSize: 12, cursor: 'pointer', textDecoration: 'underline' }}>
                        Edit
                      </button>
                    )}
                  </td>
                  <td>{staff.email}</td>
                  <td>
                    <div className={styles.dummyPassword}>
                      <span className={styles.passwordText}>
                        {visiblePasswords[staff.id] ? staff.dummyPassword : '••••••••'}
                      </span>
                      <button 
                        className={styles.iconBtn} 
                        onClick={() => togglePasswordVisibility(staff.id)}
                      >
                        {visiblePasswords[staff.id] ? <HiOutlineEyeOff size={16}/> : <HiOutlineEye size={16}/>}
                      </button>
                      <button className={styles.iconBtn} title="Reset Password">
                        <HiOutlineRefresh size={16}/>
                      </button>
                    </div>
                  </td>
                  <td>{staff.phone}</td>
                  <td style={{ textAlign: 'center' }}>
                    <label className={styles.toggleSwitch}>
                      <input type="checkbox" checked={staff.isShownInApp} readOnly />
                      <span className={styles.slider}></span>
                    </label>
                  </td>
                  <td>
                    <div className={styles.rowActions}>
                      <button className={`${styles.btnTable} ${styles.btnRed}`} onClick={() => toggleStatus(staff)}>
                        {staff.status === 'Active' ? 'Disable' : 'Enable'}
                      </button>
                      <button className={`${styles.btnTable} ${styles.btnOrange}`}>Detail</button>
                      <Link className={`${styles.btnTable} ${styles.btnBlueTable}`} href={`/dashboard/staff/add?id=${staff.id}`}>Edit</Link>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="11" style={{ textAlign: 'center', padding: '32px' }}>
                  No data available in table
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
}
