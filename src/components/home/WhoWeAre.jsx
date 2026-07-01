import React from 'react'
import { Link } from 'react-router-dom'
import SectionHeading from '../ui/SectionHeading'

const WhoWeAre = () => {
  return (
    <section className="py-16 px-4 max-w-7xl mx-auto">
      <SectionHeading title="Serving Communities with Compassion Since Every Life Matters" />
      <div className="grid md:grid-cols-2 gap-12 items-center mt-8">
        <div>
          <p className="text-neutral-700 leading-relaxed">
            Safe Foundation is a nonprofit organization dedicated to improving the quality of life for underserved
            communities across Karnataka through accessible healthcare, child welfare, education, sports development,
            and senior citizen support. We believe that every individual—regardless of financial background—deserves
            access to healthcare, opportunities for education, and the chance to live with dignity.
          </p>
          <p className="mt-4 text-neutral-700 leading-relaxed">
            Our journey began with a simple belief: meaningful change starts when communities come together to care
            for one another. Over the years, this belief has grown into medical camps, eye care initiatives, health
            awareness programs, educational support, sports activities for children, and outreach programs benefiting
            thousands of families.
          </p>
          <Link to="/about" className="inline-block mt-6 text-accent font-semibold hover:underline">
            Discover Our Story →
          </Link>
        </div>
        <div className="relative">
          
          <img
  src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=600&h=400&fit=crop"
  alt="Volunteers interacting with children and senior citizens during a rural outreach program."
  className="rounded-2xl shadow-card w-full object-cover"
  loading="lazy"
/>
        </div>
      </div>
    </section>
  )
}

export default WhoWeAre