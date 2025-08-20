import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";

function App() {
  return (
    <BrowserRouter>
      <div style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        minHeight: "100vh",
        fontFamily: "Arial, sans-serif",
        padding: "20px"
      }}>

        <nav style={{ 
          marginBottom: "30px",
          textAlign: "center"
        }}>
          <Link to="/" style={{ marginRight: "20px" }}>Home</Link>
          <Link to="/about" style={{ marginRight: "20px" }}>About</Link>
          <Link to="/contact">Contact</Link>
        </nav>

        <div style={{
          maxWidth: "600px",
          width: "100%",
          textAlign: "center"
        }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>
        
      </div>
    </BrowserRouter>
  );
}

export default App;
