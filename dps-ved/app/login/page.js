'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth';
import styles from './login.module.css';
import { HiOutlineEye, HiOutlineEyeOff, HiOutlineMail, HiOutlineLockClosed } from 'react-icons/hi';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signIn } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const result = await signIn(email, password);
      if (result.success) {
        router.push('/dashboard');
      } else {
        setError(result.error);
      }
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.loginPage}>
      {/* Left Panel - Branding */}
      <div className={styles.brandPanel}>
        <div className={styles.brandContent}>
          <div className={styles.brandLogo}>
            <div className={styles.logoCircle}>
              <span>DPS</span>
            </div>
          </div>
          <h1 className={styles.brandTitle}>Delhi Public School</h1>
          <p className={styles.brandSubtitle}>School Management System</p>

          <div className={styles.features}>
            <div className={styles.featureItem}>
              <div className={styles.featureIcon}>📚</div>
              <div>
                <h3>Academic Excellence</h3>
                <p>Manage classes, exams, and results with ease</p>
              </div>
            </div>
            <div className={styles.featureItem}>
              <div className={styles.featureIcon}>📊</div>
              <div>
                <h3>Real-time Analytics</h3>
                <p>Track attendance, performance, and finances</p>
              </div>
            </div>
            <div className={styles.featureItem}>
              <div className={styles.featureIcon}>🔔</div>
              <div>
                <h3>Instant Notifications</h3>
                <p>Keep parents and staff informed in real-time</p>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.brandFooter}>
          <div style={{ marginBottom: '8px', fontSize: '13px' }}>
            <a href="/privacy-policy" style={{ color: 'rgba(255,255,255,0.8)', textDecoration: 'none' }}>Privacy Policy</a>
            <span style={{ margin: '0 8px', color: 'rgba(255,255,255,0.4)' }}>|</span>
            <a href="/terms-and-conditions" style={{ color: 'rgba(255,255,255,0.8)', textDecoration: 'none' }}>Terms & Conditions</a>
          </div>
          <p>Powered by DPS Ved &copy; {new Date().getFullYear()}</p>
        </div>

        {/* Decorative elements */}
        <div className={styles.circle1} />
        <div className={styles.circle2} />
        <div className={styles.circle3} />
      </div>

      {/* Right Panel - Login Form */}
      <div className={styles.formPanel}>
        <div className={styles.formContainer}>
          <div className={styles.formHeader}>
            <div className={styles.mobileLogo}>
              <div className={styles.mobileLogoCircle}>
                <span>DPS</span>
              </div>
            </div>
            <h2>Welcome Back</h2>
            <p>Sign in to your account to continue</p>
          </div>

          {error && (
            <div className={styles.errorMessage}>
              <span>⚠️</span>
              <p>{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.inputGroup}>
              <label htmlFor="email">Email Address</label>
              <div className={styles.inputWrapper}>
                <HiOutlineMail className={styles.inputIcon} size={18} />
                <input
                  id="email"
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@dps.edu"
                  required
                  autoComplete="email"
                />
              </div>
            </div>

            <div className={styles.inputGroup}>
              <label htmlFor="password">Password</label>
              <div className={styles.inputWrapper}>
                <HiOutlineLockClosed className={styles.inputIcon} size={18} />
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  className={styles.eyeBtn}
                  onClick={() => setShowPassword(!showPassword)}
                  tabIndex={-1}
                >
                  {showPassword ? <HiOutlineEyeOff size={18} /> : <HiOutlineEye size={18} />}
                </button>
              </div>
            </div>

            <div className={styles.formActions}>
              <label className={styles.rememberMe}>
                <input type="checkbox" />
                <span>Remember me</span>
              </label>
              <a href="#" className={styles.forgotLink} onClick={(e) => { e.preventDefault(); alert('Password reset coming soon!'); }}>Forgot Password?</a>
            </div>

            <button
              type="submit"
              className={styles.submitBtn}
              disabled={loading}
            >
              {loading ? (
                <span className={styles.loadingState}>
                  <span className="spinner" style={{ width: 18, height: 18, borderColor: 'rgba(255,255,255,0.3)', borderTopColor: 'white' }} />
                  Signing in...
                </span>
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          <div className={styles.demoCredentials}>
            <p className={styles.demoTitle}>Demo Credentials</p>
            <div className={styles.demoGrid}>
              <button type="button" className={styles.demoBtn} onClick={() => { setEmail('admin@dps.edu'); setPassword('admin123'); }}>
                <span className={styles.demoBadge} style={{ background: '#4384E8' }}>Admin</span>
                <span className={styles.demoEmail}>admin@dps.edu</span>
              </button>
              <button type="button" className={styles.demoBtn} onClick={() => { setEmail('teacher@dps.edu'); setPassword('teacher123'); }}>
                <span className={styles.demoBadge} style={{ background: '#10B981' }}>Teacher</span>
                <span className={styles.demoEmail}>teacher@dps.edu</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
