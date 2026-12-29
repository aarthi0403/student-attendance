import { useState } from "react";
import api from "../api";
import { Link, useNavigate } from "react-router-dom";

function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const response = await api.post(
                "/auth/login",
                { email, password }
            );

            localStorage.setItem("token", response.data.token);
            localStorage.setItem(
                "student",
                JSON.stringify(response.data.student)
            );

            alert("Login Successful!");
            navigate("/dashboard");

        } catch (error) {
            alert(error.response?.data?.message || "Login Failed");
        }
    };

    return (
        <div className="auth-container">
            <form className="auth-box" onSubmit={handleLogin}>
                <h1>Student Login</h1>
                <p>Welcome Back!</p>

                <input
                    type="email"
                    placeholder="Email Address"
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

                <button type="submit">Login</button>

                <p>
                    Don't have an account?
                    <Link to="/register"> Register</Link>
                </p>
                <p>
                    Administrator?
                    <Link to="/admin/login"> Admin sign in</Link>
                </p>
            </form>
        </div>
    );
}

export default Login;