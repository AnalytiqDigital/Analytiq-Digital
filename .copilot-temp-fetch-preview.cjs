const fs = require("fs");

(async () => {
  const bypass = fs.readFileSync(".copilot-vercel-bypass", "utf8").trim();
  const url =
    "https://analytiqwesite-r39b8y7k2-bubmellz1born-2182s-projects.vercel.app";
  const response = await fetch(url, {
    headers: {
      "x-vercel-protection-bypass": bypass,
      "x-vercel-set-bypass-cookie": "true",
    },
  });
  const body = await response.text();
  const patterns = [
    "DATABASE_URL",
    "ECONNREFUSED",
    "digest",
    "error",
    "server error",
    "1243858764",
    "We build AI agents",
    "Ask AnalytIQ",
    "From enquiry to result",
  ];
  const lowerBody = body.toLowerCase();
  const matches = patterns.map((pattern) => ({
    pattern,
    index: lowerBody.indexOf(pattern.toLowerCase()),
  }));
  const digestIndex = lowerBody.indexOf("1243858764");
  const digestContext =
    digestIndex >= 0 ? body.slice(digestIndex - 300, digestIndex + 500) : "";

  console.log(JSON.stringify({
    status: response.status,
    contentType: response.headers.get("content-type"),
    matches,
    newContentMatches: [
      { pattern: "We build AI agents", index: lowerBody.indexOf("we build ai agents") },
      { pattern: "Ask AnalytIQ", index: lowerBody.indexOf("ask analytiq") },
      { pattern: "From enquiry to result", index: lowerBody.indexOf("from enquiry to result") },
      { pattern: "AI-Powered Digital Transformation", index: lowerBody.indexOf("ai-powered digital transformation") },
      { pattern: "Websites, Software", index: lowerBody.indexOf("websites, software") },
    ],
    digestContext,
    bodyPrefix: body.slice(0, 1000),
  }, null, 2));
})().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
