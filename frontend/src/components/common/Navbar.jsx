import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav style={{ padding: "10px", borderBottom: "1px solid #ccc" }}>
      <Link to="/dashboard">Dashboard</Link>{" | "}
      <Link to="/courses">Courses</Link>{" | "}
      <Link to="/colleges">Colleges</Link>{" | "}
      <Link to="/aptitude">Aptitude Test</Link>

      {user ? (
        <button onClick={handleLogout} style={{ marginLeft: 10 }}>
          Logout
        </button>
      ) : (
        <>
          {" | "}
          <Link to="/login">Login</Link>
        </>
      )}
    </nav>
  );
}
