'use client';
import { useState } from 'react';
import { useStoredList } from '@/components/ClassroomActivity/ClassroomActivity';
import styles from './page.module.css';

export default function AssignmentCategoryPage() {
  const [activeTab, setActiveTab] = useState('Add Category');
  const [categoryName, setCategoryName] = useState('');
  const [categories, setCategories] = useStoredList('dps_assignment_categories');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (categoryName.trim()) {
      setCategories([...categories, categoryName.trim()]);
      setCategoryName('');
      setActiveTab('Category List');
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.tabsContainer}>
        <button 
          className={`${styles.tab} ${activeTab === 'Add Category' ? styles.activeTab : ''}`}
          onClick={() => setActiveTab('Add Category')}
        >
          Add Category
        </button>
        <button 
          className={`${styles.tab} ${activeTab === 'Category List' ? styles.activeTab : ''}`}
          onClick={() => setActiveTab('Category List')}
        >
          Category List
        </button>
      </div>

      <div className={styles.contentArea}>
        {activeTab === 'Add Category' && (
          <form onSubmit={handleSubmit} className={styles.formContainer}>
            <div className={styles.formGroup}>
              <label className={styles.label}>Add Category Name</label>
              <input 
                type="text" 
                value={categoryName}
                onChange={(e) => setCategoryName(e.target.value)}
                placeholder="eg: Project Work" 
                className={styles.inputField}
                required
              />
            </div>
            
            <button type="submit" className={styles.submitBtn}>
              Submit
            </button>
          </form>
        )}
        
        {activeTab === 'Category List' && (
          <div className={styles.listContainer}>
            {categories.length === 0 ? (
              <p className={styles.emptyState}>No categories found.</p>
            ) : (
              <ul className={styles.categoryList}>
                {categories.map((cat, index) => (
                  <li key={index} className={styles.categoryItem}>{cat}</li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
