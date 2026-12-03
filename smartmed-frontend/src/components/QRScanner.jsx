
import React, { useEffect, useRef } from "react";
import { Html5QrcodeScanner } from "html5-qrcode";

export default function QRScanner({ onScan }) {
  const scannerRef = useRef(null);
  const onScanRef = useRef(onScan);
  const hasScanned = useRef(false);

  useEffect(() => {
    onScanRef.current = onScan;
  }, [onScan]);

  useEffect(() => {
    const scanner = new Html5QrcodeScanner(
      "smartmed-qr-reader",
      {
        fps: 10,
        qrbox: { width: 230, height: 230 },
        rememberLastUsedCamera: true,
      },
      false
    );

    scannerRef.current = scanner;

    scanner.render(
      (decodedText) => {
        if (hasScanned.current) return;

        hasScanned.current = true;
        scanner.clear().catch(console.error);
        onScanRef.current(decodedText);
      },
      () => {}
    );

    return () => {
      scanner.clear().catch(() => {});
    };
  }, []);

  return (
    <section className="qr-scanner-section">
      <h3>Scan Medicine QR Code</h3>
      <p>Allow camera access and position the QR inside the frame.</p>
      <div id="smartmed-qr-reader"></div>
    </section>
  );
}
