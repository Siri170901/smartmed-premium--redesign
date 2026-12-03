import React from 'react';
import { Activity, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-main">
        <div className="footer-brand"><span className="brand-icon"><Activity size={20}/></span><div><b>Smart<span>Med</span></b><small>Medicine information, made clear.</small></div></div>
        <div className="footer-links"><Link to="/">Home</Link><Link to="/verify">Verify medicine</Link><Link to="/register-batch">Register batch</Link><Link to="/#about">About</Link></div>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} SmartMed · Frontend demonstration</span><span><ShieldCheck size={14}/> Always confirm with an authorized source</span></div>
    </footer>
  );
}
