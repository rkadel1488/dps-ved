'use client';
import ClassroomActivity, { useStoredList } from '@/components/ClassroomActivity/ClassroomActivity';

export default function AssignmentPage() {
  const [categories] = useStoredList('dps_assignment_categories');
  return (
    <ClassroomActivity
      storageKey="dps_assignments"
      itemLabel="Assignment"
      fields={[
        { name: 'subject', label: 'Subject', type: 'subject', required: true },
        { name: 'category', label: 'Category', type: 'select', options: categories },
        { name: 'title', label: 'Title', required: true, placeholder: 'eg: Chapter 3 Project' },
        { name: 'assignedDate', label: 'Assigned Date', type: 'date', required: true },
        { name: 'dueDate', label: 'Due Date', type: 'date', required: true },
        { name: 'fullMarks', label: 'Full Marks', type: 'number' },
        { name: 'description', label: 'Description', type: 'textarea' },
      ]}
      columns={['subject', 'category', 'title', 'assignedDate', 'dueDate', 'fullMarks']}
    />
  );
}
