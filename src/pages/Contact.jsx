import React from 'react'
import { Helmet } from 'react-helmet-async'
import SectionHeading from '../components/ui/SectionHeading'
import ContactForm from '../components/ui/ContactForm'

const Contact = () => (
  <>
    <Helmet><title>Contact Safe Foundation – Get in Touch</title></Helmet>
    <section className="py-16 px-4 max-w-4xl mx-auto">
      <SectionHeading title="Contact Us" subtitle="We'd love to hear from you" />
      <ContactForm />
    </section>
  </>
)
export default Contact