import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../Componenets/Navbar";
import api from "../api";

function AdminDashboard() {
    const navigate = useNavigate();
    const [records, setRecords] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let user = null;
        try {
            user = JSON.parse(localStorage.getItem("student") || "null");
        } catch {
            localStorage.removeItem("student");
        }

        const token = localStorage.getItem("token");
        if (!token || user?.role !== "admin") {
            navigate("/admin/login", { replace: true });
            return;
        }

        const fetchRecords = async () => {
            try {
                const response = await api.get("/attendance/admin", {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setRecords(response.data);
            } catch (requestError) {
                setError(
                    requestError.response?.data?.message ||
                    "Unable to connect to the server"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchRecords();
    }, [navigate]);

    return (
        <div className="history-page">
            <Navbar />
            <main className="history-container">
                <h1>Student Attendance</h1>

                {loading ? (
                    <p>Loading attendance records...</p>
                ) : error ? (
                    <p role="alert">{error}</p>
                ) : records.length === 0 ? (
                    <p>No attendance records found.</p>
                ) : (
                    <div className="attendance-table-wrapper">
                        <table>
                            <thead>
                                <tr>
                                    <th>Student</th>
                                    <th>Email</th>
                                    <th>Date</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {records.map((record) => (
                                    <tr key={record._id}>
                                        <td>{record.student?.name || "Student unavailable"}</td>
                                        <td>{record.student?.email || "—"}</td>
                                        <td>{record.date}</td>
                                        <td className={
                                            record.status === "Present"
                                                ? "present"
                                                : "absent"
                                        }>
                                            {record.status}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                <Link to="/" className="back-link">
                    Back to home
                </Link>
            </main>
        </div>
    );
}

export default AdminDashboard;
