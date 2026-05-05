import { useState } from "react";

function StudentRow({ index, student, updateScore }) {
  const [inputVal, setInputVal] = useState(student.score);
  const isPassing = student.score >= 40;

  const handleUpdate = () => {
    const val = Number(inputVal);
    if (isNaN(val) || val < 0 || val > 100) {
      alert("Please enter a valid score between 0 and 100.");
      return;
    }
    updateScore(student.id, val);
  };

  return (
    <tr className="student-row">
      <td className="td-index">{index}</td>
      <td className="td-name">{student.name}</td>
      <td className="td-score">{student.score}</td>
      <td className="td-status">
        <span className={`badge ${isPassing ? "badge-pass" : "badge-fail"}`}>
          {isPassing ? "✅ Pass" : "❌ Fail"}
        </span>
      </td>
      <td className="td-update">
        <div className="update-group">
          <input
            type="number"
            min="0"
            max="100"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            className="score-input"
          />
          <button onClick={handleUpdate} className="btn btn-update">
            Update
          </button>
        </div>
      </td>
    </tr>
  );
}

export default StudentRow;
