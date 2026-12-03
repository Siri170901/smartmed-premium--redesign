import React from 'react';
import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck, CalendarCheck, SearchCheck, PackageCheck, Check, ScanLine, Factory, LockKeyhole } from "lucide-react";

const features = [
  { Icon: SearchCheck, number: "01", title: "Batch lookup", text: "Search using the batch number printed on a medicine pack." },
  { Icon: CalendarCheck, number: "02", title: "Expiry clarity", text: "See manufacturing and expiry dates in a clear, readable format." },
  { Icon: ShieldCheck, number: "03", title: "Status at a glance", text: "Understand the status shown for each available demo record." }
];

export default function Home() {
  return (
    <>
      <main>
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-copy">
              <span className="eyebrow"><span className="eyebrow-dot"/> MEDICINE INFORMATION, MADE CLEAR</span>
              <h1>Know what’s in your medicine. <span>Know its dates.</span></h1>
              <p className="hero-text">SmartMed makes medicine batch details easier to view, helping buyers and sellers check available product information in one place.</p>
              <div className="hero-actions">
                <Link className="button button-primary" to="/verify">Verify a medicine <ArrowRight size={18}/></Link>
                <Link className="button button-secondary" to="/register-batch">Register a batch</Link>
              </div>
              <div className="hero-proof"><span><Check size={15}/> Clear batch details</span><span><Check size={15}/> Expiry status display</span></div>
              <p className="small-note">Frontend demonstration · Uses sample records until connected to the project backend.</p>
            </div>
            <div className="hero-visual" aria-label="Illustration of a medicine information card">
              <div className="visual-glow"/>
              <div className="visual-orbit orbit-one"/><div className="visual-orbit orbit-two"/>
              <div className="floating-chip chip-top"><span className="chip-icon"><ScanLine size={17}/></span><span><b>Batch lookup</b><small>Simple and clear</small></span></div>
              <div className="medicine-card">
                <div className="medicine-card-top"><span className="mini-icon"><PackageCheck size={20}/></span><span className="tiny-label">MEDICINE OVERVIEW</span></div>
                <div className="pill-illustration"><span/></div>
                <span className="card-kicker">PRODUCT INFORMATION</span>
                <h3>Medicine details</h3>
                <p>Important batch information, together in one view.</p>
                <div className="card-data-row"><span>Manufacturing date</span><b>Available</b></div>
                <div className="card-data-row"><span>Expiry date</span><b>Available</b></div>
                <div className="visual-valid"><ShieldCheck size={17}/> Expiry status can be checked</div>
              </div>
              <div className="floating-chip chip-bottom"><span className="chip-icon green"><ShieldCheck size={17}/></span><span><b>Information at a glance</b><small>Designed for clarity</small></span></div>
            </div>
          </div>
        </section>

        <section className="trust-strip">
          <div className="container trust-inner"><span><Factory size={18}/> Manufacturer batch details</span><span><CalendarCheck size={18}/> Date information</span><span><LockKeyhole size={18}/> Transparent demo status</span></div>
        </section>

        <section className="section container" id="about">
          <div className="section-heading">
            <span className="eyebrow">WHY SMARTMED</span>
            <h2>Important medicine details, <span>made easier to understand.</span></h2>
            <p>A simple interface for viewing batch information and expiry dates without unnecessary complexity.</p>
          </div>
          <div className="feature-grid">
            {features.map(({ Icon, number, title, text }) => (
              <article className="feature-card" key={title}>
                <div className="feature-card-top"><span className="feature-icon"><Icon size={22}/></span><span className="feature-number">{number}</span></div>
                <h3>{title}</h3><p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="how-section">
          <div className="container how-grid">
            <div><span className="eyebrow">A SIMPLE WORKFLOW</span><h2>From batch number to clear information.</h2><p>Use the medicine batch number to search the sample catalogue and review the information returned by the interface.</p></div>
            <div className="steps">
              <div className="step"><span>1</span><div><b>Find the batch number</b><p>Look for the batch number printed on the medicine pack.</p></div></div>
              <div className="step"><span>2</span><div><b>Enter it in SmartMed</b><p>Open the verification page and enter the batch number.</p></div></div>
              <div className="step"><span>3</span><div><b>Review the result</b><p>View the matching demo record and its expiry status.</p></div></div>
            </div>
          </div>
        </section>

        <section className="cta-section"><div className="container cta-inner"><div><span className="eyebrow">READY TO CHECK?</span><h2>Have a medicine batch number?</h2><p>Start with the batch number and view its available details.</p></div><Link className="button button-light" to="/verify">Verify a medicine <ArrowRight size={18}/></Link></div></section>
      </main>
    </>
  );
}
