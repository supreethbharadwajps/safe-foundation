import React from 'react'
import { Link } from 'react-router-dom'

const CTABanner = ({ title, description, primaryLink, primaryText, secondaryLink, secondaryText }) => (
  <section className="bg-primary text-white py-16 px-4 rounded-2xl max-w-5xl mx-auto my-16">
    <div className="text-center">
      <h2 className="text-3xl md:text-4xl font-bold">{title}</h2>
      <p className="mt-3 text-lg opacity-90 max-w-2xl mx-auto">{description}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        {primaryLink && (
          <Link to={primaryLink} className="bg-accent hover:bg-accent-dark px-8 py-3 rounded-full font-semibold transition shadow-lg">
            {primaryText}
          </Link>
        )}
        {secondaryLink && (
          <Link to={secondaryLink} className="bg-white/20 hover:bg-white/30 px-8 py-3 rounded-full font-semibold transition backdrop-blur-sm">
            {secondaryText}
          </Link>
        )}
      </div>
    </div>
  </section>
)

export default CTABanner