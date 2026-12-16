'use client';
import ClassroomActivity from '@/components/ClassroomActivity/ClassroomActivity';

export default function DailyReportPage() {
  return (
    <ClassroomActivity
      storageKey="dps_daily_reports"
      itemLabel="Daily Report"
      fields={[
        { name: 'date', label: 'Date', type: 'date', required: true },
        { name: 'subject', label: 'Subject', type: 'subject', required: true },
        { name: 'topic', label: 'Topic Covered', required: true, placeholder: 'eg: Quadratic equations' },
        { name: 'remarks', label: 'Remarks', type: 'textarea' },
      ]}
      columns={['date', 'subject', 'topic', 'remarks']}
    />
  );
}
