import { NavLink } from "react-router-dom";

const Navbar1 = () => {
  const linkStyle = ({ isActive }) => ({
    color: isActive ? "white" : "black",
    backgroundColor: isActive ? "blue" : "transparent",
    padding: "8px 16px",
    textDecoration: "none",
    borderRadius: "4px",
    margin: "0 5px"
  });

  return (
    <nav style={{ display: "flex", padding: "10px", backgroundColor: "#f0f0f0" }}>
      <NavLink to="/home" end style={linkStyle}>Home</NavLink>
      <NavLink to="/services" style={linkStyle}>Services</NavLink>
    </nav>
  );
};

export default Navbar1;
