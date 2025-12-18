import { NavLink } from "react-router-dom";

const Navbar3 = () => {
  const linkStyle = ({ isActive }) => ({
    margin: "0 10px",
    textDecoration: "none",
    color: isActive ? "white" : "black",
    backgroundColor: isActive ? "green" : "transparent",
    padding: "8px 14px",
    borderRadius: "5px"
  });

  return (
    <nav style={{ padding: "10px", backgroundColor: "#f4f4f4" }}>
      <NavLink to="/home2" end style={linkStyle}>Home3</NavLink>
      <NavLink to="/products" style={linkStyle}>Products</NavLink>
      <NavLink to="/contact2" style={linkStyle}>Contact2</NavLink>
    </nav>
  );
};

export default Navbar3;
