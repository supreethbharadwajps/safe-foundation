import React from 'react';
import { Helmet } from 'react-helmet-async';
import SectionHeading from '../components/ui/SectionHeading';
import EventCard from '../components/ui/EventCard';
import { events } from '../data/events';

const Events = () => {
  const categories = [...new Set(events.map(e => e.category))];

  return (
    <>
      <Helmet>
        <title>Events – SAFE Foundation Sports, Covid Relief & Community Outreach</title>
        <meta name="description" content="Explore SAFE Foundation's events in sports, covid relief, community development, and more." />
      </Helmet>
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <SectionHeading title="Our Events" subtitle="Making a Difference Together">
          <p>From sports meets to covid relief, see how we engage communities.</p>
        </SectionHeading>

        {categories.map(category => (
          <div key={category} className="mt-12">
            <h2 className="text-2xl font-bold text-primary border-b border-accent/20 pb-2 mb-6">{category}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {events
                .filter(e => e.category === category)
                .map(event => (
                  <EventCard key={event.id} {...event} />
                ))}
            </div>
          </div>
        ))}
      </section>
    </>
  );
};

export default Events;