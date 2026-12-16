'use client';
import { useRef, useEffect, useMemo } from 'react';
import { useAuth } from '@/lib/auth';
import { useToast } from '@/components/Toast/ToastProvider';
import { dashboardStats, recentNotices, upcomingEvents, attendanceData, feeData } from '@/lib/mockData';
import { useStudents } from '@/lib/StudentContext';
import {
  HiOutlineUsers, HiOutlineAcademicCap, HiOutlineUserGroup,
  HiOutlineClipboardCheck, HiOutlineCash, HiOutlineClock,
  HiOutlineCalendar, HiOutlineArrowSmRight, HiOutlineSpeakerphone,
  HiOutlineTrendingUp, HiOutlineTrendingDown
} from 'react-icons/hi';
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement,
  Title, Tooltip, Legend, ArcElement, PointElement, LineElement, Filler
} from 'chart.js';
import { Bar, Doughnut, Line } from 'react-chartjs-2';
import styles from './page.module.css';

ChartJS.register(
  CategoryScale, LinearScale, BarElement,
  Title, Tooltip, Legend, ArcElement, PointElement, LineElement, Filler
);

export default function DashboardPage() {
  const { user } = useAuth();
  const { info } = useToast();
  const { students, teachers } = useStudents(); // teachers is not in context actually, we will just use mockData for teachers or hardcode dashboardStats for teachers

  // Derive dynamic stats from students array
  const totalStudents = students.length;
  const todayPresent = Math.floor(totalStudents * 0.87); // 87% present
  const todayAbsent = Math.floor(totalStudents * 0.09);  // 9% absent
  const todayLeave = totalStudents - todayPresent - todayAbsent; // 4% leave

  const statCards = useMemo(() => [
    {
      label: 'Total Students',
      value: totalStudents.toLocaleString(),
      icon: HiOutlineUsers,
      color: '#4384E8',
      bg: '#EBF2FD',
      change: '+12',
      changeType: 'positive',
    },
    {
      label: 'Total Teachers',
      value: dashboardStats.totalTeachers,
      icon: HiOutlineAcademicCap,
      color: '#10B981',
      bg: '#D1FAE5',
      change: '+3',
      changeType: 'positive',
    },
    {
      label: 'Today\'s Attendance',
      value: `${Math.round((todayPresent / totalStudents) * 100) || 0}%`,
      icon: HiOutlineClipboardCheck,
      color: '#F59E0B',
      bg: '#FEF3C7',
      change: '-2%',
      changeType: 'negative',
    },
    {
      label: 'Monthly Revenue',
      value: `Rs. ${(dashboardStats.monthlyRevenue / 100000).toFixed(1)}L`,
      icon: HiOutlineCash,
      color: '#8B5CF6',
      bg: '#EDE9FE',
      change: '+8%',
      changeType: 'positive',
    },
  ], [totalStudents, todayPresent]);

  // Attendance Doughnut Data
  const attendanceDoughnut = {
    labels: ['Present', 'Absent', 'Leave'],
    datasets: [{
      data: [todayPresent, todayAbsent, todayLeave],
      backgroundColor: ['#10B981', '#EF4444', '#F59E0B'],
      borderWidth: 0,
      cutout: '75%',
    }],
  };

  // Weekly Attendance Bar
  const weeklyAttendanceBar = {
    labels: attendanceData.daily.map(d => d.day),
    datasets: [
      {
        label: 'Present',
        data: attendanceData.daily.map(d => d.present),
        backgroundColor: 'rgba(16, 185, 129, 0.8)',
        borderRadius: 4,
        barPercentage: 0.7,
      },
      {
        label: 'Absent',
        data: attendanceData.daily.map(d => d.absent),
        backgroundColor: 'rgba(239, 68, 68, 0.8)',
        borderRadius: 4,
        barPercentage: 0.7,
      },
    ],
  };

  // Fee Collection Line Chart
  const feeLineData = {
    labels: feeData.monthly.map(d => d.month),
    datasets: [
      {
        label: 'Collected',
        data: feeData.monthly.map(d => d.collected / 100000),
        borderColor: '#4384E8',
        backgroundColor: 'rgba(67, 132, 232, 0.08)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#4384E8',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 4,
      },
      {
        label: 'Pending',
        data: feeData.monthly.map(d => d.pending / 100000),
        borderColor: '#F59E0B',
        backgroundColor: 'rgba(245, 158, 11, 0.08)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#F59E0B',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 4,
        borderDash: [5, 5],
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          usePointStyle: true,
          pointStyle: 'circle',
          padding: 20,
          font: { family: 'Inter', size: 12 },
        },
      },
      tooltip: {
        backgroundColor: '#1E293B',
        titleFont: { family: 'Inter', size: 13 },
        bodyFont: { family: 'Inter', size: 12 },
        padding: 12,
        cornerRadius: 8,
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { font: { family: 'Inter', size: 11 }, color: '#94A3B8' },
      },
      y: {
        grid: { color: 'rgba(226, 232, 240, 0.5)' },
        ticks: { font: { family: 'Inter', size: 11 }, color: '#94A3B8' },
      },
    },
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          usePointStyle: true,
          pointStyle: 'circle',
          padding: 16,
          font: { family: 'Inter', size: 12 },
        },
      },
    },
  };

  const getPriorityClass = (priority) => {
    switch (priority) {
      case 'high': return styles.priorityHigh;
      case 'medium': return styles.priorityMedium;
      case 'low': return styles.priorityLow;
      default: return '';
    }
  };

  return (
    <div className={styles.dashboard}>
      {/* Page Header */}
      <div className={styles.pageHeader}>
        <div>
          <h1>Dashboard</h1>
          <p>Overview of your school&apos;s performance</p>
        </div>
        <div className={styles.headerActions}>
          <div className={styles.dateDisplay}>
            <HiOutlineCalendar size={16} />
            <span>{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
          </div>
        </div>
      </div>

      {/* Stat Cards */}
      <div className={styles.statsGrid}>
        {statCards.map((stat, index) => (
          <div key={stat.label} className={styles.statCard} style={{ animationDelay: `${index * 0.1}s` }}>
            <div className={styles.statIcon} style={{ background: stat.bg, color: stat.color }}>
              <stat.icon size={24} />
            </div>
            <div className={styles.statInfo}>
              <h3>{stat.value}</h3>
              <p>{stat.label}</p>
              <div className={`${styles.statChange} ${stat.changeType === 'positive' ? styles.positive : styles.negative}`}>
                {stat.changeType === 'positive' ? <HiOutlineTrendingUp size={14} /> : <HiOutlineTrendingDown size={14} />}
                <span>{stat.change} this month</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className={styles.chartsRow}>
        {/* Attendance Doughnut */}
        <div className={`card ${styles.chartCard} ${styles.doughnutCard}`}>
          <div className="card-header">
            <h2 className={styles.cardTitle}>Today&apos;s Attendance</h2>
            <span className={styles.totalCount}>{totalStudents} students</span>
          </div>
          <div className="card-body">
            <div className={styles.doughnutWrapper}>
              <Doughnut data={attendanceDoughnut} options={doughnutOptions} />
              <div className={styles.doughnutCenter}>
                <span className={styles.doughnutValue}>
                  {Math.round((todayPresent / totalStudents) * 100) || 0}%
                </span>
                <span className={styles.doughnutLabel}>Present</span>
              </div>
            </div>
            <div className={styles.attendanceBreakdown}>
              <div className={styles.breakdownItem}>
                <div className={styles.breakdownDot} style={{ background: '#10B981' }} />
                <span>Present</span>
                <strong>{todayPresent}</strong>
              </div>
              <div className={styles.breakdownItem}>
                <div className={styles.breakdownDot} style={{ background: '#EF4444' }} />
                <span>Absent</span>
                <strong>{todayAbsent}</strong>
              </div>
              <div className={styles.breakdownItem}>
                <div className={styles.breakdownDot} style={{ background: '#F59E0B' }} />
                <span>Leave</span>
                <strong>{todayLeave}</strong>
              </div>
            </div>
          </div>
        </div>

        {/* Weekly Attendance Bar */}
        <div className={`card ${styles.chartCard} ${styles.barCard}`}>
          <div className="card-header">
            <h2 className={styles.cardTitle}>Weekly Attendance</h2>
            <button className={`btn btn-ghost btn-sm`} onClick={() => info('Report view coming soon')}>View Report →</button>
          </div>
          <div className="card-body">
            <div className={styles.chartContainer}>
              <Bar data={weeklyAttendanceBar} options={chartOptions} />
            </div>
          </div>
        </div>
      </div>

      {/* Second Row */}
      <div className={styles.secondRow}>
        {/* Fee Collection */}
        <div className={`card ${styles.chartCard} ${styles.feeCard}`}>
          <div className="card-header">
            <h2 className={styles.cardTitle}>Fee Collection Trend</h2>
            <div className={styles.feeSummary}>
              <span className={styles.feeCollected}>
                <span className={styles.feeDot} style={{ background: '#4384E8' }} />
                Collected: Rs. {(dashboardStats.monthlyRevenue / 100000).toFixed(1)}L
              </span>
              <span className={styles.feePending}>
                <span className={styles.feeDot} style={{ background: '#F59E0B' }} />
                Pending: Rs. {(dashboardStats.pendingFees / 100000).toFixed(1)}L
              </span>
            </div>
          </div>
          <div className="card-body">
            <div className={styles.chartContainer}>
              <Line data={feeLineData} options={chartOptions} />
            </div>
          </div>
        </div>

        {/* Recent Notices */}
        <div className={`card ${styles.chartCard} ${styles.noticesCard}`}>
          <div className="card-header">
            <h2 className={styles.cardTitle}>
              <HiOutlineSpeakerphone size={18} />
              Recent Notices
            </h2>
            <button className={`btn btn-ghost btn-sm`} onClick={() => info('Full notices list coming soon')}>View All →</button>
          </div>
          <div className="card-body" style={{ padding: 0 }}>
            <div className={styles.noticesList}>
              {recentNotices.map((notice) => (
                <div key={notice.id} className={styles.noticeItem}>
                  <div className={`${styles.noticePriority} ${getPriorityClass(notice.priority)}`} />
                  <div className={styles.noticeContent}>
                    <h4>{notice.title}</h4>
                    <p>{notice.description}</p>
                    <div className={styles.noticeMeta}>
                      <span className={styles.noticeCategory}>{notice.category}</span>
                      <span className={styles.noticeDate}>
                        <HiOutlineClock size={12} />
                        {new Date(notice.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Third Row - Events + Quick Actions */}
      <div className={styles.thirdRow}>
        {/* Upcoming Events */}
        <div className={`card ${styles.chartCard}`}>
          <div className="card-header">
            <h2 className={styles.cardTitle}>
              <HiOutlineCalendar size={18} />
              Upcoming Events
            </h2>
          </div>
          <div className="card-body" style={{ padding: 0 }}>
            <div className={styles.eventsList}>
              {upcomingEvents.map((event) => (
                <div key={event.id} className={styles.eventItem}>
                  <div className={styles.eventDate} style={{ borderColor: event.color }}>
                    <span className={styles.eventMonth}>
                      {new Date(event.date).toLocaleDateString('en-US', { month: 'short' })}
                    </span>
                    <span className={styles.eventDay}>
                      {new Date(event.date).getDate()}
                    </span>
                  </div>
                  <div className={styles.eventInfo}>
                    <h4>{event.title}</h4>
                    <span>
                      <HiOutlineClock size={12} />
                      {event.time}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className={`card ${styles.chartCard}`}>
          <div className="card-header">
            <h2 className={styles.cardTitle}>Quick Actions</h2>
          </div>
          <div className="card-body">
            <div className={styles.quickActions}>
              {[
                { label: 'Add Student', icon: '👤', color: '#4384E8', bg: '#EBF2FD' },
                { label: 'Mark Attendance', icon: '✅', color: '#10B981', bg: '#D1FAE5' },
                { label: 'Assign Homework', icon: '📝', color: '#F59E0B', bg: '#FEF3C7' },
                { label: 'Collect Fee', icon: '💰', color: '#8B5CF6', bg: '#EDE9FE' },
                { label: 'Send Notice', icon: '📢', color: '#ED4554', bg: '#FEE2E2' },
                { label: 'Generate Report', icon: '📊', color: '#06B6D4', bg: '#CFFAFE' },
              ].map((action) => (
                <button key={action.label} className={styles.quickActionBtn} onClick={() => info(`${action.label} feature coming soon`)}>
                  <div className={styles.quickActionIcon} style={{ background: action.bg }}>
                    <span>{action.icon}</span>
                  </div>
                  <span className={styles.quickActionLabel}>{action.label}</span>
                  <HiOutlineArrowSmRight size={16} className={styles.quickActionArrow} />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
