import { CalendarDays, Factory, Hash, ShieldCheck, Package } from "lucide-react";
import StatusBadge from "../components/StatusBadge";

function formatDate(value) {
  return new Date(`${value}T00:00:00`).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}

export default function MedicineResult({ medicine }) {
  return (
    <section className="result-panel">
      <div className="result-top">
        <div className="result-title-wrap"><span className="eyebrow">VERIFICATION RESULT</span><h2>{medicine.name}</h2><p>Medicine batch information</p></div>
        <StatusBadge status={medicine.status}/>
      </div>
      <div className="result-summary"><span className="result-summary-icon"><Package size={20}/></span><div><b>Batch record found</b><small>Details shown below are from the SmartMed demonstration catalogue.</small></div></div>
      <div className="result-grid">
        <div className="detail-item"><span><Hash size={16}/> Batch number</span><strong>{medicine.batch}</strong></div>
        <div className="detail-item"><span><Factory size={16}/> Manufacturer</span><strong>{medicine.manufacturer}</strong></div>
        <div className="detail-item"><span><CalendarDays size={16}/> Manufacturing date</span><strong>{formatDate(medicine.manufactured)}</strong></div>
        <div className="detail-item"><span><CalendarDays size={16}/> Expiry date</span><strong>{formatDate(medicine.expiry)}</strong></div>
      </div>
      <div className="result-disclaimer"><ShieldCheck size={18}/><p>This is a sample frontend result. A real verification must be confirmed against trusted manufacturer or authorized database records.</p></div>
    </section>
  );
}
