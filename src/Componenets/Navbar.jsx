import { Link, useNavigate } from "react-router-dom";

function Navbar() {
    const navigate = useNavigate();
    const token = localStorage.getItem("token");
    let user = null;

    try {
        user = JSON.parse(localStorage.getItem("student") || "null");
    } catch {
        localStorage.removeItem("student");
    }

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("student");
        alert("Logout Successful!");
        navigate("/login");
    };

    return (
        <nav className="navbar">
            <h2>Student Attendance</h2>

            <div className="nav-links">
                <Link to="/">Home</Link>

                {token ? (
                    <>
                        <Link to={user?.role === "admin" ? "/admin" : "/dashboard"}>
                            {user?.role === "admin" ? "Admin Panel" : "Dashboard"}
                        </Link>
                        <button onClick={logout}>Logout</button>
                    </>
                ) : (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/register">Register</Link>
                    </>
                )}
            </div>
        </nav>
    );
}

export default Navbar;