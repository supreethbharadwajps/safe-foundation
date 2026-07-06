import React from 'react';
import { Helmet } from 'react-helmet-async';
import Hero from '../components/home/Hero';
import ImpactCounters from '../components/home/ImpactCounters';
import WhoWeAre from '../components/home/WhoWeAre';
import FocusAreas from '../components/home/FocusAreas';
import UrgentMedical from '../components/home/UrgentMedical';
import VoicesOfHope from '../components/home/VoicesOfHope';
import CTABanner from '../components/ui/CTABanner';
import FAQAccordion from '../components/ui/FAQAccordion';
import EventCard from '../components/ui/EventCard';
import { faqs } from '../data/faqs';
import { events } from '../data/events';

const Home = () => {
  // Pick one event from each category
  const featuredEvents = [
    events.find(e => e.category === 'Sports'),
    events.find(e => e.category === 'Covid Relief'),
    events.find(e => e.category === 'Awards & Felicitations'),
  ].filter(Boolean); // remove undefined if a category is missing

  return (
    <>
      <Helmet>
        <title>SAFE Foundation – Health, Education & Community Welfare</title>
        <meta name="description" content="SAFE Foundation works in health, education, school adoption, community development, and environmental sustainability. Join us to make a difference." />
      </Helmet>
      <Hero />
      <ImpactCounters />
      <WhoWeAre />
      <FocusAreas />

      {/* Featured Events Section – only 3 cards */}
      <section className="py-16 px-4 max-w-7xl mx-auto bg-neutral-50">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <p className="text-accent font-semibold text-sm uppercase tracking-wider">Our Impact in Action</p>
          <h2 className="text-3xl md:text-4xl font-bold text-primary">Featured Events</h2>
          <p className="mt-4 text-neutral-600 text-lg">Highlights from our sports, covid relief, and award initiatives.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredEvents.map((event) => (
            <EventCard key={event.id} {...event} />
          ))}
        </div>
        <div className="text-center mt-10">
          <a href="/events" className="inline-block bg-primary hover:bg-primary-dark text-white px-8 py-3 rounded-full font-semibold transition">
            View All Events →
          </a>
        </div>
      </section>

      <UrgentMedical />
      <VoicesOfHope />
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-primary">Frequently Asked Questions</h2>
        <FAQAccordion items={faqs} />
      </section>
      <CTABanner
        title="Be Part of Every Story of Hope"
        description="Subscribe to our newsletter to receive inspiring stories and updates from the field."
        primaryLink="/contact"
        primaryText="Subscribe Now"
        secondaryLink="/get-involved"
        secondaryText="Get Involved"
      />
    </>
  );
};

export default Home;