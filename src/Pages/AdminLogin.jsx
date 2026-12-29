import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";

function AdminLogin() {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (event) => {
        event.preventDefault();
        setError("");
        setLoading(true);

        try {
            const response = await api.post("/auth/admin-login", {
                email,
                password
            });

            localStorage.setItem("token", response.data.token);
            localStorage.setItem("student", JSON.stringify(response.data.admin));
            navigate("/admin");
        } catch (requestError) {
            setError(
                requestError.response?.data?.message ||
                "Unable to connect to the server"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <form className="auth-box" onSubmit={handleLogin}>
                <h1>Admin Sign In</h1>
                <p>Sign in to view student attendance</p>

                {error && <p role="alert">{error}</p>}

                <input
                    type="email"
                    placeholder="Admin email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    autoComplete="username"
                    required
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    autoComplete="current-password"
                    required
                />
                <button type="submit" disabled={loading}>
                    {loading ? "Signing in..." : "Sign In"}
                </button>

                <p>
                    <Link to="/login">Back to student login</Link>
                </p>
            </form>
        </div>
    );
}

export default AdminLogin;
