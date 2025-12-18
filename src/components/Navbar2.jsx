import { NavLink } from "react-router-dom";

const Navbar2 = () => {
  const linkStyle = ({ isActive }) => ({
    color: isActive ? "white" : "black",
    backgroundColor: isActive ? "teal" : "transparent",
    padding: "8px 16px",
    textDecoration: "none",
    borderRadius: "4px",
    margin: "0 5px",
  });

  return (
    <nav style={{ display: "flex", padding: "10px", backgroundColor: "#f0f0f0" }}>
      <NavLink to="/home1" end style={linkStyle}>Home</NavLink>
      <NavLink to="/posts" style={linkStyle}>Posts</NavLink>
      <NavLink to="/about1" style={linkStyle}>About</NavLink>
    </nav>
  );
};

export default Navbar2;
