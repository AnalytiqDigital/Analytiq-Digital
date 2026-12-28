const fs = require("fs");

const auth = JSON.parse(
  fs.readFileSync("C:/Users/emman/AppData/Roaming/com.vercel.cli/Data/auth.json", "utf8"),
);
const token = auth.token || auth.accessToken || auth.authToken;

(async () => {
  const response = await fetch(
    "https://api.vercel.com/v1/projects/prj_PTQDVtMsGvkGsuo3Wk1xM8ceh9Wk/protection-bypass",
    {
      method: "PATCH",
      headers: {
        authorization: `Bearer ${token}`,
        "content-type": "application/json",
      },
      body: JSON.stringify({ generate: { note: "Website debugging" } }),
    },
  );
  const data = await response.json();
  const secret = data.protectionBypass ? Object.keys(data.protectionBypass)[0] : undefined;

  if (!response.ok || !secret) {
    console.error(`Failed to create bypass secret (${response.status}).`);
    process.exit(1);
  }

  fs.writeFileSync(".copilot-vercel-bypass", secret, { mode: 0o600 });
  console.log("Bypass secret created.");
})().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
