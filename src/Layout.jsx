// src/components/Layout.js
import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import useScrollToTop from "./useScrollToTop"; // ✅ Add this

const Layout = ({ children }) => {
  useScrollToTop(); // ✅ Auto scroll on route change

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="bg-gray-50 pt-16 md:pt-20">
        <div className="w-full">
          {children}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Layout;