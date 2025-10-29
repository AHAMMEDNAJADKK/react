import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AppNavbar from "./components/Navbar";
import Home from './pages/Home';
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Cart from './pages/Cart';
import Shop from './pages/Shop';
import Footer from "./components/Footer";
import About from "./pages/About";
import Contact from "./pages/Contact";




function App() {
  return (
    <Router>
      <AppNavbar/>
      <ToastContainer position="top-right" autoClose={2000} />
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/shop" element={<Shop/>} />
        <Route path="/about" element={<About/>} />
        <Route path="/contact" element={<Contact/>} />
        <Route path="/cart" element={<Cart/>} />
      </Routes>
      <Footer/>
    </Router>
  );
}

export default App;
