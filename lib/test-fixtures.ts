import { initialQuoteValues, type QuoteFormValues } from "@/lib/quote";

/** A complete, valid form with two products. */
export const sampleValues: QuoteFormValues = {
  ...initialQuoteValues(["fresh-ginger", "shallots"]),
  lines: [
    { product: "fresh-ginger", quantity: "500", unit: "kg" },
    { product: "shallots", quantity: "2", unit: "tonnes" },
  ],
  packing: "10 kg cartons",
  destination: "Jebel Ali",
  requiredDate: "2027-02-15",
  name: "A. Buyer",
  company: "Example Trading LLC",
  phone: "+971 50 000 0000",
  email: "buyer@example.com",
  message: "Please include grade details.",
};

/** Only the required fields: a name, a destination and one product. */
export const minimalValues: QuoteFormValues = {
  ...initialQuoteValues(["coconut"]),
  location: "",
  name: "A. Buyer",
  destination: "Dubai",
};

export const arabicText = "نحتاج إلى شحنة من الزنجبيل الطازج إلى دبي";
