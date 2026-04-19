import { useState } from 'react';
import Header from './components/Header';
import AddStudentForm from './components/AddStudentForm';
import StudentTable from './components/StudentTable';
import './index.css';

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: 'Alice Johnson', score: 85 },
    { id: 2, name: 'Bob Smith', score: 32 },
    { id: 3, name: 'Charlie Brown', score: 45 },
  ]);

  const addStudent = (studentData) => {
    const newStudent = {
      id: Date.now(),
      name: studentData.name,
      score: Number(studentData.score),
    };
    setStudents([...students, newStudent]);
  };

  const updateScore = (id, newScore) => {
    setStudents(students.map(student => 
      student.id === id ? { ...student, score: Number(newScore) } : student
    ));
  };

  return (
    <div className="app-container">
      <Header />
      
      <div className="card">
        <AddStudentForm onAddStudent={addStudent} />
      </div>

      <div className="card">
        <StudentTable students={students} onUpdateScore={updateScore} />
      </div>
    </div>
  );
}

export default App;
