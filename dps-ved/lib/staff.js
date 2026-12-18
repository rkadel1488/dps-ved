// Shared staff rules used by Staff Add/Edit and Staff Import, so both validate and save the same way.

export const USERNAME_PREFIX = 'DPS-';
export const EMPLOYMENT_TYPES = ['Permanent', 'Temporary', 'Contract', 'Part Time'];
export const RESIDENCY_TYPES = ['Resident', 'Non-Resident'];
export const STAFF_TYPES = ['Admin', 'Teaching', 'Non-Teaching', 'Non-Teaching (Technical)'];
export const GENDERS = ['Male', 'Female', 'Other'];

// Import columns, in sample-file order. `required` matches the Add/Edit form.
export const IMPORT_FIELDS = [
  { key: 'name', label: 'Name', required: true },
  { key: 'nameNepali', label: 'Name (Nepali)' },
  { key: 'personalEmail', label: 'Email' },
  { key: 'officialEmail', label: 'Official Email', required: true },
  { key: 'phone', label: 'Phone' },
  { key: 'smsNumber', label: 'SMS Number' },
  { key: 'username', label: 'Username' },
  { key: 'department', label: 'Department', required: true },
  { key: 'position', label: 'Position', required: true },
  { key: 'employmentType', label: 'Employment Type', options: EMPLOYMENT_TYPES },
  { key: 'residencyType', label: 'Residency Type', options: RESIDENCY_TYPES },
  { key: 'gender', label: 'Gender', required: true, options: GENDERS },
  { key: 'staffType', label: 'Staff Type', required: true, options: STAFF_TYPES },
  { key: 'joinedDate', label: 'School Joined Date', required: true },
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const norm = (v) => String(v ?? '').trim();
export const officialEmailOf = (s) => (s.officialEmail || s.email || '').toLowerCase();

// Excel gives dates as serial numbers or text; return YYYY-MM-DD or '' if unreadable.
export function toIsoDate(value) {
  if (typeof value === 'number') {
    const d = new Date(Math.round((value - 25569) * 86400000)); // Excel epoch 1899-12-30
    return isNaN(d) ? '' : d.toISOString().slice(0, 10);
  }
  const text = norm(value);
  if (/^\d{4}-\d{2}-\d{2}$/.test(text)) return text;
  const d = new Date(text);
  return text && !isNaN(d) ? d.toISOString().slice(0, 10) : '';
}

/**
 * Turns mapped spreadsheet rows into staff records.
 * mapping: { fieldKey: columnName }. Returns { rows: [{ line, record, errors }] }.
 * Duplicates are checked against existing staff and against earlier rows in the same file.
 * partial: skip required checks (used by updates, where a blank cell keeps the old value).
 */
export function validateStaffRows(rawRows, mapping, existingStaff, { partial = false } = {}) {
  const emails = new Set(existingStaff.map(officialEmailOf));
  const usernames = new Set(existingStaff.map((s) => s.username).filter(Boolean));
  return rawRows.map((raw, i) => {
    const errors = [];
    const record = {};
    for (const f of IMPORT_FIELDS) {
      const col = mapping[f.key];
      let v = col ? norm(raw[col]) : '';
      if (f.key === 'joinedDate') v = col ? toIsoDate(raw[col]) : '';
      if (f.options && v) {
        const match = f.options.find((o) => o.toLowerCase() === v.toLowerCase());
        if (!match) errors.push(`${f.label} must be one of: ${f.options.join(', ')}`);
        v = match || v;
      }
      if (f.required && !v && !partial) errors.push(`${f.label} is required`);
      record[f.key] = v;
    }
    if (record.officialEmail && !EMAIL_RE.test(record.officialEmail)) errors.push('Official Email is not a valid email');
    if (record.personalEmail && !EMAIL_RE.test(record.personalEmail)) errors.push('Email is not a valid email');
    const email = record.officialEmail.toLowerCase();
    if (email && emails.has(email)) errors.push('Official Email is already used');
    if (record.username) {
      if (!record.username.toUpperCase().startsWith(USERNAME_PREFIX)) {
        errors.push(`Username must start with the school prefix ${USERNAME_PREFIX}`);
      } else {
        record.username = record.username.slice(USERNAME_PREFIX.length).replace(/\s/g, '');
        if (usernames.has(record.username)) errors.push('Username is already taken');
      }
    }
    if (!errors.length) {
      emails.add(email);
      if (record.username) usernames.add(record.username);
    }
    return { line: i + 2, record, errors }; // +2: header row and 1-based rows, as Excel shows them
  });
}

const SAME_KEYS = Object.fromEntries(IMPORT_FIELDS.map((f) => [f.key, f.key]));
/** A staff member's value as it appears in the Excel file. */
export const staffCell = (s, key) => (key === 'officialEmail' ? officialEmailOf(s)
  : key === 'username' ? (s.username ? USERNAME_PREFIX + s.username : '') : s[key] ?? '');

/**
 * Update rows: matched by Staff ID (mapping.id); a blank cell keeps the current value.
 * Returns [{ line, record, errors }] where record holds the staff id and every merged field.
 */
export function validateStaffUpdates(rawRows, mapping, existingStaff) {
  const working = existingStaff.map((s) => ({ ...s })); // earlier rows' changes count for later duplicate checks
  const seen = new Set();
  return rawRows.map((raw, i) => {
    const line = i + 2;
    const id = norm(mapping.id ? raw[mapping.id] : '').toUpperCase();
    const current = working.find((s) => String(s.id).toUpperCase() === id);
    const fail = (msg) => ({ line, record: { id }, errors: [msg] });
    if (!id) return fail('Staff ID is required');
    if (!current) return fail(`No staff with ID ${id}`);
    if (seen.has(current.id)) return fail('This Staff ID appears more than once in the file');
    seen.add(current.id);
    const merged = {};
    for (const f of IMPORT_FIELDS) {
      const cell = mapping[f.key] ? raw[mapping[f.key]] : '';
      merged[f.key] = norm(cell) !== '' ? cell : staffCell(current, f.key);
    }
    const [res] = validateStaffRows([merged], SAME_KEYS, working.filter((s) => s !== current), { partial: true });
    res.line = line;
    res.record.id = current.id;
    if (!res.errors.length) Object.assign(current, res.record, { email: res.record.officialEmail || current.email });
    return res;
  });
}

/** Builds full staff records with ids, ready to append to the stored staff list. */
export function createStaff(records, existingStaff) {
  let next = Math.max(0, ...existingStaff.map((s) => Number(String(s.id).replace(/\D/g, '')) || 0));
  return records.map((r) => ({
    access: {}, noPermission: false, image: '',
    ...r,
    id: `STF${String(++next).padStart(3, '0')}`,
    email: r.officialEmail,
    avatar: r.image || `https://ui-avatars.com/api/?name=${encodeURIComponent(r.name)}&background=random`,
    accessLevel: r.noPermission ? 'No Access' : 'App user',
    dummyPassword: Math.random().toString(36).slice(2, 10),
    isShownInApp: true,
    status: 'Active',
  }));
}

/** Adds any department/position names not already in the lists (case-insensitive). */
export const mergeNames = (list, names) => {
  const out = [...list];
  for (const n of names) if (n && !out.some((o) => o.toLowerCase() === n.toLowerCase())) out.push(n);
  return out;
};
