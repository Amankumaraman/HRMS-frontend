import { Link } from "react-router-dom";

export default function Navbar() {
  const navStyle = {
    padding: "15px",
    background: "#1e293b",
    color: "white",
    display: "flex",
    gap: "20px",
  };

  const linkStyle = {
    color: "white",
    textDecoration: "none",
    fontWeight: "bold",
  };

  return (
    <div style={navStyle}>
      <Link style={linkStyle} to="/">Employees</Link>
      <Link style={linkStyle} to="/add">Add Employee</Link>
      <Link style={linkStyle} to="/attendance">Attendance</Link>
    </div>
  );
}