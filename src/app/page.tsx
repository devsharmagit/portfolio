import Activity from "@/components/Activity";
import CommandPalette from "@/components/CommandPalette";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navigation from "@/components/Navigation";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Backdrop from "@/components/ui/Backdrop";

export default function HomePage() {
  return (
    <div className="relative min-h-screen">
      <a
        href="#experience"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-foreground focus:px-4 focus:py-2 focus:text-sm focus:text-background"
      >
        Skip to content
      </a>
      <Backdrop />
      <Navigation />
      <CommandPalette />
      <main className="relative z-10">
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <Activity />
        <Education />
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
