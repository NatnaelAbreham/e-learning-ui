import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import TrustedBy from "./components/TrustedBy.jsx";
import CoursesSection from "./components/CoursesSection";
import Certifications from "./components/Certifications";
import Testimonials from "./components/Testimonials";
import WhyUs from "./components/WhyUs";
import CorporateTraining from "./components/CorporateTraining";
import ExpertGuidance from "./components/ExpertGuidance";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";
import FinalCTA from "./components/FinalCTA.jsx";
import {Department,Job} from "./demo/Demo1.jsx";

function App() {
  return (
    <div className="font-poppins">
    {/*   <Header />
      <HeroSection />
      <TrustedBy />
      <CoursesSection />
      <Certifications />
      <Testimonials />
      <WhyUs />
      <CorporateTraining />
      <ExpertGuidance />
      <ContactForm />
      <FinalCTA />
      <Footer /> */}

      <Department />
      <Job />
    </div>
  );
}

export default App;