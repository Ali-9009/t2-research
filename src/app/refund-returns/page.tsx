import LegalPage from "@/components/LegalPage";

export const metadata = {
  title: "Refund & Reship Policy",
  description:
    "Understand T² Research Labs policies regarding refunds, product replacements, and shipment issues.",
};

const sections = [
  {
    title: "Final Sale Policy",
    paragraphs: [
      "At T² Research Labs, maintaining the integrity of our research compounds is a priority. Due to the specialized nature of our products, all purchases are considered final.",
      "We do not accept returns or issue refunds except where required by applicable law. Eligible order issues may be resolved through our replacement policy.",
    ],
  },
  {
    title: "Damaged Products",
    paragraphs: [
      "If your order arrives with damaged packaging or compromised products, notify our support team within 48 hours of delivery.",
      "Verified damaged products will be replaced at no additional cost. Please provide the following information when submitting your claim:",
    ],
    items: [
      "Your original order number.",
      "Clear photographs of the damaged products.",
      "Photographs of the original shipping packaging.",
    ],
  },
  {
    title: "Lost & Missing Packages",
    paragraphs: [
      "If your package is lost during transit, we will coordinate with the shipping carrier to investigate the issue.",
      "A replacement shipment will be arranged once the carrier confirms that the package has been lost.",
      "Orders marked as successfully delivered are not automatically eligible for replacement.",
    ],
  },
  {
    title: "Incorrect Order Items",
    paragraphs: [
      "If you receive a product that does not match your original order, please contact us within 48 hours of delivery.",
      "Once the discrepancy has been verified, we will arrange delivery of the correct product without additional charges.",
    ],
    items: [
      "Provide your order confirmation number.",
      "Identify the incorrect or missing product.",
      "Include photographs of the items received, where applicable.",
    ],
  },
  {
    title: "Replacement Requests & Support",
    paragraphs: [
      "All replacement requests are reviewed based on the information provided and the circumstances surrounding the order.",
      "To initiate a claim, contact the T² Research Labs support team through our Contact page with your order details and relevant supporting evidence.",
      "Nothing in this policy limits any consumer rights provided under applicable law.",
    ],
  },
];

export default function RefundPolicyPage() {
  return (
    <LegalPage
      title="Refund & Reship Policy"
      sections={sections}
      lastUpdated="December 9, 2026"
    />
  );
}
