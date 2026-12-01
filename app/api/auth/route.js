import { NextResponse } from "next/server";

const CLIENT_ID = "17771b7b1c608dc391ed19b729889a0e";
const SCOPES = "read_products,write_products,read_inventory,write_inventory";
const REDIRECT_URI = "https://syncplus-app.vercel.app/api/auth/callback";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const rawShop = (searchParams.get("shop") || "").trim().toLowerCase();

  if (!rawShop || !/^[a-z0-9][a-z0-9-]*\.myshopify\.com$/.test(rawShop)) {
    return NextResponse.json(
      { error: "Invalid shop domain. Expected your-store.myshopify.com" },
      { status: 400 }
    );
  }

  const authUrl = new URL(`https://${rawShop}/admin/oauth/authorize`);
  authUrl.searchParams.set("client_id", CLIENT_ID);
  authUrl.searchParams.set("scope", SCOPES);
  authUrl.searchParams.set("redirect_uri", REDIRECT_URI);

  return NextResponse.redirect(authUrl.toString());
}
