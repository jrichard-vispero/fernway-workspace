import { addDays, format } from "date-fns";

export interface InvoiceLineItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
}

export interface InvoiceTaxOption {
  id: string;
  name: string;
  rate: number;
}

export type InvoiceDiscountType = "fixed" | "percent";

export const INVOICE_PAPER_WIDTH = 816;
export const INVOICE_PAPER_HEIGHT = 1056;
export const INVOICE_PAPER_SCALE = 0.6;

export interface InvoiceFromDetails {
  name: string;
  email: string;
  phone: string;
  website: string;
  addressLines: string[];
  taxId: string;
  paymentAccountName: string;
  routingNumber: string;
  issuerName: string;
}

export interface InvoiceToDetails {
  id: string;
  name: string;
  email: string;
  addressLines: string[];
  taxId: string;
}

export interface InvoiceFormValues {
  referenceNumber: string;
  issuedDate: string;
  paymentDueDate: string;
  from: InvoiceFromDetails;
  to: InvoiceToDetails;
  taxId: string;
  discountType: InvoiceDiscountType;
  discountValue: number;
  items: InvoiceLineItem[];
}

const today = new Date();

export const defaultInvoiceValues: InvoiceFormValues = {
  referenceNumber: "FW-1187",
  issuedDate: format(today, "yyyy-MM-dd"),
  paymentDueDate: format(addDays(today, 14), "yyyy-MM-dd"),
  from: {
    name: "Fernway, Inc.",
    email: "billing@fernway.com",
    phone: "+1-303-555-0142",
    website: "fernway.com",
    addressLines: ["2150 Blake Street, Suite 400", "Denver, CO 80205"],
    taxId: "84-2917735",
    paymentAccountName: "Fernway Operating",
    routingNumber: "084009519",
    issuerName: "Priya Raman",
  },
  to: {
    id: "brightwater",
    name: "Brightwater Home & Garden",
    email: "ap@brightwaterhome.com",
    addressLines: ["1820 Commerce Street", "Dallas, TX 75201"],
    taxId: "75-3308142",
  },
  taxId: "tx-sales",
  discountType: "fixed",
  discountValue: 40,
  items: [
    {
      id: "planters",
      description: "Ceramic planters, pallet of 120",
      quantity: 1,
      unitPrice: 3500,
    },
    {
      id: "totes",
      description: "Everyday totes, case of 50",
      quantity: 2,
      unitPrice: 750,
    },
    {
      id: "fixtures",
      description: "Spring display fixtures",
      quantity: 1,
      unitPrice: 400,
    },
  ],
};

export const invoiceCatalogItems: Omit<InvoiceLineItem, "id" | "quantity">[] = [
  { description: "Ceramic planters, pallet of 120", unitPrice: 3500 },
  { description: "Everyday totes, case of 50", unitPrice: 750 },
  { description: "Linen overshirts, case of 24", unitPrice: 1150 },
  { description: "Spring display fixtures", unitPrice: 400 },
  { description: "LTL freight, per pallet", unitPrice: 285 },
];

export const invoiceTaxOptions: InvoiceTaxOption[] = [
  {
    id: "tx-sales",
    name: "TX Sales Tax",
    rate: 8.25,
  },
  {
    id: "co-sales",
    name: "CO Sales Tax",
    rate: 2.9,
  },
  {
    id: "resale",
    name: "Resale Exempt",
    rate: 0,
  },
  {
    id: "none",
    name: "No Tax",
    rate: 0,
  },
];

export const invoiceClients: InvoiceToDetails[] = [
  {
    id: "bright-enterprises",
    name: "Bright Enterprises",
    email: "billing@brightenterprises.com",
    addressLines: ["450 Park Avenue South", "New York, NY 10016", "United States"],
    taxId: "US-EIN-84-2938475",
  },
  defaultInvoiceValues.to,
  {
    id: "northline-gmbh",
    name: "Northline GmbH",
    email: "ap@northline.de",
    addressLines: ["Kastanienallee 32", "10435 Berlin", "Germany"],
    taxId: "DE-VAT-219384756",
  },
];

export function getLineAmount(item?: InvoiceLineItem) {
  if (!item) return 0;

  const quantity = Number.isFinite(item.quantity) ? item.quantity : 0;
  const unitPrice = Number.isFinite(item.unitPrice) ? item.unitPrice : 0;

  return quantity * unitPrice;
}

export function getInvoiceItems(invoice: InvoiceFormValues) {
  return invoice.items;
}

export function getInvoiceSubtotal(invoice: InvoiceFormValues) {
  return getInvoiceItems(invoice).reduce((subtotal, item) => subtotal + getLineAmount(item), 0);
}

export function getInvoiceTaxOption(invoice: InvoiceFormValues) {
  return invoiceTaxOptions.find((taxOption) => taxOption.id === invoice.taxId) ?? invoiceTaxOptions[0];
}

export function getInvoiceTax(invoice: InvoiceFormValues) {
  const taxRate = getInvoiceTaxOption(invoice).rate;

  return Math.max(getInvoiceSubtotal(invoice) - getInvoiceDiscount(invoice), 0) * (taxRate / 100);
}

export function getInvoiceDiscount(invoice: InvoiceFormValues) {
  const subtotal = getInvoiceSubtotal(invoice);
  const discountValue = Number.isFinite(invoice.discountValue) ? invoice.discountValue : 0;
  const discount = invoice.discountType === "percent" ? subtotal * (discountValue / 100) : discountValue;

  return Math.min(Math.max(discount, 0), subtotal);
}

export function getInvoiceTotal(invoice: InvoiceFormValues) {
  return Math.max(getInvoiceSubtotal(invoice) - getInvoiceDiscount(invoice), 0) + getInvoiceTax(invoice);
}
