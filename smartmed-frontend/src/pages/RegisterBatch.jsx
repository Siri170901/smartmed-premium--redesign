import { useState } from "react";
import { ClipboardPlus, CheckCircle2, Info, CalendarDays } from "lucide-react";

const initialForm = { name: "", batch: "", manufacturer: "", manufactured: "", expiry: "" };

export default function RegisterBatch() {
  const [form, setForm] = useState(initialForm);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  function update(event) {
    setSaved(false); setError("");
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  function submit(event) {
    event.preventDefault();
    if (new Date(form.expiry) <= new Date(form.manufactured)) {
      setError("Expiry date must be later than manufacturing date."); return;
    }
    const registrations = JSON.parse(localStorage.getItem("smartmed-batch-requests") || "[]");
    registrations.push({ ...form, submittedAt: new Date().toISOString() });
    localStorage.setItem("smartmed-batch-requests", JSON.stringify(registrations));
    setSaved(true); setForm(initialForm);
  }

  return (
    <main className="page-section container">
      <div className="page-heading">
        <span className="eyebrow">MANUFACTURER WORKFLOW</span>
        <h1>Register a <span>medicine batch.</span></h1>
        <p>Add the medicine and batch information using the form below.</p>
      </div>
      <section className="form-card">
        <div className="form-title"><span className="feature-icon"><ClipboardPlus size={23}/></span><div><h2>Batch information</h2><p>Complete all fields to submit a demo registration.</p></div></div>
        {saved && <div className="success-message" role="status"><CheckCircle2 size={18}/> Demo submission saved in this browser.</div>}
        {error && <div className="error-message" role="alert">{error}</div>}
        <form onSubmit={submit} className="batch-form">
          <div className="field"><label htmlFor="name">Medicine name</label><input id="name" name="name" value={form.name} onChange={update} placeholder="e.g. Paracetamol 500 mg" required/></div>
          <div className="field"><label htmlFor="batch">Batch number</label><input id="batch" name="batch" value={form.batch} onChange={update} placeholder="e.g. PCM2026A01" required/></div>
          <div className="field full"><label htmlFor="manufacturer">Manufacturer name</label><input id="manufacturer" name="manufacturer" value={form.manufacturer} onChange={update} placeholder="Enter manufacturer or company name" required/></div>
          <div className="field"><label htmlFor="manufactured">Manufacturing date</label><div className="date-field"><CalendarDays size={17}/><input type="date" id="manufactured" name="manufactured" value={form.manufactured} onChange={update} required/></div></div>
          <div className="field"><label htmlFor="expiry">Expiry date</label><div className="date-field"><CalendarDays size={17}/><input type="date" id="expiry" name="expiry" value={form.expiry} onChange={update} min={form.manufactured || undefined} required/></div></div>
          <div className="field full"><button className="button button-primary submit-button" type="submit">Submit batch details <ClipboardPlus size={17}/></button></div>
        </form>
        <div className="sample-hint"><Info size={16}/><span>Demo only: submissions are stored in this browser's local storage. They are not sent to a manufacturer or database.</span></div>
      </section>
    </main>
  );
}
