import React from 'react';
import { CheckCircle2, AlertTriangle, XCircle, HelpCircle } from "lucide-react";

const config = {
  valid: { label: "Valid", className: "status-valid", Icon: CheckCircle2 },
  expired: { label: "Expired", className: "status-expired", Icon: XCircle },
  "near-expiry": { label: "Near expiry", className: "status-warning", Icon: AlertTriangle },
  unknown: { label: "Unknown", className: "status-unknown", Icon: HelpCircle },
  "not-found": { label: "Not found", className: "status-unknown", Icon: HelpCircle }
};

export default function StatusBadge({ status }) {
  const item = config[status] || config.unknown;
  const { Icon } = item;
  return (
    <span className={`status-badge ${item.className}`}>
      <Icon size={16} /> {item.label}
    </span>
  );
}
