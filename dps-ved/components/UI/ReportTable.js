'use client';
import React from 'react';

export default function ReportTable({ headers, data, renderRow }) {
  if (!data || data.length === 0) {
    return (
      <div style={{
        background: 'white',
        padding: '40px',
        textAlign: 'center',
        borderRadius: '8px',
        border: '1px solid #ddd',
        color: '#666'
      }}>
        No data available for the selected filters.
      </div>
    );
  }

  return (
    <div style={{
      background: 'white',
      borderRadius: '8px',
      border: '1px solid #ddd',
      overflowX: 'auto'
    }}>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: '#f8f9fa', borderBottom: '1px solid #ddd' }}>
            {headers.map((header, index) => (
              <th key={index} style={{ padding: '12px', textAlign: 'left', fontSize: '13px', color: '#555' }}>
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => renderRow(item, index))}
        </tbody>
      </table>
    </div>
  );
}
