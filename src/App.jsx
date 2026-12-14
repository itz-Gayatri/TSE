import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Solutions from "./pages/Solutions";
import Industries from "./pages/Industries";
import Work from "./pages/Work";
import Insights from "./pages/Insights";
import Contact from "./pages/Contact";
import "./App.css";

export default function App() {
  return <><Navbar /><Routes>
    <Route path="/" element={<Home />} />
    <Route path="/about" element={<About />} />
    <Route path="/solutions" element={<Solutions />} />
    <Route path="/industries" element={<Industries />} />
    <Route path="/work" element={<Work />} />
    <Route path="/insights" element={<Insights />} />
    <Route path="/contact" element={<Contact />} />
  </Routes><Footer /></>;
}