'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import styles from './add.module.css';
import { HiOutlineUserAdd, HiOutlineClipboardList, HiOutlineSearch, HiOutlineTrash, HiPlus } from 'react-icons/hi';
import { useStudents } from '@/lib/StudentContext';
import { useToast } from '@/components/Toast/ToastProvider';
import { adToBs, bsToAd } from '@/utils/dateConverter';
import { countries, nationalities, getProvinces, getDistricts, getMunicipalities } from '@/utils/locationData';

export default function AddStudentPage() {
  const router = useRouter();
  const { classes, addStudent, students } = useStudents();
  const { success, error } = useToast();
  
  const [siblingSearch, setSiblingSearch] = useState('');
  const [siblingMatches, setSiblingMatches] = useState([]);
  const [selectedSiblings, setSelectedSiblings] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    gender: 'Male',
    class: '',
    section: '',
    rollNo: '',
  });

  const [adDate, setAdDate] = useState('');
  const [bsDate, setBsDate] = useState('');
  const [sessionType, setSessionType] = useState('Current Session');
  
  const [permAddress, setPermAddress] = useState({
    country: 'Nepal',
    province: '',
    district: '',
    municipality: '',
    address: ''
  });

  const [currAddress, setCurrAddress] = useState({
    sameAsPermanent: false,
    country: 'Nepal',
    province: '',
    district: '',
    municipality: '',
    address: ''
  });
  
  const [fileNames, setFileNames] = useState({
    student: 'No file chosen',
    father: 'No file chosen',
    mother: 'No file chosen',
    guardian: 'No file chosen'
  });

  const [physical, setPhysical] = useState({
    heightUnit: 'Feet & Inch',
    heightFeet: '',
    heightInches: '',
    heightCm: '',
    weightUnit: 'Kgs',
    weight: '',
    bmi: ''
  });

  useEffect(() => {
    let heightMeters = 0;
    if (physical.heightUnit === 'Feet & Inch') {
      const ft = parseFloat(physical.heightFeet) || 0;
      const inch = parseFloat(physical.heightInches) || 0;
      const totalInches = (ft * 12) + inch;
      heightMeters = totalInches * 0.0254;
    } else if (physical.heightUnit === 'Cm') {
      const cm = parseFloat(physical.heightCm) || 0;
      heightMeters = cm / 100;
    }

    let w = parseFloat(physical.weight) || 0;
    if (physical.weightUnit === 'Lbs') {
      w = w * 0.453592;
    }
    
    if (heightMeters > 0 && w > 0) {
      const bmiVal = w / (heightMeters * heightMeters);
      setTimeout(() => setPhysical(prev => ({ ...prev, bmi: bmiVal.toFixed(2) })), 0);
    } else {
      setTimeout(() => setPhysical(prev => ({ ...prev, bmi: '' })), 0);
    }
  }, [physical.heightUnit, physical.heightFeet, physical.heightInches, physical.heightCm, physical.weightUnit, physical.weight]);

  const handleFileChange = (field) => (e) => {
    setFileNames({
      ...fileNames,
      [field]: e.target.files[0]?.name || 'No file chosen'
    });
  };

  const handlePermAddressChange = (field, value) => {
    const updated = { ...permAddress, [field]: value };
    if (field === 'country') { updated.province = ''; updated.district = ''; updated.municipality = ''; }
    if (field === 'province') { updated.district = ''; updated.municipality = ''; }
    if (field === 'district') { updated.municipality = ''; }
    
    setPermAddress(updated);
    if (currAddress.sameAsPermanent) {
      setCurrAddress({ ...currAddress, ...updated, sameAsPermanent: true });
    }
  };

  const handleCurrAddressChange = (field, value) => {
    const updated = { ...currAddress, [field]: value };
    if (field === 'country') { updated.province = ''; updated.district = ''; updated.municipality = ''; }
    if (field === 'province') { updated.district = ''; updated.municipality = ''; }
    if (field === 'district') { updated.municipality = ''; }
    
    setCurrAddress(updated);
  };

  const toggleSameAsPermanent = (e) => {
    const checked = e.target.checked;
    if (checked) {
      setCurrAddress({ ...permAddress, sameAsPermanent: true });
    } else {
      setCurrAddress({ ...currAddress, sameAsPermanent: false });
    }
  };

  const handleClassChange = (e) => {
    setFormData({ ...formData, class: e.target.value, section: '' });
  };

  const handleAdChange = (e) => {
    setAdDate(e.target.value);
  };

  const handleBsChange = (e) => {
    setBsDate(e.target.value);
  };

  const convertToBs = () => {
    if (adDate) setBsDate(adToBs(adDate));
  };

  const convertToAd = () => {
    if (bsDate) setAdDate(bsToAd(bsDate));
  };

  const selectedClassObj = classes.find(c => c.name === formData.class);
  const sections = selectedClassObj ? selectedClassObj.sections : [];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.class || !formData.section) {
      error("Please fill required fields (Name, Class, Section)");
      return;
    }
    
    const newStudentId = formData.id || `STU${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`;
    
    addStudent({
      id: Math.floor(Math.random() * 100000), // Numeric ID
      studentId: newStudentId,
      name: formData.name,
      class: formData.class,
      section: formData.section,
      gender: formData.gender,
      rollNo: formData.rollNo,
      session: sessionType,
      phone: '',
      photo: 'https://via.placeholder.com/40',
      bsDate,
      adDate,
      religion: formData.religion,
      caste: formData.caste,
      citizenship: formData.citizenship,
      differentlyAbled: formData.differentlyAbled,
      permAddress,
      currAddress,
      fatherName: formData.fatherName,
      motherName: formData.motherName,
      admittedYear: formData.admittedYear
    });
    
    success("Student added successfully!");
    router.push('/dashboard/students/list');
  };

  return (
    <div className={styles.addPage}>
      <div className={styles.card}>
        <h1 className={styles.header}>Add New Student</h1>
        
        <div className={styles.topActions}>
          <button 
            type="button"
            className={styles.actionBtn} 
            style={{
              background: sessionType === 'Current Session' ? '#e7f1ff' : '#f8f9fa', 
              color: sessionType === 'Current Session' ? '#0b5ed7' : '#4a90e2', 
              borderColor: '#0b5ed7'
            }}
            onClick={() => setSessionType('Current Session')}
          >
            <HiOutlineUserAdd size={16} /> Add to Current Session
          </button>
          <button 
            type="button"
            className={styles.actionBtn} 
            style={{
              background: sessionType === 'Next Session' ? '#e7f1ff' : '#f8f9fa', 
              color: sessionType === 'Next Session' ? '#0b5ed7' : '#4a90e2', 
              borderColor: '#0b5ed7'
            }}
            onClick={() => setSessionType('Next Session')}
          >
            <HiOutlineUserAdd size={16} /> New Enrollment For Next Session
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Basic Info */}
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Basic Info</h2>
            <div className={styles.formGrid}>
              <div className={styles.formGroup}>
                <label>Student&apos;s Image</label>
                <div className={styles.fileInputWrapper}>
                  <label className={styles.fileInputBtn}>
                    Choose File
                    <input type="file" style={{ display: 'none' }} onChange={handleFileChange('student')} />
                  </label>
                  <span className={styles.fileInputText}>{fileNames.student}</span>
                </div>
              </div>
              <div className={styles.formGroup}>
                <label>Full Name <span className={styles.required}>*</span></label>
                <input type="text" className={styles.input} required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
              </div>
              <div className={styles.formGroup}>
                <label>नाम (देवनागरीमा)</label>
                <input type="text" className={styles.input} />
              </div>
              <div className={styles.formGroup}>
                <label>Gender <span className={styles.required}>*</span></label>
                <select className={styles.select} value={formData.gender} onChange={e => setFormData({...formData, gender: e.target.value})}>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className={styles.formGroup}>
                <label style={{display: 'flex', justifyContent: 'space-between', width: '100%'}}>
                  Date of Birth - BS 
                  <span onClick={convertToBs} style={{color: '#4a90e2', cursor: 'pointer', fontSize: '12px', fontWeight: 'normal'}}>Auto Convert</span>
                </label>
                <input type="text" className={styles.input} value={bsDate} onChange={handleBsChange} />
              </div>
              <div className={styles.formGroup}>
                <label style={{display: 'flex', justifyContent: 'space-between', width: '100%'}}>
                  Date of Birth - AD 
                  <span onClick={convertToAd} style={{color: '#4a90e2', cursor: 'pointer', fontSize: '12px', fontWeight: 'normal'}}>Auto Convert</span>
                </label>
                <input type="text" className={styles.input} placeholder="YYYY-MM-DD" value={adDate} onChange={handleAdChange} />
              </div>
              <div className={styles.formGroup}>
                <label>Blood Group</label>
                <select className={styles.select}>
                  <option value="">Select</option>
                  <option value="A+">A+</option>
                  <option value="A-">A-</option>
                  <option value="B+">B+</option>
                  <option value="B-">B-</option>
                  <option value="O+">O+</option>
                  <option value="O-">O-</option>
                  <option value="AB+">AB+</option>
                  <option value="AB-">AB-</option>
                </select>
              </div>
              <div className={styles.formGroup}>
                <label>Quota/Category</label>
                <select className={styles.select}>
                  <option value="">Select</option>
                  <option value="Female">Female</option>
                  <option value="EDJ*">EDJ*</option>
                  <option value="Dalits">Dalits</option>
                  <option value="Madhesi">Madhesi</option>
                  <option value="Other">Other</option>
                  <option value="Janajati">Janajati</option>
                </select>
              </div>
            </div>
          </div>

          {/* Account Info */}
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Account Info</h2>
            <div className={styles.formGrid}>
              <div className={styles.formGroup}>
                <label>Last Inserted ID</label>
                <input type="text" className={styles.input} />
              </div>
              <div className={styles.formGroup}>
                <label>Student ID (Student Unique Username) <span className={styles.required}>*</span></label>
                <div style={{display: 'flex', gap: 0}}>
                  <input type="text" className={styles.input} disabled value="DPS-" style={{width: '60px', backgroundColor: '#f1f3f5', borderRight: 'none', borderTopRightRadius: 0, borderBottomRightRadius: 0}}/>
                  <input type="text" className={styles.input} style={{flexGrow: 1, borderTopLeftRadius: 0, borderBottomLeftRadius: 0}} />
                </div>
              </div>
              <div className={styles.formGroup}>
                <label>Student Previous Code (If Exists)</label>
                <input type="text" className={styles.input} />
              </div>
              <div className={styles.formGroup}>
                <label>Student&apos;s Email</label>
                <input type="email" className={styles.input} />
              </div>
            </div>
          </div>

          {/* Academic Info */}
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Academic Info</h2>
            <div className={styles.formGrid}>
              <div className={styles.formGroup}>
                <label>Class <span className={styles.required}>*</span></label>
                <select className={styles.select} required value={formData.class} onChange={handleClassChange}>
                  <option value="">Select Class</option>
                  {classes.map(c => <option key={c.name} value={c.name}>{c.name}</option>)}
                </select>
              </div>
              <div className={styles.formGroup}>
                <label>Section <span className={styles.required}>*</span></label>
                <select className={styles.select} required value={formData.section} onChange={e => setFormData({...formData, section: e.target.value})}>
                  <option value="">Select Section</option>
                  {sections.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div className={styles.formGroup}>
                <label>Admitted Date <span className={styles.required}>*</span></label>
                <input type="text" className={styles.input} defaultValue="2026-09-23"/>
              </div>
              <div className={styles.formGroup}>
                <label>Joined Date <span className={styles.required}>*</span></label>
                <input type="text" className={styles.input} defaultValue="2026-09-23"/>
              </div>
              <div className={styles.formGroup}>
                <label>Admitted Year <span className={styles.required}>*</span></label>
                <input type="text" className={styles.input} />
              </div>
              <div className={styles.formGroup}>
                <label>Last Inserted Roll No.</label>
                <input type="text" className={styles.input} />
              </div>
              <div className={styles.formGroup}>
                <label>Class Roll No.</label>
                <input type="text" className={styles.input} value={formData.rollNo} onChange={e => setFormData({...formData, rollNo: e.target.value})}/>
              </div>
              <div className={styles.formGroup}>
                <label>Symbol Number</label>
                <input type="text" className={styles.input} />
              </div>
              <div className={styles.formGroup}>
                <label>Team</label>
                <input type="text" className={styles.input} />
              </div>
              <div className={styles.formGroup}>
                <label>Coaching</label>
                <select className={styles.select}>
                  <option value="">Select Coaching</option>
                  <option value="Physics">Physics</option>
                  <option value="Chemistry">Chemistry</option>
                  <option value="Biology">Biology</option>
                  <option value="Mathematics">Mathematics</option>
                  <option value="Computer Science">Computer Science</option>
                  <option value="Accountancy">Accountancy</option>
                  <option value="Business Studies">Business Studies</option>
                  <option value="Economics">Economics</option>
                  <option value="Applied Math">Applied Math</option>
                  <option value="Entrepreneurship">Entrepreneurship</option>
                  <option value="English">English</option>
                  <option value="Nepali">Nepali</option>
                  <option value="Hindi">Hindi</option>
                  <option value="Science">Science</option>
                </select>
              </div>
              <div className={styles.formGroup}>
                <label>Transportation Mode</label>
                <select className={styles.select}>
                  <option value="">Select Mode</option>
                  <option value="Walking">Walking</option>
                  <option value="Bus">Bus</option>
                  <option value="Guardian">Guardian</option>
                </select>
              </div>
              <div className={styles.formGroup}>
                <label>Tea/Breakfast</label>
                <select className={styles.select}>
                  <option value="">Select value</option>
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </select>
              </div>
              <div className={styles.formGroup}>
                <label>Lunch/Snacks</label>
                <select className={styles.select}><option>No</option><option>Yes</option></select>
              </div>
              <div className={styles.formGroup}>
                <label>Vegetarian</label>
                <select className={styles.select}><option>No</option><option>Yes</option></select>
              </div>
              <div className={styles.formGroup}>
                <label>Enrollment</label>
                <select className={styles.select}><option>Day Scholar</option></select>
              </div>
              <div className={styles.formGroup}>
                <label>IEMIS Number</label>
                <input type="text" className={styles.input} />
              </div>
            </div>
          </div>

          {/* Personal Info */}
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Personal Info</h2>
            <div className={styles.formGrid}>
              <div className={styles.formGroup}>
                <label>SMS Mobile Number</label>
                <input type="text" className={styles.input} />
              </div>
              <div className={styles.formGroup}>
                <label>Phone</label>
                <input type="text" className={styles.input} />
              </div>
              <div className={styles.formGroup}>
                <label>Nationality</label>
                <select className={styles.select}>
                  <option value="">Select Nationality</option>
                  {nationalities.map(n => <option key={n} value={n}>{n}</option>)}
                </select>
              </div>
            </div>
          </div>

          {/* Physical Measurements */}
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Physical Measurements</h2>
            <div className={styles.formGrid}>
              <div className={styles.formGroup}>
                <label>Height Unit</label>
                <select 
                  className={styles.select}
                  value={physical.heightUnit}
                  onChange={(e) => setPhysical(prev => ({ ...prev, heightUnit: e.target.value }))}
                >
                  <option value="Feet & Inch">Feet & Inch</option>
                  <option value="Cm">Cm</option>
                </select>
              </div>
              
              {physical.heightUnit === 'Feet & Inch' ? (
                <>
                  <div className={styles.formGroup}>
                    <label>Height</label>
                    <input 
                      type="number" 
                      className={styles.input} 
                      placeholder="Feet"
                      value={physical.heightFeet}
                      onChange={(e) => setPhysical(prev => ({ ...prev, heightFeet: e.target.value }))}
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label>&nbsp;</label>
                    <input 
                      type="number" 
                      className={styles.input} 
                      placeholder="Inches"
                      value={physical.heightInches}
                      onChange={(e) => setPhysical(prev => ({ ...prev, heightInches: e.target.value }))}
                    />
                  </div>
                </>
              ) : (
                <div className={styles.formGroup}>
                  <label>Height (in cm)</label>
                  <input 
                    type="number" 
                    className={styles.input} 
                    value={physical.heightCm}
                    onChange={(e) => setPhysical(prev => ({ ...prev, heightCm: e.target.value }))}
                  />
                </div>
              )}

              <div className={styles.formGroup}>
                <label>Weight Unit</label>
                <select 
                  className={styles.select}
                  value={physical.weightUnit}
                  onChange={(e) => setPhysical(prev => ({ ...prev, weightUnit: e.target.value }))}
                >
                  <option value="Kgs">Kgs</option>
                  <option value="Lbs">Lbs</option>
                </select>
              </div>
              <div className={styles.formGroup}>
                <label>Weight</label>
                <input 
                  type="number" 
                  className={styles.input} 
                  value={physical.weight}
                  onChange={(e) => setPhysical(prev => ({ ...prev, weight: e.target.value }))}
                />
              </div>
              <div className={styles.formGroup}>
                <label>BMI</label>
                <input 
                  type="text" 
                  className={styles.input} 
                  value={physical.bmi}
                  readOnly
                  style={{ backgroundColor: '#f0f0f0', cursor: 'not-allowed' }}
                />
              </div>
            </div>
          </div>

          {/* Permanent Address */}
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Permanent Address</h2>
            <div className={styles.formGrid}>
              <div className={styles.formGroup}>
                <label>Country</label>
                <select className={styles.select} value={permAddress.country} onChange={(e) => handlePermAddressChange('country', e.target.value)}>
                  <option value="">Select Country</option>
                  {countries.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className={styles.formGroup}>
                <label>Province/State</label>
                <select className={styles.select} value={permAddress.province} onChange={(e) => handlePermAddressChange('province', e.target.value)}>
                  <option value="">Select Province</option>
                  {getProvinces(permAddress.country).map(p => <option key={p.value} value={p.value}>{p.label}</option>)}
                </select>
              </div>
              <div className={styles.formGroup}>
                <label>District</label>
                <select className={styles.select} value={permAddress.district} onChange={(e) => handlePermAddressChange('district', e.target.value)}>
                  <option value="">Select District</option>
                  {getDistricts(permAddress.country, permAddress.province).map(d => <option key={d.value} value={d.value}>{d.label}</option>)}
                </select>
              </div>
              <div className={styles.formGroup}>
                <label>Municipality</label>
                <select className={styles.select} value={permAddress.municipality} onChange={(e) => handlePermAddressChange('municipality', e.target.value)}>
                  <option value="">Select Municipality</option>
                  {getMunicipalities(permAddress.country, permAddress.district).map(m => <option key={m.value} value={m.value}>{m.label}</option>)}
                </select>
              </div>
              <div className={styles.formGroup}>
                <label>Permanent Address</label>
                <input type="text" className={styles.input} value={permAddress.address} onChange={(e) => handlePermAddressChange('address', e.target.value)} />
              </div>
            </div>
          </div>

          {/* Current Address */}
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Current Address</h2>
            <div className={styles.checkboxWrapper}>
              <input type="checkbox" id="sameAsPermanent" checked={currAddress.sameAsPermanent} onChange={toggleSameAsPermanent} />
              <label htmlFor="sameAsPermanent">Same as Permanent Address</label>
            </div>
            <div className={styles.formGrid}>
              <div className={styles.formGroup}>
                <label>Country</label>
                <select className={styles.select} disabled={currAddress.sameAsPermanent} value={currAddress.country} onChange={(e) => handleCurrAddressChange('country', e.target.value)}>
                  <option value="">Select Country</option>
                  {countries.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className={styles.formGroup}>
                <label>Province/State</label>
                <select className={styles.select} disabled={currAddress.sameAsPermanent} value={currAddress.province} onChange={(e) => handleCurrAddressChange('province', e.target.value)}>
                  <option value="">Select Province</option>
                  {getProvinces(currAddress.country).map(p => <option key={p.value} value={p.value}>{p.label}</option>)}
                </select>
              </div>
              <div className={styles.formGroup}>
                <label>District</label>
                <select className={styles.select} disabled={currAddress.sameAsPermanent} value={currAddress.district} onChange={(e) => handleCurrAddressChange('district', e.target.value)}>
                  <option value="">Select District</option>
                  {getDistricts(currAddress.country, currAddress.province).map(d => <option key={d.value} value={d.value}>{d.label}</option>)}
                </select>
              </div>
              <div className={styles.formGroup}>
                <label>Municipality</label>
                <select className={styles.select} disabled={currAddress.sameAsPermanent} value={currAddress.municipality} onChange={(e) => handleCurrAddressChange('municipality', e.target.value)}>
                  <option value="">Select Municipality</option>
                  {getMunicipalities(currAddress.country, currAddress.district).map(m => <option key={m.value} value={m.value}>{m.label}</option>)}
                </select>
              </div>
              <div className={styles.formGroup}>
                <label>Address</label>
                <input type="text" className={styles.input} disabled={currAddress.sameAsPermanent} value={currAddress.address} onChange={(e) => handleCurrAddressChange('address', e.target.value)} />
              </div>
            </div>
          </div>

          {/* Siblings Info */}
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Siblings Info</h2>
            <div className={styles.formGrid}>
              <div className={styles.formGroup} style={{ position: 'relative', gridColumn: '1 / -1' }}>
                <div style={{display: 'flex'}}>
                  <input type="text" className={styles.input} style={{flexGrow: 1, borderRight: 'none', borderTopRightRadius: 0, borderBottomRightRadius: 0, borderColor: '#a6c8ff', outline: 'none', boxShadow: '0 0 0 0.2rem rgba(13,110,253,.25)'}} 
                    value={siblingSearch} 
                    onChange={(e) => {
                      const value = e.target.value;
                      setSiblingSearch(value);
                      if (value.trim().length > 0) {
                        const matches = students.filter(s => s.name?.toLowerCase().includes(value.toLowerCase()));
                        setSiblingMatches(matches);
                      } else {
                        setSiblingMatches([]);
                      }
                    }} 
                    placeholder="Search by sibling name..."
                  />
                  <button type="button" style={{background: '#13c2f2', border: '1px solid #13c2f2', color: 'white', padding: '0 12px', borderTopRightRadius: '4px', borderBottomRightRadius: '4px', cursor: 'pointer'}}>
                    <HiOutlineSearch size={16}/>
                  </button>
                </div>
                {siblingMatches.length > 0 && (
                  <ul style={{
                    position: 'absolute', top: '40px', left: 0, right: 0, 
                    background: 'white', border: '1px solid #ddd', borderRadius: '4px', 
                    listStyle: 'none', padding: 0, margin: 0, zIndex: 10, 
                    maxHeight: '150px', overflowY: 'auto', boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                  }}>
                    {siblingMatches.map(match => (
                      <li key={match.id} style={{ padding: '8px 12px', cursor: 'pointer', borderBottom: '1px solid #eee' }}
                        onClick={() => {
                          if (!selectedSiblings.find(s => s.id === match.id)) {
                            setSelectedSiblings([...selectedSiblings, match]);
                          }
                          setSiblingSearch('');
                          setSiblingMatches([]);
                        }}
                      >
                        {match.name} (Class {match.class} {match.section})
                      </li>
                    ))}
                  </ul>
                )}
                
                {selectedSiblings.length > 0 && (
                  <div style={{ marginTop: '15px' }}>
                    <h3 style={{ fontSize: '14px', marginBottom: '10px', color: '#555' }}>Selected Siblings</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '10px' }}>
                      {selectedSiblings.map(sibling => (
                        <div key={sibling.id} style={{ border: '1px solid #e0e0e0', borderRadius: '6px', padding: '10px', position: 'relative', background: '#fcfcfc' }}>
                          <button 
                            type="button"
                            onClick={() => setSelectedSiblings(selectedSiblings.filter(s => s.id !== sibling.id))}
                            style={{ position: 'absolute', top: '5px', right: '5px', background: 'none', border: 'none', color: '#dc3545', cursor: 'pointer', padding: '5px' }}
                            title="Remove"
                          >
                            <HiOutlineTrash size={14} />
                          </button>
                          <div style={{ fontWeight: '500', marginBottom: '4px' }}>{sibling.name}</div>
                          <div style={{ fontSize: '12px', color: '#666' }}>
                            <div>Class: {sibling.class} {sibling.section}</div>
                            {sibling.gender && <div>Gender: {sibling.gender}</div>}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Father's Detail */}
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Father&apos;s Detail</h2>
            <div className={styles.formGrid}>
              <div className={styles.formGroup}><label>Father&apos;s Name</label><input type="text" className={styles.input} /></div>
              <div className={styles.formGroup}>
                <label>Father&apos;s Image</label>
                <div className={styles.fileInputWrapper}>
                  <label className={styles.fileInputBtn}>
                    Choose File
                    <input type="file" style={{ display: 'none' }} onChange={handleFileChange('father')} />
                  </label>
                  <span className={styles.fileInputText}>{fileNames.father}</span>
                </div>
              </div>
              <div className={styles.formGroup}><label>Father&apos;s Occupation</label><input type="text" className={styles.input} /></div>
              <div className={styles.formGroup}><label>Father&apos;s Cell No.</label><input type="text" className={styles.input} /></div>
              <div className={styles.formGroup}><label>Father&apos;s Email</label><input type="text" className={styles.input} /></div>
              <div className={styles.formGroup}><label>Father&apos;s Office</label><input type="text" className={styles.input} /></div>
              <div className={styles.formGroup}><label>Father&apos;s Office No.</label><input type="text" className={styles.input} /></div>
            </div>
          </div>

          {/* Mother's Detail */}
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Mother&apos;s Detail</h2>
            <div className={styles.formGrid}>
              <div className={styles.formGroup}><label>Mother&apos;s Name</label><input type="text" className={styles.input} /></div>
              <div className={styles.formGroup}>
                <label>Mother&apos;s Image</label>
                <div className={styles.fileInputWrapper}>
                  <label className={styles.fileInputBtn}>
                    Choose File
                    <input type="file" style={{ display: 'none' }} onChange={handleFileChange('mother')} />
                  </label>
                  <span className={styles.fileInputText}>{fileNames.mother}</span>
                </div>
              </div>
              <div className={styles.formGroup}><label>Mother&apos;s Occupation</label><input type="text" className={styles.input} /></div>
              <div className={styles.formGroup}><label>Mother&apos;s Cell No.</label><input type="text" className={styles.input} /></div>
              <div className={styles.formGroup}><label>Mother&apos;s Email</label><input type="text" className={styles.input} /></div>
              <div className={styles.formGroup}><label>Mother&apos;s Office</label><input type="text" className={styles.input} /></div>
              <div className={styles.formGroup}><label>Mother&apos;s Office No.</label><input type="text" className={styles.input} /></div>
            </div>
          </div>

          {/* Local Guardian's Detail */}
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Local Guardian&apos;s Detail</h2>
            <div className={styles.formGrid}>
              <div className={styles.formGroup}><label>Local Guardian&apos;s Name</label><input type="text" className={styles.input} /></div>
              <div className={styles.formGroup}><label>Relation</label><input type="text" className={styles.input} /></div>
              <div className={styles.formGroup}>
                <label>Local Guardian&apos;s Image</label>
                <div className={styles.fileInputWrapper}>
                  <label className={styles.fileInputBtn}>
                    Choose File
                    <input type="file" style={{ display: 'none' }} onChange={handleFileChange('guardian')} />
                  </label>
                  <span className={styles.fileInputText}>{fileNames.guardian}</span>
                </div>
              </div>
              <div className={styles.formGroup}><label>Local Guardian&apos;s Cell No.</label><input type="text" className={styles.input} /></div>
            </div>
          </div>

          {/* Other Detail */}
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Other Detail</h2>
            <div className={styles.formGrid}>
              <div className={styles.formGroup}>
                <label>Religion</label>
                <select className={styles.select} value={formData.religion || ''} onChange={e => setFormData({...formData, religion: e.target.value})}>
                  <option value="">Select Religion</option>
                  <option value="Hinduism">Hinduism</option>
                  <option value="Buddhism">Buddhism</option>
                  <option value="Islam">Islam</option>
                  <option value="Kiratism">Kiratism</option>
                  <option value="Christianity">Christianity</option>
                  <option value="Sikhism">Sikhism</option>
                  <option value="Jainism">Jainism</option>
                  <option value="Bahá'í">Bahá&apos;í</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className={styles.formGroup}>
                <label>Ethnicity</label>
                <select className={styles.select} value={formData.caste || ''} onChange={e => setFormData({...formData, caste: e.target.value})}>
                  <option value="">Select Ethnicity/Caste</option>
                  <option value="Brahmin">Brahmin</option>
                  <option value="Chhetri">Chhetri</option>
                  <option value="Thakuri">Thakuri</option>
                  <option value="Magar">Magar</option>
                  <option value="Tharu">Tharu</option>
                  <option value="Tamang">Tamang</option>
                  <option value="Newar">Newar</option>
                  <option value="Kami">Kami</option>
                  <option value="Yadav">Yadav</option>
                  <option value="Rai">Rai</option>
                  <option value="Gurung">Gurung</option>
                  <option value="Damai">Damai</option>
                  <option value="Limbu">Limbu</option>
                  <option value="Sarki">Sarki</option>
                  <option value="Sherpa">Sherpa</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className={styles.formGroup}>
                <label>Citizenship</label>
                <select className={styles.select} value={formData.citizenship || 'Nepal'} onChange={e => setFormData({...formData, citizenship: e.target.value})}>
                  <option value="">Select Country</option>
                  <option value="Nepal">Nepal</option>
                  <option value="India">India</option>
                  <option value="China">China</option>
                  <option value="Bangladesh">Bangladesh</option>
                  <option value="Bhutan">Bhutan</option>
                  <option value="Pakistan">Pakistan</option>
                  <option value="Sri Lanka">Sri Lanka</option>
                  <option value="Maldives">Maldives</option>
                  <option value="Afghanistan">Afghanistan</option>
                  <option value="USA">USA</option>
                  <option value="UK">UK</option>
                  <option value="Australia">Australia</option>
                  <option value="Canada">Canada</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className={styles.formGroup}><label>Differently Abled</label><input type="text" className={styles.input} placeholder="Specify if any" value={formData.differentlyAbled || ''} onChange={e => setFormData({...formData, differentlyAbled: e.target.value})} /></div>
              <div className={styles.formGroup}><label>User Code</label><input type="text" className={styles.input} /></div>
            </div>
          </div>

          {/* Previous School Detail */}
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>
              Previous School Detail
            </h2>
            <div style={{display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px'}}>
              <span style={{fontSize: '13px', color: '#555'}}>Previous School (If any)</span>
              <button type="button" style={{color: '#4a90e2', background: 'none', border: 'none', display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer', fontSize: '13px'}}>
                <HiPlus/> Add Next
              </button>
            </div>
            
            <div style={{overflowX: 'auto'}}>
              <table style={{width: '100%', minWidth: '900px', borderCollapse: 'collapse'}}>
                <thead>
                  <tr>
                    <th style={{textAlign: 'left', fontSize: '12px', padding: '8px', borderBottom: '1px solid #ddd'}}>Name<span style={{color: 'red'}}>*</span></th>
                    <th style={{textAlign: 'left', fontSize: '12px', padding: '8px', borderBottom: '1px solid #ddd'}}>Level</th>
                    <th style={{textAlign: 'left', fontSize: '12px', padding: '8px', borderBottom: '1px solid #ddd'}}>University/Board</th>
                    <th style={{textAlign: 'left', fontSize: '12px', padding: '8px', borderBottom: '1px solid #ddd'}}>Type</th>
                    <th style={{textAlign: 'left', fontSize: '12px', padding: '8px', borderBottom: '1px solid #ddd'}}>Symbol number</th>
                    <th style={{textAlign: 'left', fontSize: '12px', padding: '8px', borderBottom: '1px solid #ddd'}}>Registration Number</th>
                    <th style={{textAlign: 'left', fontSize: '12px', padding: '8px', borderBottom: '1px solid #ddd'}}>Passed Year</th>
                    <th style={{textAlign: 'left', fontSize: '12px', padding: '8px', borderBottom: '1px solid #ddd'}}>Percentage</th>
                    <th style={{textAlign: 'left', fontSize: '12px', padding: '8px', borderBottom: '1px solid #ddd'}}>GPA</th>
                    <th style={{textAlign: 'left', fontSize: '12px', padding: '8px', borderBottom: '1px solid #ddd'}}></th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={{padding: '4px'}}><input type="text" className={styles.input} style={{width: '100%'}}/></td>
                    <td style={{padding: '4px'}}><input type="text" className={styles.input} style={{width: '100%'}}/></td>
                    <td style={{padding: '4px'}}><input type="text" className={styles.input} style={{width: '100%'}}/></td>
                    <td style={{padding: '4px'}}><select className={styles.select} style={{width: '100%'}}><option value="">Select</option><option value="Government">Government</option><option value="Private">Private</option></select></td>
                    <td style={{padding: '4px'}}><input type="text" className={styles.input} style={{width: '100%'}}/></td>
                    <td style={{padding: '4px'}}><input type="text" className={styles.input} style={{width: '100%'}}/></td>
                    <td style={{padding: '4px'}}><input type="text" className={styles.input} style={{width: '100%'}}/></td>
                    <td style={{padding: '4px'}}><input type="text" className={styles.input} style={{width: '100%'}}/></td>
                    <td style={{padding: '4px'}}><input type="text" className={styles.input} style={{width: '100%'}}/></td>
                    <td style={{padding: '4px', textAlign: 'center'}}><HiOutlineTrash color="#dc3545" style={{cursor: 'pointer'}}/></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Any Remarks */}
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Any Remarks</h2>
            <div className={styles.formGroup}>
              <label>Remarks</label>
              <textarea className={styles.input} rows="3" style={{resize: 'vertical'}}></textarea>
            </div>
          </div>

          <button type="submit" className={styles.submitBtn}>Submit</button>

        </form>
      </div>
    </div>
  );
}
