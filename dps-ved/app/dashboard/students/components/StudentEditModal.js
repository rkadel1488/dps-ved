'use client';

import { useState } from 'react';
import { HiX } from 'react-icons/hi';
import styles from './StudentEditModal.module.css';

export default function StudentEditModal({ student, onClose, onSave }) {
  const [formData, setFormData] = useState({ ...student });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData((prev) => ({ ...prev, photo: reader.result, avatar: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    if (onSave) {
      onSave(formData);
    }
    onClose();
  };

  if (!student) return null;

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalContainer}>
        <div className={styles.modalHeader}>
          <h2>Edit Student Detail</h2>
          <button className={styles.closeBtn} onClick={onClose}>
            <HiX size={20} />
          </button>
        </div>

        <div className={styles.modalBody}>
          <div className={styles.grid2}>
            {/* Left Column */}
            <div className={styles.column}>
              <div className={styles.section}>
                <h3 className={styles.sectionTitle}>Basic Info</h3>
                
                <div className={styles.formGroup}>
                  <label>Student Image</label>
                  <div className={styles.imageUploadContainer}>
                    {formData.photo || formData.avatar ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img src={formData.photo || formData.avatar} alt="Preview" className={styles.imagePreview} />
                    ) : (
                      <div className={styles.imagePlaceholder}>
                        {formData.name ? formData.name[0] : 'S'}
                      </div>
                    )}
                    <input type="file" accept="image/*" onChange={handleImageChange} className={styles.fileInput} />
                  </div>
                </div>

                <div className={styles.formGroup}>
                  <label>Name</label>
                  <input type="text" name="name" value={formData.name || ''} onChange={handleChange} className={styles.input} />
                </div>

                <div className={styles.formGroup}>
                  <label>Gender</label>
                  <select name="gender" value={formData.gender || ''} onChange={handleChange} className={styles.select}>
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className={styles.formGroup}>
                  <label>Date of Birth - AD</label>
                  <input type="date" name="dob" value={formData.dob || ''} onChange={handleChange} className={styles.input} />
                </div>
              </div>

              <div className={styles.section}>
                <h3 className={styles.sectionTitle}>Account Info</h3>
                
                <div className={styles.formGroup}>
                  <label>Student ID</label>
                  <input type="text" name="id" value={formData.id || ''} readOnly className={`${styles.input} ${styles.readOnly}`} />
                </div>

                <div className={styles.formGroup}>
                  <label>Student's Email</label>
                  <input type="email" name="email" value={formData.email || ''} onChange={handleChange} className={styles.input} />
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className={styles.column}>
              <div className={styles.section}>
                <h3 className={styles.sectionTitle}>Academic Info</h3>
                
                <div className={styles.formGroup}>
                  <label>Class</label>
                  <select name="class" value={formData.class || ''} onChange={handleChange} className={styles.select}>
                    <option value="">Select Class</option>
                    <option value="Class 1">Class 1</option>
                    <option value="Class 2">Class 2</option>
                    <option value="Class 3">Class 3</option>
                    <option value="Class 4">Class 4</option>
                    <option value="Class 5">Class 5</option>
                    <option value="Class 6">Class 6</option>
                    <option value="Class 7">Class 7</option>
                    <option value="Class 8">Class 8</option>
                    <option value="Class 9">Class 9</option>
                    <option value="Class 10">Class 10</option>
                    <option value="Left">Left</option>
                  </select>
                </div>
                
                <div className={styles.formGroup}>
                  <label>Section</label>
                  <select name="section" value={formData.section || ''} onChange={handleChange} className={styles.select}>
                    <option value="">Select Section</option>
                    <option value="A">A</option>
                    <option value="B">B</option>
                    <option value="C">C</option>
                    <option value="D">D</option>
                  </select>
                </div>
                
                <div className={styles.formGroup}>
                  <label>Class Roll No.</label>
                  <input type="text" name="rollNo" value={formData.rollNo || ''} onChange={handleChange} className={styles.input} />
                </div>

                <div className={styles.formGroup}>
                  <label>Phone</label>
                  <input type="text" name="phone" value={formData.phone || ''} onChange={handleChange} className={styles.input} />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.modalFooter}>
          <button className={styles.cancelBtn} onClick={onClose}>Cancel</button>
          <button className={styles.saveBtn} onClick={handleSave}>Save Changes</button>
        </div>
      </div>
    </div>
  );
}
