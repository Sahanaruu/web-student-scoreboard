import { useState } from "react";

function AddStudentForm({ addStudent }) {
  const [name, setName] = useState("");
  const [score, setScore] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("Student name cannot be empty.");
      return;
    }
    const scoreNum = Number(score);
    if (score === "" || isNaN(scoreNum) || scoreNum < 0 || scoreNum > 100) {
      setError("Please enter a valid score between 0 and 100.");
      return;
    }

    addStudent(name.trim(), scoreNum);
    setName("");
    setScore("");
  };

  return (
    <section className="form-section">
      <h2 className="section-title">Add New Student</h2>
      <div className="form-card">
        {error && <p className="form-error">{error}</p>}
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="studentName" className="form-label">
              Student Name
            </label>
            <input
              id="studentName"
              type="text"
              placeholder="e.g. sahana dhingra"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="form-input"
            />
          </div>
          <div className="form-group">
            <label htmlFor="studentScore" className="form-label">
              Score (0–100)
            </label>
            <input
              id="studentScore"
              type="number"
              min="0"
              max="100"
              placeholder="e.g. 75"
              value={score}
              onChange={(e) => setScore(e.target.value)}
              className="form-input"
            />
          </div>
          <div className="form-group form-btn-group">
            <button onClick={handleSubmit} className="btn btn-add">
              + Add Student
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AddStudentForm;
