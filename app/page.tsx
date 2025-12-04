import Hero from "./components/Hero";
import FeaturedProperties from "./components/FeaturedProperties";
import Testimonials from "./components/Testimonials";
import Agents from "./components/Agents";
import CTA from "./components/CTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedProperties />
      <Testimonials />
      <Agents />
      <CTA />
    </>
  );
}
