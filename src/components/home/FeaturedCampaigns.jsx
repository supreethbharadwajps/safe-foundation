import React from 'react'
import SectionHeading from '../ui/SectionHeading'
import CampaignCard from '../ui/CampaignCard'
import { campaigns } from '../../data/campaigns'

const FeaturedCampaigns = () => {
  // Show only first 6 campaigns (or all)
  const featured = campaigns.slice(0, 6)
  return (
    <section className="py-16 px-4 max-w-7xl mx-auto">
      <SectionHeading title="Support Ongoing Initiatives" subtitle="Every campaign represents an opportunity to change lives." />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {featured.map((c) => (
          <CampaignCard key={c.id} {...c} />
        ))}
      </div>
    </section>
  )
}

export default FeaturedCampaigns