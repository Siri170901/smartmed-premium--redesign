// Demo records only. Replace this file with backend API calls when the API is ready.
export const demoMedicines = [
  {
    id: "MED1001",
    name: "Paracetamol 500 mg",
    batch: "PCM2026A01",
    manufacturer: "HealthCare Pharma",
    manufactured: "2026-01-10",
    expiry: "2027-12-31",
    status: "valid"
  },
  {
    id: "MED1002",
    name: "Cetirizine 10 mg",
    batch: "CTZ2024B12",
    manufacturer: "Wellness Laboratories",
    manufactured: "2024-02-01",
    expiry: "2025-02-01",
    status: "expired"
  },
  {
    id: "MED1003",
    name: "Vitamin C 500 mg",
    batch: "VTC2026C09",
    manufacturer: "NatureMed",
    manufactured: "2026-03-01",
    expiry: "2026-12-20",
    status: "near-expiry"
  }
];

export function getExpiryStatus(expiryDate) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const expiry = new Date(`${expiryDate}T00:00:00`);
  if (Number.isNaN(expiry.getTime())) return "unknown";
  if (expiry < today) return "expired";

  const daysLeft = Math.ceil((expiry - today) / (1000 * 60 * 60 * 24));
  if (daysLeft <= 90) return "near-expiry";
  return "valid";
}

export function findMedicine(batchNumber) {
  return demoMedicines.find(
    (medicine) => medicine.batch.toLowerCase() === batchNumber.trim().toLowerCase()
  );
}
