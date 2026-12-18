import React, { useState } from 'react';
import styles from './GenerateResultModal.module.css';
import ExamOptions from '@/components/ExamOptions/ExamOptions';

export default function GenerateResultModal({ onClose }) {
  const [useCustomTemplates, setUseCustomTemplates] = useState(true);
  const [term, setTerm] = useState('');
  const [year, setYear] = useState('');
  const [template, setTemplate] = useState('');

  const handleShowResult = () => {
    // Implement the logic to show or generate the result based on selections
    console.log({ useCustomTemplates, term, year, template });
  };

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modalContainer} onClick={(e) => e.stopPropagation()}>
        <div className={styles.modalHeader}>
          <h2>Generate Result</h2>
          <button className={styles.closeBtn} onClick={onClose}>
            &times;
          </button>
        </div>
        <div className={styles.modalBody}>
          <label className={styles.checkboxContainer}>
            <input 
              type="checkbox" 
              checked={useCustomTemplates} 
              onChange={(e) => setUseCustomTemplates(e.target.checked)} 
            />
            Use Custom Templates
          </label>
          <div className={styles.formControls}>
            <select 
              className={styles.selectInput}
              value={term}
              onChange={(e) => setTerm(e.target.value)}
            >
              <option value="">Select Exam</option>
              <ExamOptions />
            </select>
            <select 
              className={styles.selectInput}
              value={year}
              onChange={(e) => setYear(e.target.value)}
            >
              <option value="">Select Year</option>
              <option value="2023">2023</option>
              <option value="2024">2024</option>
              <option value="2025">2025</option>
            </select>
            <select 
              className={styles.selectInput}
              value={template}
              onChange={(e) => setTemplate(e.target.value)}
            >
              <option value="">Select Template</option>
              <option value="template1">Template 1</option>
              <option value="template2">Template 2</option>
            </select>
            <button className={styles.showResultBtn} onClick={handleShowResult}>
              Show Result
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
