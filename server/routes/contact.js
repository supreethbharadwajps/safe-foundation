import express from 'express'
import nodemailer from 'nodemailer'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const router = express.Router()
const DB_PATH = path.join(__dirname, '../db/submissions.json')

// Ensure db folder exists
if (!fs.existsSync(path.dirname(DB_PATH))) {
  fs.mkdirSync(path.dirname(DB_PATH), { recursive: true })
}

// Email transporter
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: process.env.SMTP_PORT,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
})

router.post('/', async (req, res) => {
  const { name, email, phone, subject, message, honeypot } = req.body

  // Honeypot check
  if (honeypot) {
    return res.status(400).json({ error: 'Spam detected' })
  }

  // Validate
  if (!name || !email || !phone || !subject || !message) {
    return res.status(400).json({ error: 'All fields are required' })
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Invalid email format' })
  }

  // Save to JSON store
  const submission = { id: Date.now(), name, email, phone, subject, message, timestamp: new Date().toISOString() }
  try {
    let data = []
    if (fs.existsSync(DB_PATH)) {
      const raw = fs.readFileSync(DB_PATH)
      data = JSON.parse(raw)
    }
    data.push(submission)
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2))
  } catch (err) {
    console.error('DB write error:', err)
    // Continue to attempt email
  }

  // Send email
  try {
    await transporter.sendMail({
      from: process.env.SMTP_USER,
      to: process.env.CONTACT_EMAIL || 'contact@safe-foundation.org',
      subject: `Contact Form: ${subject}`,
      text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nMessage: ${message}`,
      html: `<p><strong>Name:</strong> ${name}</p><p><strong>Email:</strong> ${email}</p><p><strong>Phone:</strong> ${phone}</p><p><strong>Message:</strong> ${message}</p>`,
    })
    res.status(200).json({ success: true, message: 'Email sent and submission recorded' })
  } catch (err) {
    console.error('Email error:', err)
    res.status(500).json({ error: 'Failed to send email. Please try again later.' })
  }
})

export default router