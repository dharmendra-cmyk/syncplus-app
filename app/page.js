"use client";

import React, { useEffect, useState } from "react";

function normalizeShopDomain(input) {
  const trimmed = (input || "")
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/\/.*$/, "");

  if (!trimmed) return null;

  const candidate = trimmed.includes(".") ? trimmed : `${trimmed}.myshopify.com`;
  return /^[a-z0-9][a-z0-9-]*\.myshopify\.com$/.test(candidate) ? candidate : null;
}

export default function HomePage() {
  const [shopParam, setShopParam] = useState("");
  const [hostParam, setHostParam] = useState("");
  const [shopInput, setShopInput] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const shop = params.get("shop") || "";
    const host = params.get("host") || "";
    setShopParam(shop);
    setHostParam(host);
    if (shop) {
      setShopInput(shop);
    }
  }, []);

  function handleInstallSubmit(e) {
    e.preventDefault();
    setErrorMsg("");

    const normalizedShop = normalizeShopDomain(shopInput);
    if (!normalizedShop) {
      setErrorMsg("Please enter a valid .myshopify.com store domain (e.g., your-store.myshopify.com).");
      return;
    }

    setIsSubmitting(true);
    const authUrl = new URL("/api/auth", window.location.origin);
    authUrl.searchParams.set("shop", normalizedShop);
    if (hostParam) {
      authUrl.searchParams.set("host", hostParam);
    }
    window.location.href = authUrl.toString();
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        backgroundColor: "#090d16",
        color: "#f1f5f9",
        fontFamily: "system-ui, -apple-system, sans-serif",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <header
        style={{
          borderBottom: "1px solid #1e293b",
          padding: "16px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "12px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span
            style={{
              display: "inline-flex",
              width: "36px",
              height: "36px",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "8px",
              backgroundColor: "#4f46e5",
              fontWeight: 700,
              color: "#ffffff",
            }}
          >
            SP
          </span>
          <div>
            <strong style={{ fontSize: "18px", color: "#ffffff" }}>SyncPlus</strong>
            <span style={{ marginLeft: "10px", fontSize: "13px", color: "#94a3b8" }}>
              Multi-Location Inventory Sync
            </span>
          </div>
        </div>
        <nav style={{ display: "flex", gap: "20px", fontSize: "14px" }}>
          <a href="#features" style={{ color: "#cbd5e1", textDecoration: "none" }}>
            Features
          </a>
          <a href="/privacy" style={{ color: "#cbd5e1", textDecoration: "none" }}>
            Privacy
          </a>
          <a href="mailto:support@ahluwaliastrategic.com" style={{ color: "#cbd5e1", textDecoration: "none" }}>
            Support
          </a>
        </nav>
      </header>

      <section
        style={{
          maxWidth: "960px",
          width: "100%",
          margin: "0 auto",
          padding: "56px 24px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "36px",
          alignItems: "center",
        }}
      >
        <div>
          <p
            style={{
              display: "inline-block",
              fontSize: "12px",
              color: "#a5b4fc",
              backgroundColor: "rgba(79, 70, 229, 0.15)",
              border: "1px solid rgba(99, 102, 241, 0.35)",
              padding: "4px 10px",
              borderRadius: "999px",
              marginBottom: "14px",
            }}
          >
            Shopify Multi-Location Inventory Synchronization
          </p>
          <h1 style={{ fontSize: "38px", lineHeight: 1.15, margin: "0 0 14px", color: "#ffffff" }}>
            Keep inventory accurate across every Shopify location.
          </h1>
          <p style={{ fontSize: "16px", lineHeight: 1.6, color: "#cbd5e1", margin: "0 0 18px" }}>
            SyncPlus synchronizes product and inventory levels in real time across locations to prevent overselling and keep fulfillment predictable.
          </p>
          <div
            style={{
              padding: "12px 14px",
              borderRadius: "8px",
              backgroundColor: "#111827",
              border: "1px solid #1f2937",
              fontSize: "13px",
              color: "#cbd5e1",
            }}
          >
            {shopParam ? (
              <span>
                Connected shop context: <strong style={{ color: "#6ee7b7" }}>{shopParam}</strong>
              </span>
            ) : (
              <span>Enter your Shopify store domain on the right to install or open SyncPlus.</span>
            )}
          </div>
        </div>

        <div
          style={{
            backgroundColor: "#111827",
            border: "1px solid #1f2937",
            borderRadius: "14px",
            padding: "24px",
          }}
        >
          <h2 style={{ margin: "0 0 6px", fontSize: "20px", color: "#ffffff" }}>Install or Open SyncPlus</h2>
          <p style={{ margin: "0 0 18px", fontSize: "14px", color: "#94a3b8" }}>
            Enter your <code style={{ color: "#e2e
