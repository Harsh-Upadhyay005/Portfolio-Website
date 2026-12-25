import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { MusicOutlet } from "@/components/MusicOutlet";
import ThemeToggleButton from "@/components/ThemeToggleButton";
import "./music.css";

export const metadata = { title: "On rotation · Harsh Upadhyay" };

export default function MusicPage() {
  return <main className="music-page">
    <nav>
      <Link href="/"><ArrowLeft size={18}/> Portfolio</Link>
      <ThemeToggleButton />
    </nav>
    <section aria-labelledby="rotation-title">
      <header><span>Off the clock</span><h1 id="rotation-title">On rotation</h1></header>
      <MusicOutlet/>
    </section>
  </main>;
}
