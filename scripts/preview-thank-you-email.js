#!/usr/bin/env node
/**
 * Local preview of the referral thank-you email (no deploy / no Resend).
 * Usage: node scripts/preview-thank-you-email.js
 */
const fs = require("fs");
const path = require("path");
const { buildThankYouEmail } = require("../api/referral");

const outDir = path.join(__dirname, "..", "assets", "email");
const outFile = path.join(outDir, "thank-you-preview.html");

const sample = {
  route: "Existing Client Referral Programme",
  referrer_name: "Alex Example",
  referee_name: "Jordan Smith",
  referee_company: "Acme Manufacturing Ltd"
};

const email = buildThankYouEmail(sample);
const logoFileUrl =
  "file://" + path.join(outDir, "tacassure-signature.png").replace(/ /g, "%20");

const htmlBody = email.html.replace(
  /src="https?:\/\/[^"]+\/assets\/email\/tacassure-signature\.png"/,
  'src="' + logoFileUrl + '"'
);

const page =
  "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\" />\n" +
  "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\" />\n" +
  "<title>Preview: " +
  email.subject +
  "</title>\n" +
  "<style>body{margin:0;background:#e8ecf0;font-family:Arial,Helvetica,sans-serif;}" +
  ".frame{max-width:640px;margin:32px auto;background:#fff;padding:28px 32px;" +
  "box-shadow:0 8px 28px rgba(35,43,43,.12);border-radius:8px;}" +
  ".meta{max-width:640px;margin:24px auto 0;padding:0 8px;color:#5a6565;font-size:13px;}" +
  ".meta strong{color:#232b2b;}</style>\n</head>\n<body>\n" +
  '<p class="meta"><strong>Subject:</strong> ' +
  email.subject +
  "<br /><strong>To:</strong> referrer (sample)</p>\n" +
  '<div class="frame">' +
  htmlBody +
  "</div>\n</body>\n</html>\n";

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, page, "utf8");
console.log(outFile);
