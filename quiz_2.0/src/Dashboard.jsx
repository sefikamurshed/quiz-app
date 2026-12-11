import React, { useState } from "react";

function Dashboard({ username, onLogout, onGoToQuiz }) {
  const [difficulty, setDifficulty] = useState("easy");

  return (
    <div className="dashboard-container">
      <h1>Welcome, {username}!</h1>
      <p>Let's start the quiz!!!</p>

      <h3>Select Difficulty</h3>

      <div className="difficulty">
        {["easy", "medium", "hard"].map(level => (
          <button
            key={level}
            className={difficulty === level ? "selected" : ""}
            onClick={() => setDifficulty(level)}
          >
            {level.toUpperCase()}
          </button>
        ))}
      </div>

      <button className="dash-btn" onClick={() => onGoToQuiz(difficulty)}>
        Start the Quiz
      </button>

      <button className="dash-btn" onClick={onLogout}>
        Logout
      </button>
    </div>
  );
}
export default Dashboard;