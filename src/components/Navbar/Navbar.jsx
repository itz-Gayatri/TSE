import React from "react";
import { NavLink, Link } from "react-router-dom";
import "./Navbar.css";

const links = [
  ["/", "Home"], ["/about", "About Us"], ["/solutions", "Solutions"],
  ["/industries", "Industries"], ["/work", "Work"], ["/insights", "Insights"]
];

export default function Navbar() {
  return <header className="site-header"><nav className="navbar page-width">
    <Link className="brand" to="/" aria-label="TSE Agency home">
      <span className="brand-mark">T<span>.</span></span><span className="brand-name">TSE<small>AGENCY</small></span>
    </Link>
    <div className="desktop-menu">
      {links.map(([to, label]) => <NavLink key={to} to={to} end={to === "/"}>{label}</NavLink>)}
      <NavLink className="nav-contact" to="/contact">Contact <span>↗</span></NavLink>
    </div>
    <details className="mobile-menu"><summary aria-label="Open menu"><i></i><i></i><i></i></summary>
      <div className="mobile-menu-panel">{links.map(([to,label]) => <NavLink key={to} to={to}>{label}</NavLink>)}<NavLink to="/contact">Contact</NavLink></div>
    </details>
  </nav></header>;
}