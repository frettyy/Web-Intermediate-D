const webpush = require("web-push");

// Use the Dicoding Story API public VAPID key as requested.
// Note: web-push typically requires both public and private VAPID keys
// for sending notifications. If you have a corresponding private key,
// set it in the environment variable `VAPID_PRIVATE_KEY` before running.
const vapidKeys = {
  publicKey:
    "BCCs2eonMI-6H2ctvFaWg-UYdDv387Vno_bzUzALpB442r2lCnsHmtrx8biyPi_E-1fSGABK_Qs_GlvPoJJqxbk",
  privateKey: process.env.VAPID_PRIVATE_KEY || "",
};

console.log("VAPID_PUBLIC_KEY=" + vapidKeys.publicKey);
if (vapidKeys.privateKey)
  console.log("VAPID_PRIVATE_KEY=" + vapidKeys.privateKey);
else
  console.log(
    "VAPID_PRIVATE_KEY not set; set VAPID_PRIVATE_KEY env var if needed"
  );
