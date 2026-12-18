'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/lib/auth';
import styles from './Sidebar.module.css';
import { 
  HiOutlineUsers, HiOutlineUserGroup,
  HiOutlineCalendar, HiOutlineClipboardList,
  HiOutlineCog, HiOutlineAcademicCap, HiOutlineBookOpen,
  HiOutlineBell, HiOutlineDesktopComputer, HiOutlineChevronDown,
  HiOutlineChevronUp, HiOutlineLogout
} from 'react-icons/hi';

const menuItems = [
  { 
    id: 'academic', 
    title: 'Academic', 
    icon: <HiOutlineAcademicCap size={20} />, 
    path: '/dashboard/academic', 
    submenus: [
      {
        title: 'Classroom Activities',
        path: '/dashboard/academic/classroom-activities',
        submenus: [
          { title: 'Assignment Category', path: '/dashboard/academic/classroom-activities/assignment-category' },
          { title: 'Assignment', path: '/dashboard/academic/classroom-activities/assignment' },
          { title: 'Homework', path: '/dashboard/academic/classroom-activities/homework' },
          { title: 'Check Homework', path: '/dashboard/academic/classroom-activities/check-homework' },
          { title: 'Reading Materials', path: '/dashboard/academic/classroom-activities/reading-materials' },
          { title: 'Daily Report', path: '/dashboard/academic/classroom-activities/daily-report' }
        ]
      },
      {
        title: 'Class Evaluation',
        path: '/dashboard/academic/class-evaluation',
        submenus: [
          { title: 'Evaluation Areas', path: '/dashboard/academic/class-evaluation/areas' },
          { title: 'Assign Evaluation Areas', path: '/dashboard/academic/class-evaluation/assign' },
          { title: 'Add Evaluation', path: '/dashboard/academic/class-evaluation/add' }
        ]
      }
    ] 
  },
  { 
    id: 'student-management', 
    title: 'Student Management', 
    icon: <HiOutlineUsers size={20} />, 
    path: '/dashboard/students',
    submenus: [
      { 
        title: 'Student', 
        path: '/dashboard/students',
        submenus: [
          { title: 'Search', path: '/dashboard/students/search' },
          { title: 'Student List', path: '/dashboard/students/list' },
          { title: 'Add Student', path: '/dashboard/students/add' },
          { title: 'Import Students', path: '/dashboard/students/import' },
          { title: 'Bulk Edit', path: '/dashboard/students/bulk-edit' },
          { title: 'Update Students', path: '/dashboard/students/update' },
        ]
      },
      { 
        title: 'Report', 
        path: '/dashboard/students/report',
        submenus: [
          { title: 'Print Data', path: '/dashboard/students/report/print' },
          { title: 'Download Data', path: '/dashboard/students/report/download' },
          { title: 'Students Group', path: '/dashboard/students/report/group' },
          { title: 'New Student', path: '/dashboard/students/report/new' },
          { title: 'Left Student', path: '/dashboard/students/report/left' },
          { title: 'Student Pick up Report', path: '/dashboard/students/report/pickup' },
          { title: 'Previous Record', path: '/dashboard/students/report/previous' },
          { title: 'Gender Report', path: '/dashboard/students/report/gender' },
          { title: 'Student History', path: '/dashboard/students/report/history', beta: true },
          { title: 'Team Report', path: '/dashboard/students/report/team' },
          { title: 'Remarks Report', path: '/dashboard/students/report/remarks' },
          { title: 'Student Enrollment Report', path: '/dashboard/students/report/enrollment' },
          { title: 'Uploaded Documents', path: '/dashboard/students/report/documents' },
          { title: 'Bus Students', path: '/dashboard/students/report/bus' },
          { title: 'Lunch Students', path: '/dashboard/students/report/lunch' },
          { title: 'Merit', path: '/dashboard/students/report/merit' },
          { title: 'Student Count', path: '/dashboard/students/report/count' },
        ]
      }
    ]
  },
  { id: 'notifications', title: 'Notifications', icon: <HiOutlineBell size={20} />, path: '/dashboard/notifications' },
  { 
    id: 'staff-management', 
    title: 'Staff Management', 
    icon: <HiOutlineUserGroup size={20} />, 
    path: '/dashboard/staff',
    submenus: [
      { 
        title: 'Staff', 
        path: '/dashboard/staff',
        submenus: [
          { title: 'Add/Edit', path: '/dashboard/staff/add' },
          { title: 'List', path: '/dashboard/staff' },
          { title: 'Staff Position', path: '/dashboard/staff/position' },
          { title: 'Staff Qualification', path: '/dashboard/staff/qualification' },
          { title: 'User Type', path: '/dashboard/staff/usertype' },
          { title: 'Import Staffs', path: '/dashboard/staff/import' },
          { title: 'Assign User Type', path: '/dashboard/staff/assign' },
          { title: 'Vacancy', path: '/dashboard/staff/vacancy' },
          { title: 'Update Staff', path: '/dashboard/staff/update' },
          { title: 'Class Teacher', path: '/dashboard/staff/class-teacher' },
        ]
      },
      {
        title: 'Reports',
        path: '/dashboard/staff/reports',
        submenus: [
          { title: 'Print Data', path: '/dashboard/staff/reports/print-data' },
          { title: 'Download Data', path: '/dashboard/staff/reports/download-data' },
          { title: 'Recruitment Report', path: '/dashboard/staff/reports/recruitment' },
        ]
      },
    ]
  },
  { id: 'elearning', title: 'E-Learning', icon: <HiOutlineDesktopComputer size={20} />, path: '/dashboard/elearning' },
  { id: 'attendance', title: 'Attendance Management', icon: <HiOutlineCalendar size={20} />, path: '/dashboard/attendance' },
  {
    id: 'exam',
    title: 'Exam Management',
    icon: <HiOutlineClipboardList size={20} />,
    path: '/dashboard/exam',
    submenus: [
      {
        title: 'Exam Configuration',
        path: '/dashboard/exam/configuration',
        submenus: [
          { title: 'Add Exam', path: '/dashboard/exam/configuration/add-exam' },
          { title: 'Print Exam Routine', path: '/dashboard/exam/configuration/print-exam-routine' },
          { title: 'Selective Remarks', path: '/dashboard/exam/configuration/selective-remarks' },
          { title: 'Selective Remarks List', path: '/dashboard/exam/configuration/selective-remarks-list' },
          { title: 'Student Specific Remarks', path: '/dashboard/exam/configuration/student-specific-remarks' },
          { title: 'Subject Specific Remarks', path: '/dashboard/exam/configuration/subject-specific-remarks' },
          { title: 'Manual Attendance', path: '/dashboard/exam/configuration/manual-attendance' },
          { title: 'Subject Attendance', path: '/dashboard/exam/configuration/subject-attendance' },
          { title: 'Student Exam Details', path: '/dashboard/exam/configuration/student-exam-details' },
          { title: 'Room Allocation Report', path: '/dashboard/exam/configuration/room-allocation-report' },
          { title: 'Group Class Association', path: '/dashboard/exam/configuration/group-class-association' },
          { title: 'Mobile App Settings', path: '/dashboard/exam/configuration/mobile-app-settings' },
        ]
      },
      // Sub-items of these come with their screenshots; each opens a coming-soon page for now.
      { title: 'Exams', path: '/dashboard/exam/exams' },
      { title: 'Ledgers', path: '/dashboard/exam/ledgers' },
      { title: 'General Evaluation', path: '/dashboard/exam/general-evaluation' },
      { title: 'CAS', path: '/dashboard/exam/cas' },
      { title: 'Selective Exam', path: '/dashboard/exam/selective-exam' },
    ]
  },
  { id: 'library', title: 'Library Management', icon: <HiOutlineBookOpen size={20} />, path: '/dashboard/library' },
  { id: 'admission', title: 'Admission Portal', icon: <HiOutlineUserGroup size={20} />, path: '/dashboard/admission' },
  { id: 'content', title: 'Content Management', icon: <HiOutlineClipboardList size={20} />, path: '/dashboard/content' },
  { id: 'settings', title: 'Settings', icon: <HiOutlineCog size={20} />, path: '/dashboard/settings' },
];

const getActiveMenuIds = (path) => {
  if (!path) return { topId: null, subId: null };

  for (const item of menuItems) {
    if (item.submenus && item.submenus.length > 0) {
      // 1. Find the sub-sub-item whose path matches the URL most closely, so a deep link like
      //    /dashboard/staff/reports/x opens Reports, not Staff (whose List item is /dashboard/staff).
      let best = null;
      for (const sub of item.submenus) {
        if (!sub.submenus?.length) continue;
        for (const target of [sub, ...sub.submenus]) {
          const hit = path === target.path || path.startsWith(target.path + '/') || path.startsWith(target.path + '?');
          if (hit && (!best || target.path.length > best.len)) best = { len: target.path.length, sub };
        }
      }
      if (best) return { topId: item.id, subId: best.sub.title.toLowerCase().replace(/\s+/g, '-') };

      // 2. Check if path starts with sub.path (excluding if sub.path equals parent item.path)
      for (const sub of item.submenus) {
        const subId = sub.title.toLowerCase().replace(/\s+/g, '-');
        if (sub.path !== item.path && (path === sub.path || path.startsWith(sub.path + '/'))) {
          return { topId: item.id, subId };
        }
      }

      // 3. Fallback: matches top-level item path
      if (path === item.path || path.startsWith(item.path + '/')) {
        return { topId: item.id, subId: null };
      }
    }
  }

  return { topId: null, subId: null };
};

export default function Sidebar({ isOpen, onClose }) {
  const pathname = usePathname();
  const { signOut, user } = useAuth();
  
  const collapsed = false; 

  // Initialize open state from current URL
  const [expandedTopLevel, setExpandedTopLevel] = useState(() => {
    return getActiveMenuIds(pathname).topId;
  });

  const [expandedSubMenu, setExpandedSubMenu] = useState(() => {
    return getActiveMenuIds(pathname).subId;
  });

  // When route changes, sync expanded menus so only the active path hierarchy stays open
  useEffect(() => {
    const { topId, subId } = getActiveMenuIds(pathname);
    setExpandedTopLevel(topId);
    setExpandedSubMenu(subId);
  }, [pathname]);

  const toggleTopLevel = (id) => {
    if (expandedTopLevel === id) {
      // If clicking currently open top-level, collapse it
      setExpandedTopLevel(null);
      setExpandedSubMenu(null);
    } else {
      // Automatically collapse any previously open top-level menu
      setExpandedTopLevel(id);

      // If the current URL belongs to this top-level, expand its submenu; otherwise keep submenus collapsed
      const active = getActiveMenuIds(pathname);
      setExpandedSubMenu(active.topId === id ? active.subId : null);
    }
  };

  const toggleSubmenu = (subId) => {
    if (expandedSubMenu === subId) {
      // If clicking currently open submenu, collapse it
      setExpandedSubMenu(null);
    } else {
      // Automatically collapse any other open submenu
      setExpandedSubMenu(subId);
    }
  };

  return (
    <>
      <aside className={`${styles.sidebar} ${isOpen ? styles.open : ''} ${collapsed ? styles.collapsed : ''}`}>
        <div className={styles.logoSection}>
          <Link href="/dashboard" className={styles.logo}>
            <div className={styles.logoIcon}>
              <Image src="/logo.png" alt="DPS Logo" width={32} height={32} unoptimized style={{ borderRadius: '50%' }} />
            </div>
            {!collapsed && (
              <div className={styles.logoText}>
                <h1 style={{fontSize: '14px', fontWeight: 'bold', color: '#1f2937'}}>Delhi Public School,</h1>
                <span style={{fontSize: '12px', color: '#4b5563'}}>Biratnagar</span>
                <div style={{fontSize: '11px', marginTop: 4, color: 'var(--text-tertiary)'}}>Client ID: <strong>N-0990</strong></div>
              </div>
            )}
          </Link>
        </div>

        {!collapsed && (
          <div style={{padding: '0 16px', marginBottom: '16px'}}>
            <input 
              type="text" 
              placeholder="Search menus" 
              style={{
                width: '100%', padding: '8px 12px', borderRadius: '6px', 
                border: '1px solid var(--border-light)', background: 'var(--bg-body)',
                fontSize: '13px'
              }} 
            />
          </div>
        )}

        <nav className={styles.navLinks}>
          {menuItems.map((item) => {
            const isActive = pathname.startsWith(item.path);
            const hasSubmenu = item.submenus && item.submenus.length > 0;
            const isExpanded = expandedTopLevel === item.id;

            return (
              <div key={item.id}>
                <div 
                  className={`${styles.navItem} ${isActive ? styles.active : ''}`}
                  onClick={() => hasSubmenu ? toggleTopLevel(item.id) : null}
                  style={{ cursor: hasSubmenu ? 'pointer' : 'default' }}
                >
                  {!hasSubmenu ? (
                    <Link href={item.path} style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none', color: 'inherit', width: '100%' }}>
                      <span className={styles.navIcon}>{item.icon}</span>
                      <span className={styles.navLabel}>{item.title}</span>
                    </Link>
                  ) : (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', width: '100%' }}>
                      <span className={styles.navIcon}>{item.icon}</span>
                      <span className={styles.navLabel}>{item.title}</span>
                    </div>
                  )}
                  
                  {hasSubmenu && (
                    <span style={{color: 'var(--text-tertiary)'}}>
                      {isExpanded ? <HiOutlineChevronUp size={14} /> : <HiOutlineChevronDown size={14} />}
                    </span>
                  )}
                </div>
                
                {hasSubmenu && isExpanded && (
                  <div style={{ display: 'flex', flexDirection: 'column', backgroundColor: isActive ? '#f1f5f9' : 'transparent', paddingBottom: isActive ? '8px' : '0' }}>
                    {item.submenus.map((sub, index) => {
                      const subHasSubmenu = sub.submenus && sub.submenus.length > 0;
                      const subId = sub.title.toLowerCase().replace(/\s+/g, '-');
                      const isSubExpanded = isExpanded && expandedSubMenu === subId;
                      const isSubActive = sub.submenus 
                        ? sub.submenus.some(child => pathname === child.path || pathname.startsWith(child.path + '/'))
                        : (pathname === sub.path || (sub.path !== item.path && pathname.startsWith(sub.path + '/')));
                      
                      return (
                        <div key={index}>
                          <div 
                            className={`${styles.subNavItem} ${isSubActive && !subHasSubmenu ? styles.active : ''}`}
                            onClick={() => subHasSubmenu ? toggleSubmenu(subId) : null}
                            style={{
                              display: 'flex', justifyContent: 'space-between', cursor: subHasSubmenu ? 'pointer' : 'default'
                            }}
                          >
                            {!subHasSubmenu ? (
                              <Link href={sub.path} style={{ textDecoration: 'none', color: 'inherit', width: '100%', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <HiOutlineClipboardList size={14} style={{opacity: 0.5}} /> {sub.title}
                              </Link>
                            ) : (
                              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', width: '100%' }}>
                                <HiOutlineClipboardList size={14} style={{opacity: 0.5}} /> {sub.title}
                              </div>
                            )}
                            
                            {subHasSubmenu && (
                              <span style={{color: 'var(--text-tertiary)'}}>
                                {isSubExpanded ? <HiOutlineChevronUp size={12} /> : <HiOutlineChevronDown size={12} />}
                              </span>
                            )}
                          </div>
                          
                          {subHasSubmenu && isSubExpanded && (
                            <div style={{ display: 'flex', flexDirection: 'column' }}>
                              {sub.submenus.map((subSub, subIndex) => {
                                const isSubSubActive = pathname === subSub.path;
                                return (
                                  <Link 
                                    key={subIndex} 
                                    href={subSub.path} 
                                    className={`${styles.subSubNavItem} ${isSubSubActive ? styles.active : ''}`}
                                    style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
                                  >
                                    <span>{subSub.title}</span>
                                    {subSub.beta && <span style={{backgroundColor: '#4a90e2', color: 'white', fontSize: '10px', padding: '2px 6px', borderRadius: '10px'}}>Beta</span>}
                                  </Link>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className={styles.sidebarFooter}>
          <div className={styles.userInfo}>
            <div className={styles.userAvatar}>
              {user?.name?.charAt(0) || 'U'}
            </div>
            {!collapsed && (
              <div className={styles.userDetails}>
                <span className={styles.userName}>{user?.name || 'User'}</span>
                <span className={styles.userRole}>{user?.role || 'Role'}</span>
              </div>
            )}
          </div>
          <button className={styles.logoutBtn} onClick={signOut} title="Sign Out">
            <HiOutlineLogout size={20} />
          </button>
        </div>
      </aside>
      {isOpen && (
        <div className={styles.mobileOverlay} onClick={onClose} />
      )}
    </>
  );
}
