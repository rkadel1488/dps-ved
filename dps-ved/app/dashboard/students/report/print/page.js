'use client';
import { useState, useMemo, useEffect } from 'react';
import { useStudents } from '@/lib/StudentContext';
import * as XLSX from 'xlsx';
import { HiOutlinePrinter } from 'react-icons/hi';
import { RiFileExcel2Line } from 'react-icons/ri';

export default function PrintDataReport() {
  const { students, classes } = useStudents();
  
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedSection, setSelectedSection] = useState('');
  const [printFormat, setPrintFormat] = useState('Print Format 1');
  const [orderByName, setOrderByName] = useState('Order By Name');
  const [year, setYear] = useState('2083');
  const [gender, setGender] = useState('');
  const [filterBy, setFilterBy] = useState('');
  const [enrollment, setEnrollment] = useState('');
  const [groupWiseClass, setGroupWiseClass] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [resultDisabled, setResultDisabled] = useState(false);

  const availableSections = useMemo(() => {
    if (!selectedClass) return [];
    const cls = classes.find(c => c.name === selectedClass);
    return cls ? cls.sections : [];
  }, [selectedClass, classes]);

  const filteredData = useMemo(() => {
    let result = [...students];
    if (selectedClass) {
      result = result.filter(s => String(s.class) === String(selectedClass));
    }
    if (selectedSection) {
      result = result.filter(s => String(s.section) === String(selectedSection));
    }
    if (gender) {
      result = result.filter(s => s.gender === gender);
    }
    
    // Sort logic
    if (orderByName === 'Order By Name') {
      result.sort((a, b) => (a.name || '').localeCompare(b.name || ''));
    }
    
    return result;
  }, [selectedClass, selectedSection, gender, orderByName, students]);

  const handlePrint = () => {
    window.print();
  };

  const exportToExcel = () => {
    const wsData = filteredData.map((s, index) => ({
      'S.no': index + 1,
      'ID': s.id.substring(0, 8),
      'Roll': s.rollNo || '',
      "Student's Name": s.name || '',
      'IEMIS No': s.iemisNo || '',
      "Father's Name": s.fatherName || '',
      "Guardian's Name": s.guardianName || '',
      'Address': s.currAddress?.address || '',
      'Mobile': s.mobile || '',
      'Phone No.': s.phone || '',
      "Guardian's Phone No.": s.guardianPhone || '',
      'Sex': s.gender || '',
      'DOB': s.dob || '',
      'Type': s.type || '',
      'Lunch': s.lunch ? 'Yes' : 'No',
      'Bus Route': s.busRoute || '',
      'Bus Stop': s.busStop || '',
      'ADM': s.admissionDate || ''
    }));
    
    const ws = XLSX.utils.json_to_sheet(wsData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Students");
    XLSX.writeFile(wb, `Student_List_${selectedClass || 'All'}.xlsx`);
  };

  return (
    <div style={{ padding: '20px', background: '#fff', minHeight: '100vh' }}>
      <h1 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '15px', borderBottom: '2px solid #333', paddingBottom: '10px' }}>Student List</h1>
      
      {/* Filter Section (Hidden during print) */}
      <div className="print-hide" style={{ marginBottom: '20px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '15px', alignItems: 'center', marginBottom: '15px' }}>
          <select value={selectedClass} onChange={(e) => { setSelectedClass(e.target.value); setSelectedSection(''); }} style={selectStyle}>
            <option value="">Select Class</option>
            {classes.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
          </select>
          
          <select value={selectedSection} onChange={(e) => setSelectedSection(e.target.value)} disabled={!selectedClass} style={selectStyle}>
            <option value="">Select Section</option>
            {availableSections.map(s => <option key={s} value={s}>{s}</option>)}
          </select>

          <select value={printFormat} onChange={(e) => setPrintFormat(e.target.value)} style={selectStyle}>
            <option value="Print Format 1">Print Format 1</option>
            <option value="Print Format 2">Print Format 2</option>
          </select>

          <select value={orderByName} onChange={(e) => setOrderByName(e.target.value)} style={selectStyle}>
            <option value="Order By Name">Order By Name</option>
            <option value="Order By Roll">Order By Roll</option>
          </select>

          <select value={year} onChange={(e) => setYear(e.target.value)} style={selectStyle}>
            <option value="2083">2083</option>
            <option value="2082">2082</option>
            <option value="2081">2081</option>
          </select>

          <select value={gender} onChange={(e) => setGender(e.target.value)} style={selectStyle}>
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
          
          <select value={filterBy} onChange={(e) => setFilterBy(e.target.value)} style={selectStyle}>
            <option value="">Filter By</option>
          </select>

          <label style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '14px', marginLeft: 'auto' }}>
            <input type="checkbox" checked={groupWiseClass} onChange={(e) => setGroupWiseClass(e.target.checked)} />
            Group Wise Class
          </label>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '15px', alignItems: 'center', marginBottom: '15px' }}>
          <select value={enrollment} onChange={(e) => setEnrollment(e.target.value)} style={selectStyle}>
            <option value="">Select Enrollment</option>
          </select>
        </div>

        <div style={{ display: 'flex', gap: '15px', alignItems: 'center', marginBottom: '15px' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '14px' }}>
            <input type="checkbox" checked={disabled} onChange={(e) => setDisabled(e.target.checked)} />
            Disabled
          </label>
          <label style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '14px' }}>
            <input type="checkbox" checked={resultDisabled} onChange={(e) => setResultDisabled(e.target.checked)} />
            Result Disabled
          </label>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
           <button 
            onClick={exportToExcel}
            style={{ display: 'flex', alignItems: 'center', gap: '5px', padding: '8px 16px', background: '#10B981', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
          >
            <RiFileExcel2Line size={16}/> Export Excel
          </button>
          <button 
            onClick={handlePrint}
            style={{ display: 'flex', alignItems: 'center', gap: '5px', padding: '8px 16px', background: '#4F46E5', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
          >
            <HiOutlinePrinter size={16}/> Print
          </button>
        </div>
      </div>

      {/* Table Section */}
      {selectedClass && (
        <div style={{ marginBottom: '10px', fontWeight: 'bold' }}>
          Class: {selectedClass}{selectedSection ? `, Section: ${selectedSection}` : ''}
        </div>
      )}
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}>
          <thead>
            <tr>
              {['S.no', 'ID', 'Roll', "Student's Name", 'IEMIS No', "Father's Name", "Guardian's Name", 'Address', 'Mobile', 'Phone No.', "Guardian's Phone No.", 'Sex', 'DOB', 'Type', 'Lunch', 'Bus Route', 'Bus Stop', 'ADM'].map(h => (
                <th key={h} style={{ border: '1px solid #ddd', padding: '4px 8px', textAlign: 'left', backgroundColor: '#f9f9f9', whiteSpace: 'nowrap' }}>{h.replace(/'/g, "&apos;")}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filteredData.map((student, index) => (
              <tr key={`${student.id}-${index}`}>
                <td style={tdStyle}>{index + 1}</td>
                <td style={tdStyle}>{student.id.substring(0, 8)}</td>
                <td style={tdStyle}>{student.rollNo || ''}</td>
                <td style={tdStyle}>{student.name}</td>
                <td style={tdStyle}>{student.iemisNo || ''}</td>
                <td style={tdStyle}>{student.fatherName || ''}</td>
                <td style={tdStyle}>{student.guardianName || ''}</td>
                <td style={tdStyle}>{student.currAddress?.address || ''}</td>
                <td style={tdStyle}>{student.mobile || ''}</td>
                <td style={tdStyle}>{student.phone || ''}</td>
                <td style={tdStyle}>{student.guardianPhone || ''}</td>
                <td style={tdStyle}>{student.gender || ''}</td>
                <td style={tdStyle}>{student.dob || ''}</td>
                <td style={tdStyle}>{student.type || 'Day Scholar'}</td>
                <td style={tdStyle}>{student.lunch ? 'Yes' : 'No'}</td>
                <td style={tdStyle}>{student.busRoute || ''}</td>
                <td style={tdStyle}>{student.busStop || ''}</td>
                <td style={tdStyle}>{student.admissionDate || ''}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        @media print {
          .print-hide { display: none !important; }
          body { -webkit-print-color-adjust: exact; }
          table { width: 100% !important; border-collapse: collapse; }
          th, td { border: 1px solid #000 !important; font-size: 10pt !important; padding: 2px 4px !important; }
        }
      `}} />
    </div>
  );
}

const selectStyle = {
  padding: '6px 12px',
  borderRadius: '4px',
  border: '1px solid #ccc',
  minWidth: '150px',
  fontSize: '14px',
  outline: 'none'
};

const tdStyle = {
  border: '1px solid #ddd',
  padding: '4px 8px',
  whiteSpace: 'nowrap'
};
