import React from 'react'
import { Link } from 'react-router-dom'

const ProgramCard = ({ title, description, image, link, linkText = 'Learn More' }) => (
  <div className="bg-white rounded-card shadow-card hover:shadow-hover transition overflow-hidden group">
    <div className="aspect-[4/3] bg-neutral-100 overflow-hidden">
      <img src={image} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" loading="lazy" />
    </div>
    <div className="p-6">
      <h3 className="text-xl font-heading font-bold text-primary">{title}</h3>
      <p className="text-neutral-600 text-sm mt-2">{description}</p>
      <Link to={link} className="inline-block mt-4 text-accent font-semibold text-sm hover:underline">
        {linkText} →
      </Link>
    </div>
  </div>
)

export default ProgramCard