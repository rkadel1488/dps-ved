'use client';
import { useState } from 'react';
import styles from './teamCategory.module.css';

export default function TeamCategoryPage() {
  const [activeTab, setActiveTab] = useState('add');

  return (
    <div className={styles.teamCategoryPage}>
      <h1 className={styles.header}>Team Category</h1>

      <div className={styles.mainCard}>
        <div className={styles.tabs}>
          <button 
            className={`${styles.tab} ${activeTab === 'add' ? styles.active : ''}`}
            onClick={() => setActiveTab('add')}
          >
            Add Team Category
          </button>
          <button 
            className={`${styles.tab} ${activeTab === 'list' ? styles.active : ''}`}
            onClick={() => setActiveTab('list')}
          >
            List
          </button>
        </div>

        <div className={styles.content}>
          {activeTab === 'add' && (
            <form onSubmit={(e) => e.preventDefault()}>
              <div className={styles.formGroup}>
                <label>Name <span className={styles.required}>*</span></label>
                <input type="text" className={styles.input} placeholder="Enter Team Category Name" />
              </div>
              <button type="submit" className={styles.submitBtn}>Submit</button>
            </form>
          )}

          {activeTab === 'list' && (
            <div className={styles.tableWrapper}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th style={{width: '60px'}}>S.N.</th>
                    <th>Name</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>1</td>
                    <td>Blue House</td>
                  </tr>
                  <tr>
                    <td>2</td>
                    <td>Green House</td>
                  </tr>
                  <tr>
                    <td>3</td>
                    <td>Red House</td>
                  </tr>
                  <tr>
                    <td>4</td>
                    <td>Yellow House</td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
