import React from 'react'
import { Link } from 'react-router-dom'
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin, ArrowRight } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-primary-dark text-neutral-200 pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* About - with logo */}
          <div>
            <Link to="/" className="flex items-center gap-3">
              <img
                src="/logo.png"
                alt="Safe Foundation Logo"
                className="h-12 w-auto"  // adjust as needed
              />
              <span className="text-white font-heading text-xl font-bold">
                Safe Foundation
              </span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed">
              Building healthier, stronger communities through healthcare, education, sports, and care for senior citizens.
            </p>
            <div className="flex gap-4 mt-4">
              <a href="#" aria-label="Facebook"><Facebook size={20} className="hover:text-accent transition" /></a>
              <a href="#" aria-label="Twitter"><Twitter size={20} className="hover:text-accent transition" /></a>
              <a href="#" aria-label="Instagram"><Instagram size={20} className="hover:text-accent transition" /></a>
              <a href="#" aria-label="YouTube"><Youtube size={20} className="hover:text-accent transition" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg">Quick Links</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link to="/" className="hover:text-accent transition">Home</Link></li>
              <li><Link to="/about" className="hover:text-accent transition">About</Link></li>
              <li><Link to="/programs" className="hover:text-accent transition">Programs</Link></li>
              <li><Link to="/get-involved" className="hover:text-accent transition">Get Involved</Link></li>
              <li><Link to="/contact" className="hover:text-accent transition">Contact</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold text-lg">Contact</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li className="flex items-start gap-2"><MapPin size={16} className="flex-shrink-0 mt-0.5" />Unity building, 9th floor, Tower block, Mission Road, Sampangi Rama Nagara, Bengaluru, Karnataka 560027</li>
              <li className="flex items-center gap-2"><Phone size={16} /> +91 9886002012</li>
              <li className="flex items-center gap-2"><Mail size={16} />  Girish@safefoundation.co.in</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-white font-semibold text-lg">Subscribe</h3>
            <p className="text-sm mt-2">Get updates on our work and opportunities to help.</p>
            <form className="mt-3 flex">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-3 py-2 rounded-l-md text-sm focus-ring bg-white/10 text-white placeholder-neutral-400 border border-white/20"
                aria-label="Email for newsletter"
              />
              <button
                type="submit"
                className="bg-accent hover:bg-accent-dark text-white px-4 py-2 rounded-r-md text-sm transition flex items-center"
                aria-label="Subscribe"
              >
                <ArrowRight size={18} />
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-6 text-center text-xs text-neutral-400">
          &copy; {new Date().getFullYear()} Safe Foundation. All rights reserved. | Registered under Section 80G | CSR Partner
        </div>
      </div>
    </footer>
  )
}

export default Footer