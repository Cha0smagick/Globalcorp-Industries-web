#!/usr/bin/env node
/* Google Indexing API client, no dependencies.
   Usage:
     node tools/google-index.js <service-account.json> <url> [url...]
   Notes:
     - Google only officially supports JobPosting and BroadcastEvent pages. For any
       other URL the API answers but Google ignores the notification.
     - The service account must be an Owner of the Search Console property.
*/
const fs = require("fs");
const crypto = require("crypto");

const [, , credPath, ...urls] = process.argv;
if (!credPath || urls.length === 0) {
  console.error("usage: node tools/google-index.js <service-account.json> <url> [url...]");
  process.exit(2);
}

const cred = JSON.parse(fs.readFileSync(credPath, "utf8"));
const b64url = (buf) => Buffer.from(buf).toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

async function accessToken() {
  const now = Math.floor(Date.now() / 1000);
  const header = b64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claim = b64url(JSON.stringify({
    iss: cred.client_email,
    scope: "https://www.googleapis.com/auth/indexing",
    aud: "https://oauth2.googleapis.com/token",
    exp: now + 3600,
    iat: now
  }));
  const signer = crypto.createSign("RSA-SHA256");
  signer.update(header + "." + claim);
  const signature = b64url(signer.sign(cred.private_key));
  const assertion = header + "." + claim + "." + signature;

  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: "grant_type=" + encodeURIComponent("urn:ietf:params:oauth:grant-type:jwt-bearer") + "&assertion=" + assertion
  });
  const data = await res.json();
  if (!res.ok) throw new Error("token exchange failed: " + res.status + " " + JSON.stringify(data));
  return data.access_token;
}

(async () => {
  console.log("service account: " + cred.client_email);
  const token = await accessToken();
  console.log("token: ok");
  for (const url of urls) {
    const res = await fetch("https://indexing.googleapis.com/v3/urlNotifications:publish", {
      method: "POST",
      headers: { authorization: "Bearer " + token, "content-type": "application/json" },
      body: JSON.stringify({ url, type: "URL_UPDATED" })
    });
    let body = "";
    try { body = JSON.stringify(await res.json()); } catch (e) { body = "(no json)"; }
    console.log(res.status + " " + url + " -> " + body.slice(0, 300));
  }
})().catch((e) => { console.error("ERROR: " + e.message); process.exit(1); });
