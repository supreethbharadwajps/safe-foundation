import React from 'react';
import { Helmet } from 'react-helmet-async';
import CTABanner from '../components/ui/CTABanner';

const About = () => {
  return (
    <>
      <Helmet>
        <title>About SAFE Foundation – Our Mission & Programmes</title>
        <meta name="description" content="SAFE Foundation is a registered non‑profit founded in 2016 by Rajesh Babu, working in health, education, school adoption, community development, and environmental sustainability." />
      </Helmet>

      <section className="py-16 px-4 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-primary text-center">About SAFE Foundation</h1>
        <p className="text-xl text-center mt-3 text-neutral-600">Building a generation of culturally rooted, environmentally conscious, and compassionate citizens.</p>

        <div className="prose prose-lg mt-10 max-w-none">
          <p>
            <strong>SAFE Foundation</strong> is a registered non‑profit organisation founded in <strong>2016</strong> by <strong>Rajesh Babu</strong>, a social entrepreneur. Headquartered in Bangalore, Karnataka, the Foundation works in <strong>health, education, school adoption, child development, community development and environmental sustainability</strong>. SAFE Foundation is registered under <strong>12A</strong> and <strong>80G</strong>, enabling eligible tax benefits for donors.
          </p>

          <h2>Vision</h2>
          <p>
            To build a generation of culturally rooted, environmentally conscious, socially responsible and compassionate citizens by preserving and promoting India's culture, heritage and traditional knowledge.
          </p>

          <h2>Current Programmes</h2>
          <ul>
            <li>Health awareness and medical camps</li>
            <li>Government School Adoption Programme</li>
            <li>Educational support</li>
            <li>Environmental initiatives</li>
            <li>Community development across Bangalore and Karnataka</li>
          </ul>

          <h2>Future Learning</h2>
          <ul>
            <li>Safe accommodation</li>
            <li>Nutritious traditional food</li>
            <li>Yoga and meditation</li>
            <li>Organic farming</li>
            <li>Indian history and epics</li>
            <li>Classical music, dance and arts</li>
            <li>Research library</li>
            <li>Skill development</li>
            <li>Leadership and character building</li>
          </ul>
        </div>
      </section>

      <CTABanner
        title="Join Our Mission"
        description="Support SAFE Foundation's work in health, education, and community development."
        primaryLink="/get-involved"
        primaryText="Get Involved"
        secondaryLink="/contact"
        secondaryText="Contact Us"
      />
    </>
  );
};

export default About;