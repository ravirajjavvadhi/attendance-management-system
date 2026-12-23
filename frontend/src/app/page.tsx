import Scene from "@/components/canvas/Scene";
import GlassNav from "@/components/ui/GlassNav";
import HeroOverlay from "@/components/ui/HeroOverlay";
import ModuleExperiences from "@/components/ui/ModuleExperiences";
import SmoothScroll from "@/components/ui/SmoothScroll";

export default function Home() {
  return (
    <SmoothScroll>
      <div className="bg-[#070b08] min-h-screen text-[#faf5e8] selection:bg-[#7ab456]/40 selection:text-[#faf5e8] overflow-x-clip">
        {/* Background 3D Molten Ember Glass Constellation */}
        <Scene />

        {/* Floating Frosted Glass Navbar */}
        <GlassNav />

        {/* Foreground Scroll Experience */}
        <main className="relative z-10 w-full">
          <HeroOverlay />
          <ModuleExperiences />
        </main>
      </div>
    </SmoothScroll>
  );
}
