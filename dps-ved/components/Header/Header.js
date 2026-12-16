'use client';
import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/auth';
import styles from './Header.module.css';
import {
  HiOutlineSearch, HiOutlineBell, HiOutlineMoon,
  HiOutlineSun, HiOutlineMenu, HiOutlineChevronDown,
  HiOutlineUser, HiOutlineCog, HiOutlineLogout
} from 'react-icons/hi';

export default function Header({ onMenuToggle }) {
  const { user, signOut } = useAuth();
  const [showProfile, setShowProfile] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [greeting, setGreeting] = useState('');

  useEffect(() => {
    const now = new Date();
    const text = now.getHours() < 12 ? 'Good Morning' : now.getHours() < 17 ? 'Good Afternoon' : 'Good Evening';
    // avoid synchronous setState in effect
    setTimeout(() => setGreeting(text), 0);
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.setAttribute('data-theme', darkMode ? 'light' : 'dark');
  };

  return (
    <header className={styles.header}>
      <div className={styles.headerLeft}>
        <button className={styles.menuBtn} onClick={onMenuToggle}>
          <HiOutlineMenu size={22} />
        </button>
        <div className={styles.greeting}>
          <span className={styles.greetingText}>{greeting},</span>
          <span className={styles.greetingName}>{user?.name?.split(' ')[0] || 'Admin'} 👋</span>
        </div>
      </div>

      <div className={styles.headerCenter}>
        <div className={`${styles.searchBox} ${searchFocused ? styles.searchFocused : ''}`}>
          <HiOutlineSearch className={styles.searchIcon} size={18} />
          <input
            type="text"
            placeholder="Search students, teachers, classes..."
            className={styles.searchInput}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
          />
          <kbd className={styles.searchKbd}>⌘K</kbd>
        </div>
      </div>

      <div className={styles.headerRight}>
        <button className={styles.iconBtn} onClick={toggleDarkMode} title="Toggle theme">
          {darkMode ? <HiOutlineSun size={20} /> : <HiOutlineMoon size={20} />}
        </button>

        <button className={styles.iconBtn} title="Notifications">
          <HiOutlineBell size={20} />
          <span className={styles.notifBadge}>3</span>
        </button>

        <div className={styles.profileWrapper}>
          <button
            className={styles.profileBtn}
            onClick={() => setShowProfile(!showProfile)}
          >
            <div className={styles.profileAvatar}>
              {user?.avatar || 'AU'}
            </div>
            <div className={styles.profileInfo}>
              <span className={styles.profileName}>{user?.name || 'Admin'}</span>
              <span className={styles.profileRole}>{user?.role || 'admin'}</span>
            </div>
            <HiOutlineChevronDown size={14} className={`${styles.chevron} ${showProfile ? styles.rotated : ''}`} />
          </button>

          {showProfile && (
            <>
              <div className={styles.profileOverlay} onClick={() => setShowProfile(false)} />
              <div className={styles.profileDropdown}>
                <div className={styles.dropdownHeader}>
                  <div className={styles.dropdownAvatar}>
                    {user?.avatar || 'AU'}
                  </div>
                  <div>
                    <div className={styles.dropdownName}>{user?.name || 'Admin'}</div>
                    <div className={styles.dropdownEmail}>{user?.email || 'admin@dps.edu'}</div>
                  </div>
                </div>
                <div className={styles.dropdownDivider} />
                <button className={styles.dropdownItem} onClick={() => { setShowProfile(false); setShowProfileModal(true); }}>
                  <HiOutlineUser size={16} />
                  <span>My Profile</span>
                </button>
                <button className={styles.dropdownItem}>
                  <HiOutlineCog size={16} />
                  <span>Settings</span>
                </button>
                <div className={styles.dropdownDivider} />
                <button className={`${styles.dropdownItem} ${styles.dropdownLogout}`} onClick={signOut}>
                  <HiOutlineLogout size={16} />
                  <span>Sign Out</span>
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {showProfileModal && (
        <>
          <div className={styles.modalOverlay} onClick={() => setShowProfileModal(false)} />
          <div className={styles.profileModal}>
            <div className={styles.modalHeader}>
              <h3>My Profile</h3>
              <button onClick={() => setShowProfileModal(false)} className={styles.closeBtn}>&times;</button>
            </div>
            <div className={styles.modalBody}>
              <div className={styles.modalAvatarContainer}>
                <div className={styles.modalAvatarLarge}>{user?.avatar || 'AU'}</div>
                <h4>{user?.name || 'Admin User'}</h4>
                <p className={styles.modalRoleBadge}>{user?.role || 'Administrator'}</p>
              </div>
              <div className={styles.modalInfoGrid}>
                <div className={styles.infoGroup}>
                  <label>Email Address</label>
                  <p>{user?.email || 'admin@dps.edu'}</p>
                </div>
                <div className={styles.infoGroup}>
                  <label>Phone Number</label>
                  <p>+977-9801234567</p>
                </div>
                <div className={styles.infoGroup}>
                  <label>Department</label>
                  <p>Administration</p>
                </div>
                <div className={styles.infoGroup}>
                  <label>Joined Date</label>
                  <p>Jan 12, 2024</p>
                </div>
              </div>
            </div>
            <div className={styles.modalFooter}>
              <button className={styles.editProfileBtn} onClick={() => alert('Edit profile coming soon!')}>Edit Profile</button>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
