// src/components/home/Hero.jsx
import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background image with overlay */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1584515933487-779824d29309?w=1600&h=900&fit=crop')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <motion.h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-white"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
             Healthy Kids.<br/> Brighter Futures.
            </motion.h1>

            <motion.p
              className="mt-6 text-lg md:text-xl text-neutral-200 leading-relaxed max-w-2xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              Safe Foundation is committed to creating healthier, stronger communities through free healthcare,
              child welfare, sports development, education support, and compassionate care for senior citizens.
              Together with donors, volunteers, and CSR partners, we are ensuring that quality healthcare and
              opportunities reach those who need them most.
            </motion.p>

            <motion.div
              className="mt-8 flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
            >
              <Link
                to="/get-involved"
                className="bg-accent hover:bg-accent-dark text-white px-8 py-3 rounded-full font-semibold transition shadow-lg hover:shadow-xl transform hover:scale-105 duration-200"
              >
                Donate Now
              </Link>
              <Link
                to="/get-involved"
                className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white px-8 py-3 rounded-full font-semibold transition border border-white/30 hover:border-white/50"
              >
                Become a Volunteer
              </Link>
            </motion.div>
          </motion.div>

          {/* Optional side image – hidden on mobile, shown on desktop */}
          <motion.div
            className="hidden md:block"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            <img
              src="/education.jpeg"
              alt="Community health camp"
              className="rounded-2xl shadow-2xl w-full object-cover"
              loading="lazy"
            />
          </motion.div>
        </div>

        {/* Floating decorative element */}
        <motion.div
          className="absolute bottom-10 right-10 w-20 h-20 bg-accent/20 rounded-full blur-2xl"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ repeat: Infinity, duration: 4 }}
        />
        <motion.div
          className="absolute top-20 left-10 w-32 h-32 bg-primary-light/20 rounded-full blur-3xl"
          animate={{ scale: [1, 1.3, 1] }}
          transition={{ repeat: Infinity, duration: 6 }}
        />
      </div>
    </section>
  )
}

export default Hero