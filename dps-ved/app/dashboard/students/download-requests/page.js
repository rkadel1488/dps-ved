'use client';
import { HiOutlineDownload, HiOutlineRefresh } from 'react-icons/hi';
import styles from './download-requests.module.css';

export default function DownloadRequestsPage() {
  // Mock requests data
  const requests = [
    { id: 1, file: 'student_list_class10.xlsx', type: 'Excel Export', requestedAt: '2026-09-23 10:15 AM', status: 'Completed' },
    { id: 2, file: 'admit_cards_term1.zip', type: 'PDF Archive', requestedAt: '2026-09-23 11:30 AM', status: 'Processing' },
    { id: 3, file: 'fee_defaulters.csv', type: 'CSV Export', requestedAt: '2026-09-22 04:45 PM', status: 'Completed' },
  ];

  return (
    <div className={styles.downloadRequestsPage}>
      <div className="page-header">
        <div>
          <h1>Download Requests</h1>
          <p>Track and download your requested bulk exports and archives</p>
        </div>
        <div className="header-actions">
          <button className="btn btn-secondary">
            <HiOutlineRefresh size={18} /> Refresh
          </button>
        </div>
      </div>

      <div className={styles.tableCard}>
        <div className={styles.cardHeader}>
          <h2 className={styles.cardTitle}>Recent Requests</h2>
        </div>

        <div className={styles.tableContainer}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>S.N.</th>
                <th>File Name</th>
                <th>Type</th>
                <th>Requested At</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {requests.map((req, index) => (
                <tr key={req.id}>
                  <td>{index + 1}</td>
                  <td>
                    <div className={styles.groupName}>{req.file}</div>
                  </td>
                  <td>{req.type}</td>
                  <td>{req.requestedAt}</td>
                  <td>
                    <span className={`${styles.statusBadge} ${req.status === 'Completed' ? styles.statusActive : styles.statusInactive}`}>
                      {req.status}
                    </span>
                  </td>
                  <td>
                    <div className={styles.actions}>
                      <button 
                        className={styles.actionBtn} 
                        title="Download File"
                        disabled={req.status !== 'Completed'}
                        style={{ opacity: req.status === 'Completed' ? 1 : 0.5 }}
                      >
                        <HiOutlineDownload size={18} />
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
