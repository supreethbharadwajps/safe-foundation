import React from 'react'
import { Helmet } from 'react-helmet-async'
import SectionHeading from '../components/ui/SectionHeading'
import { galleryImages } from '../data/gallery'

const Gallery = () => (
  <>
    <Helmet><title>Gallery – Moments of Change</title></Helmet>
    <section className="py-16 px-4 max-w-7xl mx-auto">
      <SectionHeading title="Gallery" subtitle="A glimpse into our work" />
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {galleryImages.map((img, i) => (
          <div key={i} className="aspect-square bg-neutral-100 overflow-hidden rounded-card shadow-card">
            <img src={img.url} alt={img.alt} className="w-full h-full object-cover" loading="lazy" />
          </div>
        ))}
      </div>
    </section>
  </>
)
export default Gallery