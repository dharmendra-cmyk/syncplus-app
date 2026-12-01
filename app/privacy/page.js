import React from "react";

export default function PrivacyPage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        backgroundColor: "#090d16",
        color: "#f1f5f9",
        fontFamily: "system-ui, -apple-system, sans-serif",
        padding: "48px 24px",
        maxWidth: "820px",
        margin: "0 auto",
        lineHeight: 1.65,
      }}
    >
      <a href="/" style={{ color: "#a5b4fc", textDecoration: "none", fontSize: "14px" }}>
        ← Back to SyncPlus
      </a>
      <h1 style={{ fontSize: "32px", margin: "16px 0 8px", color: "#ffffff" }}>
        SyncPlus Privacy Policy
      </h1>
      <p style={{ color: "#94a3b8", fontSize: "14px", marginBottom: "28px" }}>
        Last updated: December 1, 2026 · Operated by Ahluwalia Strategic Ventures LLC
      </p>

      <h2 style={{ fontSize: "20px", color: "#ffffff", marginTop: "24px" }}>1. Information We Access</h2>
      <p style={{ color: "#cbd5e1" }}>
        SyncPlus accesses only the Shopify store, location, and inventory data required to synchronize stock levels across locations you authorize. We do not sell merchant or customer data.
      </p>

      <h2 style={{ fontSize: "20px", color: "#ffffff", marginTop: "24px" }}>2. Data Retention and Deletion</h2>
      <p style={{ color: "#cbd5e1" }}>
        Shop and customer data requests received through Shopify compliance webhooks (<code>customers/data_request</code>, <code>customers/redact</code>, and <code>shop/redact</code>) are honored in accordance with applicable privacy regulations and Shopify platform requirements.
      </p>

      <h2 style={{ fontSize: "20px", color: "#ffffff", marginTop: "24px" }}>3. Contact</h2>
      <p style={{ color: "#cbd5e1" }}>
        For privacy or data-deletion inquiries, contact{" "}
        <a href="mailto:support@ahluwaliastrategic.com" style={{ color: "#a5b4fc" }}>
          support@ahluwaliastrategic.com
        </a>
        .
      </p>
    </main>
  );
}
