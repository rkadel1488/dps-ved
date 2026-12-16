'use client';

import { HiX } from 'react-icons/hi';
import { QRCodeSVG } from 'qrcode.react';
import styles from './StudentDetailsModal.module.css';

export default function StudentDetailsModal({ student, onClose }) {
  if (!student) return null;

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalContainer}>
        <div className={styles.modalHeader}>
          <h2>Detail</h2>
          <button className={styles.closeBtn} onClick={onClose}>
            <HiX size={20} />
          </button>
        </div>

        <div className={styles.modalBody}>
          {/* Sidebar */}
          <div className={styles.sidebar}>
            <div className={styles.profileSection}>
              {student.photo || student.avatar ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img src={student.photo || student.avatar} alt={student.name} className={styles.avatarLargeImage} />
              ) : (
                <div className={styles.avatarLarge}>{student.name?.[0]}</div>
              )}
              <div className={styles.qrCodeWrapper}>
                <QRCodeSVG 
                  value={`${typeof window !== 'undefined' ? window.location.origin : ''}/id-card/${student.id}`} 
                  size={80} 
                  level="L" 
                  includeMargin={false}
                />
              </div>
            </div>
            
            <h3 className={styles.studentNameLarge}>{student.name}</h3>
            <p className={styles.studentIdText}>{student.id}</p>
            <p className={styles.classText}>{String(student.class || '').replace('Class ', '')} - {student.section}</p>
            <p className={styles.rollText}>Roll no: {student.rollNo} <span className={styles.dayBoarderBadge}>Day Boarder</span></p>

            <div className={styles.statusTags}>
              <span className={`${styles.statusTag} ${student.isEnabled !== false ? styles.activeTag : styles.inactiveTag}`}>
                {student.isEnabled !== false ? 'Enabled' : 'Disabled'}
              </span>
              <span className={`${styles.statusTag} ${student.isResultEnabled !== false ? styles.activeTag : styles.inactiveTag}`}>
                {student.isResultEnabled !== false ? 'Result Enabled' : 'Result Disabled'}
              </span>
            </div>

            <div className={styles.barcodePlaceholder}>||||||||||||||||||||||||||||||||||</div>
            <p className={styles.lastUpdated}>Last Updated 2023-09-13 05:59 PM</p>

            <div className={styles.menuSection}>
              <h4>PROFILE & RECORDS</h4>
              <ul>
                <li className={styles.activeMenu}>Personal Information</li>
                <li>Documents</li>
                <li>Previous Year Information</li>
                <li>Records</li>
              </ul>
              
              <h4>ACADEMICS & RESOURCES</h4>
              <ul>
                <li>Homework</li>
                <li>Assignments</li>
                <li>Attendance</li>
                <li>Library</li>
                <li>Merits</li>
              </ul>
            </div>
          </div>

          {/* Main Content */}
          <div className={styles.mainContent}>
            <div className={styles.card}>
              <h4 className={styles.cardTitle}>Basic Details</h4>
              <div className={styles.grid4}>
                <div>
                  <p className={styles.label}>Full Name</p>
                  <p className={styles.value}>{student.name}</p>
                </div>
                <div>
                  <p className={styles.label}>नाम (देवनागरीमा)</p>
                  <p className={styles.value}>-</p>
                </div>
                <div>
                  <p className={styles.label}>Gender</p>
                  <p className={styles.value}>{student.gender}</p>
                </div>
                <div>
                  <p className={styles.label}>Date of birth (BS)</p>
                  <p className={styles.value}>-</p>
                </div>
                <div>
                  <p className={styles.label}>Date of birth (AD)</p>
                  <p className={styles.value}>{student.dob || '-'}</p>
                </div>
                <div>
                  <p className={styles.label}>Phone</p>
                  <p className={styles.value}>{student.phone}</p>
                </div>
                <div>
                  <p className={styles.label}>SMS Mobile No.</p>
                  <p className={styles.value}>-</p>
                </div>
                <div>
                  <p className={styles.label}>Email</p>
                  <p className={styles.value}>{student.email || '-'}</p>
                </div>
              </div>
            </div>

            <div className={styles.grid3}>
              <div className={styles.card}>
                <h4 className={styles.cardTitle}>Academic Information</h4>
                <div className={styles.grid2List}>
                  <p className={styles.label}>Program</p><p className={styles.value}>-</p>
                  <p className={styles.label}>Class</p><p className={styles.value}>{String(student.class || '').replace('Class ', '')}</p>
                  <p className={styles.label}>Section</p><p className={styles.value}>{student.section}</p>
                  <p className={styles.label}>Team</p><p className={styles.value}>-</p>
                  <p className={styles.label}>Coaching</p><p className={styles.value}>1</p>
                  <p className={styles.label}>Scholarship</p><p className={styles.value}>-</p>
                  <p className={styles.label}>Enrollment</p><p className={styles.value}>Day Scholar</p>
                  <p className={styles.label}>Groups</p><p className={styles.value}>-</p>
                </div>
              </div>
              
              <div className={styles.card}>
                <h4 className={styles.cardTitle}>Identifiers</h4>
                <div className={styles.grid2List}>
                  <p className={styles.label}>Student ID</p><p className={styles.value}>{student.id}</p>
                  <p className={styles.label}>Previous Code</p><p className={styles.value}>-</p>
                  <p className={styles.label}>Result Symbol No</p><p className={styles.value}>-</p>
                  <p className={styles.label}>Class Roll No</p><p className={styles.value}>{student.rollNo}</p>
                  <p className={styles.label}>IEMIS Number</p><p className={styles.value}>-</p>
                  <p className={styles.label}>Citizenship</p><p className={styles.value}>-</p>
                  <p className={styles.label}>Passport No.</p><p className={styles.value}>-</p>
                </div>
              </div>

              <div className={styles.card}>
                <h4 className={styles.cardTitle}>Address</h4>
                <div className={styles.subCard}>
                  <h5 className={styles.subCardTitle}>Permanent Address</h5>
                  <div className={styles.grid2List}>
                    <p className={styles.label}>Address</p><p className={styles.value}>-</p>
                    <p className={styles.label}>Province</p><p className={styles.value}>-</p>
                    <p className={styles.label}>District</p><p className={styles.value}>-</p>
                  </div>
                </div>
                <div className={styles.subCard}>
                  <h5 className={styles.subCardTitle}>Temporary Address</h5>
                  <div className={styles.grid2List}>
                    <p className={styles.label}>Address</p><p className={styles.value}>-</p>
                    <p className={styles.label}>Province</p><p className={styles.value}>-</p>
                    <p className={styles.label}>District</p><p className={styles.value}>-</p>
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.grid3}>
              <div className={styles.card}>
                <h4 className={styles.cardTitle}>ADMISSION & TIMELINE</h4>
                <div className={styles.grid2List}>
                  <p className={styles.label}>Academic Session</p><p className={styles.value}>2082</p>
                  <p className={styles.label}>Admitted Date</p><p className={styles.value}>-</p>
                  <p className={styles.label}>Admitted Year</p><p className={styles.value}>-</p>
                  <p className={styles.label}>Joined Date</p><p className={styles.value}>-</p>
                  <p className={styles.label}>Graduated Date</p><p className={styles.value}>-</p>
                </div>
              </div>

              <div className={styles.card}>
                <h4 className={styles.cardTitle}>Father's Info</h4>
                <div className={styles.grid2List}>
                  <p className={styles.label}>Name</p><p className={styles.value}>-</p>
                  <p className={styles.label}>Occupation</p><p className={styles.value}>-</p>
                  <p className={styles.label}>Cell No.</p><p className={styles.value}>-</p>
                  <p className={styles.label}>Email</p><p className={styles.value}>-</p>
                  <p className={styles.label}>Office</p><p className={styles.value}>-</p>
                </div>
              </div>

              <div className={styles.card}>
                <h4 className={styles.cardTitle}>Mother's Info</h4>
                <div className={styles.grid2List}>
                  <p className={styles.label}>Name</p><p className={styles.value}>-</p>
                  <p className={styles.label}>Occupation</p><p className={styles.value}>-</p>
                  <p className={styles.label}>Cell No.</p><p className={styles.value}>-</p>
                  <p className={styles.label}>Email</p><p className={styles.value}>-</p>
                  <p className={styles.label}>Office</p><p className={styles.value}>-</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
