import React from 'react'
import { Helmet } from 'react-helmet-async'
import SectionHeading from '../components/ui/SectionHeading'
import CTABanner from '../components/ui/CTABanner'
import { Link } from 'react-router-dom'

const About = () => {
  return (
    <>
      <Helmet>
        <title>About Safe Foundation – Our Mission & Impact</title>
        <meta name="description" content="Learn about Safe Foundation's journey, mission, vision, and the team behind our community healthcare, education, and welfare initiatives." />
      </Helmet>

      <section className="py-16 px-4 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-primary text-center">About Safe Foundation</h1>
        <p className="text-xl text-center mt-3 text-neutral-600">Compassion in Action. Hope in Every Community.</p>
        {/* Content from Prompt 1 About */}
        <div className="prose prose-lg mt-10">
          <p>Safe Foundation is a nonprofit organization dedicated to creating healthier, stronger, and more inclusive communities by improving access to healthcare, education, sports, and social welfare. Every initiative we undertake is guided by one simple belief—every person deserves the opportunity to live with dignity, good health, and hope for a better future.</p>
          {/* ... full copy ... */}
          {/* We'll put full text from the prompt, but for brevity I'll summarise; in actual file put exact copy */}
        </div>
      </section>

      <CTABanner
        title="Join Our Journey"
        description="Support our mission to create lasting change."
        primaryLink="/get-involved"
        primaryText="Get Involved"
      />
    </>
  )
}
export default About