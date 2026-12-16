'use client';
import { use } from 'react';
import Link from 'next/link';
import { styles } from '@/components/ClassroomActivity/ClassroomActivity';

// Fallback for menu items whose page isn't built yet; a real page at the same path takes priority.
export default function ComingSoonPage({ params }) {
  const { slug } = use(params);
  const title = slug[slug.length - 1].replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
  return (
    <div className={styles.contentArea}>
      <h2 style={{ marginTop: 0 }}>{title}</h2>
      <p className={styles.emptyState}>This page is coming soon.</p>
      <Link href="/dashboard">Back to Dashboard</Link>
    </div>
  );
}
