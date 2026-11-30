import { describe, expect, it } from "vitest";

import {
  defaultInvoiceValues,
  getInvoiceDiscount,
  getInvoiceSubtotal,
  getInvoiceTax,
  getInvoiceTotal,
  getLineAmount,
  type InvoiceFormValues,
} from "./data";

function invoiceWith(overrides: Partial<InvoiceFormValues>): InvoiceFormValues {
  return { ...defaultInvoiceValues, ...overrides };
}

describe("invoice totals", () => {
  it("multiplies quantity by unit price for a line", () => {
    expect(getLineAmount({ id: "totes", description: "Everyday totes", quantity: 2, unitPrice: 750 })).toBe(1500);
  });

  it("treats a missing or unfinished line as zero", () => {
    expect(getLineAmount(undefined)).toBe(0);
    expect(getLineAmount({ id: "new", description: "", quantity: Number.NaN, unitPrice: 400 })).toBe(0);
  });

  it("adds up the default invoice", () => {
    // 1 x 3,500 + 2 x 750 + 1 x 400, less a $40 discount, plus 8.25% Texas sales tax on $5,360.
    expect(getInvoiceSubtotal(defaultInvoiceValues)).toBe(5400);
    expect(getInvoiceDiscount(defaultInvoiceValues)).toBe(40);
    expect(getInvoiceTax(defaultInvoiceValues)).toBeCloseTo(442.2, 2);
    expect(getInvoiceTotal(defaultInvoiceValues)).toBeCloseTo(5802.2, 2);
  });

  it("applies a percentage discount to the subtotal", () => {
    const invoice = invoiceWith({ discountType: "percent", discountValue: 10, taxId: "resale" });

    expect(getInvoiceDiscount(invoice)).toBe(540);
    expect(getInvoiceTotal(invoice)).toBe(4860);
  });

  it("never discounts more than the subtotal", () => {
    const invoice = invoiceWith({ discountType: "fixed", discountValue: 9000 });

    expect(getInvoiceDiscount(invoice)).toBe(5400);
    expect(getInvoiceTotal(invoice)).toBe(0);
  });
});
