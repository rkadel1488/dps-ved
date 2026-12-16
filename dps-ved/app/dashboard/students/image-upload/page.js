'use client';
import { useState } from 'react';
import { HiOutlineUpload, HiOutlineCheck } from 'react-icons/hi';
import styles from './image-upload.module.css';

export default function StudentImageBulkUploadPage() {
  const [selectedClass, setSelectedClass] = useState('All');
  const [selectedSection, setSelectedSection] = useState('All');
  const [uploadType, setUploadType] = useState('Student Photos');

  return (
    <div className={styles.imageUploadPage}>
      <div className="page-header">
        <div>
          <h1>Student Image Bulk Upload</h1>
          <p>Upload student, father, mother, or guardian photos in bulk</p>
        </div>
      </div>

      <div className={styles.instructionNote}>
        <strong>Note:</strong> Specific Class is required if you are uploading images by student&apos;s name otherwise select class All & section All.
      </div>

      <div className={styles.filterCard}>
        <div className={styles.filterGroup}>
          <label>Class</label>
          <select 
            className={styles.filterSelect}
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
          >
            <option value="All">All</option>
            <option value="1">Class 1</option>
            <option value="2">Class 2</option>
            <option value="3">Class 3</option>
          </select>
        </div>

        <div className={styles.filterGroup}>
          <label>Section</label>
          <select 
            className={styles.filterSelect}
            value={selectedSection}
            onChange={(e) => setSelectedSection(e.target.value)}
          >
            <option value="All">All</option>
            <option value="A">Section A</option>
            <option value="B">Section B</option>
          </select>
        </div>

        <div className={styles.filterGroup}>
          <label>Upload Type</label>
          <select 
            className={styles.filterSelect}
            value={uploadType}
            onChange={(e) => setUploadType(e.target.value)}
          >
            <option value="Student Photos">Student Photos</option>
            <option value="Father Photos">Father Photos</option>
            <option value="Mother Photos">Mother Photos</option>
            <option value="Guardian Photos">Guardian Photos</option>
          </select>
        </div>
      </div>

      <div className={styles.uploadCard}>
        <div className={styles.uploadIconWrapper}>
          <HiOutlineUpload size={32} />
        </div>
        <h3 className={styles.uploadTitle}>Drag and drop zip file here</h3>
        <p className={styles.uploadSubtitle}>or click to browse your files. Note: Uploading archives matching naming conventions.</p>
        <button className={styles.uploadBtn}>Browse Files</button>
      </div>

      <div className={styles.submitWrapper}>
        <button className={styles.submitBtn}>
          <HiOutlineCheck size={18} /> Submit
        </button>
      </div>
    </div>
  );
}
