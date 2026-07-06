// src/pages/SuccessStories.jsx
import React from 'react';
import { Helmet } from 'react-helmet-async';
import SectionHeading from '../components/ui/SectionHeading';
import { Award, Heart, Shield, Star } from 'lucide-react';

const SuccessStories = () => {
  return (
    <>
      <Helmet>
        <title>Captain Naveen Nagappa – Kargil War Hero | SAFE Foundation</title>
        <meta name="description" content="The inspiring story of Captain Naveen Nagappa, Kargil War hero, who fought at Point 4875, survived severe injuries, and later became a Superintendent Engineer." />
      </Helmet>

      <section className="py-16 px-4 max-w-4xl mx-auto">
        <SectionHeading title="Heroes Among Us" subtitle="Inspiring Stories of Courage">
          <p>SAFE Foundation honors the spirit of service and sacrifice.</p>
        </SectionHeading>

        <div className="bg-white rounded-2xl shadow-card overflow-hidden">
          <div className="aspect-[16/9] bg-neutral-100">
            <img
              src="/hero.jpeg" // placeholder, replace with actual image if available
              alt="Captain Naveen Nagappa"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-8">
            <h2 className="text-3xl font-bold text-primary">Captain Naveen Nagappa</h2>
            <p className="text-accent font-semibold mt-1">Kargil War Hero • Sena Medal • Kannada Rajyotsava Award (2021)</p>

            <div className="mt-6 prose prose-lg max-w-none">
              <p>
                <strong>Captain Naveen Nagappa</strong> is an Indian Army veteran and Kargil War hero. He served with the <strong>13th Battalion, Jammu and Kashmir Rifles (13 JAK RIF)</strong>. He fought alongside Captain Vikram Batra during the capture of Point 4875 in the Kargil War.
              </p>
              <p>
                On <strong>July 7, 1999</strong>, during a fierce battle, Captain Nagappa was severely wounded in both legs by an enemy hand grenade. Despite his injuries, he continued to fight. Captain Vikram Batra dragged him to safety, but tragically, Batra was killed moments later. 
              </p>
              <p>
                Captain Nagappa spent <strong>21 months</strong> in hospitals and underwent <strong>eight surgeries</strong> to save his legs. His recovery was a testament to his indomitable spirit.
              </p>
              <p>
                After leaving the Army, he cleared the <strong>UPSC exam</strong> and became a <strong>Superintendent Engineer</strong> in Bengaluru. He continues to inspire many through his work and dedication.
              </p>
              <p>
                He has received the <strong>Sena Medal</strong> for gallantry and the <strong>Kannada Rajyotsava Award</strong> (2021) for his contributions.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-primary/5 rounded-xl">
                <Shield className="text-accent mx-auto" size={32} />
                <p className="text-sm font-semibold mt-2">Sena Medal</p>
              </div>
              <div className="text-center p-4 bg-primary/5 rounded-xl">
                <Star className="text-accent mx-auto" size={32} />
                <p className="text-sm font-semibold mt-2">Kannada Rajyotsava Award</p>
              </div>
              <div className="text-center p-4 bg-primary/5 rounded-xl">
                <Heart className="text-accent mx-auto" size={32} />
                <p className="text-sm font-semibold mt-2">Kargil War Hero</p>
              </div>
              <div className="text-center p-4 bg-primary/5 rounded-xl">
                <Award className="text-accent mx-auto" size={32} />
                <p className="text-sm font-semibold mt-2">UPSC Achiever</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default SuccessStories;