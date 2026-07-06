import React, { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const toggle = () => setIsOpen(!isOpen)
  const close = () => setIsOpen(false)

 const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/programs', label: 'Programs' },
  { to: '/events', label: 'Events' }, // new
  { to: '/get-involved', label: 'Get Involved' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/success-stories', label: 'Stories' },
  { to: '/contact', label: 'Contact' },
];
  

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-neutral-200">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <img
            src="/logo.png"
            alt="Safe Foundation Logo"
            className="h-14 w-auto"
          />
         
        </Link>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-8 text-sm font-medium">
          {navLinks.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                className={({ isActive }) =>
                  `hover:text-accent transition ${isActive ? 'text-accent' : 'text-neutral-800'}`
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-4">
          <Link
            to="/get-involved"
            className="bg-accent hover:bg-accent-dark text-white px-5 py-2 rounded-full font-semibold text-sm transition shadow-md hover:shadow-lg"
          >
            Donate Now
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={toggle}
          className="md:hidden p-2 rounded-md focus-ring"
          aria-label="Toggle menu"
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-neutral-200 px-4 pt-2 pb-6 shadow-lg">
          <ul className="flex flex-col gap-3 text-base font-medium">
            {navLinks.map(({ to, label }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  onClick={close}
                  className={({ isActive }) =>
                    `block px-3 py-2 rounded-md transition ${
                      isActive ? 'bg-primary/10 text-primary' : 'hover:bg-neutral-100'
                    }`
                  }
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="mt-4">
            <Link
              to="/get-involved"
              onClick={close}
              className="block text-center bg-accent hover:bg-accent-dark text-white px-5 py-3 rounded-full font-semibold text-sm"
            >
              Donate Now
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar