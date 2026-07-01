import React from 'react'
import SectionHeading from '../ui/SectionHeading'
import ProgramCard from '../ui/ProgramCard'
import { programs } from '../../data/programs'

const FocusAreas = () => {
  return (
    <section className="py-16 px-4 max-w-7xl mx-auto bg-neutral-50">
      <SectionHeading title="Creating Impact Through Four Core Pillars" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {programs.map((p) => (
          <ProgramCard key={p.id} {...p} />
        ))}
      </div>
    </section>
  )
}

export default FocusAreas