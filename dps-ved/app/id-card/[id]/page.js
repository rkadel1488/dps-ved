'use client';
import { useStudents } from '@/lib/StudentContext';
import { useParams } from 'next/navigation';
import styles from './idcard.module.css';

export default function IDCard() {
  const { id } = useParams();
  const { students } = useStudents();
  
  const student = students.find((s) => String(s.id) === String(id));

  if (!student) {
    return (
      <div className={styles.container}>
        <div className={styles.notFound}>
          Student not found. (Note: Newly added students won't appear on a different device until backend sync is implemented.)
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.idCard}>
        <div className={styles.header}>
          <h2>Delhi Public School</h2>
          <p>Biratnagar, Nepal</p>
        </div>
        
        <div className={styles.body}>
          <div className={styles.photoContainer}>
            {student.photo || student.avatar ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img src={student.photo || student.avatar} alt={student.name} className={styles.photo} />
            ) : (
              <div className={styles.photoPlaceholder}>
                {student.name?.[0] || 'S'}
              </div>
            )}
          </div>
          
          <h3 className={styles.name}>{student.name}</h3>
          
          <div className={styles.details}>
            <div className={styles.detailRow}>
              <span className={styles.label}>ID Number:</span>
              <span className={styles.value}>{student.id}</span>
            </div>
            <div className={styles.detailRow}>
              <span className={styles.label}>Class:</span>
              <span className={styles.value}>{String(student.class || '').replace('Class ', '')} - {student.section}</span>
            </div>
            <div className={styles.detailRow}>
              <span className={styles.label}>Roll No:</span>
              <span className={styles.value}>{student.rollNo}</span>
            </div>
            <div className={styles.detailRow}>
              <span className={styles.label}>Contact:</span>
              <span className={styles.value}>{student.phone || 'N/A'}</span>
            </div>
          </div>
        </div>
        
        <div className={styles.footer}>
          <p>Student Identity Card</p>
        </div>
      </div>
    </div>
  );
}
