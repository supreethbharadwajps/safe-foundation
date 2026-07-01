import React from 'react'

const EventCard = ({ title, description, date, location, image, category }) => {
  return (
    <div className="bg-white rounded-card shadow-card hover:shadow-hover transition overflow-hidden group">
      <div className="aspect-[4/3] bg-neutral-100 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
          loading="lazy"
        />
      </div>
      <div className="p-5">
        {category && (
          <span className="inline-block bg-accent/10 text-accent text-xs font-semibold px-2 py-1 rounded-full mb-2">
            {category}
          </span>
        )}
        <h3 className="text-lg font-bold text-primary">{title}</h3>
        {date && <p className="text-sm text-neutral-500 mt-1">{date}</p>}
        {location && <p className="text-sm text-neutral-500">{location}</p>}
        <p className="text-sm text-neutral-600 mt-2 line-clamp-3">{description}</p>
      </div>
    </div>
  )
}

export default EventCard