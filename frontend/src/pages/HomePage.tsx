import AboutMe from "../components/AboutMe";
import BenifitsSection from "../components/BenifitsSection";
import Footer from "../components/Footer";
import HeroSection from "../components/HeroSection";
import Navbar from "../components/Navbar";
import WorkWithMe from "../components/WorkWithMe";

const HomePage = () => {
  return (
    <div>
      <Navbar />

      <HeroSection />

      <BenifitsSection />

      <div className="flex">
        <AboutMe />

        <WorkWithMe />
      </div>

      <Footer />
    </div>
  );
};
export default HomePage;
