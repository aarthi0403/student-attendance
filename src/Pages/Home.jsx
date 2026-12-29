import { Link } from "react-router-dom";
import Navbar from "../Componenets/Navbar";

function Home() {
    return (
        <div className="home-page">
            <Navbar />

            <div className="hero">
                <h1>Student Attendance Management System</h1>

                <p>
                    Manage your daily attendance easily.
                    Login and mark your attendance online.
                </p>

                <Link to="/register" className="main-btn">
                    Get Started
                </Link>

                <Link to="/login" className="secondary-btn">
                    Student Login
                </Link>
            </div>

            <div className="features">
                <div className="feature-card">
                    <h2>Student Registration</h2>
                    <p>Create your student account easily.</p>
                </div>

                <div className="feature-card">
                    <h2>Mark Attendance</h2>
                    <p>Mark your daily attendance online.</p>
                </div>

                <div className="feature-card">
                    <h2>Attendance History</h2>
                    <p>View your previous attendance records.</p>
                </div>
            </div>
        </div>
    );
}

export default Home;