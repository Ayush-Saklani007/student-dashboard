import StudentField from "./StudentField"

function StudentTable(props) {
    return (
        <div className="studenttable">
            <div className="studenttable_1">
                <div>Student Records</div>
                <div>{props.students.length} Entries</div>
            </div>
            <div className="studenttable_2">
                <div>Name</div>
                <div>Score</div>
                <div>Status</div>
                <div>Update</div>
            </div>
            {props.students.map((student, index) => (
                <StudentField
                    key={index}
                    name={student.name}
                    score={student.score}
                    index={index}
                    updateScore={props.updateScore}
                />
            ))}
        </div>
    )
}

export default StudentTable