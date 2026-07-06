import React from 'react'
import { Helmet } from 'react-helmet-async'
import SectionHeading from '../components/ui/SectionHeading'
import ProgramCard from '../components/ui/ProgramCard'
import { programs } from '../data/programs'

const Programs = () => {
  return (
    <>
      <Helmet>
        <title>Our Programs – Healthcare, Education, Sports & Senior Care</title>
        <meta name="description" content="Explore Safe Foundation's core programs: Community Healthcare, Vision Care, Child Welfare, Education & Sports, and Senior Citizen Care." />
      </Helmet>

      <section className="py-16 px-4 max-w-7xl mx-auto">
        <SectionHeading title="Our Core Programs" subtitle="Making a Difference">
          <p>We focus on four pillars to create holistic impact in underserved communities.</p>
        </SectionHeading>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {programs.map((program) => (
            <ProgramCard key={program.id} {...program} />
          ))}
        </div>
      </section>
    </>
  )
}

export default Programs