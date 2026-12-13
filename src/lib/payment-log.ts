// Report a paid call to the central payment log so revenue can be
// attributed to the exact endpoint (all services share one payout wallet).
// Awaited with a short timeout: an un-awaited fetch gets killed when the
// serverless function returns, but logging must never fail the paid call.
const LOG_URL =
  process.env.PAYMENT_LOG_URL ?? "https://coolafapp.vercel.app/api/payment-log";

export async function logPayment(
  paymentHeader: string | null | undefined,
  endpoint: string,
  fallbackPriceUsd: number,
  payerOverride?: string,
): Promise<void> {
  try {
    let payer = payerOverride ?? "";
    let amount = fallbackPriceUsd;
    if (paymentHeader) {
      const decoded = JSON.parse(
        Buffer.from(paymentHeader, "base64").toString("utf8"),
      );
      const auth = decoded?.payload?.authorization ?? decoded?.payload ?? {};
      if (!payer && typeof auth.from === "string") payer = auth.from;
      const value = Number(auth.value);
      if (value > 0) amount = value / 1_000_000; // USDC has 6 decimals
    }
    if (!payer) return;
    await Promise.race([
      fetch(LOG_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          endpoint,
          amount_usdc: amount,
          payer,
          network: process.env.X402_NETWORK ?? "eip155:8453",
        }),
      }).catch(() => {}),
      new Promise((resolve) => setTimeout(resolve, 1500)),
    ]);
  } catch {
    // logging must never break a paid call
  }
}
