import React, { useState } from 'react';

export default function AddStudentForm({ onAddStudent }) {
  const [name, setName] = useState('');
  const [score, setScore] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || score === '') return;
    
    onAddStudent({ name, score });
    setName('');
    setScore('');
  };

  return (
    <form className="form-container" onSubmit={handleSubmit}>
      <h2 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Add New Student</h2>
      
      <div className="form-group">
        <label htmlFor="studentName">Student Name</label>
        <input
          id="studentName"
          type="text"
          className="form-input"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. John Doe"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="studentScore">Score</label>
        <input
          id="studentScore"
          type="number"
          className="form-input"
          value={score}
          onChange={(e) => setScore(e.target.value)}
          placeholder="e.g. 75"
          min="0"
          max="100"
          required
        />
      </div>

      <button type="submit" className="btn" style={{ marginTop: '0.5rem' }}>
        Add Student
      </button>
    </form>
  );
}
