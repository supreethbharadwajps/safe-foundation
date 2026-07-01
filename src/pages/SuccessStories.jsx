import React from 'react'
import { Helmet } from 'react-helmet-async'
import SectionHeading from '../components/ui/SectionHeading'
import CaseCard from '../components/ui/CaseCard'
import { successStories } from '../data/testimonials' // or separate file

const SuccessStories = () => (
  <>
    <Helmet><title>Success Stories – Lives Transformed</title></Helmet>
    <section className="py-16 px-4 max-w-7xl mx-auto">
      <SectionHeading title="Success Stories" subtitle="Real impact, real lives" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {successStories.map((story) => <CaseCard key={story.id} {...story} />)}
      </div>
    </section>
  </>
)
export default SuccessStories