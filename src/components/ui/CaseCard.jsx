import React from 'react'

const CaseCard = ({ title, description, image, category }) => (
  <div className="bg-white rounded-card shadow-card overflow-hidden">
    <div className="aspect-[16/10] bg-neutral-100">
      <img src={image} alt={title} className="w-full h-full object-cover" loading="lazy" />
    </div>
    <div className="p-5">
      <span className="inline-block bg-accent/10 text-accent text-xs font-semibold px-2 py-1 rounded-full">{category}</span>
      <h3 className="mt-2 text-lg font-bold text-primary">{title}</h3>
      <p className="text-sm text-neutral-600 mt-1">{description}</p>
    </div>
  </div>
)

export default CaseCard