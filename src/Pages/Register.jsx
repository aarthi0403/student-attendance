import { useState } from "react";
import api from "../api";
import { Link, useNavigate } from "react-router-dom";

function Register() {
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleRegister = async (e) => {
        e.preventDefault();

        try {
            const response = await api.post(
                "/auth/register",
                { name, email, password }
            );

            alert(response.data.message);
            navigate("/login");

        } catch (error) {
            alert(error.response?.data?.message || "Registration Failed");
        }
    };

    return (
        <div className="auth-container">
            <form className="auth-box" onSubmit={handleRegister}>
                <h1>Student Register</h1>
                <p>Create Your Account</p>

                <input
                    type="text"
                    placeholder="Full Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />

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
                    minLength={6}
                    required
                />

                <button type="submit">Register</button>

                <p>
                    Already have an account?
                    <Link to="/login"> Login</Link>
                </p>
            </form>
        </div>
    );
}

export default Register;