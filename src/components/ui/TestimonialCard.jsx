import React from 'react'

const TestimonialCard = ({ quote, author, role, image }) => (
  <div className="bg-white rounded-card shadow-card p-6">
    <div className="flex items-start gap-4">
      <div className="w-12 h-12 rounded-full bg-neutral-200 overflow-hidden flex-shrink-0">
        <img src={image} alt={author} className="w-full h-full object-cover" loading="lazy" />
      </div>
      <div>
        <p className="text-neutral-700 italic">“{quote}”</p>
        <div className="mt-2 font-semibold text-primary">{author}</div>
        <div className="text-sm text-neutral-500">{role}</div>
      </div>
    </div>
  </div>
)

export default TestimonialCard