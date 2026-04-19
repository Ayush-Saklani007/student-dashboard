import React, { useState } from 'react';

export default function StudentRow({ student, onUpdateScore }) {
  const [newScore, setNewScore] = useState(student.score);

  const handleUpdate = () => {
    if (newScore !== '' && !isNaN(newScore)) {
      onUpdateScore(student.id, newScore);
    }
  };

  const isPass = student.score >= 40;

  return (
    <tr>
      <td>
        <div style={{ fontWeight: '500' }}>{student.name}</div>
      </td>
      <td>
        <span style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>{student.score}</span>
      </td>
      <td>
        <span className={`status-badge ${isPass ? 'status-pass' : 'status-fail'}`}>
          {isPass ? 'Pass' : 'Fail'}
        </span>
      </td>
      <td>
        <div className="score-update-container">
          <input
            type="number"
            className="score-input"
            value={newScore}
            onChange={(e) => setNewScore(e.target.value)}
            min="0"
            max="100"
          />
          <button className="btn btn-small" onClick={handleUpdate}>
            Update
          </button>
        </div>
      </td>
    </tr>
  );
}
