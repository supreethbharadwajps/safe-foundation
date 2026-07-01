import React from 'react'
import StatCounter from '../ui/StatCounter'

const ImpactCounters = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-primary">Creating Lasting Change, One Life at a Time</h2>
        <p className="text-neutral-500 mt-2 text-sm italic">(Replace with verified numbers before launch.)</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12">
          <StatCounter value="12,500" label="Lives Reached" />
          <StatCounter value="4,200" label="Health Screenings" />
          <StatCounter value="900" label="Free Eye Surgeries" suffix="+" />
          <StatCounter value="650" label="Volunteers & Supporters" suffix="+" />
        </div>
      </div>
    </section>
  )
}

export default ImpactCounters