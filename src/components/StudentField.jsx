import { useState } from 'react'

function StudentField(props) {
    const [newScore, setNewScore] = useState('')
    const status = props.score >= 40 ? 'Pass' : 'Fail'

    const handleUpdate = () => {
        if (newScore === '') return
        const num = Number(newScore)
        if (num < 0 || num > 100) return
        props.updateScore(props.index, num)
        setNewScore('')
    }

    return (
        <div className="studentfield">
            <div>{props.name}</div>
            <div>{props.score}</div>
            <div className={status === 'Pass' ? 'pass' : 'fail'}>
                {status}
            </div>
            <div className="update_cell">
                <input
                    type="number"
                    placeholder="New"
                    min={0}
                    max={100}
                    value={newScore}
                    onChange={(e) => setNewScore(e.target.value)}
                    className="update_input"
                />
                <button onClick={handleUpdate} className="update_btn">✓</button>
            </div>
        </div>
    )
}

export default StudentField