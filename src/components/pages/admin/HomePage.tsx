import HeroSection from "../../organism/hero/HeroSection";
import { BenefitsSection } from "../../organism/benefitsSection/benefitsSection";
import { ActiveProjectsSection } from "../../organism/activeProject/ActiveProjectsSection";
import { CTASection } from "../../organism/ctaSwction/CTASection";
import MapComponent from "../../organism/map/MapComponent";
import type { Project } from "../../../types/index";

interface HomePageProps {
  projects: Project[];
}

export function HomePage({ projects }: HomePageProps) {
  return (
    <main>
      <HeroSection />
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
            Наши пункты проверки
          </h2>
          <MapComponent />
        </div>
      </section>
      <BenefitsSection />
      <ActiveProjectsSection projects={projects} />
      <CTASection />
    </main>
  );
}
