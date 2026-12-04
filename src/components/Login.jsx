
import { useState } from "react";
import { loginUser } from "../services/api";

function Login({ onLogin }) {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const data = await loginUser({
                email,
                password
            });

            onLogin(data);

        } catch (error) {
            console.error("Login failed:", error);
            setError("Invalid email or password");
        }
    };

    return (
        <div className="login-container">

            <h2>EmployeeHub Login</h2>

            <form onSubmit={handleLogin}>

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <button type="submit">
                    Login
                </button>

                {error && <p>{error}</p>}

            </form>

        </div>
    );
}

export default Login;
