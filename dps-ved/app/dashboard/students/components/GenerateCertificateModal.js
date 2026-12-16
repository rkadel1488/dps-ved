import React, { useState } from 'react';
import styles from './GenerateResultModal.module.css';

export default function GenerateCertificateModal({ onClose }) {
  const [certificateType, setCertificateType] = useState('');
  const [issueDate, setIssueDate] = useState('');

  const handlePrint = () => {
    console.log({ certificateType, issueDate });
  };

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modalContainer} onClick={(e) => e.stopPropagation()} style={{ maxWidth: '500px' }}>
        <div className={styles.modalHeader}>
          <h2>Generate Certificate</h2>
          <button className={styles.closeBtn} onClick={onClose}>&times;</button>
        </div>
        <div className={styles.modalBody}>
          <div className={styles.formControls} style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '15px' }}>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <label style={{ marginBottom: '5px', fontSize: '14px' }}>Certificate Type</label>
              <select className={styles.selectInput} value={certificateType} onChange={(e) => setCertificateType(e.target.value)}>
                <option value="">Select Certificate</option>
                <option value="Character Certificate">Character Certificate</option>
                <option value="Transfer Certificate">Transfer Certificate</option>
              </select>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <label style={{ marginBottom: '5px', fontSize: '14px' }}>Issue Date</label>
              <input type="date" className={styles.selectInput} value={issueDate} onChange={(e) => setIssueDate(e.target.value)} />
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: '20px' }}>
            <button className={styles.showResultBtn} onClick={handlePrint} style={{ padding: '8px 24px' }}>
              Print
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
