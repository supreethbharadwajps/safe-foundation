import React from 'react'
import { Link } from 'react-router-dom'

const CampaignCard = ({ title, description, image, progress, link }) => (
  <div className="bg-white rounded-card shadow-card hover:shadow-hover transition overflow-hidden">
    <div className="aspect-[4/3] bg-neutral-100">
      <img src={image} alt={title} className="w-full h-full object-cover" loading="lazy" />
    </div>
    <div className="p-5">
      <h3 className="text-lg font-bold text-primary">{title}</h3>
      <p className="text-sm text-neutral-600 mt-1 line-clamp-2">{description}</p>
      <div className="mt-3">
        <div className="w-full bg-neutral-200 h-2 rounded-full">
          <div className="bg-accent h-2 rounded-full" style={{ width: `${progress}%` }} />
        </div>
        <div className="flex justify-between text-xs mt-1">
          <span>{progress}% Funded</span>
        </div>
      </div>
      <Link to={link} className="mt-4 inline-block bg-primary hover:bg-primary-dark text-white px-5 py-2 rounded-full text-sm font-semibold transition">
        Support Campaign
      </Link>
    </div>
  </div>
)

export default CampaignCard