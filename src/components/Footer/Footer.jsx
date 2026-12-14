import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";
export default function Footer(){return <footer className="footer"><div className="page-width"><div className="footer-grid">
  <div className="footer-brand"><Link className="brand footer-logo" to="/"><span className="brand-mark">T<span>.</span></span><span className="brand-name">TSE<small>AGENCY</small></span></Link><p>TSE Agency is a Business and Technology Consultancy &amp; Solutions Company helping businesses across industries solve challenges, leverage technology and achieve sustainable growth.</p><b>BUILD. GROW. BEYOND.</b></div>
  <div><h4>COMPANY &amp; PRACTICE</h4><Link to="/about">About TSE Agency</Link><Link to="/solutions">Practice Capabilities</Link><Link to="/contact">Contact Consultation Desk</Link></div>
  <div><h4>EXPLORE</h4><Link to="/solutions">Solutions</Link><Link to="/industries">Industries</Link><Link to="/work">Work</Link><Link to="/insights">Insights</Link></div>
  <div><h4>CONTACT</h4><span>TSE Strategic Operations Desk</span><a href="mailto:connect@tseagency.in">connect@tseagency.in</a><a href="tel:+919653604788">+91 96536 04788</a><a href="tel:+917738771501">+91 77387 71501</a><span>Mumbai, India</span></div>
</div><div className="footer-bottom"><span>© 2026 TSE Agency. All rights reserved.</span><span>BUSINESS &amp; TECHNOLOGY CONSULTANCY</span><Link to="/contact">Contact us ↗</Link></div></div></footer>}