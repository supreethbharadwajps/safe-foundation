import React from 'react'
import { Helmet } from 'react-helmet-async'
import SectionHeading from '../components/ui/SectionHeading'
import ProgramCard from '../components/ui/ProgramCard'
import { programs } from '../data/programs'

const Programs = () => (
  <>
    <Helmet><title>Our Programs – Healthcare, Education, Sports & Senior Care</title></Helmet>
    <section className="py-16 px-4 max-w-7xl mx-auto">
      <SectionHeading title="Our Core Programs" subtitle="Making a difference" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {programs.map((p) => <ProgramCard key={p.id} {...p} />)}
      </div>
    </section>
  </>
)
export default Programs