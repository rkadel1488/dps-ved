import React, { useState } from 'react';
import styles from './GenerateResultModal.module.css';

export default function GenerateIDCardModal({ onClose }) {
  const [category, setCategory] = useState('');
  const [perPage, setPerPage] = useState('1');
  const [gapX, setGapX] = useState('0');
  const [gapY, setGapY] = useState('0');
  const [level, setLevel] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [format, setFormat] = useState('Single');
  const [orientation, setOrientation] = useState('Portrait');

  const handlePrint = () => {
    console.log({ category, perPage, gapX, gapY, level, expiryDate, format, orientation });
  };

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modalContainer} onClick={(e) => e.stopPropagation()} style={{ maxWidth: '800px' }}>
        <div className={styles.modalHeader}>
          <h2>Student ID Card</h2>
          <button className={styles.closeBtn} onClick={onClose}>&times;</button>
        </div>
        <div className={styles.modalBody}>
          <div className={styles.formControls} style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '15px' }}>
            
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <label style={{ marginBottom: '5px', fontSize: '14px' }}>Category</label>
              <select className={styles.selectInput} value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value="">Please select</option>
                <option value="id card">id card</option>
              </select>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <label style={{ marginBottom: '5px', fontSize: '14px' }}>Per Page</label>
              <select className={styles.selectInput} value={perPage} onChange={(e) => setPerPage(e.target.value)}>
                <option value="1">1</option>
                <option value="8">8</option>
                <option value="10">10</option>
              </select>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <label style={{ marginBottom: '5px', fontSize: '14px' }}>Card Gap X Axis (in mm)</label>
              <input type="number" className={styles.selectInput} value={gapX} onChange={(e) => setGapX(e.target.value)} />
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <label style={{ marginBottom: '5px', fontSize: '14px' }}>Card Gap Y Axis (in mm)</label>
              <input type="number" className={styles.selectInput} value={gapY} onChange={(e) => setGapY(e.target.value)} />
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <label style={{ marginBottom: '5px', fontSize: '14px' }}>Level</label>
              <input type="text" className={styles.selectInput} value={level} onChange={(e) => setLevel(e.target.value)} />
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <label style={{ marginBottom: '5px', fontSize: '14px' }}>Expiry Date</label>
              <input type="date" className={styles.selectInput} value={expiryDate} onChange={(e) => setExpiryDate(e.target.value)} />
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <label style={{ marginBottom: '5px', fontSize: '14px' }}>Format</label>
              <select className={styles.selectInput} value={format} onChange={(e) => setFormat(e.target.value)}>
                <option value="Single">Single</option>
                <option value="A4">A4</option>
              </select>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <label style={{ marginBottom: '5px', fontSize: '14px' }}>Orientation</label>
              <select className={styles.selectInput} value={orientation} onChange={(e) => setOrientation(e.target.value)}>
                <option value="Portrait">Portrait</option>
                <option value="Landscape">Landscape</option>
              </select>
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
