import { LegalLayout, type LegalSection } from "../components/LegalLayout";

const termsSections: LegalSection[] = [
  {
    title: "Using OnYourDoor",
    body: "By creating an account or using the service, you agree to these terms. You must be at least 18 years old.",
  },
  {
    title: "Your account",
    body: "Give accurate information, keep your password private and tell us if you think someone else has used your account. You are responsible for activity on it.",
  },
  {
    title: "Orders and pricing",
    body: "Products depend on availability. Prices and charges are shown before you place an order. We may cancel an order if an item is unavailable or a price is clearly wrong, and will refund any amount paid for it.",
  },
  {
    title: "Delivery",
    body: "Delivery times are estimates. Please give a correct address and make sure someone can receive the order.",
  },
  {
    title: "Cancellations and refunds",
    body: "You may cancel before your order is dispatched. Report damaged, missing or wrong items within 24 hours of delivery so we can arrange a replacement or refund.",
  },
  {
    title: "Acceptable use",
    body: "Do not misuse the service, attempt unauthorised access, place fraudulent orders or disrupt other users. We may suspend accounts that do.",
  },
  {
    title: "Liability",
    body: "To the extent the law allows, we are not liable for indirect losses arising from use of the service. Nothing here limits your legal rights as a consumer.",
  },
  {
    title: "Governing law",
    body: "These terms are governed by the laws of India, and disputes fall under the courts of [your city].",
  },
];

const contact: LegalSection = {
  title: "Contact",
  body: "Questions? Write to us at [your contact email].",
};

function TermsOfUsePage() {
  return (
    <LegalLayout
      title="Terms of Use"
      lastUpdated="25 December 2026"
      notice="OnYourDoor is a demo project. No real orders are fulfilled, so please do not enter sensitive information."
      sections={[...termsSections, contact]}
      backTo={{ to: "/register", label: "Back to create account" }}
    />
  );
}

export default TermsOfUsePage;