import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const siteUrl = "https://koglesh-portfolio.vercel.app";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Koglesh R. Murugan | Law, Technology & Digital Evidence", template: "%s | Koglesh R. Murugan" },
  description: "Student in Malaysia preparing for SPM 2027, with a long-term goal of studying law. Interested in criminal justice, digital evidence, cybercrime and the role of technology in legal work.",
  keywords: ["Koglesh R. Murugan", "Koglesh Murugan", "aspiring lawyer", "aspiring law student", "law and technology", "criminal justice", "criminal law", "cybercrime", "digital evidence", "data privacy", "Malaysia student", "SPM 2027", "full-stack projects", "web development", "GRIDPULSE", "MIRROR", "PACE", "SYNAPSE", "QueueWise", "BeforeYouGo", "FoodLoop", "Truth Checker", "AERO"],
  authors: [{ name: "Koglesh R. Murugan", url: siteUrl }],
  creator: "Koglesh R. Murugan",
  publisher: "Koglesh R. Murugan",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Koglesh R. Murugan | Law, Technology & Digital Evidence",
    description: "A student in Malaysia preparing for SPM 2027, exploring criminal justice, digital evidence and the relationship between law and technology.",
    type: "website",
    locale: "en_US",
    siteName: "Koglesh R. Murugan",
    url: siteUrl,
  },
  twitter: { card: "summary_large_image", title: "Koglesh R. Murugan | Law & Technology", description: "A student in Malaysia preparing for a future in law, with a technical background and an interest in digital evidence." },
  icons: { icon: "/favicon.ico" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  verification: { google: "LI6z3Avdq6RsVP2faZ6nlhcbRwvnMIdjJkrSBygvnZM" },
};

const personJsonLd = {
  "@type": "Person",
  "@id": `${siteUrl}/#person`,
  name: "Koglesh R. Murugan",
  url: siteUrl,
  description: "Student in Malaysia preparing for SPM 2027, with a long-term goal of studying law. Interested in criminal justice, cybercrime and digital evidence, with a self-directed technical background from software projects.",
  sameAs: ["https://github.com/kogleshofficial-hub", "https://www.linkedin.com/in/koglesh-r-murugan-020450430/", "https://www.youtube.com/@ItsAero_Official"],
  knowsAbout: ["Law and technology (study interest)", "Criminal justice (study interest)", "Digital evidence (study interest)", "Cybercrime (study interest)", "Data privacy (study interest)", "Web development", "Digital systems", "Source verification", "PostgreSQL", "Next.js", "Content creation"],
};

const portfolioProjects = [
  { "@type": "CreativeWork", name: "MIRROR", url: "https://mirror-simulation-engine.vercel.app", description: "A local simulation tool for testing how changes to demand and capacity affect a workflow." },
  { "@type": "CreativeWork", name: "PACE", url: "https://pace-nu-seven.vercel.app", description: "A study planner that helps students organize deadlines and available time into a weekly plan." },
  { "@type": "CreativeWork", name: "SYNAPSE", url: "https://synapse-7ldp5tfhy-kogleshofficial-hubs-projects.vercel.app", description: "A local-first weekly planner that organizes tasks by effort, priority, and available time." },
  { "@type": "CreativeWork", name: "GRIDPULSE", url: "https://gridpulse-three.vercel.app", description: "A tool for reviewing infrastructure data while keeping observed evidence separate from optional AI analysis." },
  { "@type": "CreativeWork", name: "QueueWise", url: "https://queuewise-app.vercel.app", description: "A community queue tracker built around recent reports and clear waiting-time estimates." },
  { "@type": "CreativeWork", name: "BeforeYouGo", url: "https://beforeyougo-gray.vercel.app", description: "A browser-based checklist tool for getting ready before visits, travel, and important tasks." },
  { "@type": "CreativeWork", name: "FoodLoop", url: "https://food-loop-app.vercel.app", description: "A food-rescue app for listing surplus food and letting people request available items." },
  { "@type": "CreativeWork", name: "One Next Step", url: "https://one-next-step.vercel.app", description: "A decision tool that helps turn a situation into one practical next action." },
  { "@type": "CreativeWork", name: "Truth Checker", url: "https://truth-checker-app.vercel.app", description: "A web app for examining online claims and reviewing the sources behind them." },
  { "@type": "CreativeWork", name: "AERO", url: "https://www.youtube.com/@ItsAero_Official", description: "A YouTube channel for challenges, experiments, and documenting progress." },
];

const websiteJsonLd = { "@type": "WebSite", "@id": `${siteUrl}/#website`, url: siteUrl, name: "Koglesh R. Murugan", description: "Student profile and technical portfolio documenting an intended path into law, with interests in criminal justice, digital evidence and technology.", publisher: { "@id": `${siteUrl}/#person` }, inLanguage: "en" };
const graphJsonLd = { "@context": "https://schema.org", "@graph": [personJsonLd, websiteJsonLd, ...portfolioProjects] };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${geistSans.variable} ${geistMono.variable} antialiased`}><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graphJsonLd) }} />{children}</body></html>;
}
