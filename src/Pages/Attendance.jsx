import { useState } from "react";
import api from "../api";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../Componenets/Navbar";

function Attendance() {
    const [status, setStatus] = useState("Present");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const markAttendance = async (e) => {
        e.preventDefault();

        const token = localStorage.getItem("token");

        if (!token) {
            alert("Please Login First");
            navigate("/login");
            return;
        }

        try {
            setLoading(true);

            const response = await api.post(
                "/attendance/mark",
                { status },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert(response.data.message);

        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Attendance Failed"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <Navbar />

            <div className="auth-container">
                <form className="auth-box" onSubmit={markAttendance}>
                    <h1>Mark Attendance</h1>

                    <p>Select Your Attendance Status</p>

                    <select
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                    >
                        <option value="Present">Present</option>
                        <option value="Absent">Absent</option>
                    </select>

                    <button type="submit" disabled={loading}>
                        {loading ? "Saving..." : "Submit Attendance"}
                    </button>

                    <p>
                        <Link to="/dashboard">
                            Back to Dashboard
                        </Link>
                    </p>
                </form>
            </div>
        </div>
    );
}

export default Attendance;