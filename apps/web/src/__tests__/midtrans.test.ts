import { describe, expect, it } from "vitest";
import {
  BILLING_PLANS,
  computeMidtransSignature,
  computeNextExpiryDate,
  generateMidtransOrderId,
  getBillingPlanById,
  mapMidtransTransactionStatus,
  verifyMidtransSignature,
} from "@/lib/midtrans";

describe("Midtrans payment utilities", () => {
  it("validates official SHA-512 signature_key and rejects tampered payloads", () => {
    const serverKey = "Mid-server-TEST-SECRET-123";
    const orderId = "AIS-PROJLPT-12345";
    const statusCode = "200";
    const grossAmount = "49000.00";

    const validSig = computeMidtransSignature({
      orderId,
      statusCode,
      grossAmount,
      serverKey,
    });

    expect(
      verifyMidtransSignature({
        orderId,
        statusCode,
        grossAmount,
        signatureKey: validSig,
        serverKey,
      })
    ).toBe(true);

    expect(
      verifyMidtransSignature({
        orderId,
        statusCode,
        grossAmount: "1000.00",
        signatureKey: validSig,
        serverKey,
      })
    ).toBe(false);

    expect(
      verifyMidtransSignature({
        orderId,
        statusCode,
        grossAmount,
        signatureKey: "short-invalid-sig",
        serverKey,
      })
    ).toBe(false);
  });

  it("maps Midtrans transaction_status and fraud_status accurately", () => {
    expect(mapMidtransTransactionStatus("settlement")).toBe("paid");
    expect(mapMidtransTransactionStatus("capture", "accept")).toBe("paid");
    expect(mapMidtransTransactionStatus("capture", "challenge")).toBe("pending");
    expect(mapMidtransTransactionStatus("capture", "deny")).toBe("failed");
    expect(mapMidtransTransactionStatus("pending")).toBe("pending");
    expect(mapMidtransTransactionStatus("expire")).toBe("expired");
    expect(mapMidtransTransactionStatus("cancel")).toBe("failed");
    expect(mapMidtransTransactionStatus("deny")).toBe("failed");
    expect(mapMidtransTransactionStatus("refund")).toBe("refunded");
    expect(mapMidtransTransactionStatus("partial_refund")).toBe("refunded");
  });

  it("computes expiry dates properly for new, active, and expired subscriptions", () => {
    const now = new Date("2026-12-27T00:00:00.000Z");

    const fromNew = computeNextExpiryDate(null, 30, now);
    expect(fromNew.toISOString()).toBe("2027-01-26T00:00:00.000Z");

    const activeUntil = new Date("2027-01-10T00:00:00.000Z");
    const extended = computeNextExpiryDate(activeUntil, 30, now);
    expect(extended.toISOString()).toBe("2027-02-09T00:00:00.000Z");

    const expiredAt = new Date("2026-12-01T00:00:00.000Z");
    const renewed = computeNextExpiryDate(expiredAt, 30, now);
    expect(renewed.toISOString()).toBe("2027-01-26T00:00:00.000Z");
  });

  it("resolves billing plans and generates Midtrans-safe order IDs", () => {
    expect(BILLING_PLANS.length).toBeGreaterThanOrEqual(5);
    const pro = getBillingPlanById("pro_jlpt_monthly");
    expect(pro?.amountIdr).toBe(99_000);
    const plan = getBillingPlanById("siap_kerja_monthly");
    expect(plan).not.toBeNull();
    expect(plan?.amountIdr).toBe(149_000);
    expect(plan?.durationDays).toBe(30);
    const lpk = getBillingPlanById("lpk_monthly");
    expect(lpk?.amountIdr).toBe(1_490_000);
    expect(getBillingPlanById("unknown_plan")).toBeNull();

    const orderId = generateMidtransOrderId("siap_kerja_monthly");
    expect(orderId.length).toBeLessThanOrEqual(50);
    expect(orderId).toMatch(/^AIS-[A-Z0-9-]+$/);
  });
});
