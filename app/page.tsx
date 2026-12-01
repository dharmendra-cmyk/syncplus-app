"use client";

import React, { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";

function normalizeShopDomain(input: string): string | null {
  const trimmed = input
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/\/.*$/, "");

  if (!trimmed) return null;

  const candidate = trimmed.includes(".") ? trimmed : `${trimmed}.myshopify.com`;
  const shopRegex = /^[a-z0-9][a-z0-9-]*\.myshopify\.com$/;
  return shopRegex.test(candidate) ? candidate : null;
}

function SyncPlusHomeContent() {
  const searchParams = useSearchParams();
  const shopParam = searchParams.get("shop");
  const hostParam = searchParams.get("host");

  const [shopInput, setShopInput] = useState(shopParam ?? "");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (shopParam) {
      setShopInput(shopParam);
    }
  }, [shopParam]);

  function handleInstallSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg(null);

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
    <main className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/70 backdrop-blur">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 font-bold text-white">
              SP
            </span>
            <div>
              <span className="text-lg font-semibold tracking-tight text-white">SyncPlus</span>
              <span className="ml-2 text-xs text-slate-400">Multi-Location Inventory Sync</span>
            </div>
          </div>
          <nav className="flex items-center gap-5 text-sm text-slate-300">
            <a href="#features" className="hover:text-white transition">Features</a>
            <a href="/privacy" className="hover:text-white transition">Privacy</a>
            <a href="mailto:support@ahluwaliastrategic.com" className="hover:text-white transition">Support</a>
          </nav>
        </div>
      </header>

      {/* Hero & Install Card */}
      <section className="max-w-5xl mx-auto px-6 py-16 w-full grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div className="space-y-5">
          <div className="inline-block rounded-full bg-indigo-500/10 border border-indigo-500/30 px-3 py-1 text-xs font-medium text-indigo-300">
            Shopify Multi-Location Inventory Synchronization
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Keep inventory accurate across every Shopify location.
          </h1>
          <p className="text-base text-slate-300 leading-relaxed">
            SyncPlus synchronizes product and inventory levels in real time across locations, helping merchants prevent overselling and keep fulfillment predictable.
          </p>

          {shopParam ? (
            <div className="rounded-lg border border-emerald-500/30 bg-emerald-950/30 px-4 py-3 text-sm text-emerald-200">
              Connected shop context: <strong className="font-mono">{shopParam}</strong>
            </div>
          ) : (
            <div className="rounded-lg border border-slate-800 bg-slate-900/60 px-4 py-3 text-sm text-slate-300">
              No active store parameter detected yet. Enter your Shopify store domain on the right to launch installation.
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl space-y-5">
          <div>
            <h2 className="text-xl font-semibold text-white">Install or Open SyncPlus</h2>
            <p className="mt-1 text-sm text-slate-400">
              Enter your <code className="text-slate-200">.myshopify.com</code> domain to authenticate with Shopify.
            </p>
          </div>

          <form onSubmit={handleInstallSubmit} className="space-y-4">
            <div>
              <label htmlFor="shop-domain" className="block text-sm font-medium text-slate-200 mb-1.5">
                Shopify Store Domain
              </label>
              <input
                id="shop-domain"
                name="shop"
                type="text"
                required
                placeholder="your-store.myshopify.com"
                value={shopInput}
                onChange={(e) => setShopInput(e.target.value)}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
              />
            </div>

            {errorMsg && (
              <p className="text-sm text-rose-400" role="alert">
                {errorMsg}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500 disabled:opacity-60 transition cursor-pointer"
            >
              {isSubmitting ? "Redirecting to Shopify..." : "Continue with Shopify"}
            </button>
          </form>

          <p className="text-xs text-slate-400">
            Requires product and inventory read/write permissions configured for SyncPlus.
          </p>
        </div>
      </section>

      {/* Feature Highlights */}
      <section id="features" className="border-t border-slate-800 bg-slate-900/40">
        <div className="max-w-5xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-5">
            <h3 className="font-semibold text-white">Multi-Location Sync</h3>
            <p className="mt-2 text-sm text-slate-400">
              Coordinate stock quantities across warehouses, retail locations, and fulfillment hubs.
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-5">
            <h3 className="font-semibold text-white">Oversell Prevention</h3>
            <p className="mt-2 text-sm text-slate-400">
              Keep storefront availability aligned with real-time stock updates to protect merchant revenue.
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-5">
            <h3 className="font-semibold text-white">Built for Shopify Admin</h3>
            <p className="mt-2 text-sm text-slate-400">
              Designed to run smoothly inside Shopify Admin while remaining accessible from your public app URL.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-6 text-center text-xs text-slate-400">
        <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>SyncPlus — Multi-location inventory synchronization app for Shopify.</span>
          <span>
            <a href="/privacy" className="underline hover:text-slate-200">Privacy Policy</a>
            {" · "}
            <a href="mailto:support@ahluwaliastrategic.com" className="underline hover:text-slate-200">
              support@ahluwaliastrategic.com
            </a>
          </span>
        </div>
      </footer>
    </main>
  );
}

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-950 text-slate-300 flex items-center justify-center text-sm">
          Loading SyncPlus...
        </div>
      }
    >
      <SyncPlusHomeContent />
    </Suspense>
  );
}
