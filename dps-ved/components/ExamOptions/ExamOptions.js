'use client';
import { useStoredList } from '@/components/ClassroomActivity/ClassroomActivity';
import { initialExams } from '@/lib/exams';

/** <option>s for every visible exam created on Exam Management → Add Exam. */
export default function ExamOptions() {
  const [exams] = useStoredList('dps_exams', initialExams);
  return exams.filter((e) => e.visible).map((e) => <option key={e.id} value={e.id}>{e.name}</option>);
}
