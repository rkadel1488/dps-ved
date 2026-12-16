'use client';
import { useState, use, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { students, attendanceData, feeData } from '@/lib/mockData';
import styles from './page.module.css';
import {
  HiOutlineArrowLeft, HiOutlinePencil, HiOutlinePrinter,
  HiOutlinePhone, HiOutlineMail, HiOutlineLocationMarker,
  HiOutlineCalendar, HiOutlineCreditCard, HiOutlineDocumentText,
  HiOutlineClipboardCheck, HiOutlineDownload, HiOutlineIdentification
} from 'react-icons/hi';
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement,
  Title, Tooltip, Legend, ArcElement, PointElement, LineElement, Filler
} from 'chart.js';
import { Line, Doughnut } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement, PointElement, LineElement, Filler
);

export default function StudentProfilePage({ params }) {
  const router = useRouter();
  // Unwrap params using React.use() to avoid Next.js sync params warning
  const resolvedParams = use(params);
  const studentId = resolvedParams.id;
  
  const [activeTab, setActiveTab] = useState('overview');
  
  // Find student
  const student = students.find(s => s.id === studentId);

  useEffect(() => {
    if (!student) {
      router.push('/dashboard/students');
    }
  }, [student, router]);

  if (!student) return null;

  // Chart Data (Mocking specific to student)
  const attendanceChartData = {
    labels: attendanceData.monthly.map(d => d.month),
    datasets: [{
      label: 'Attendance %',
      data: attendanceData.monthly.map((d, i) => Math.min(100, d.rate + ((i % 5) * 2 - 4))),
      borderColor: '#10B981',
      backgroundColor: 'rgba(16, 185, 129, 0.1)',
      fill: true,
      tension: 0.4,
    }]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
    },
    scales: {
      y: { min: 60, max: 100 }
    }
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'Active': return 'badge-success';
      case 'Inactive': return 'badge-danger';
      default: return 'badge-warning';
    }
  };

  const getFeeBadgeClass = (status) => {
    switch (status) {
      case 'Paid': return 'badge-success';
      case 'Pending': return 'badge-warning';
      case 'Overdue': return 'badge-danger';
      default: return 'badge-primary';
    }
  };

  return (
    <div className={styles.profilePage}>
      {/* Page Header */}
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <Link href="/dashboard/students" className={styles.backBtn}>
            <HiOutlineArrowLeft size={20} />
          </Link>
          <div>
            <h1>Student Profile</h1>
            <div className={styles.breadcrumbs}>
              <Link href="/dashboard">Dashboard</Link>
              <span>/</span>
              <Link href="/dashboard/students">Students</Link>
              <span>/</span>
              <span className={styles.current}>{student.id}</span>
            </div>
          </div>
        </div>
        <div className={styles.headerActions}>
          <button className="btn btn-secondary">
            <HiOutlinePrinter size={18} />
            Print ID Card
          </button>
          <button className="btn btn-primary">
            <HiOutlinePencil size={18} />
            Edit Student
          </button>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className={styles.contentGrid}>
        
        {/* Left Column - Profile Card */}
        <div className={styles.leftColumn}>
          <div className={`card ${styles.profileCard}`}>
            <div className={styles.profileHeader}>
              <div className={styles.profileAvatarLarge}>
                {student.avatar}
              </div>
              <h2 className={styles.profileName}>{student.name}</h2>
              <span className={styles.profileId}>{student.id}</span>
              <span className={`badge ${getStatusBadgeClass(student.status)} mt-2`}>
                {student.status}
              </span>
            </div>
            
            <div className={styles.profileDivider} />
            
            <div className={styles.profileDetails}>
              <div className={styles.detailRow}>
                <span className={styles.detailLabel}>Class</span>
                <span className={styles.detailValue}>{student.class} - {student.section}</span>
              </div>
              <div className={styles.detailRow}>
                <span className={styles.detailLabel}>Roll No</span>
                <span className={styles.detailValue}>{student.rollNo}</span>
              </div>
              <div className={styles.detailRow}>
                <span className={styles.detailLabel}>Gender</span>
                <span className={styles.detailValue}>{student.gender}</span>
              </div>
              <div className={styles.detailRow}>
                <span className={styles.detailLabel}>DOB</span>
                <span className={styles.detailValue}>{student.dob}</span>
              </div>
            </div>

            <div className={styles.profileDivider} />
            
            <div className={styles.contactSection}>
              <h3>Contact Info</h3>
              <div className={styles.contactItem}>
                <HiOutlinePhone className={styles.contactIcon} />
                <span>{student.phone}</span>
              </div>
              <div className={styles.contactItem}>
                <HiOutlineMail className={styles.contactIcon} />
                <span>{student.email}</span>
              </div>
              <div className={styles.contactItem}>
                <HiOutlineLocationMarker className={styles.contactIcon} />
                <span>{student.address}</span>
              </div>
            </div>
            
            <div className={styles.profileDivider} />
            
            <div className={styles.guardianSection}>
              <h3>Guardian Details</h3>
              <div className={styles.guardianInfo}>
                <div className={styles.guardianAvatar}>
                  <HiOutlineIdentification size={20} />
                </div>
                <div>
                  <h4>{student.guardian}</h4>
                  <span>Father</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Tabs & Content */}
        <div className={styles.rightColumn}>
          <div className={`card ${styles.tabsCard}`}>
            <div className="tabs" style={{ margin: 0, borderBottom: 'none' }}>
              <button 
                className={`tab ${activeTab === 'overview' ? 'active' : ''}`}
                onClick={() => setActiveTab('overview')}
              >
                Overview
              </button>
              <button 
                className={`tab ${activeTab === 'attendance' ? 'active' : ''}`}
                onClick={() => setActiveTab('attendance')}
              >
                Attendance
              </button>
              <button 
                className={`tab ${activeTab === 'academics' ? 'active' : ''}`}
                onClick={() => setActiveTab('academics')}
              >
                Academics
              </button>
              <button 
                className={`tab ${activeTab === 'fees' ? 'active' : ''}`}
                onClick={() => setActiveTab('fees')}
              >
                Fees
              </button>
              <button 
                className={`tab ${activeTab === 'documents' ? 'active' : ''}`}
                onClick={() => setActiveTab('documents')}
              >
                Documents
              </button>
            </div>
          </div>

          <div className={styles.tabContent}>
            {activeTab === 'overview' && (
              <div className="grid grid-2">
                {/* Attendance Summary */}
                <div className="card">
                  <div className="card-header">
                    <h3 className={styles.cardTitle}>
                      <HiOutlineClipboardCheck /> Attendance Overview
                    </h3>
                  </div>
                  <div className="card-body">
                    <div className={styles.summaryStats}>
                      <div className={styles.statBox}>
                        <span className={styles.statLabel}>Overall</span>
                        <span className={styles.statValue} style={{ color: 'var(--success)' }}>
                          {student.attendance}%
                        </span>
                      </div>
                      <div className={styles.statBox}>
                        <span className={styles.statLabel}>Total Days</span>
                        <span className={styles.statValue}>180</span>
                      </div>
                      <div className={styles.statBox}>
                        <span className={styles.statLabel}>Present</span>
                        <span className={styles.statValue}>169</span>
                      </div>
                    </div>
                    <div className={styles.chartWrapper}>
                      <Line data={attendanceChartData} options={chartOptions} />
                    </div>
                  </div>
                </div>

                {/* Fees Summary */}
                <div className="card">
                  <div className="card-header">
                    <h3 className={styles.cardTitle}>
                      <HiOutlineCreditCard /> Fee Status
                    </h3>
                    <span className={`badge ${getFeeBadgeClass(student.feeStatus)}`}>
                      {student.feeStatus}
                    </span>
                  </div>
                  <div className="card-body">
                    <div className={styles.feeBreakdown}>
                      <div className={styles.feeRow}>
                        <span>Total Payable (Yearly)</span>
                        <strong>Rs. 45,000</strong>
                      </div>
                      <div className={styles.feeRow}>
                        <span>Total Paid</span>
                        <strong style={{ color: 'var(--success)' }}>Rs. 25,000</strong>
                      </div>
                      <div className={styles.feeRow}>
                        <span>Pending Dues</span>
                        <strong style={{ color: 'var(--danger)' }}>
                          {student.feeStatus === 'Paid' ? 'Rs. 0' : 'Rs. 20,000'}
                        </strong>
                      </div>
                    </div>
                    <div className="mt-4">
                      <button className="btn btn-primary" style={{ width: '100%' }}>
                        Pay Now
                      </button>
                    </div>
                  </div>
                </div>

                {/* Recent Exams */}
                <div className="card" style={{ gridColumn: '1 / -1' }}>
                  <div className="card-header">
                    <h3 className={styles.cardTitle}>
                      <HiOutlineDocumentText /> Recent Exam Performance
                    </h3>
                  </div>
                  <div className="table-container" style={{ border: 'none', borderRadius: 0 }}>
                    <table className="table">
                      <thead>
                        <tr>
                          <th>Exam Name</th>
                          <th>Date</th>
                          <th>Total Marks</th>
                          <th>Obtained Marks</th>
                          <th>Grade</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>Unit Test 2</td>
                          <td>Sep 15, 2026</td>
                          <td>100</td>
                          <td>85</td>
                          <td><span className="badge badge-success">A</span></td>
                          <td>Passed</td>
                        </tr>
                        <tr>
                          <td>First Terminal</td>
                          <td>Jul 10, 2026</td>
                          <td>500</td>
                          <td>412</td>
                          <td><span className="badge badge-primary">A-</span></td>
                          <td>Passed</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}
            
            {activeTab !== 'overview' && (
              <div className="card">
                <div className="empty-state">
                  <div className="empty-state-icon">🚧</div>
                  <h3>Module Under Construction</h3>
                  <p>Detailed {activeTab} view will be implemented in subsequent phases.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
