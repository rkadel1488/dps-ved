'use client';
import { Suspense, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useStudents } from '@/lib/StudentContext';
import { useToast } from '@/components/Toast/ToastProvider';
import { staffData, staffPositions, staffDepartments } from '@/lib/mockData';
import { useStoredList, styles } from '@/components/ClassroomActivity/ClassroomActivity';

const EMPLOYMENT_TYPES = ['Permanent', 'Temporary', 'Contract', 'Part Time'];
const RESIDENCY_TYPES = ['Resident', 'Non-Resident'];
const STAFF_TYPES = ['Teaching', 'Non-Teaching'];
const GENDERS = ['Male', 'Female', 'Other'];
const today = () => new Date().toISOString().slice(0, 10);

const blankStaff = () => ({
  name: '', nameNepali: '', personalEmail: '', officialEmail: '', phone: '', smsNumber: '', username: '',
  image: '', department: '', position: '', employmentType: '', residencyType: '', gender: '',
  staffType: 'Teaching', joinedDate: today(), noPermission: false, access: {},
});

// Shrinks the photo so it fits in browser storage. shortcut: stored as a small data URL, move to Firebase Storage later.
const resizeImage = (file) => new Promise((resolve, reject) => {
  const img = new Image();
  img.onload = () => {
    const scale = Math.min(1, 200 / Math.max(img.width, img.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(img.width * scale);
    canvas.height = Math.round(img.height * scale);
    canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
    URL.revokeObjectURL(img.src);
    resolve(canvas.toDataURL('image/jpeg', 0.8));
  };
  img.onerror = reject;
  img.src = URL.createObjectURL(file);
});

function Input({ label, required, children }) {
  return (
    <div className={styles.formGroup}>
      <label className={styles.label}>
        {label}{required && <span style={{ color: '#dc2626' }}>*</span>}
      </label>
      {children}
    </div>
  );
}

function SelectWithAdd({ value, onChange, options, onAdd, placeholder, required }) {
  return (
    <div style={{ display: 'flex', gap: 8 }}>
      <select className={styles.inputField} value={value} onChange={(e) => onChange(e.target.value)} required={required}>
        <option value="">{placeholder}</option>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
      <button type="button" className={styles.deleteBtn} style={{ color: '#2563eb', borderColor: '#bfdbfe', whiteSpace: 'nowrap' }} onClick={onAdd}>
        + Add New
      </button>
    </div>
  );
}

// Search params are empty while the page is prerendered, so read them inside Suspense (client-rendered).
export default function AddEditStaffPage() {
  return <Suspense><AddEditStaffForm /></Suspense>;
}

function AddEditStaffForm() {
  const id = useSearchParams().get('id');
  const router = useRouter();
  const toast = useToast();
  const { classes } = useStudents();
  const [staff, setStaff] = useStoredList('dps_staff', staffData);
  const [departments, setDepartments] = useStoredList('dps_staff_departments', staffDepartments);
  const [positions, setPositions] = useStoredList('dps_staff_positions', staffPositions);
  const editing = id ? staff.find((s) => s.id === id) : null;
  const [form, setForm] = useState(() => (editing ? { ...blankStaff(), ...editing, officialEmail: editing.officialEmail || editing.email } : blankStaff()));
  const [step, setStep] = useState(1);
  const set = (key) => (v) => setForm((f) => ({ ...f, [key]: v }));

  const addOption = (label, list, setList, key) => {
    const name = window.prompt(`New ${label} name`)?.trim();
    if (!name) return;
    if (list.some((o) => o.toLowerCase() === name.toLowerCase())) return toast.error(`${label} "${name}" already exists.`);
    setList([...list, name]);
    set(key)(name);
  };

  const pickImage = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) return toast.error('Please choose an image file.');
    try {
      set('image')(await resizeImage(file));
    } catch {
      toast.error('Could not read that image.');
    }
  };

  const toStep2 = (e) => {
    e.preventDefault();
    const others = staff.filter((s) => s.id !== editing?.id);
    const email = form.officialEmail.trim().toLowerCase();
    if (others.some((s) => (s.officialEmail || s.email).toLowerCase() === email)) {
      return toast.error('Another staff member already uses this official email.');
    }
    if (form.username && others.some((s) => s.username === form.username)) {
      return toast.error(`Username DPS-${form.username} is already taken.`);
    }
    setStep(2);
  };

  const toggleSection = (cls, section) => setForm((f) => {
    const current = f.access[cls] || [];
    const next = current.includes(section) ? current.filter((s) => s !== section) : [...current, section];
    return { ...f, access: { ...f.access, [cls]: next } };
  });
  const toggleClass = (cls, all) => setForm((f) => ({ ...f, access: { ...f.access, [cls]: all ? classes.find((c) => c.name === cls).sections : [] } }));

  const save = () => {
    const record = {
      ...form,
      email: form.officialEmail.trim(),
      avatar: form.image || `https://ui-avatars.com/api/?name=${encodeURIComponent(form.name)}&background=random`,
      accessLevel: form.noPermission ? 'No Access' : 'App user',
    };
    if (editing) {
      setStaff((list) => list.map((s) => (s.id === editing.id ? { ...s, ...record } : s)));
      toast.success(`${form.name} updated.`);
    } else {
      const next = Math.max(0, ...staff.map((s) => Number(String(s.id).replace(/\D/g, '')) || 0)) + 1;
      setStaff((list) => [...list, {
        ...record,
        id: `STF${String(next).padStart(3, '0')}`,
        dummyPassword: Math.random().toString(36).slice(2, 10),
        isShownInApp: true,
        status: 'Active',
      }]);
      toast.success(`${form.name} added.`);
    }
    router.push('/dashboard/staff');
  };

  const tabStyle = (active) => `${styles.tab} ${active ? styles.activeTab : ''}`;
  const stepStyle = (n) => ({
    flex: 1, padding: '14px 20px', fontWeight: 600, fontSize: 14,
    background: step === n ? '#7eaadb' : '#e8ebef', color: '#1f2937',
  });

  if (id && !editing) {
    return (
      <div className={styles.contentArea}>
        <p className={styles.emptyState}>Staff member {id} was not found. <Link href="/dashboard/staff">Back to Staff List</Link></p>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.tabsContainer}>
        <button className={tabStyle(true)}>{editing ? 'Edit Staff Detail' : 'Add Staff Detail'}</button>
        <Link className={tabStyle(false)} href="/dashboard/staff">Staff List</Link>
        <Link className={tabStyle(false)} href="/dashboard/staff?tab=disabled">Disabled List</Link>
      </div>

      <div className={styles.contentArea}>
        <div style={{ display: 'flex', maxWidth: 720, marginBottom: 24, borderRadius: 4, overflow: 'hidden' }}>
          <div style={stepStyle(1)}>1&nbsp;&nbsp;CREATE ACCOUNT</div>
          <div style={stepStyle(2)}>2&nbsp;&nbsp;ACCESS CLASS AND SECTION</div>
        </div>

        {step === 1 ? (
          <form onSubmit={toStep2} className={styles.formContainer}>
            <div className={styles.grid} style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))' }}>
              <Input label="Name" required>
                <input className={styles.inputField} value={form.name} onChange={(e) => set('name')(e.target.value)} required />
              </Input>
              <Input label="नाम (देवनागरीमा)">
                <input className={styles.inputField} value={form.nameNepali} onChange={(e) => set('nameNepali')(e.target.value)} lang="ne" />
              </Input>
              <Input label="Email">
                <input type="email" className={styles.inputField} value={form.personalEmail} onChange={(e) => set('personalEmail')(e.target.value)} />
              </Input>
              <Input label="Official Email" required>
                <input type="email" className={styles.inputField} value={form.officialEmail} onChange={(e) => set('officialEmail')(e.target.value)} required />
              </Input>
              <Input label="Phone">
                <input type="tel" className={styles.inputField} value={form.phone} onChange={(e) => set('phone')(e.target.value)} pattern="[0-9+\- ]{7,15}" title="7 to 15 digits" />
              </Input>
              <Input label="SMS Number">
                <input type="tel" className={styles.inputField} value={form.smsNumber} onChange={(e) => set('smsNumber')(e.target.value)} pattern="[0-9]{10}" title="10-digit mobile number" />
              </Input>
              <Input label="Username">
                <div style={{ display: 'flex' }}>
                  <span className={styles.inputField} style={{ width: 'auto', borderRadius: '6px 0 0 6px', background: '#eef1f4' }}>DPS-</span>
                  <input className={styles.inputField} style={{ borderRadius: '0 6px 6px 0' }} value={form.username} onChange={(e) => set('username')(e.target.value.replace(/\s/g, ''))} aria-label="Username" />
                </div>
              </Input>
              <Input label="Image">
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <input type="file" accept="image/*" className={styles.inputField} onChange={pickImage} />
                  {form.image && <img src={form.image} alt="Staff photo preview" style={{ width: 40, height: 40, borderRadius: '50%', objectFit: 'cover' }} />}
                </div>
              </Input>
              <Input label="Department" required>
                <SelectWithAdd value={form.department} onChange={set('department')} options={departments} placeholder="Select" required
                  onAdd={() => addOption('Department', departments, setDepartments, 'department')} />
              </Input>
              <Input label="Position" required>
                <SelectWithAdd value={form.position} onChange={set('position')} options={positions} placeholder="Select" required
                  onAdd={() => addOption('Position', positions, setPositions, 'position')} />
              </Input>
              <Input label="Employment Type">
                <select className={styles.inputField} value={form.employmentType} onChange={(e) => set('employmentType')(e.target.value)}>
                  <option value="">Select Employment Type</option>
                  {EMPLOYMENT_TYPES.map((o) => <option key={o}>{o}</option>)}
                </select>
              </Input>
              <Input label="Residency Type">
                <select className={styles.inputField} value={form.residencyType} onChange={(e) => set('residencyType')(e.target.value)}>
                  <option value="">Select Residency Type</option>
                  {RESIDENCY_TYPES.map((o) => <option key={o}>{o}</option>)}
                </select>
              </Input>
              <Input label="Gender" required>
                <select className={styles.inputField} value={form.gender} onChange={(e) => set('gender')(e.target.value)} required>
                  <option value="">Select Gender</option>
                  {GENDERS.map((o) => <option key={o}>{o}</option>)}
                </select>
              </Input>
              <Input label="Staff Type" required>
                <select className={styles.inputField} value={form.staffType} onChange={(e) => set('staffType')(e.target.value)} required>
                  {STAFF_TYPES.map((o) => <option key={o}>{o}</option>)}
                </select>
              </Input>
              <Input label="School Joined Date" required>
                <input type="date" className={styles.inputField} value={form.joinedDate} onChange={(e) => set('joinedDate')(e.target.value)} required />
              </Input>
            </div>

            <label style={{ display: 'flex', gap: 8, alignItems: 'center', margin: '8px 0 24px', fontSize: 14 }}>
              <input type="checkbox" checked={form.noPermission} onChange={(e) => set('noPermission')(e.target.checked)} />
              No Permission
            </label>
            <button type="submit" className={styles.submitBtn}>Continue »</button>
          </form>
        ) : (
          <>
            <p className={styles.label}>Choose the classes and sections {form.name} can access.</p>
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead><tr><th>Class</th><th>All</th><th>Sections</th></tr></thead>
                <tbody>
                  {classes.map((c) => {
                    const picked = form.access[c.name] || [];
                    return (
                      <tr key={c.id}>
                        <td><strong>{c.name}</strong></td>
                        <td>
                          <input type="checkbox" aria-label={`All sections of ${c.name}`}
                            checked={picked.length === c.sections.length}
                            onChange={(e) => toggleClass(c.name, e.target.checked)} />
                        </td>
                        <td style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 16px' }}>
                          {c.sections.map((s) => (
                            <label key={s} style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
                              <input type="checkbox" checked={picked.includes(s)} onChange={() => toggleSection(c.name, s)} />
                              {s}
                            </label>
                          ))}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
              <button type="button" className={styles.submitBtn} style={{ background: '#6b7280' }} onClick={() => setStep(1)}>« Back</button>
              <button type="button" className={styles.submitBtn} onClick={save}>{editing ? 'Update Staff' : 'Save Staff'}</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
