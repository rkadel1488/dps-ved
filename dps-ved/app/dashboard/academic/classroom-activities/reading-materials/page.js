'use client';
import ClassroomActivity from '@/components/ClassroomActivity/ClassroomActivity';

export default function ReadingMaterialsPage() {
  return (
    <ClassroomActivity
      storageKey="dps_reading_materials"
      itemLabel="Reading Material"
      fields={[
        { name: 'subject', label: 'Subject', type: 'subject', required: true },
        { name: 'title', label: 'Title', required: true, placeholder: 'eg: Chapter 4 Notes' },
        // shortcut: link only (Google Drive, YouTube, etc.); add file upload once Firebase Storage is connected.
        { name: 'link', label: 'Material Link', type: 'url', placeholder: 'https://...' },
        { name: 'description', label: 'Description', type: 'textarea' },
      ]}
      columns={['subject', 'title', 'link']}
    />
  );
}
