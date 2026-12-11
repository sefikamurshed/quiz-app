import React, { useState } from "react";
function Login({ c_user, c_pass, on_login }) {
    const [user, setUser] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    function handleLogin(e) {
        e.preventDefault();
        if (user === c_user && password === c_pass) {
            on_login();
        } else {
            setError("enter correct password, you dumb phack");
        }
    }
    return (
        <div className="container">
            <div className="logo">
            <h1>FALTU KA QUIZ</h1>
            </div>
            <form onSubmit={handleLogin}>
                <div className="login_inputs">
                    <label>USER:</label>
                    <input
                        type="text"
                        value={user}
                        onChange={(e) => setUser(e.target.value)}
                        placeholder="Enter your name"
                    />
                </div>
                <div className="login_inputs">
                    <label>PASSWORD:</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter your registered password"
                    />
                </div>
                {error && <p style={{ color: "red" }}>{error}</p>}
                <button className="login_btn" type="submit">Proceed to next page</button>
            </form>

            <div className="hints" >
                <p>Demo credintials:</p>
                <div style={{ display: "flex",justifyContent: "center", gap: "20px" }}>
                    <p>User: user</p><p> Password: nachle</p>
                </div>
            </div>
        </div>
    );
}
export default Login;