import React from 'react'
import SectionHeading from '../ui/SectionHeading'
import TestimonialCard from '../ui/TestimonialCard'
import { testimonials } from '../../data/testimonials'

const VoicesOfHope = () => {
  return (
    <section className="py-16 px-4 max-w-7xl mx-auto">
      <SectionHeading title="What Our Community Says" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {testimonials.map((t) => (
          <TestimonialCard key={t.id} {...t} />
        ))}
      </div>
    </section>
  )
}

export default VoicesOfHope