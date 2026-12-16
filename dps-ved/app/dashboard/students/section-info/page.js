'use client';
import { useState } from 'react';
import styles from './sectionInfo.module.css';
import { HiOutlineExternalLink } from 'react-icons/hi';

export default function SectionInfoPage() {
  const [activeTab, setActiveTab] = useState('list');

  return (
    <div className={styles.sectionInfoPage}>
      <h1 className={styles.header}>Section</h1>

      <div className={styles.mainCard}>
        <div className={styles.tabs}>
          <button 
            className={`${styles.tab} ${activeTab === 'add' ? styles.active : ''}`}
            onClick={() => setActiveTab('add')}
          >
            Add Section
          </button>
          <button 
            className={`${styles.tab} ${activeTab === 'list' ? styles.active : ''}`}
            onClick={() => setActiveTab('list')}
          >
            Section List
          </button>
        </div>

        <div className={styles.content}>
          {activeTab === 'add' && (
            <form onSubmit={(e) => e.preventDefault()}>
              <div className={styles.formGroup}>
                <label>Add Section Name <span className={styles.required}>*</span></label>
                <input type="text" className={styles.input} placeholder="e.g. A, B, Science, etc." />
              </div>
              <button type="submit" className={styles.submitBtn}>Submit</button>
            </form>
          )}

          {activeTab === 'list' && (
            <>
              <div className={styles.filterRow}>
                <select className={styles.filterSelect}>
                  <option>Visible</option>
                  <option>Inactive</option>
                </select>
              </div>
              <div className={styles.tableWrapper}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th style={{width: '60px'}}>S.N.</th>
                      <th>Section Name</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>1</td>
                      <td>A</td>
                      <td><span className={styles.statusBadge}>Active</span></td>
                      <td>
                        <button className={styles.toggleBtn}>Hide</button>
                        <a href="#" className={styles.actionLink} onClick={(e) => { e.preventDefault(); alert('Assignment coming soon!'); }}>Assign Section To Classes <HiOutlineExternalLink style={{verticalAlign: 'middle'}}/></a>
                      </td>
                    </tr>
                    <tr>
                      <td>2</td>
                      <td>B</td>
                      <td><span className={styles.statusBadge}>Active</span></td>
                      <td>
                        <button className={styles.toggleBtn}>Hide</button>
                        <a href="#" className={styles.actionLink} onClick={(e) => { e.preventDefault(); alert('Assignment coming soon!'); }}>Assign Section To Classes <HiOutlineExternalLink style={{verticalAlign: 'middle'}}/></a>
                      </td>
                    </tr>
                    <tr>
                      <td>3</td>
                      <td>C</td>
                      <td><span className={styles.statusBadge}>Active</span></td>
                      <td>
                        <button className={styles.toggleBtn}>Hide</button>
                        <a href="#" className={styles.actionLink} onClick={(e) => { e.preventDefault(); alert('Assignment coming soon!'); }}>Assign Section To Classes <HiOutlineExternalLink style={{verticalAlign: 'middle'}}/></a>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
