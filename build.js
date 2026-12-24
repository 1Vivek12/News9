"use strict";

const fs = require("fs");
const path = require("path");

const url = String(process.env.NEWS9_SUPABASE_URL || "").trim();
const publishableKey = String(
  process.env.NEWS9_SUPABASE_PUBLISHABLE_KEY || ""
).trim();

if (!url || !publishableKey) {
  console.error(
    "ERROR: Missing required environment variables: NEWS9_SUPABASE_URL and NEWS9_SUPABASE_PUBLISHABLE_KEY."
  );
  process.exit(1);
}

const outPath = path.join(__dirname, "preview", "js", "supabase-config.local.js");
fs.mkdirSync(path.dirname(outPath), { recursive: true });

const contents =
  "// Generated at build time — public Supabase config only\n" +
  "window.NEWS9_SUPABASE_CONFIG = {\n" +
  "  url: " + JSON.stringify(url) + ",\n" +
  "  publishableKey: " + JSON.stringify(publishableKey) + "\n" +
  "};\n";

fs.writeFileSync(outPath, contents, "utf8");
console.log("Generated preview/js/supabase-config.local.js successfully.");
