import React from 'react'
import SectionHeading from '../ui/SectionHeading'
import CaseCard from '../ui/CaseCard' // or you can create a simpler card

// We'll use a simple inline component for urgent cases
const UrgentCase = ({ title, description, urgency, image }) => (
  <div className="bg-white rounded-card shadow-card p-6 border-l-4 border-accent">
    <h3 className="text-lg font-bold text-primary">{title}</h3>
    <p className="text-sm text-neutral-600 mt-1">{description}</p>
    <div className="mt-3 flex items-center gap-2">
      <span className="text-xs font-semibold uppercase tracking-wider text-accent">Urgency: {urgency}</span>
    </div>
    {/* TODO: replace with real photo */}
    <img src={image} alt={title} className="mt-3 rounded-lg w-full h-32 object-cover" loading="lazy" />
  </div>
)

const UrgentMedical = () => {
 const urgentCases = [
  {
    title: 'Urgent Eye Surgery Needed',
    description: 'An elderly agricultural worker has been diagnosed with advanced cataracts in both eyes. Timely surgery can restore independent living.',
    urgency: 'High',
    image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=600&h=300&fit=crop',
  },
  {
    title: 'Child Requires Specialist Treatment',
    description: 'A young student identified during a rural health camp requires specialist medical evaluation to address a treatable condition.',
    urgency: 'Immediate',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=300&fit=crop',
  },
  {
    title: 'Emergency Medical Camp Supplies',
    description: 'Upcoming health camps require essential medicines, diagnostic supplies, and volunteer support to serve hundreds.',
    urgency: 'Critical',
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&h=300&fit=crop',
  },
  {
    title: 'Senior Citizen Healthcare Assistance',
    description: 'An elderly resident with chronic health concerns requires continued medical monitoring and access to medicines.',
    urgency: 'Moderate',
    image: 'https://images.unsplash.com/photo-1581579438747-1dc8d17bbce4?w=600&h=300&fit=crop',
  },
]


  return (
    <section className="py-16 px-4 max-w-7xl mx-auto bg-neutral-50">
      <SectionHeading title="Urgent Medical Support" subtitle="Every Day Matters" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {urgentCases.map((c, idx) => (
          <UrgentCase key={idx} {...c} />
        ))}
      </div>
    </section>
  )
}

export default UrgentMedical