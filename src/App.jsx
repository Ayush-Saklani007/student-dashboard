import { useState } from 'react'
import './App.css'
import Header from './Components/Header'
import AddStudentForm from './Components/AddStudentForm'
import StudentRow from './Components/StudentRow'
import StudentTable from './Components/StudentTable'

function App() {
  const [students, setStudents] = useState([
    { name: 'Aarav Sharma', score: 85 },
    { name: 'Priya Patel', score: 35 },
    { name: 'Rohan Gupta', score: 72 },
  ])

  const addStudent = (name, score) => {
    setStudents([...students, { name, score }])
  }

  const updateScore = (index, newScore) => {
    const updated = students.map((student, i) =>
      i === index ? { ...student, score: newScore } : student
    )
    setStudents(updated)
  }

  return (
    <div className='app'>
      <Header />
      <AddStudentForm addStudent={addStudent} />
      <StudentRow students={students} />
      <StudentTable students={students} updateScore={updateScore} />
    </div>
  )
}

export default App
