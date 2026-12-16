'use client';
import { useState } from 'react';
import useSWR from 'swr';
import styles from './download.module.css';
import { useStudents } from '@/lib/StudentContext';
import { SectionOptions } from '@/components/ClassOptions/ClassOptions';
import { useToast } from '@/components/Toast/ToastProvider';
import { HiOutlineSearch } from 'react-icons/hi';

const fetcher = (url) => fetch(url).then((res) => res.json());

export default function DownloadReport() {
  const { classes } = useStudents();
  const { info } = useToast();

  // Filters State
  const [filterClass, setFilterClass] = useState('');
  const [filterSection, setFilterSection] = useState('');
  const [filterFormat, setFilterFormat] = useState('Format 1');
  const [filterYear, setFilterYear] = useState('');
  const [filterGender, setFilterGender] = useState('');
  const [filterBy, setFilterBy] = useState('');
  const [filterEnrollment, setFilterEnrollment] = useState('');
  
  const [groupWiseClass, setGroupWiseClass] = useState(false);
  const [disabledCheck, setDisabledCheck] = useState(false);
  const [resultDisabled, setResultDisabled] = useState(false);

  // Search State
  const [searchQuery, setSearchQuery] = useState('');

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 30;

  // SWR Server Fetch
  const queryParams = new URLSearchParams({
    page: currentPage,
    limit: pageSize,
    search: searchQuery,
    class: filterClass,
    section: filterSection,
  }).toString();

  const { data: serverData, isLoading } = useSWR(`/api/students?${queryParams}`, fetcher, {
    keepPreviousData: true,
  });

  const currentData = serverData?.data || [];
  const totalPages = serverData?.meta?.totalPages || 1;
  const totalRecords = serverData?.meta?.total || 0;
  const startIndex = (currentPage - 1) * pageSize;

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  const handleAction = (actionName) => {
    info(`${actionName} export coming soon!`);
  };

  // Helper for empty strings
  const fallback = (val) => val || '';

  const getPaginationGroup = () => {
    let startPage = Math.max(1, currentPage - 2);
    let endPage = Math.min(totalPages, currentPage + 2);
    
    if (currentPage <= 3) {
      endPage = Math.min(5, totalPages);
    }
    if (currentPage >= totalPages - 2) {
      startPage = Math.max(1, totalPages - 4);
    }

    return Array.from({ length: Math.max(0, endPage - startPage + 1) }, (_, i) => startPage + i);
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h2 className={styles.title}>Students List</h2>

        {/* Filters Top Row */}
        <div className={styles.filtersGrid}>
          <select className={styles.select} value={filterClass} onChange={e => { setFilterClass(e.target.value); setFilterSection(''); setCurrentPage(1); }}>
            <option value="">All Classes</option>
            {classes.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
          </select>
          
          <select className={styles.select} value={filterSection} onChange={e => { setFilterSection(e.target.value); setCurrentPage(1); }}>
            <option value="">All Section</option>
            <SectionOptions cls={filterClass} />
          </select>

          <select className={styles.select} value={filterFormat} onChange={e => setFilterFormat(e.target.value)}>
            <option value="Format 1">Format 1</option>
            <option value="Format 2">Format 2</option>
          </select>

          <select className={styles.select} value={filterYear} onChange={e => setFilterYear(e.target.value)}>
            <option value="">Select Year</option>
            <option value="2080">2080 BS</option>
            <option value="2081">2081 BS</option>
          </select>

          <select className={styles.select} value={filterGender} onChange={e => { setFilterGender(e.target.value); setCurrentPage(1); }}>
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>

          <select className={styles.select} value={filterBy} onChange={e => setFilterBy(e.target.value)}>
            <option value="">Filter By</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
          
          <label className={styles.checkboxGroup} style={{ marginLeft: 'auto' }}>
            <input type="checkbox" checked={groupWiseClass} onChange={e => setGroupWiseClass(e.target.checked)} />
            Group Wise Class
          </label>
        </div>

        {/* Filters Bottom Row */}
        <div className={styles.filtersGrid} style={{ marginBottom: '32px' }}>
          <label className={styles.checkboxGroup}>
            <input type="checkbox" checked={disabledCheck} onChange={e => setDisabledCheck(e.target.checked)} />
            Disabled
          </label>
          <label className={styles.checkboxGroup}>
            <input type="checkbox" checked={resultDisabled} onChange={e => setResultDisabled(e.target.checked)} />
            Result Disabled
          </label>
          <select className={styles.select} value={filterEnrollment} onChange={e => setFilterEnrollment(e.target.value)}>
            <option value="">Select Enrollment</option>
            <option value="New">New</option>
            <option value="Old">Old</option>
          </select>
        </div>

        {/* Action Bar */}
        <div className={styles.toolbar}>
          <div className={styles.actionButtons}>
            <button className={styles.btn} onClick={() => handleAction('Copy')}>Copy</button>
            <button className={styles.btn} onClick={() => handleAction('CSV')}>CSV</button>
            <button className={styles.btn} onClick={() => handleAction('Excel')}>Excel</button>
            <button className={styles.btn} onClick={() => handleAction('PDF')}>PDF</button>
          </div>
          
          <div className={styles.searchBox}>
            <HiOutlineSearch className={styles.searchIcon} />
            <input 
              type="text" 
              placeholder="Search..." 
              className={styles.searchInput}
              value={searchQuery}
              onChange={e => { setSearchQuery(e.target.value); setCurrentPage(1); }}
            />
          </div>
        </div>

        {/* Data Table */}
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>NAME</th>
                <th>USERNAME</th>
                <th>STUDENT PREVIOUS CODE</th>
                <th>DUMMY PASSWORD</th>
                <th>LOGGED-IN</th>
                <th>GENDER</th>
                <th>STUDENT ID</th>
                <th>TEAM</th>
                <th>BUS STOP</th>
                <th>BUS ROUTE</th>
                <th>CLASS</th>
                <th>SECTION</th>
                <th>ADDRESS</th>
                <th>DOB-AD</th>
                <th>DOB-BS</th>
                <th>PHONE</th>
                <th>FATHER'S NAME</th>
                <th>FATHER'S OCCUPATION</th>
                <th>FATHER'S CELL NO.</th>
                <th>FATHER'S OFFICE</th>
                <th>FATHER'S OFFICE NO.</th>
                <th>MOTHER'S NAME</th>
                <th>MOTHER'S OCCUPATION</th>
                <th>MOTHER'S CELL NO.</th>
                <th>MOTHER'S OFFICE</th>
                <th>MOTHER'S OFFICE NO.</th>
                <th>RELIGION</th>
                <th>ETHNICITY</th>
              </tr>
            </thead>
            <tbody>
              {currentData.length > 0 ? (
                currentData.map((s, i) => (
                  <tr key={i}>
                    <td>{s.name}</td>
                    <td>{s.id}</td>
                    <td>{fallback(s.previousCode)}</td>
                    <td>{Math.random().toString(36).slice(-6)}</td>
                    <td>No</td>
                    <td>{s.gender}</td>
                    <td>{s.id}</td>
                    <td>{fallback(s.team)}</td>
                    <td>{fallback(s.busStop)}</td>
                    <td>{fallback(s.busRoute)}</td>
                    <td>{s.class}</td>
                    <td>{s.section}</td>
                    <td>{fallback(s.address)}</td>
                    <td>{fallback(s.dob)}</td>
                    <td>{/* BS Date conversion can go here */}</td>
                    <td>{fallback(s.phone)}</td>
                    <td>{fallback(s.guardian)}</td>
                    <td>{fallback(s.fatherOccupation)}</td>
                    <td>{fallback(s.phone)}</td>
                    <td>{fallback(s.fatherOffice)}</td>
                    <td>{fallback(s.fatherOfficeNo)}</td>
                    <td>{fallback(s.motherName)}</td>
                    <td>{fallback(s.motherOccupation)}</td>
                    <td>{fallback(s.motherCell)}</td>
                    <td>{fallback(s.motherOffice)}</td>
                    <td>{fallback(s.motherOfficeNo)}</td>
                    <td>Hinduism</td>
                    <td>Chhetri</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="28" style={{ textAlign: 'center', padding: '20px' }}>No records found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className={styles.pagination}>
          <div>
            Showing {totalRecords === 0 ? 0 : startIndex + 1} to {Math.min(startIndex + pageSize, totalRecords)} of {totalRecords} entries
          </div>
          <div className={styles.pageControls}>
            <button 
              className={styles.pageBtn} 
              disabled={currentPage === 1}
              onClick={() => handlePageChange(currentPage - 1)}
            >
              Previous
            </button>
            {getPaginationGroup().map(page => (
              <button 
                key={page}
                className={`${styles.pageBtn} ${currentPage === page ? styles.active : ''}`}
                onClick={() => handlePageChange(page)}
              >
                {page}
              </button>
            ))}
            <button 
              className={styles.pageBtn} 
              disabled={currentPage === totalPages || totalPages === 0}
              onClick={() => handlePageChange(currentPage + 1)}
            >
              Next
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
