function StudentRow(props) {
    const total = props.students.length
    const passed = props.students.filter((s) => s.score >= 40).length
    const avgScore = total > 0
        ? (props.students.reduce((sum, s) => sum + s.score, 0) / total).toFixed(1)
        : 0

    return (
        <div className="studentrow">
            <div className="studentrow_1">
                <p>Total</p>
                <p className="total">{total}</p>
            </div>
            <div className="studentrow_2">
                <p>Passed</p>
                <p className="passed">{passed}</p>
            </div>
            <div className="studentrow_3">
                <p>Avg Score</p>
                <p className="avg_score">{avgScore}</p>
            </div>
        </div>
    )
}

export default StudentRow