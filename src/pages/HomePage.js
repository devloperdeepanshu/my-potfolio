import React from 'react';
import HeroSection from '../components/sections/HeroSection';
import ProjectsSection from '../components/sections/ProjectsSection';
import ExpertiseSection from '../components/sections/ExpertiseSection';
import ServicesSection from '../components/sections/ServicesSection';
import AboutSection from '../components/sections/AboutSection';
import ApproachSection from '../components/sections/ApproachSection';
import ContactSection from '../components/sections/ContactSection';

function HomePage() {
  return (
    <main>
      <HeroSection />
      <ProjectsSection />
      <ExpertiseSection />
      <ServicesSection />
      <AboutSection />
      <ApproachSection />
      <ContactSection />
    </main>
  );
}

export default HomePage;
