import React, { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import SectionHeading from '../components/ui/SectionHeading'
import ContactForm from '../components/ui/ContactForm'

const GetInvolved = () => {
  const [donateAmount, setDonateAmount] = useState('')
  return (
    <>
      <Helmet><title>Get Involved – Donate, Volunteer, Partner with Safe Foundation</title></Helmet>
      <section className="py-16 px-4 max-w-5xl mx-auto">
        <SectionHeading title="Support Our Mission" subtitle="Every contribution counts" />
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold text-primary">Donate Now</h3>
            <p className="mt-2 text-neutral-600">Your donation helps us deliver healthcare, education, and hope.</p>
            <div className="mt-6 space-y-4">
              <input type="number" placeholder="Amount (₹)" className="w-full px-4 py-3 border rounded-lg" />
              <button className="w-full bg-accent text-white py-3 rounded-lg font-semibold">Donate</button>
            </div>
            <p className="mt-4 text-sm text-neutral-500">80G tax exemption available.</p>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-primary">Volunteer With Us</h3>
            <p className="mt-2 text-neutral-600">Join our team of volunteers and make a direct impact.</p>
            <ContactForm endpoint="/api/contact" /> {/* reuse form with different subject */}
          </div>
        </div>
      </section>
    </>
  )
}
export default GetInvolved