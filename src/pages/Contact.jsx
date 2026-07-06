import React from 'react'
import { Helmet } from 'react-helmet-async'
import SectionHeading from '../components/ui/SectionHeading'
import ContactForm from '../components/ui/ContactForm'
import { Mail, Phone, MapPin, Clock } from 'lucide-react'

const Contact = () => {
  return (
    <>
      <Helmet>
        <title>Contact Safe Foundation – Get in Touch</title>
        <meta name="description" content="Reach out to Safe Foundation for donations, volunteering, partnerships, or inquiries. We're here to help." />
      </Helmet>

      <section className="py-16 px-4 max-w-6xl mx-auto">
        <SectionHeading title="Contact Us" subtitle="We'd Love to Hear From You">
          <p>Have questions, suggestions, or want to get involved? Reach out to us.</p>
        </SectionHeading>

        <div className="grid md:grid-cols-2 gap-12 mt-8">
          {/* Contact Form */}
          <div>
            <ContactForm />
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <div className="bg-white rounded-card shadow-card p-6">
              <h3 className="text-xl font-bold text-primary">Get in Touch</h3>
              <div className="mt-4 space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="text-accent flex-shrink-0 mt-1" size={20} />
                  <div>
                    <p className="font-medium">Address</p>
                    <p className="text-neutral-600"> unity building, 9th floor, Tower block, Mission Road, Bengaluru 02</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="text-accent flex-shrink-0 mt-1" size={20} />
                  <div>
                    <p className="font-medium">Phone</p>
                    <p className="text-neutral-600">+91 9886002012</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="text-accent flex-shrink-0 mt-1" size={20} />
                  <div>
                    <p className="font-medium">Email</p>
                    <p className="text-neutral-600"> Girish@safefoundation.co.in</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="text-accent flex-shrink-0 mt-1" size={20} />
                  <div>
                    <p className="font-medium">Office Hours</p>
                    <p className="text-neutral-600">Mon–Fri, 9:00 AM – 6:00 PM IST</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-primary/5 rounded-2xl p-6 text-center">
              <h4 className="text-lg font-bold text-primary">Emergency Support</h4>
              <p className="text-sm text-neutral-600 mt-1">For urgent medical assistance, call us immediately.</p>
              <p className="text-2xl font-bold text-accent mt-2">+91  9886002012</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Contact