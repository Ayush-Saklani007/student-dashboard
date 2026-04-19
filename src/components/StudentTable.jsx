import React from 'react';
import StudentRow from './StudentRow';

export default function StudentTable({ students, onUpdateScore }) {
  if (students.length === 0) {
    return <p style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>No students data available.</p>;
  }

  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th>Student Name</th>
            <th>Score</th>
            <th>Status</th>
            <th>Update Score</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <StudentRow 
              key={student.id} 
              student={student} 
              onUpdateScore={onUpdateScore} 
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
