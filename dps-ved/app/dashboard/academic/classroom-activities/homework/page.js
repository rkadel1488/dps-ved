'use client';
import ClassroomActivity from '@/components/ClassroomActivity/ClassroomActivity';

export default function HomeworkPage() {
  return (
    <ClassroomActivity
      storageKey="dps_homework"
      itemLabel="Homework"
      fields={[
        { name: 'subject', label: 'Subject', type: 'subject', required: true },
        { name: 'title', label: 'Title', required: true, placeholder: 'eg: Exercise 5.2, Q1-10' },
        { name: 'assignedDate', label: 'Assigned Date', type: 'date', required: true },
        { name: 'dueDate', label: 'Due Date', type: 'date', required: true },
        { name: 'description', label: 'Description', type: 'textarea' },
      ]}
      columns={['subject', 'title', 'assignedDate', 'dueDate']}
    />
  );
}
