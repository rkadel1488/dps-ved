'use client';
import { useAuth } from '@/lib/auth';
import { useStudents } from '@/lib/StudentContext';
import { schoolInfo, staffData } from '@/lib/mockData';
import { officialEmailOf } from '@/lib/staff';
import { useStoredList, styles } from '@/components/ClassroomActivity/ClassroomActivity';

// One daily timetable for the whole school: columns are periods/breaks, rows are class-sections.
// Times are worked out from the start time and each column's length, so changing one length shifts the rest.
const DEFAULT_SLOTS = [
  { id: 'assembly', label: 'Assembly', minutes: 15, isBreak: true, text: '', color: '#ffc000' },
  { id: 'p1', label: 'Period 1', minutes: 50 },
  { id: 'p2', label: 'Period 2', minutes: 45 },
  { id: 'recess', label: 'Recess', minutes: 10, isBreak: true, text: 'RECESS', color: '#daeef3' },
  { id: 'p3', label: 'Period 3', minutes: 45 },
  { id: 'p4', label: 'Period 4', minutes: 45 },
  { id: 'lunch', label: 'Break', minutes: 30, isBreak: true, text: 'LUNCH BREAK', color: '#b4c6e7' },
  { id: 'p5', label: 'Period 5', minutes: 45 },
  { id: 'p6', label: 'Period 6', minutes: 45 },
  { id: 'p7', label: 'Period 7', minutes: 55 },
  { id: 'dispersal', label: 'Dispersal', minutes: 5, isBreak: true, text: 'DISPERSAL', color: '#e2efda' },
];
const ROW_COLORS = ['#f8cbad', '#92d050'];
const NOT_CLASSES = ['Left', 'Pass-out'];

const toMin = (hhmm) => { const [h, m] = hhmm.split(':').map(Number); return h * 60 + m; };
const clock = (min) => `${Math.floor(min / 60) % 12 || 12}:${String(min % 60).padStart(2, '0')}`;

export default function RoutinePage() {
  const { user } = useAuth();
  const { classes } = useStudents();
  const [staff] = useStoredList('dps_staff', staffData);
  const [classTeachers] = useStoredList('dps_class_teachers', {});
  const [settings, setSettings] = useStoredList('dps_routine_settings', { start: '09:00', slots: DEFAULT_SLOTS });
  const [routine, setRoutine] = useStoredList('dps_class_routine', {});

  const isAdmin = user?.role === 'admin';
  const me = staff.find((s) => user && officialEmailOf(s) === user.email.toLowerCase());
  const canEdit = (key) => isAdmin || (me && (classTeachers[key] || []).includes(me.id));

  const rows = classes.filter((c) => !NOT_CLASSES.includes(c.name))
    .flatMap((c) => c.sections.map((sec) => ({ key: `${c.name}|${sec}`, label: `Class ${c.name} ${sec}` })));
  const mine = rows.filter((r) => canEdit(r.key));

  const { slots } = settings;
  let t = toMin(settings.start);
  const times = slots.map((s) => { const from = t; t += Number(s.minutes) || 0; return `${clock(from)} – ${clock(t)}`; });

  const setCell = (rowKey, slotId, value) => setRoutine((r) => ({ ...r, [rowKey]: { ...r[rowKey], [slotId]: value } }));
  const setSlots = (next) => setSettings({ ...settings, slots: next });
  const editSlot = (i, patch) => setSlots(slots.map((s, j) => (j === i ? { ...s, ...patch } : s)));
  const moveSlot = (i, d) => { const next = [...slots]; [next[i], next[i + d]] = [next[i + d], next[i]]; setSlots(next); };
  const addSlot = (isBreak) => setSlots([...slots, isBreak
    ? { id: `b${Date.now()}`, label: 'Break', minutes: 10, isBreak: true, text: 'BREAK', color: '#daeef3' }
    : { id: `p${Date.now()}`, label: `Period ${slots.filter((s) => !s.isBreak).length + 1}`, minutes: 45 }]);

  const th = { border: '1px solid #9ca3af', padding: '6px 8px', fontWeight: 700, fontSize: 13, textAlign: 'center' };
  const td = { border: '1px solid #9ca3af', padding: 4, fontSize: 13, fontWeight: 600, verticalAlign: 'middle', minWidth: 120 };

  return (
    <div className={styles.container}>
      <div className={styles.contentArea}>
        <p style={{ fontSize: 14, color: '#4b5563', marginTop: 0 }}>
          {isAdmin ? 'You can edit every class and the periods below.'
            : mine.length ? `You can edit the routine of ${mine.map((r) => r.label).join(', ')} (your class${mine.length > 1 ? 'es' : ''}).`
              : 'Only class teachers can edit a class routine. Ask the admin to assign you a class on Staff → Class Teacher.'}
          {(isAdmin || mine.length > 0) && ' Changes are saved as you type.'}
        </p>

        <div className={styles.tableWrap}>
          <table style={{ borderCollapse: 'collapse', width: '100%' }}>
            <thead>
              <tr><th colSpan={slots.length + 1} style={{ ...th, fontSize: 16, background: '#fff' }}>{schoolInfo.name}, {schoolInfo.address.split(',')[0]}</th></tr>
              <tr style={{ background: '#ffd966' }}>
                <th style={th}>Class</th>
                {slots.map((s) => <th key={s.id} style={th}>{s.label} ({s.minutes} min)</th>)}
              </tr>
              <tr style={{ background: '#ffff00' }}>
                <th style={th} />
                {slots.map((s, i) => <th key={s.id} style={{ ...th, whiteSpace: 'nowrap', background: s.isBreak ? '#b4c6e7' : undefined }}>{times[i]}</th>)}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, r) => {
                const editable = canEdit(row.key);
                return (
                  <tr key={row.key} style={{ background: ROW_COLORS[r % 2] }}>
                    <td style={{ ...td, minWidth: 90, background: editable && !isAdmin ? '#fde68a' : undefined }}>{row.label}</td>
                    {slots.map((s) => {
                      if (s.isBreak) {
                        // Break columns are one tall cell with the label written down it, as on the printed routine.
                        return r === 0 ? (
                          <td key={s.id} rowSpan={rows.length} style={{ ...td, minWidth: 40, background: s.color, textAlign: 'center', fontSize: 16, writingMode: 'vertical-rl', textOrientation: 'upright', letterSpacing: 4 }}>
                            {s.text}
                          </td>
                        ) : null;
                      }
                      const value = routine[row.key]?.[s.id] || '';
                      return (
                        <td key={s.id} style={td}>
                          {editable ? (
                            <textarea aria-label={`${row.label} ${s.label}`} value={value} rows={Math.max(2, value.split('\n').length)}
                              onChange={(e) => setCell(row.key, s.id, e.target.value)}
                              style={{ width: '100%', border: '1px dashed rgba(0,0,0,.25)', background: 'rgba(255,255,255,.35)', resize: 'vertical', font: 'inherit', fieldSizing: 'content', minHeight: 40 }} />
                          ) : <div style={{ whiteSpace: 'pre-wrap' }}>{value}</div>}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {isAdmin && (
          <div style={{ marginTop: 28 }}>
            <h3 style={{ marginBottom: 8 }}>Periods &amp; Breaks</h3>
            <label className={styles.label} htmlFor="r-start">School starts at</label>
            <input id="r-start" type="time" className={styles.inputField} style={{ maxWidth: 160 }} value={settings.start}
              onChange={(e) => e.target.value && setSettings({ ...settings, start: e.target.value })} />
            <div className={styles.tableWrap} style={{ marginTop: 12 }}>
              <table className={styles.table}>
                <thead><tr><th>Name</th><th>Minutes</th><th>Type</th><th>Text down the column</th><th>Order</th><th /></tr></thead>
                <tbody>
                  {slots.map((s, i) => (
                    <tr key={s.id}>
                      <td><input className={styles.inputField} aria-label={`Name of column ${i + 1}`} value={s.label} onChange={(e) => editSlot(i, { label: e.target.value })} /></td>
                      <td><input type="number" min="1" className={styles.inputField} style={{ width: 90 }} aria-label={`Minutes of ${s.label}`} value={s.minutes}
                        onChange={(e) => editSlot(i, { minutes: Math.max(1, Number(e.target.value) || 1) })} /></td>
                      <td>{s.isBreak ? 'Break' : 'Period'}</td>
                      <td>{s.isBreak && <input className={styles.inputField} aria-label={`Text of ${s.label}`} value={s.text} onChange={(e) => editSlot(i, { text: e.target.value })} />}</td>
                      <td style={{ whiteSpace: 'nowrap' }}>
                        <button type="button" className={styles.deleteBtn} aria-label={`Move ${s.label} left`} disabled={i === 0} onClick={() => moveSlot(i, -1)}>↑</button>{' '}
                        <button type="button" className={styles.deleteBtn} aria-label={`Move ${s.label} right`} disabled={i === slots.length - 1} onClick={() => moveSlot(i, 1)}>↓</button>
                      </td>
                      <td>
                        <button type="button" className={styles.deleteBtn} onClick={() => {
                          if (window.confirm(`Remove ${s.label}? Anything written in this column is removed from the routine.`)) setSlots(slots.filter((_, j) => j !== i));
                        }}>Remove</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
              <button type="button" className={styles.submitBtn} onClick={() => addSlot(false)}>+ Add Period</button>
              <button type="button" className={styles.submitBtn} style={{ background: '#6b7280' }} onClick={() => addSlot(true)}>+ Add Break</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
