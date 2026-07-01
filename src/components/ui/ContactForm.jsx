import React, { useState } from 'react'
import axios from 'axios'

const ContactForm = ({ endpoint = '/api/contact' }) => {
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', subject: '', message: ''
  })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')
  const [honeypot, setHoneypot] = useState('') // honeypot field

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value })

  const validate = () => {
    if (!formData.name.trim()) return 'Name is required'
    if (!formData.email.trim()) return 'Email is required'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) return 'Valid email is required'
    if (!formData.phone.trim()) return 'Phone is required'
    if (!formData.subject.trim()) return 'Subject is required'
    if (!formData.message.trim()) return 'Message is required'
    return null
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    // Honeypot check
    if (honeypot) return

    const errorMsg = validate()
    if (errorMsg) {
      setError(errorMsg)
      setTimeout(() => setError(''), 5000)
      return
    }

    setLoading(true)
    setError('')
    try {
      await axios.post(endpoint, formData)
      setSuccess(true)
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
      setTimeout(() => setSuccess(false), 5000)
    } catch (err) {
      setError(err.response?.data?.error || 'Something went wrong. Please try again.')
      setTimeout(() => setError(''), 5000)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-xl mx-auto">
      {/* Honeypot – hidden from real users */}
      <input
        type="text"
        name="honeypot"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        style={{ display: 'none' }}
        tabIndex="-1"
        autoComplete="off"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-medium text-neutral-700">Full Name *</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="mt-1 w-full px-4 py-3 border border-neutral-300 rounded-lg focus-ring"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-neutral-700">Email Address *</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="mt-1 w-full px-4 py-3 border border-neutral-300 rounded-lg focus-ring"
            required
          />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-neutral-700">Phone Number *</label>
        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          className="mt-1 w-full px-4 py-3 border border-neutral-300 rounded-lg focus-ring"
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-neutral-700">Subject *</label>
        <input
          type="text"
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          className="mt-1 w-full px-4 py-3 border border-neutral-300 rounded-lg focus-ring"
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-neutral-700">Message *</label>
        <textarea
          name="message"
          rows="5"
          value={formData.message}
          onChange={handleChange}
          className="mt-1 w-full px-4 py-3 border border-neutral-300 rounded-lg focus-ring"
          required
        />
      </div>

      {error && <div className="text-red-600 text-sm bg-red-50 p-3 rounded-lg">{error}</div>}
      {success && <div className="text-green-600 text-sm bg-green-50 p-3 rounded-lg">Thank you! We'll get back to you soon.</div>}

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-primary hover:bg-primary-dark text-white py-3 rounded-lg font-semibold transition disabled:opacity-70 flex justify-center items-center gap-2"
      >
        {loading ? 'Sending...' : 'Send Message'}
      </button>
    </form>
  )
}

export default ContactForm