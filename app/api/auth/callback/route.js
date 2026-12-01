import crypto from "crypto";
import { NextResponse } from "next/server";

const CLIENT_ID = "17771b7b1c608dc391ed19b729889a0e";

function verifyHmac(searchParams, secret) {
  const hmac = searchParams.get("hmac");
  if (!hmac || !secret) return false;

  const entries = [];
  for (const [key, value] of searchParams.entries()) {
    if (key !== "hmac" && key !== "signature") {
      entries.push(`${key}=${value}`);
    }
  }
  entries.sort();
  const message = entries.join("&");

  const computedHex = crypto
    .createHmac("sha256", secret)
    .update(message)
    .digest("hex");

  const hmacBuf = Buffer.from(hmac, "utf8");
  const computedBuf = Buffer.from(computedHex, "utf8");
  if (hmacBuf.length !== computedBuf.length) return false;

  return crypto.timingSafeEqual(hmacBuf, computedBuf);
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const shop = searchParams.get("shop");
  const code = searchParams.get("code");
  const secret = process.env.SHOPIFY_API_SECRET;

  if (!shop || !code) {
    return NextResponse.json(
      { error: "Missing required shop or code parameter" },
      { status: 400 }
    );
  }

  if (!verifyHmac(searchParams, secret)) {
    return NextResponse.json(
      { error: "Invalid HMAC signature" },
      { status: 401 }
    );
  }

  const tokenResponse = await fetch(`https://${shop}/admin/oauth/access_token`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      client_id: CLIENT_ID,
      client_secret: secret,
      code,
    }),
  });

  if (!tokenResponse.ok) {
    return NextResponse.json(
      { error: "Token exchange failed" },
      { status: 502 }
    );
  }

  const redirectUrl = new URL("https://syncplus-app.vercel.app/");
  redirectUrl.searchParams.set("shop", shop);
  redirectUrl.searchParams.set("installed", "1");

  return NextResponse.redirect(redirectUrl.toString());
}
