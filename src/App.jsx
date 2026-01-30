import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FeatureCards from "./components/FeatureCards";
import StatsSection from "./components/StatsSection";
import Testimonials from "./components/Testimonials";
import UseCases from "./components/UsecaseSlider";
import MoreThanLink from "./components/MoreThanLinks";
import Footer from "./components/Footer";
import StartNowBar from "./components/StartNowBar";


export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <FeatureCards />
      <StatsSection />
      <Testimonials />
      <UseCases />
      <MoreThanLink />
      <Footer />
       <StartNowBar />
    </>
  );
}