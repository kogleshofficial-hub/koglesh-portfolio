import type { Metadata } from "next";
import Link from "next/link";

const siteUrl = "https://koglesh-portfolio.vercel.app";

export const metadata: Metadata = {
  title: "About Koglesh R. Murugan",
  description: "About Koglesh R. Murugan, a student in Malaysia preparing for SPM 2027 with a long-term goal of studying law and interests in criminal justice, digital evidence and technology.",
  alternates: { canonical: "/about" },
};

const projects = [
  { name: "GRIDPULSE", description: "An evidence-first infrastructure intelligence control plane combining telemetry validation with Azure Machine Learning and Microsoft Foundry.", url: "https://gridpulse-three.vercel.app/" },
  { name: "QueueWise", description: "A community-powered queue tracker for real-world services, built around fresh reports and transparent estimates.", url: "https://queuewise-app.vercel.app/" },
  { name: "BeforeYouGo", description: "A private browser-based checklist tool for preparing before visits, travel and important tasks.", url: "https://beforeyougo-gray.vercel.app/" },
  { name: "FoodLoop", description: "A food-rescue platform connecting surplus food with people who can use it.", url: "https://food-loop-app.vercel.app/" },
  { name: "One Next Step", description: "A focused AI decision experience designed to turn uncertainty into one useful next action.", url: "https://one-next-step.vercel.app/" },
  { name: "Truth Checker", description: "An evidence-first claim investigation tool built around evidence, reasoning and source context.", url: "https://truth-checker-app.vercel.app/" },
  { name: "AERO", description: "A challenge-driven creative project documenting experiments, learning, storytelling and progress.", url: "https://www.youtube.com/@ItsAero_Official" },
];

const personJsonLd = {
  "@context": "https://schema.org", "@type": "Person", "@id": `${siteUrl}/about#person`, name: "Koglesh R. Murugan", url: `${siteUrl}/about`,
  description: "Student in Malaysia preparing for SPM 2027, with a long-term goal of studying law. Interested in criminal justice, cybercrime and digital evidence, with a technical background from independent software projects.",
  sameAs: ["https://github.com/kogleshofficial-hub", "https://www.linkedin.com/in/koglesh-r-murugan-020450430/", "https://www.youtube.com/@ItsAero_Official"],
  knowsAbout: ["Criminal justice (study interest)", "Digital evidence (study interest)", "Cybercrime (study interest)", "Data privacy (study interest)", "Web development", "Digital systems", "Source verification", "Content creation"], mainEntityOfPage: `${siteUrl}/about`,
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#050505] px-6 py-16 text-white sm:px-10 lg:px-20">
      <div className="mx-auto max-w-5xl">
        <Link href="/" className="text-xs uppercase tracking-[0.24em] text-white/35 hover:text-white/70">← Back to portfolio</Link>
        <header className="mt-24 max-w-4xl"><p className="text-xs uppercase tracking-[0.3em] text-white/30">About</p><h1 className="mt-6 text-5xl font-semibold tracking-[-0.06em] sm:text-7xl">Koglesh R. Murugan</h1><p className="mt-8 max-w-2xl text-lg leading-8 text-white/50">A student in Malaysia preparing for SPM 2027. My long-term goal is to study law, with a particular interest in criminal justice, digital evidence and the way technology shapes legal questions.</p></header>

        <section className="mt-24 grid gap-10 border-t border-white/10 pt-12 md:grid-cols-[.7fr_1.3fr]"><h2 className="text-xs uppercase tracking-[0.28em] text-white/30">What I have learned</h2><div className="space-y-6 text-white/55 leading-8"><p>Building software taught me to pay attention to where information comes from, how it is stored and how a system can fail. Those questions are part of why I am now interested in law, especially digital evidence and cybercrime.</p><p>My career direction is law, not software engineering. I am keeping the technical experience I have gained as a useful second perspective while I prepare for SPM and learn more about the legal profession.</p></div></section>

        <section className="mt-24 border-t border-white/10 pt-12">
          <h2 className="text-xs uppercase tracking-[0.28em] text-white/30">Career direction</h2>
          <p className="mt-7 max-w-3xl text-sm leading-8 text-white/55">My long-term ambition is to become a lawyer, with criminal law as my central interest. I am also interested in cybercrime, digital evidence, white-collar crime, commercial law and data privacy. Beyond a professional title, I hope to be known for careful reasoning, honesty with facts, clear communication and treating people fairly.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <article className="rounded-2xl border border-white/10 bg-white/[0.025] p-6"><p className="text-xs uppercase tracking-[0.2em] text-[#d99a8d]">2028–2029</p><h3 className="mt-3 text-lg font-medium">Pre-university</h3><p className="mt-3 text-sm leading-7 text-white/50">My first choice is MMU&apos;s one-year Foundation in Law. I will keep STPM, Matriculation and suitable Asasi routes open.</p></article>
            <article className="rounded-2xl border border-white/10 bg-white/[0.025] p-6"><p className="text-xs uppercase tracking-[0.2em] text-[#d99a8d]">2029–2033</p><h3 className="mt-3 text-lg font-medium">LL.B (Hons.)</h3><p className="mt-3 text-sm leading-7 text-white/50">I am considering MMU or UKM, subject to confirming the exact programme&apos;s recognition and professional eligibility.</p></article>
            <article className="rounded-2xl border border-white/10 bg-white/[0.025] p-6"><p className="text-xs uppercase tracking-[0.2em] text-[#d99a8d]">2033–2034</p><h3 className="mt-3 text-lg font-medium">UK LL.M</h3><p className="mt-3 text-sm leading-7 text-white/50">I hope to pursue a one-year Master of Laws in the United Kingdom and develop an international perspective.</p></article>
            <article className="rounded-2xl border border-white/10 bg-white/[0.025] p-6"><p className="text-xs uppercase tracking-[0.2em] text-[#d99a8d]">2034 onward</p><h3 className="mt-3 text-lg font-medium">International practice</h3><p className="mt-3 text-sm leading-7 text-white/50">My ambition is to work in the UK and, if eligible, pursue long-term settlement. UK professional qualification and immigration rules are separate requirements that must be checked at the time.</p></article>
          </div>
          <p className="mt-6 max-w-3xl text-xs leading-7 text-white/35">If I return to Malaysia, I intend to follow an eligible route to the Malaysian Bar and work towards criminal defence practice. These are plans, not admissions, qualifications or outcomes already secured.</p>
        </section>

        <section className="mt-24 border-t border-white/10 pt-12"><div className="flex items-end justify-between gap-6"><h2 className="text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">Technical work</h2><Link href="/" className="text-xs text-white/35 hover:text-white">View portfolio →</Link></div><div className="mt-8 grid gap-4 sm:grid-cols-2">{projects.map((project) => <a key={project.name} href={project.url} target="_blank" rel="noopener noreferrer" className="rounded-3xl border border-white/10 bg-white/[0.025] p-7 transition hover:-translate-y-1 hover:border-white/20"><p className="text-xl font-medium">{project.name}</p><p className="mt-3 text-sm leading-7 text-white/35">{project.description}</p><span className="mt-6 inline-block text-xs text-white/40">Open project ↗</span></a>)}</div></section>

        <section className="mt-24 border-t border-white/10 pt-12"><h2 className="text-xs uppercase tracking-[0.28em] text-white/30">Public work</h2><div className="mt-7 flex flex-wrap gap-3"><a href="https://github.com/kogleshofficial-hub" target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/10 px-5 py-3 text-sm text-white/55 hover:border-white/25 hover:text-white">GitHub ↗</a><a href="https://www.linkedin.com/in/koglesh-r-murugan-020450430/" target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/10 px-5 py-3 text-sm text-white/55 hover:border-white/25 hover:text-white">LinkedIn ↗</a><a href="https://www.youtube.com/@ItsAero_Official" target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/10 px-5 py-3 text-sm text-white/55 hover:border-white/25 hover:text-white">AERO on YouTube ↗</a></div></section>

        <footer className="mt-28 border-t border-white/10 py-10 text-xs text-white/25">Created by Koglesh R. Murugan · {new Date().getFullYear()}</footer>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
    </main>
  );
}
