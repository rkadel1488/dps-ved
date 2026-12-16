'use client';
import { useState } from 'react';
import styles from './update.module.css';
import { HiOutlineInformationCircle, HiOutlineCloudUpload } from 'react-icons/hi';

export default function UpdateStudentsPage() {
  const [activeStep, setActiveStep] = useState(1);

  return (
    <div className={styles.updatePage}>
      <h1 className={styles.header}>Advance Student Update</h1>

      <div className={styles.alertCard}>
        <div className={styles.alertIcon}>
          <HiOutlineInformationCircle size={24} />
        </div>
        <div className={styles.alertText}>
          <h4>Important Instructions</h4>
          <p>Please make sure to prefix the Student ID with your school code (e.g., <strong>DPS-</strong>) if you are updating fields using Student ID as the mapping column.</p>
        </div>
      </div>

      <div className={styles.mainCard}>
        <div className={styles.stepper}>
          <div className={`${styles.step} ${activeStep >= 1 ? styles.active : ''}`}>
            <div className={styles.stepNumber}>1</div>
            Upload File
          </div>
          <div className={styles.stepDivider}></div>
          <div className={`${styles.step} ${activeStep >= 2 ? styles.active : ''}`}>
            <div className={styles.stepNumber}>2</div>
            Map Columns
          </div>
          <div className={styles.stepDivider}></div>
          <div className={`${styles.step} ${activeStep >= 3 ? styles.active : ''}`}>
            <div className={styles.stepNumber}>3</div>
            Review & Update
          </div>
        </div>

        <div className={styles.content}>
          {activeStep === 1 && (
            <div className={styles.uploadSection}>
              <h3>Upload Excel File for Update</h3>
              <p>Upload a file containing the updated student information. Make sure it includes a unique identifier like Student ID or Email to map records correctly.</p>
              
              <div className={styles.dropzone}>
                <HiOutlineCloudUpload size={48} className={styles.uploadIcon} />
                <span className={styles.uploadText}>Select or drop file here to upload</span>
                <span className={styles.uploadSubtext}>Supported formats: .xls, .xlsx (Max size: 100MB)</span>
              </div>

              <div className={styles.actions}>
                <button className={styles.secondaryBtn}>Start Over</button>
                <button className={styles.primaryBtn} onClick={() => setActiveStep(2)}>Next: Map Columns</button>
              </div>
            </div>
          )}
          
          {activeStep === 2 && (
            <div className={styles.uploadSection}>
              <h3>Map Columns</h3>
              <p>Match your file&apos;s columns to the system fields.</p>
              <div className={styles.actions}>
                <button className={styles.secondaryBtn} onClick={() => setActiveStep(1)}>Back</button>
                <button className={styles.primaryBtn} onClick={() => setActiveStep(3)}>Next: Review</button>
              </div>
            </div>
          )}

          {activeStep === 3 && (
            <div className={styles.uploadSection}>
              <h3>Review & Update</h3>
              <p>Review the data changes before finalizing the update.</p>
              <div className={styles.actions}>
                <button className={styles.secondaryBtn} onClick={() => setActiveStep(2)}>Back</button>
                <button className={styles.primaryBtn} onClick={() => setActiveStep(1)}>Update Students</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
