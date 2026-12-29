import { Link, useNavigate } from "react-router-dom";
import Navbar from "../Componenets/Navbar";

function Dashboard() {
    const navigate = useNavigate();
    const token = localStorage.getItem("token");
    let student = null;

    try {
        const storedStudent = localStorage.getItem("student");
        student = storedStudent ? JSON.parse(storedStudent) : null;
    } catch {
        localStorage.removeItem("student");
    }

    if (!token || !student) {
        return (
            <div className="auth-container">
                <div className="auth-box">
                    <h2>Please Login First</h2>
                    <button onClick={() => navigate("/login")}>
                        Login
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="dashboard-page">
            <Navbar />

            <div className="dashboard-content">
                <h1>Welcome, {student.name}!</h1>
                <p>Student Attendance Dashboard</p>

                <div className="dashboard-cards">

                    <Link to="/attendance" className="dash-card">
                        <h2>Mark Attendance</h2>
                        <p>Submit your daily attendance</p>
                    </Link>

                    <Link to="/history" className="dash-card">
                        <h2>Attendance History</h2>
                        <p>View your attendance records</p>
                    </Link>

                </div>

                <div className="student-info">
                    <h2>Student Details</h2>
                    <p><b>Name:</b> {student.name}</p>
                    <p><b>Email:</b> {student.email}</p>
                </div>
            </div>
        </div>
    );
}

export default Dashboard;