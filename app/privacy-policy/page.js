import LegalPage from "../../components/legal/LegalPage"

export const metadata = {
  title: "Privacy Policy - Sachin Karunarathna",
  description:
    "How this portfolio site handles the information you share, what is collected automatically, and the choices you have.",
}

const sections = [
  {
    heading: "Overview",
    body: [
      "This is the personal portfolio of Sachin Karunarathna, a software engineer based in Colombo, Sri Lanka. This policy explains what information the site handles when you visit it or get in touch, and what happens to that information afterwards.",
      "The short version: this site has no accounts, no advertising and no tracking cookies. It does not store the messages you write in the contact section. Anything you send reaches me through WhatsApp or your own email client.",
    ],
  },
  {
    heading: "Information you choose to share",
    body: [
      "The contact section builds a message from what you type and opens it, pre-filled, in WhatsApp or your email application. The text stays in your browser until you press send in that app, and no copy is submitted to this website or its servers.",
      "Once you send the message, it is delivered to me through that channel and I receive whatever it contains, typically:",
    ],
    list: [
      "Your name, if you provide it",
      "Your phone number (WhatsApp) or email address (email), as supplied by the app you send from",
      "The subject and message content you wrote, including any attachments you add yourself",
    ],
    footnote:
      "Please do not send passwords, API keys, financial details or other confidential material through these channels.",
  },
  {
    heading: "Information collected automatically",
    body: ["Two things happen without any action from you:"],
    list: [
      "Analytics: the site uses Vercel Analytics to count page views and measure performance. It records aggregated, anonymous signals such as page path, referrer, country, browser and device type. It does not use cookies and does not build a profile of you across other websites.",
      "Server logs: the hosting provider records standard request data, including IP address, timestamp and user agent, for security and reliability purposes.",
    ],
  },
  {
    heading: "Information stored on your device",
    body: [
      "Your light or dark theme preference is saved in your browser's local storage under the key 'theme'. It never leaves your device and is only read to render the site the way you left it. Clearing your browser data removes it.",
      "This site sets no advertising or tracking cookies.",
    ],
  },
  {
    heading: "How the information is used",
    body: ["Information is used only for these purposes:"],
    list: [
      "Replying to your message and continuing the conversation you started",
      "Discussing, scoping and delivering work you have asked about",
      "Understanding which parts of the portfolio are viewed, in aggregate, so it can be improved",
      "Keeping the site secure and available",
    ],
    footnote:
      "Your information is never sold, rented or traded, and it is never used to send marketing you did not ask for.",
  },
  {
    heading: "Third-party services",
    body: [
      "A few services process data on my behalf or on their own terms. Each has its own privacy policy, which governs what it does with your information:",
    ],
    list: [
      "Vercel - hosting and analytics for this site",
      "WhatsApp (Meta) - if you choose the WhatsApp option, the conversation is carried and stored on WhatsApp's infrastructure under its own terms",
      "Your email provider and mine - if you choose the email option, the message travels through both",
      "External links - project links point to sites such as GitHub and client websites, which are outside my control",
    ],
  },
  {
    heading: "How long information is kept",
    body: [
      "Messages you send me are kept in my WhatsApp or email history for as long as the conversation stays useful, and are deleted when it no longer is. Aggregated analytics are retained by Vercel according to its own retention schedule. Nothing about you is stored in a database maintained by this site, because it has none.",
    ],
  },
  {
    heading: "Your rights and choices",
    body: [
      "You can ask me to show you what correspondence I hold from you, correct it, or delete it. Send that request to sachinkaru.tm@gmail.com and I will action it within 30 days.",
      "You are also free to browse the portfolio without contacting me at all, to block analytics with a content blocker, and to clear the theme preference by clearing your browser storage.",
    ],
  },
  {
    heading: "Security",
    body: [
      "The site is served over HTTPS and holds no user database, which keeps the amount of information at risk very small. No method of transmission over the internet is completely secure, so please use judgement about what you send through a contact form or chat app.",
    ],
  },
  {
    heading: "Children's privacy",
    body: [
      "This portfolio is aimed at employers, clients and fellow engineers, and is not directed at children under 16. I do not knowingly collect information from them. If you believe a child has sent me personal information, contact me and I will delete it.",
    ],
  },
  {
    heading: "International visitors",
    body: [
      "The site is operated from Sri Lanka and can be viewed from anywhere. If you contact me from another country, your message will be handled in Sri Lanka and by the providers listed above, which may store data in other jurisdictions.",
    ],
  },
  {
    heading: "Changes to this policy",
    body: [
      "If the site changes in a way that affects this policy, the text here is updated and the date at the top is revised. Material changes will be obvious on this page rather than announced separately, so it is worth a look if you have not visited in a while.",
    ],
  },
]

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      description="What this site does with your information, in plain language. No accounts, no tracking cookies, no message database."
      updated="August 6, 2026"
      sections={sections}
    />
  )
}
