'use client';
import NameListPage from '@/components/NameListPage/NameListPage';
import { useStoredList } from '@/components/ClassroomActivity/ClassroomActivity';
import { staffData } from '@/lib/mockData';

export default function UserTypePage() {
  const [staff] = useStoredList('dps_staff', staffData);
  return (
    <NameListPage
      storageKey="dps_user_types"
      itemLabel="User Type"
      fieldLabel="User Type"
      placeholder="Add Name"
      usage={(name) => staff.filter((s) => s.userType === name).length} // set by Assign User Type
      usageLabel="staff"
    />
  );
}
