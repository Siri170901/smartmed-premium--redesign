
import React, { useState, useCallback } from "react";
import {
  Search,
  SearchCheck,
  Info,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

import QRScanner from "../components/QRScanner";
import StatusBadge from "../components/StatusBadge";

const API_URL = "http://localhost:5000/api/batches";

// Format dates returned by the backend
function formatDate(dateValue) {
  if (!dateValue) return "Not available";

  const value =
    typeof dateValue === "object" && dateValue.$date
      ? dateValue.$date
      : dateValue;

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Invalid date";
  }

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

export default function VerifyMedicine() {
  const [batch, setBatch] = useState("");
  const [result, setResult] = useState(null);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Retrieve medicine details using the batch ID
  async function searchMedicine(batchId) {
    const id = batchId.trim();

    if (!id) return;

    setBatch(id);
    setResult(null);
    setError("");
    setSearched(true);
    setLoading(true);

    try {
      const response = await fetch(
        `${API_URL}/debug/${encodeURIComponent(id)}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Medicine record not found"
        );
      }

      const medicine = data.batch || data;

      if (!medicine.medicineName || !medicine.batchId) {
        throw new Error("Invalid medicine data received from backend");
      }

      setResult(medicine);

    } catch (err) {
      setError(
        err.message || "Unable to connect to backend"
      );
    } finally {
      setLoading(false);
    }
  }

  // Handle QR scanner output
  const handleScan = useCallback((decodedText) => {
    searchMedicine(decodedText);
  }, []);

  // Handle manual batch ID entry
  function handleSubmit(event) {
    event.preventDefault();
    searchMedicine(batch);
  }

  return (
    <main className="page-section container">

      <div className="page-heading">
        <span className="eyebrow">MEDICINE LOOKUP</span>

        <h1>
          Verify a <span>medicine batch.</span>
        </h1>

        <p>
          Scan the QR code on your medicine blister
          or enter its batch ID manually.
        </p>
      </div>

      <section className="form-card verify-card">

        <div className="form-title">
          <span className="feature-icon">
            <SearchCheck size={23} />
          </span>

          <div>
            <h2>Search by batch number</h2>
            <p>Scan or enter the batch ID.</p>
          </div>
        </div>

        <QRScanner onScan={handleScan} />

        <form onSubmit={handleSubmit} className="search-form">

          <label htmlFor="batch-search">
            Medicine batch number
          </label>

          <div className="search-row">
            <input
              id="batch-search"
              value={batch}
              onChange={(e) => setBatch(e.target.value)}
              placeholder="e.g. SM-BATCH-001"
              autoComplete="off"
              required
            />

            <button
              className="button button-primary"
              type="submit"
              disabled={loading}
            >
              <Search size={18} />
              {loading ? "Searching..." : "Verify batch"}
            </button>
          </div>
        </form>

        <div className="sample-hint">
          <Info size={16} />

          <span>
            Test batch:

            <button
              type="button"
              disabled={loading}
              onClick={() => searchMedicine("SM-BATCH-001")}
            >
              SM-BATCH-001
            </button>
          </span>
        </div>

      </section>

      {loading && (
        <p>Retrieving medicine information...</p>
      )}

      {error && (
        <div className="not-found result-panel">

          <StatusBadge status="not-found" />

          <h2>Unable to retrieve medicine</h2>

          <p>{error}</p>

          <button
            className="text-button"
            onClick={() => {
              setBatch("");
              setError("");
              setResult(null);
              setSearched(false);
            }}
          >
            Try another batch <ArrowRight size={15} />
          </button>

        </div>
      )}

      {searched && result && (
        <section className="form-card result-panel">

          <StatusBadge status="valid" />

          <h2>{result.medicineName}</h2>

          <p>
            Medicine information retrieved successfully.
          </p>

          <div className="medicine-details">

            <p>
              <strong>Batch ID:</strong> {result.batchId}
            </p>

            <p>
              <strong>Manufacturer:</strong> {result.manufacturer}
            </p>

            <p>
              <strong>Quantity:</strong> {result.quantity}
            </p>

            <p>
              <strong>Manufacture Date:</strong>{" "}
              {formatDate(result.manufactureDate)}
            </p>

            <p>
              <strong>Expiry Date:</strong>{" "}
              {formatDate(result.expiryDate)}
            </p>

          </div>

          <p>
            <ShieldCheck size={16} />
            Details retrieved from the registered SmartMed backend.
          </p>

        </section>
      )}

      <div className="page-footnote">
        <ShieldCheck size={16} />

        Medicine information is retrieved from the registered
        backend database. This does not independently authenticate
        the physical medicine.
      </div>

    </main>
  );
}
