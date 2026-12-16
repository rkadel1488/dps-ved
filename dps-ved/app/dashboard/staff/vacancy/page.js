'use client';
import { useState } from 'react';
import { useToast } from '@/components/Toast/ToastProvider';
import { staffPositions } from '@/lib/mockData';
import { resizeImage, sanitizeHtml } from '@/lib/image';
import { useStoredList, styles } from '@/components/ClassroomActivity/ClassroomActivity';
import RichTextEditor from '@/components/RichTextEditor/RichTextEditor';

const today = () => new Date().toISOString().slice(0, 10);
const blank = () => ({ position: '', expireDate: today(), description: '', image: '' });
const textOf = (html) => new DOMParser().parseFromString(html, 'text/html').body.textContent.trim();

export default function VacancyPage() {
  const toast = useToast();
  const [tab, setTab] = useState('add');
  const [vacancies, setVacancies] = useStoredList('dps_vacancies');
  const [positions] = useStoredList('dps_staff_positions', staffPositions);
  const [form, setForm] = useState(blank);
  const [fileKey, setFileKey] = useState(0);

  const pickImage = async (e) => {
    const file = e.target.files[0];
    if (!file) return setForm((f) => ({ ...f, image: '' }));
    if (!file.type.startsWith('image/')) return toast.error('Please choose an image file.');
    try {
      const image = await resizeImage(file, 800);
      setForm((f) => ({ ...f, image }));
    } catch {
      toast.error('Could not read that image.');
    }
  };

  const submit = (e) => {
    e.preventDefault();
    if (!textOf(form.description)) return toast.error('Description is required.');
    if (form.expireDate < today()) return toast.error('Expire date cannot be in the past.');
    setVacancies([{ id: Date.now(), ...form, position: form.position.trim(), description: sanitizeHtml(form.description), createdAt: today() }, ...vacancies]);
    setForm(blank());
    setFileKey((k) => k + 1);
    toast.success('Vacancy added.');
    setTab('list');
  };

  const remove = (v) => {
    if (!window.confirm(`Delete the vacancy for "${v.position}"?`)) return;
    setVacancies(vacancies.filter((x) => x.id !== v.id));
    toast.success('Vacancy deleted.');
  };

  const tabBtn = (key, label) => (
    <button className={`${styles.tab} ${tab === key ? styles.activeTab : ''}`} onClick={() => setTab(key)}>{label}</button>
  );
  const req = <span style={{ color: '#dc2626' }}> *</span>;

  return (
    <div className={styles.container}>
      <div className={styles.tabsContainer}>
        {tabBtn('add', 'Add Vacancy')}
        {tabBtn('list', `Vacancy (${vacancies.length})`)}
        {tabBtn('applications', 'Applications')}
      </div>
      <div className={styles.contentArea}>
        {tab === 'add' && (
          <form onSubmit={submit} className={styles.formContainer}>
            <div className={styles.formGroup}>
              <label className={styles.label} htmlFor="v-position">Position{req}</label>
              <input id="v-position" list="v-positions" className={styles.inputField} value={form.position} required
                onChange={(e) => setForm({ ...form, position: e.target.value })} />
              <datalist id="v-positions">{positions.map((p) => <option key={p} value={p} />)}</datalist>
            </div>
            <div className={styles.formGroup}>
              <label className={styles.label} htmlFor="v-expire">Expire Date{req}</label>
              <input id="v-expire" type="date" min={today()} className={styles.inputField} value={form.expireDate} required
                onChange={(e) => setForm({ ...form, expireDate: e.target.value })} />
            </div>
            <div className={styles.formGroup}>
              <label className={styles.label} htmlFor="v-description">Description{req}</label>
              <RichTextEditor id="v-description" label="Description" value={form.description}
                onChange={(description) => setForm((f) => ({ ...f, description }))} />
            </div>
            <div className={styles.formGroup}>
              <label className={styles.label} htmlFor="v-image">Image</label>
              <input key={fileKey} id="v-image" type="file" accept="image/*" className={styles.inputField} onChange={pickImage} />
              {form.image && <img src={form.image} alt="Vacancy image preview" style={{ maxWidth: 240, marginTop: 8, borderRadius: 6 }} />}
            </div>
            <button type="submit" className={styles.submitBtn}>Submit</button>
          </form>
        )}

        {tab === 'list' && (vacancies.length === 0 ? (
          <p className={styles.emptyState}>No vacancies added yet.</p>
        ) : (
          <div style={{ display: 'grid', gap: 16 }}>
            {vacancies.map((v) => {
              const expired = v.expireDate < today();
              return (
                <article key={v.id} style={{ border: '1px solid var(--border-light)', borderRadius: 8, padding: 16, display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                  {v.image && <img src={v.image} alt={`${v.position} vacancy`} style={{ width: 160, height: 120, objectFit: 'cover', borderRadius: 6 }} />}
                  <div style={{ flex: 1, minWidth: 240 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'baseline' }}>
                      <h3 style={{ margin: 0 }}>{v.position}</h3>
                      <button className={styles.deleteBtn} onClick={() => remove(v)}>Delete</button>
                    </div>
                    <p style={{ margin: '4px 0 8px', fontSize: 13, color: expired ? '#b91c1c' : '#15803d' }}>
                      {expired ? 'Expired' : 'Open'} · Expires {v.expireDate}
                    </p>
                    {/* sanitized with sanitizeHtml when saved */}
                    <div style={{ fontSize: 14 }} dangerouslySetInnerHTML={{ __html: v.description }} />
                  </div>
                </article>
              );
            })}
          </div>
        ))}

        {tab === 'applications' && (
          <p className={styles.emptyState}>
            No applications yet. Applications will appear here once a public careers page for applicants is set up.
          </p>
        )}
      </div>
    </div>
  );
}
