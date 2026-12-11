import LegalPage from "@/components/LegalPage";

export const metadata = {
  title: "Privacy Policy",
  description:
    "Learn how T² Research Labs collects, uses, and protects your personal information.",
};

const sections = [
  {
    title: "Information We Collect",
    paragraphs: [
      "At T² Research Labs, we respect your privacy and recognize the importance of protecting your personal information. We collect information necessary to provide our services and maintain a reliable online experience.",
      "When you browse our website, place an order, or contact our team, we may collect the following information:",
    ],
    items: [
      "Name, email address, and contact details.",
      "Billing and shipping information.",
      "Order details and payment-related information.",
      "Browser, device, IP address, and website activity.",
    ],
  },
  {
    title: "How We Use Your Information",
    paragraphs: [
      "We use your information to deliver our services, manage customer relationships, and improve the functionality of our website.",
    ],
    items: [
      "Process orders, payments, and shipments.",
      "Provide customer support and order notifications.",
      "Respond to product and documentation inquiries.",
      "Improve website performance and browsing experiences.",
      "Maintain security and prevent fraudulent activity.",
    ],
  },
  {
    title: "Cookies & Third-Party Services",
    paragraphs: [
      "Our website may use cookies and similar technologies to remember your preferences, maintain essential functionality, and understand how visitors interact with our platform.",
      "We may share necessary information with payment processors, shipping partners, hosting providers, and other service providers to support our operations. We do not sell your personal information.",
      "You can manage or disable cookies through your browser settings, although certain website features may be affected.",
    ],
  },
  {
    title: "Data Protection & Retention",
    paragraphs: [
      "We take reasonable technical and organizational precautions to safeguard your personal information against unauthorized access, disclosure, and misuse. However, no method of electronic transmission or storage is completely secure.",
      "We retain personal information only for as long as necessary to provide our services, maintain business records, resolve disputes, and comply with applicable legal obligations.",
    ],
  },
  {
    title: "Your Rights & Contact Information",
    paragraphs: [
      "Depending on applicable privacy laws, you may have the right to access, correct, or request deletion of your personal information and manage your communication preferences.",
      "This Privacy Policy may be updated periodically to reflect changes in our practices or legal requirements. The latest version will always be available on this page.",
      "For privacy-related questions or requests regarding your personal information, please contact the T² Research Labs team through our Contact page.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      sections={sections}
      lastUpdated="December 9, 2026"
    />
  );
}
