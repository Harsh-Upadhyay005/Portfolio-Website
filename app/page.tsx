import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Blog from "@/components/Blog";
import Hackathons from "@/components/Hackathons";
import Projects from "@/components/Projects";
import Footer from "@/components/Footer";
import { Analytics } from "@vercel/analytics/next";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 dark:bg-zinc-900 transition-colors">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Blog />
      <Hackathons />
      <Projects />
      <Footer />
      <Analytics />
    </main>
  );
}
