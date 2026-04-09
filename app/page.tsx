import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ServicesGrid from "@/components/ServicesGrid";
import ExploreProducts from "@/components/ExploreProducts";
import SplitContent from "@/components/SplitContent";
import RoutineSteps from "@/components/RoutineSteps";
import TeamSection from "@/components/TeamSection";
import Testimonials from "@/components/Testimonials";
import BlogNewsletter from "@/components/BlogNewsletter";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-brand-50 overflow-hidden font-body text-brand-900">
      <Header />
      <HeroSection />
      <ServicesGrid />
      <ExploreProducts />
      <SplitContent />
      <RoutineSteps />
      <TeamSection />
      <Testimonials />
      <BlogNewsletter />
      <Footer />
    </main>
  );
}