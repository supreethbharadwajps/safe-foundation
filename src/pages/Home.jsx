import React from 'react'
import { Helmet } from 'react-helmet-async'
import Hero from '../components/home/Hero'
import ImpactCounters from '../components/home/ImpactCounters'
import WhoWeAre from '../components/home/WhoWeAre'
import FocusAreas from '../components/home/FocusAreas'
import FeaturedCampaigns from '../components/home/FeaturedCampaigns'
import UrgentMedical from '../components/home/UrgentMedical'
import VoicesOfHope from '../components/home/VoicesOfHope'
import CTABanner from '../components/ui/CTABanner'
import FAQAccordion from '../components/ui/FAQAccordion'
import { faqs } from '../data/faqs'
import EventCard from '../components/ui/EventCard'
import { events } from '../data/events'
import { organizationSchema, websiteSchema } from '../utils/schema'

const Home = () => {
  return (
    <>
      <Helmet>
        <title>Safe Foundation – Healthcare, Education & Community Welfare</title>
        <meta name="description" content="Safe Foundation provides free healthcare, eye care, education, sports, and senior citizen support in Karnataka. Join us to make a difference." />
       {/* Organization Schema */}
        <script type="application/ld+json">
          {JSON.stringify(organizationSchema)}
        </script>
        
        {/* WebSite Schema */}
        <script type="application/ld+json">
          {JSON.stringify(websiteSchema)}
        </script>
      
      </Helmet>
      <Hero />
      <ImpactCounters />
      <WhoWeAre />
      <FocusAreas />
      <FeaturedCampaigns />
      
<section className="py-16 px-4 max-w-7xl mx-auto bg-neutral-50">
  <div className="text-center max-w-3xl mx-auto mb-12">
    <p className="text-accent font-semibold text-sm uppercase tracking-wider">Our Impact in Action</p>
    <h2 className="text-3xl md:text-4xl font-bold text-primary">Recent Events & Community Outreach</h2>
    <p className="mt-4 text-neutral-600 text-lg">See how we are making a difference in Karnataka through medical camps, eye care, and health awareness.</p>
  </div>
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
    {events.map((event) => (
      <EventCard key={event.id} {...event} />
    ))}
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
        description="Subscribe to our newsletter to receive inspiring stories, updates from the field, and volunteer opportunities."
        primaryLink="/contact"
        primaryText="Subscribe Now"
        secondaryLink="/get-involved"
        secondaryText="Get Involved"
      />
    </>
  )
}

export default Home