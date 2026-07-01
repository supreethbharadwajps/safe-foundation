import React from 'react'

const SectionHeading = ({ title, subtitle, children, className = '' }) => {
  return (
    <div className={`text-center max-w-3xl mx-auto mb-12 ${className}`}>
      {subtitle && <p className="text-accent font-semibold text-sm uppercase tracking-wider">{subtitle}</p>}
      <h2 className="text-3xl md:text-4xl font-bold text-primary mt-1">{title}</h2>
      {children && <div className="mt-4 text-neutral-600 text-lg">{children}</div>}
    </div>
  )
}

export default SectionHeading