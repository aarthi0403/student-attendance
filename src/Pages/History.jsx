import { useEffect, useState } from "react";
import api from "../api";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../Componenets/Navbar";

function History() {
    const [records, setRecords] = useState([]);
    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();

    useEffect(() => {
        const fetchHistory = async () => {
            const token = localStorage.getItem("token");

            if (!token) {
                navigate("/login");
                return;
            }

            try {
                const response = await api.get(
                    "/attendance/history",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                setRecords(response.data);

            } catch (error) {
                alert(
                    error.response?.data?.message ||
                    "Unable to load attendance history"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchHistory();
    }, [navigate]);

    return (
        <div className="history-page">
            <Navbar />

            <div className="history-container">
                <h1>Attendance History</h1>

                {loading ? (
                    <p>Loading attendance...</p>
                ) : (
                    <table>
                        <thead>
                            <tr>
                                <th>S.No</th>
                                <th>Date</th>
                                <th>Status</th>
                            </tr>
                        </thead>

                        <tbody>
                            {records.length === 0 ? (
                                <tr>
                                    <td colSpan="3">
                                        No Attendance Records Found
                                    </td>
                                </tr>
                            ) : (
                                records.map((record, index) => (
                                    <tr key={record._id}>
                                        <td>{index + 1}</td>
                                        <td>{record.date}</td>
                                        <td className={
                                            record.status === "Present"
                                                ? "present"
                                                : "absent"
                                        }>
                                            {record.status}
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                )}

                <Link to="/dashboard" className="back-link">
                    Back to Dashboard
                </Link>
            </div>
        </div>
    );
}

export default History;