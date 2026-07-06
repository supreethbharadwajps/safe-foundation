import React, { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import SectionHeading from '../components/ui/SectionHeading'
import ContactForm from '../components/ui/ContactForm'
import CTABanner from '../components/ui/CTABanner'

const GetInvolved = () => {
  const [donateAmount, setDonateAmount] = useState('')
  const [donationPurpose, setDonationPurpose] = useState('general')

  return (
    <>
      <Helmet>
        <title>Get Involved – Donate, Volunteer, Partner with Safe Foundation</title>
        <meta name="description" content="Support Safe Foundation through donations, volunteering, or CSR partnerships. Every contribution helps deliver healthcare and hope." />
      </Helmet>

      <section className="py-16 px-4 max-w-5xl mx-auto">
        <SectionHeading title="Support Our Mission" subtitle="Every Contribution Counts">
          <p>Join us in creating healthier communities. Whether you donate, volunteer, or partner with us, your support makes a lasting impact.</p>
        </SectionHeading>

        <div className="grid md:grid-cols-2 gap-12 mt-8">
          {/* Donation Section */}
          <div className="bg-white rounded-card shadow-card p-8">
            <h3 className="text-2xl font-bold text-primary">Donate Now</h3>
            <p className="mt-2 text-neutral-600">Your donation helps us deliver healthcare, education, and hope.</p>

            <div className="mt-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-neutral-700">Donation Amount (₹)</label>
                <div className="grid grid-cols-3 gap-2 mt-2">
                  {[500, 1000, 2500, 5000, 10000].map((amount) => (
                    <button
                      key={amount}
                      onClick={() => setDonateAmount(amount.toString())}
                      className={`py-2 rounded-lg border text-sm font-medium transition ${
                        donateAmount === amount.toString()
                          ? 'bg-accent text-white border-accent'
                          : 'border-neutral-300 hover:border-accent hover:bg-accent/5'
                      }`}
                    >
                      ₹{amount}
                    </button>
                  ))}
                </div>
                <input
                  type="number"
                  placeholder="Custom amount"
                  value={donateAmount}
                  onChange={(e) => setDonateAmount(e.target.value)}
                  className="mt-3 w-full px-4 py-3 border border-neutral-300 rounded-lg focus-ring"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-700">Purpose</label>
                <select
                  value={donationPurpose}
                  onChange={(e) => setDonationPurpose(e.target.value)}
                  className="mt-1 w-full px-4 py-3 border border-neutral-300 rounded-lg focus-ring"
                >
                  <option value="general">General Fund</option>
                  <option value="healthcare">Healthcare Camps</option>
                  <option value="vision">Vision Care</option>
                  <option value="education">Education Support</option>
                  <option value="sports">Sports Development</option>
                  <option value="senior">Senior Citizen Care</option>
                </select>
              </div>

              <button className="w-full bg-accent hover:bg-accent-dark text-white py-3 rounded-lg font-semibold transition shadow-md">
                Donate Now
              </button>
              <p className="text-xs text-neutral-500 text-center">80G tax exemption available.</p>
            </div>
          </div>

          {/* Volunteer Section */}
          <div className="bg-white rounded-card shadow-card p-8">
            <h3 className="text-2xl font-bold text-primary">Volunteer With Us</h3>
            <p className="mt-2 text-neutral-600">Join our team of volunteers and make a direct impact in communities.</p>
            <div className="mt-4">
              <ContactForm endpoint="/api/contact" />
            </div>
          </div>
        </div>

        {/* CSR & Partnerships */}
        <div className="mt-16 bg-primary/5 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold text-primary">Corporate & CSR Partnerships</h3>
          <p className="mt-2 text-neutral-600 max-w-2xl mx-auto">
            Collaborate with us to create measurable social impact. We work with organisations to design and implement CSR initiatives aligned with your goals.
          </p>
          <button className="mt-4 bg-primary hover:bg-primary-dark text-white px-8 py-3 rounded-full font-semibold transition">
            Partner With Us
          </button>
        </div>
      </section>

      <CTABanner
        title="Be the Change"
        description="Every contribution—time, resources, or funds—helps us reach more communities."
        primaryLink="/contact"
        primaryText="Contact Our Team"
        secondaryLink="/about"
        secondaryText="Learn More"
      />
    </>
  )
}

export default GetInvolved