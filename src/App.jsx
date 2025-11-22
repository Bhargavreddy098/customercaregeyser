import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Layout from "./Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Services from "./pages/Services";

const App = () => {
  return (
    <Router>
   
      
      <Layout>
        <Routes>
          Redirect root ("/") to "/home"
          <Route path="/" element={<Navigate to="/home" replace />} />

          {/* Main Routes */}
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
         <Route path="/services" element={<Services />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;