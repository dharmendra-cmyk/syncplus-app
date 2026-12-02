import { NextResponse } from "next/server";

const SCOPES = "read_products,write_products,read_inventory,write_inventory";
const REDIRECT_URI = "https://syncplus-app.vercel.app/api/auth/callback";

export async function GET(request) {
  const clientId = process.env.SHOPIFY_API_KEY;
  if (!clientId) {
    return NextResponse.json({ error: "Missing SHOPIFY_API_KEY" }, { status: 500 });
  }

  const { searchParams } = new URL(request.url);
  const rawShop = (searchParams.get("shop") || "").trim().toLowerCase();

  if (!rawShop || !/^[a-z0-9][a-z0-9-]*\.myshopify\.com$/.test(rawShop)) {
    return NextResponse.json(
      { error: "Invalid shop domain. Expected your-store.myshopify.com" },
      { status: 400 }
    );
  }

  const authUrl = new URL(`https://${rawShop}/admin/oauth/authorize`);
  authUrl.searchParams.set("client_id", clientId);
  authUrl.searchParams.set("scope", SCOPES);
  authUrl.searchParams.set("redirect_uri", REDIRECT_URI);

  const html = `<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8" />
    <title>Redirecting to Shopify...</title>
  </head>
  <body>
    <script>
      window.top.location.href = ${JSON.stringify(authUrl.toString())};
    </script>
  </body>
</html>`;

  return new NextResponse(html, {
    status: 200,
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}
