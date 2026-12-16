'use client';
import NameListPage from '@/components/NameListPage/NameListPage';
import { useStoredList } from '@/components/ClassroomActivity/ClassroomActivity';
import { staffData, staffPositions } from '@/lib/mockData';

export default function StaffPositionPage() {
  const [staff] = useStoredList('dps_staff', staffData);
  return (
    <NameListPage
      storageKey="dps_staff_positions" // same list as the Position dropdown on Staff Add/Edit
      initial={staffPositions}
      itemLabel="Staff Position"
      fieldLabel="Add Staff Position (this will get displayed in mobile app. eg: Director, Primary-level-teacher, etc)"
      placeholder="Add level"
      usage={(name) => staff.filter((s) => s.position === name).length}
      usageLabel="staff"
    />
  );
}
