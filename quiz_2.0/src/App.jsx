import { useState } from 'react';
import Login from './Login';
import Dashboard from './Dashboard';
import Quiz from './Quiz';
import './App.css';

function App() {
  const [screen, setScreen] = useState("login");
  const [difficulty, setDifficulty] = useState("easy");

  function startQuiz(level) {
    setDifficulty(level);
    setScreen("quiz");
  }

  return (
    <div className="app">
      {screen === "login" && (
        <Login c_user="user" c_pass="nachle"
          on_login={() => setScreen("dashboard")} />
      )}

      {screen === "dashboard" && (
        <Dashboard username="user"
          onLogout={() => setScreen("login")}
          onGoToQuiz={startQuiz} />
      )}

      {screen === "quiz" && (
        <Quiz difficulty={difficulty}
          onBack={() => setScreen("dashboard")}
          onLogout={() => setScreen("login")} />
      )}
    </div>
  );
}

export default App;