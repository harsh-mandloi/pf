import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ProjectsSection from './components/ProjectsSection';
import ApproachSection from './components/ApproachSection';
import TechStackSection from './components/TechStackSection';
import ExperienceSection from './components/ExperienceSection';
import EducationSection from './components/EducationSection';
import ContactFooter from './components/ContactFooter';

export default function App() {
  return (
    <div>
      <Navbar />
      <main>
        <HeroSection />
        <ProjectsSection />
        <ApproachSection />
        <TechStackSection />
        <ExperienceSection />
        <EducationSection />
        <ContactFooter />
      </main>
    </div>
  );
}
