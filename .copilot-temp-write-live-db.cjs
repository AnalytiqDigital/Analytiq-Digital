const fs = require("fs");

const value = process.env.DATABASE_URL || "";
if (value && !value.includes("[SENSITIVE]")) {
  fs.writeFileSync(".copilot-live-database-url", value, { mode: 0o600 });
}

console.log(JSON.stringify({
  hasDatabaseUrl: Boolean(value),
  isSensitivePlaceholder: value.includes("[SENSITIVE]"),
  valueLength: value.length,
}));
