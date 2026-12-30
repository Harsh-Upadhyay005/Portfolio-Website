import Hero from "@/components/Hero";
import { author, origin, pageMetadata } from "@/lib/seo";
import Projects from "@/components/Showcase";
import "./portfolio.css";
import ReadingJournal from "@/components/ReadingJournal";
import TechnicalSkills from "@/components/TechnicalSkills";
import { SectionMenu, Album } from "@/components/PortfolioPanels";
import Contact from "@/components/Contact";
import { FluidGradientText } from "@/components/fluid-gradient-text";
import SignatureWeb from "@/components/SignatureWeb";
import "./signature.css";
import Image from "next/image";
import { ArrowUpRight, ArrowUp, BookOpen, MapPin } from "lucide-react";
import "./profile.css";
import "./journal.css";
import ToastOutput from "@/components/ToastOutput";
import { Analytics } from "@vercel/analytics/next";

export const metadata = pageMetadata(
  "/",
  "Harsh Upadhyay | Full-Stack Developer in Ghaziabad",
  "Explore Harsh Upadhyay’s web development projects, including BharatSetu and WebMeet, along with his skills, resume and essays on software and design.",
);

const profile = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: origin,
  mainEntity: {
    "@type": "Person",
    "@id": origin + "/#person",
    name: author,
    url: origin,
    jobTitle: "Full-Stack Developer",
    image: origin + "/frontface.png",
    sameAs: [
      "https://github.com/Harsh-Upadhyay005",
      "https://www.linkedin.com/in/harshupadhyay005",
      "https://twitter.com/HarshUpadhyay005",
      "https://leetcode.com/u/inx8Cyf9qH/",
    ],
  },
};

export default function Home() {
  return (
    <div id="top" className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profile) }} />
      <Hero />
      <main className="portfolio-main profile">
        <SectionMenu />
        <section id="about" aria-labelledby="about-title">
          <figure className="about-photo">
            <Image src="/BharatMandapam.jpeg" alt="Harsh at Bharat Mandapam" width={540} height={640} sizes="(max-width: 720px) 210px, 310px" />
            <figcaption><MapPin size={14}/> Bharat Mandapam, New Delhi</figcaption>
          </figure>
          <div className="about-story">
            <h2 id="about-title">About me</h2>
            <p className="about-lead">I like figuring out where people get stuck.</p>
            <p>I’m Harsh, a full-stack developer studying computer science and data science in Ghaziabad.</p>
            <p>When I build something, I try to see it through the eyes of someone using it for the first time. Can they tell where to start? If something goes wrong, do they know what to do next?</p>
            <p>That curiosity carries over into my reading and writing. I’m especially interested in how technology shapes what we notice and how we learn.</p>
            <div className="about-links">
              <a className="pill" href="#skills">Explore my skills <ArrowUpRight size={16}/></a>
              <a href="#blog"><BookOpen size={17}/> Reading journal</a>
            </div>
          </div>
        </section>
        <TechnicalSkills />
        <Album />
        <Projects />
        <ReadingJournal />
        <Contact />
        <footer><span>© {new Date().getFullYear()} Harsh Upadhyay</span><a href="#top">Back to top <ArrowUp size={16}/></a></footer>
      </main>
      <div className="portfolio-signature">
        <SignatureWeb />
        <div className="signature-word">
          <FluidGradientText text="upadhyay" />
          <svg className="signature-ink" viewBox="0 0 400 40" fill="none" aria-hidden="true">
            <path d="M5 26Q137 -5 392 12Q244 12 103 34" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>
      <ToastOutput />
      <Analytics />
    </div>
  );
}
