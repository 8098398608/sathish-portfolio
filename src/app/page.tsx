import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import ExperienceSection from "@/components/ExperienceSection";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import SkillsSection from "@/components/SkillsSection";
import SmoothScroll from "@/components/SmoothScroll";
import WorkSection from "@/components/WorkSection";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Navbar />
      <main className="bg-[#f4f2ee] text-[#0a0a0a] overflow-x-clip">
        <Hero />
        <AboutSection />
        <SkillsSection />
        <WorkSection />
        <ExperienceSection />
      </main>
      <ContactSection />
    </>
  );
}
