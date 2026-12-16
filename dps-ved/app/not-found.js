'use client';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center', 
      justifyContent: 'center', height: '100vh', textAlign: 'center',
      padding: '20px'
    }}>
      <h1 style={{ fontSize: '4rem', fontWeight: 'bold', color: '#10B981', margin: '0' }}>404</h1>
      <h2 style={{ fontSize: '1.5rem', marginBottom: '24px' }}>Oops! Page Not Found</h2>
      <p style={{ color: '#6b7280', marginBottom: '32px', maxWidth: '400px' }}>
        The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
      </p>
      <Link href="/dashboard" style={{
        background: '#10B981', color: '#fff', padding: '10px 24px', 
        borderRadius: '6px', textDecoration: 'none', fontWeight: '500'
      }}>
        Go Back Home
      </Link>
    </div>
  );
}
