import { createFileRoute } from "@tanstack/react-router";
import { securityHeaders } from "@/lib/security-headers";

const TARGET = "https://hocverify.j3d.ai/";

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Certificate Verification</title>
<meta name="robots" content="noindex,nofollow">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<script>location.replace(${JSON.stringify(TARGET)} + location.search + location.hash);</script>
<style>
*{box-sizing:border-box;margin:0}
body{min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px;font-family:Roboto,system-ui,sans-serif;color:#fff;text-align:center;background:linear-gradient(135deg,#1E1C36,#2A2947)}
p{font-size:16px;margin-bottom:12px}
a{color:#C6F0FF;font-size:14px}
</style>
</head>
<body><main><p>Redirecting to hocverify.j3d.ai ...</p><a href="${TARGET}">Continue to certificate verification</a></main></body>
</html>`;

export const Route = createFileRoute("/verify")({
  server: {
    handlers: {
      GET: async () => new Response(html, { headers: securityHeaders }),
    },
  },
});
