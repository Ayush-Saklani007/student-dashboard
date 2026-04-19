import { useState } from 'react'

function AddStudentForm(props) {
    const [name, setName] = useState('')
    const [score, setScore] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()
        if (name.trim() === '' || score === '') return
        const numScore = Number(score)
        if (numScore < 0 || numScore > 100) return
        props.addStudent(name.trim(), numScore)
        setName('')
        setScore('')
    }

    return (
        <div className="addstudentform">
            <div className="addstudentform_1">
                <p>Register Student</p>
                <p>New Entry</p>
            </div>
            <form className="addstudentform_2" onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Student Name"
                    className="input_name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <input
                    type="number"
                    placeholder="Score (0-100)"
                    max={100}
                    min={0}
                    className="input_score"
                    value={score}
                    onChange={(e) => setScore(e.target.value)}
                />
                <button type="submit" className="input_add"> +Add </button>
            </form>
        </div>
    )
}

export default AddStudentForm