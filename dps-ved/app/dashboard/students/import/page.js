'use client';
import { useState, useRef } from 'react';
import styles from './import.module.css';
import { HiOutlineDownload, HiOutlineInformationCircle, HiOutlineCloudUpload } from 'react-icons/hi';
import { useStudents } from '@/lib/StudentContext';
import * as XLSX from 'xlsx';
import * as pdfjsLib from 'pdfjs-dist';

if (typeof window !== 'undefined') {
  pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;
}

export default function ImportStudentsPage() {
  const [activeStep, setActiveStep] = useState(1);
  const [importedData, setImportedData] = useState([]);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);
  const { students, addStudent } = useStudents();

  const handleBoxClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setError('');
    const fileExtension = file.name.split('.').pop().toLowerCase();

    if (fileExtension === 'xlsx' || fileExtension === 'xls' || fileExtension === 'csv') {
      const reader = new FileReader();
      reader.onload = (evt) => {
        try {
          const bstr = evt.target.result;
          const wb = XLSX.read(bstr, { type: 'binary' });
          const wsname = wb.SheetNames[0];
          const ws = wb.Sheets[wsname];
          const data = XLSX.utils.sheet_to_json(ws);
          setImportedData(data);
          setActiveStep(2);
        } catch (err) {
          setError('Failed to parse Excel file.');
        }
      };
      reader.onerror = () => setError('Error reading the file.');
      reader.readAsBinaryString(file);
    } else if (fileExtension === 'pdf') {
      try {
        const arrayBuffer = await file.arrayBuffer();
        const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
        let fullText = '';
        
        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i);
          const textContent = await page.getTextContent();
          const pageText = textContent.items.map(item => item.str).join(' ');
          fullText += pageText + '\n';
        }

        const parsedStudent = {
          full_name: fullText.match(/Name:\s*([a-zA-Z\s]+)/i)?.[1]?.trim() || 'Extracted Name',
          class: fullText.match(/Class:\s*([a-zA-Z0-9]+)/i)?.[1]?.trim() || '1',
          section: fullText.match(/Section:\s*([a-zA-Z]+)/i)?.[1]?.trim() || 'A',
          gender: fullText.match(/Gender:\s*([a-zA-Z]+)/i)?.[1]?.trim() || 'Male',
          roll_no: fullText.match(/Roll\s*No:\s*([0-9]+)/i)?.[1]?.trim() || '101',
        };
        
        setImportedData([parsedStudent]);
        setActiveStep(2);
      } catch (err) {
        setError('Error reading PDF file. Ensure it contains text.');
      }
    } else {
      setError('Unsupported file type. Please upload .xlsx, .csv, or .pdf');
    }
  };

  const handleImport = () => {
    let importedCount = 0;
    let skippedCount = 0;

    importedData.forEach((row) => {
      const newStudent = {
        name: row.full_name || row.Name || row.name || 'Unknown',
        class: row.class || row.Class || '',
        section: row.section || row.Section || '',
        gender: row.gender || row.Gender || '',
        rollNo: row.roll_no || row.RollNo || row.rollNo || '',
        dobBs: row.dob_bs || row.DOB_BS || '',
        dobAd: row.dob_ad || row.DOB_AD || '',
        religion: row.religion || row.Religion || '',
        caste: row.caste || row.Caste || '',
        citizenship: row.citizenship || row.Citizenship || '',
        differentlyAbled: row.differently_abled || row.DifferentlyAbled || '',
        fatherName: row.father_name || row.FatherName || '',
        motherName: row.mother_name || row.MotherName || '',
        guardianName: row.guardian_name || row.GuardianName || '',
        phone: row.phone || row.Phone || '',
        email: row.email || row.Email || '',
        permCountry: row.perm_country || '',
        permProvince: row.perm_province || '',
        permDistrict: row.perm_district || '',
        permMunicipality: row.perm_municipality || '',
        currCountry: row.curr_country || '',
        currProvince: row.curr_province || '',
        currDistrict: row.curr_district || '',
        currMunicipality: row.curr_municipality || ''
      };
      
      // Filter out duplicate based on class, section, and roll number
      const isDuplicate = students.some(
        s => String(s.rollNo) === String(newStudent.rollNo) && 
             String(s.class) === String(newStudent.class) && 
             String(s.section) === String(newStudent.section)
      );

      if (!isDuplicate) {
        addStudent(newStudent);
        importedCount++;
      } else {
        skippedCount++;
      }
    });

    if (skippedCount > 0) {
      alert(`Successfully imported ${importedCount} student(s). Skipped ${skippedCount} duplicate(s).`);
    } else {
      alert(`Successfully imported ${importedCount} student(s)! You can view them in the Student List.`);
    }
    
    setActiveStep(1);
    setImportedData([]);
  };

  return (
    <div className={styles.importPage}>
      <h1 className={styles.header}>Import Multiple Students</h1>

      <div className={styles.infoCards}>
        <div className={styles.downloadCard}>
          <div className={styles.downloadIcon}>
            <HiOutlineDownload size={24} />
          </div>
          <div className={styles.downloadText}>
            <h4>You can start adding students with an existing file.</h4>
            <p>Click here to download <a href="#" onClick={(e) => { e.preventDefault(); alert('Template download coming soon!'); }}>Template!</a></p>
          </div>
        </div>
        <div className={styles.requiredCard}>
          <div className={styles.requiredIcon}>
            <HiOutlineInformationCircle size={24} />
          </div>
          <div className={styles.requiredText}>
            <h4>Required Fields:</h4>
            <p>full_name*, class*, section*, gender*</p>
          </div>
        </div>
      </div>

      <div className={styles.mainContent}>
        <div className={styles.leftPanel}>
          <div className={styles.stepper}>
            <div className={`${styles.step} ${activeStep >= 1 ? styles.active : ''}`}>
              <div className={styles.stepNumber}>1</div>
              Upload Student
            </div>
            <div className={styles.stepDivider}></div>
            <div className={`${styles.step} ${activeStep >= 2 ? styles.active : ''}`}>
              <div className={styles.stepNumber}>2</div>
              Map Field
            </div>
            <div className={styles.stepDivider}></div>
            <div className={`${styles.step} ${activeStep >= 3 ? styles.active : ''}`}>
              <div className={styles.stepNumber}>3</div>
              Import
            </div>
          </div>

          <div className={styles.stepContent}>
            {activeStep === 1 && (
              <>
                <h3>Select Your Excel/CSV or PDF File</h3>
                <p>Maximum upload limit size: 100 MB</p>
                
                {error && <p style={{color: 'red', marginBottom: '10px'}}>{error}</p>}
                
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  style={{ display: 'none' }} 
                  accept=".xlsx, .xls, .csv, .pdf"
                  onChange={handleFileUpload}
                />
                
                <div className={styles.uploadBox} onClick={handleBoxClick} style={{cursor: 'pointer'}}>
                  <HiOutlineCloudUpload size={48} className={styles.uploadIcon} />
                  <span className={styles.uploadText}>Select or drop file here...</span>
                  <span className={styles.uploadSubtext}>.xlsx, .csv, .pdf</span>
                </div>
              </>
            )}
            {activeStep === 2 && (
              <>
                <h3>Map Fields</h3>
                <p>Map your file columns to the system fields.</p>
                <div style={{marginTop: '20px', padding: '15px', background: '#f5f5f5', borderRadius: '4px'}}>
                  <p><strong>Found {importedData.length} records.</strong></p>
                  <p>Please review the fields on the right panel to ensure they match your file headers.</p>
                </div>
                <div style={{marginTop: '20px', display: 'flex', gap: '10px'}}>
                  <button className={styles.nextBtn} onClick={() => setActiveStep(3)}>Next</button>
                  <button className={styles.nextBtn} style={{background: '#6c757d'}} onClick={() => setActiveStep(1)}>Cancel</button>
                </div>
              </>
            )}
             {activeStep === 3 && (
              <>
                <h3>Review and Import</h3>
                <p>Review the data before importing.</p>
                <div style={{marginTop: '20px', display: 'flex', gap: '10px'}}>
                  <button className={styles.nextBtn} onClick={handleImport}>Finish Import</button>
                  <button className={styles.nextBtn} style={{background: '#6c757d'}} onClick={() => setActiveStep(2)}>Back</button>
                </div>
              </>
            )}
          </div>
        </div>

        <div className={styles.rightPanel}>
          <h3>Field Mapping Guide</h3>
          <p style={{fontSize: '13px', color: '#666', marginBottom: '15px'}}>
            Ensure your Excel/CSV column headers match the exact names below.
          </p>
          <div style={{maxHeight: '400px', overflowY: 'auto', border: '1px solid #eee', borderRadius: '4px'}}>
            <table className={styles.mappingTable}>
              <thead>
                <tr>
                  <th style={{position: 'sticky', top: 0, background: '#fff', padding: '10px'}}>System Field</th>
                  <th style={{position: 'sticky', top: 0, background: '#fff', padding: '10px'}}>Expected File Header</th>
                </tr>
              </thead>
              <tbody>
                <tr><td style={{padding: '10px'}}>Full Name</td><td style={{padding: '10px'}}><span className={styles.fieldLabel}>full_name</span></td></tr>
                <tr><td style={{padding: '10px'}}>Class</td><td style={{padding: '10px'}}><span className={styles.fieldLabel}>class</span></td></tr>
                <tr><td style={{padding: '10px'}}>Section</td><td style={{padding: '10px'}}><span className={styles.fieldLabel}>section</span></td></tr>
                <tr><td style={{padding: '10px'}}>Gender</td><td style={{padding: '10px'}}><span className={styles.fieldLabel}>gender</span></td></tr>
                <tr><td style={{padding: '10px'}}>Roll No</td><td style={{padding: '10px'}}><span className={styles.fieldLabel}>roll_no</span></td></tr>
                <tr><td style={{padding: '10px'}}>DOB (BS)</td><td style={{padding: '10px'}}><span className={styles.fieldLabel}>dob_bs</span></td></tr>
                <tr><td style={{padding: '10px'}}>DOB (AD)</td><td style={{padding: '10px'}}><span className={styles.fieldLabel}>dob_ad</span></td></tr>
                <tr><td style={{padding: '10px'}}>Religion</td><td style={{padding: '10px'}}><span className={styles.fieldLabel}>religion</span></td></tr>
                <tr><td style={{padding: '10px'}}>Caste</td><td style={{padding: '10px'}}><span className={styles.fieldLabel}>caste</span></td></tr>
                <tr><td style={{padding: '10px'}}>Citizenship</td><td style={{padding: '10px'}}><span className={styles.fieldLabel}>citizenship</span></td></tr>
                <tr><td style={{padding: '10px'}}>Differently Abled</td><td style={{padding: '10px'}}><span className={styles.fieldLabel}>differently_abled</span></td></tr>
                <tr><td style={{padding: '10px'}}>Father&apos;s Name</td><td style={{padding: '10px'}}><span className={styles.fieldLabel}>father_name</span></td></tr>
                <tr><td style={{padding: '10px'}}>Mother&apos;s Name</td><td style={{padding: '10px'}}><span className={styles.fieldLabel}>mother_name</span></td></tr>
                <tr><td style={{padding: '10px'}}>Guardian&apos;s Name</td><td style={{padding: '10px'}}><span className={styles.fieldLabel}>guardian_name</span></td></tr>
                <tr><td style={{padding: '10px'}}>Perm. Country</td><td style={{padding: '10px'}}><span className={styles.fieldLabel}>perm_country</span></td></tr>
                <tr><td style={{padding: '10px'}}>Perm. Province</td><td style={{padding: '10px'}}><span className={styles.fieldLabel}>perm_province</span></td></tr>
                <tr><td style={{padding: '10px'}}>Perm. District</td><td style={{padding: '10px'}}><span className={styles.fieldLabel}>perm_district</span></td></tr>
                <tr><td style={{padding: '10px'}}>Perm. Municipality</td><td style={{padding: '10px'}}><span className={styles.fieldLabel}>perm_municipality</span></td></tr>
                <tr><td style={{padding: '10px'}}>Curr. Country</td><td style={{padding: '10px'}}><span className={styles.fieldLabel}>curr_country</span></td></tr>
                <tr><td style={{padding: '10px'}}>Curr. Province</td><td style={{padding: '10px'}}><span className={styles.fieldLabel}>curr_province</span></td></tr>
                <tr><td style={{padding: '10px'}}>Curr. District</td><td style={{padding: '10px'}}><span className={styles.fieldLabel}>curr_district</span></td></tr>
                <tr><td style={{padding: '10px'}}>Curr. Municipality</td><td style={{padding: '10px'}}><span className={styles.fieldLabel}>curr_municipality</span></td></tr>
                <tr><td style={{padding: '10px'}}>Phone</td><td style={{padding: '10px'}}><span className={styles.fieldLabel}>phone</span></td></tr>
                <tr><td style={{padding: '10px'}}>Email</td><td style={{padding: '10px'}}><span className={styles.fieldLabel}>email</span></td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
