import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Home1 from "./pages/Home1";
import Navbar1 from "./components/Navbar1";
import Services from "./pages/Services";
import Navbar2 from "./components/Navbar2";
import Home2 from "./pages/Home2";
import About1 from "./pages/About1";
import Posts from "./pages/Posts";
import Home3 from "./pages/Home3";
import Contact2 from "./pages/Contact2";
import Products from "./pages/Products";
import Navbar3 from "./components/Navbar3";

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Navbar1 />
      <Navbar2 />
      <Navbar3 />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        <Route path="/home" element={<Home1 />} />
        <Route path="/services" element={<Services />} />

        <Route path="/home1" element={<Home2 />} />
        <Route path="/about1" element={<About1 />} />
        <Route path="/posts" element={<Posts />} />

         <Route path="/home2" element={<Home3 />} />
        <Route path="/products" element={<Products />} />
        <Route path="/contact2" element={<Contact2 />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
