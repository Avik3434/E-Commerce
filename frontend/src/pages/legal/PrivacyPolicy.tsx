import { LegalLayout, type LegalSection } from "../components/LegalLayout";

const CONTACT_EMAIL = "[your contact email]";
const LAST_UPDATED = "25 December 2026";

const privacySections: LegalSection[] = [
  {
    title: "Information we collect",
    body: "When you create an account we collect your name, email address, password and, if you choose to give it, your phone number. When you use the store we may also collect your delivery address, location and order history.",
  },
  {
    title: "How we use it",
    body: "We use your information to run your account, process and deliver orders, send messages about your account or orders, answer support requests and prevent misuse.",
  },
  {
    title: "Who we share it with",
    body: "We do not sell your personal information. We share only what is needed with providers that help us run the service, such as hosting, email, payment and delivery partners, or when the law requires it.",
  },
  {
    title: "Cookies and browser storage",
    body: "We may use cookies or browser storage to keep you signed in and remember your preferences.",
  },
  {
    title: "Security and retention",
    body: "We take reasonable steps to protect your information, but no system is completely secure. We keep your data while your account is active, or longer where the law requires it.",
  },
  {
    title: "Your choices",
    body: "You can ask to see, correct or delete your personal information, or withdraw your consent, by contacting us. Some features may stop working if you do.",
  },
  {
    title: "Children",
    body: "OnYourDoor is meant for people aged 18 or over.",
  },
  {
    title: "Changes to this policy",
    body: "We may update this policy. The date at the top shows when it last changed.",
  },
];

const contact: LegalSection = {
  title: "Contact",
  body: `Questions? Write to us at ${CONTACT_EMAIL}.`,
};

const shared = {
  lastUpdated: LAST_UPDATED,
  notice:
    "OnYourDoor is a demo project. No real orders are fulfilled, so please do not enter sensitive information.",
  backTo: { to: "/register", label: "Back to create account" },
};

export default function PrivacyPolicyPage() {
  return <LegalLayout {...shared} title="Privacy Policy" sections={[...privacySections, contact]} />;
}