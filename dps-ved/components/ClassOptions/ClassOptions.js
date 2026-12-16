'use client';
import { useStudents } from '@/lib/StudentContext';

/** <option>s for every class, from the school's class list. */
export function ClassOptions() {
  const { classes } = useStudents();
  return classes.map((c) => <option key={c.id} value={c.name}>{c.name}</option>);
}

/** <option>s for the sections of `cls`; with no class chosen, every section in the school. */
export function SectionOptions({ cls }) {
  const { classes } = useStudents();
  const list = classes.find((c) => c.name === cls)?.sections || [...new Set(classes.flatMap((c) => c.sections))];
  return list.map((s) => <option key={s} value={s}>{s}</option>);
}
