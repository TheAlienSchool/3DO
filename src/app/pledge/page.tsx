'use client'

import { Check, Globe, Handshake, Sprout } from 'lucide-react'
import React, { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

export default function PledgePage() {
  const [formData, setFormData] = useState({
    city: '',
    timezone: '',
    intention: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Nothing is sent or stored yet. The page says so.
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-contemplative">
        <Navigation />
        
        <main id="main-content" className="pt-20">
          <section className="relative overflow-hidden">
            <div className="container-contemplative relative z-10">
              <div className="breathing-space text-center">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  className="max-w-2xl mx-auto"
                >
                  <div className="w-20 h-20 bg-success-harmony rounded-full mx-auto mb-8 flex items-center justify-center">
                    <span className="text-warm-cream font-bold text-2xl"><Check className="glyph" aria-hidden="true" /></span>
                  </div>
                  
                  <h1 className="text-hero mb-8">
                    You're Prepared to Practice
                  </h1>

                  <p className="text-xl md:text-2xl font-light text-deep-brown/80 mb-12 leading-relaxed">
                    This pledge is between you and yourself. Nothing you typed was sent or saved,
                    so copy anything you want to keep.
                  </p>

                  <div className="bg-sage-green/10 p-8 rounded-lg mb-8">
                    <h2 className="text-heading mb-4">Your Boundary Template</h2>
                    <div className="bg-warm-white p-6 rounded-lg text-left">
                      <p className="text-deep-brown/80 mb-4">
                        "I'm practicing Three Days Off - a preparation practice
                        where mind, body, and spirit spend time together. During this time, I'll be stepping
                        back from [usual activities] to build capacity for what matters to me. This practice
                        prepares me for greater presence and clarity in daily life."
                      </p>
                      <button
                        onClick={() => navigator.clipboard.writeText("I'm practicing Three Days Off - a preparation practice where mind, body, and spirit spend time together. During this time, I'll be stepping back from usual activities to build capacity for what matters to me. This practice prepares me for greater presence and clarity in daily life.")}
                        className="btn-contemplative px-4 py-2 text-sm"
                      >
                        Copy Template
                      </button>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6 mb-8">
                    <div className="bg-warm-white p-6 rounded-lg">
                      <h3 className="font-semibold mb-3">Share Your Practice</h3>
                      <p className="text-sm text-deep-brown/80 mb-4">
                        Invite others to prepare with you
                      </p>
                      <button
                        onClick={() => {
                          const text = `I'm practicing Three Days Off - a preparation practice for what matters. Join me at ThreeDaysOff.com`
                          if (navigator.share) {
                            navigator.share({ text })
                          } else {
                            navigator.clipboard.writeText(text)
                          }
                        }}
                        className="btn-secondary px-4 py-2 text-sm"
                      >
                        Share Invitation
                      </button>
                    </div>

                    <div className="bg-warm-white p-6 rounded-lg">
                      <h3 className="font-semibold mb-3">Prepare for Your Practice</h3>
                      <p className="text-sm text-deep-brown/80 mb-4">
                        Get ready for your three days
                      </p>
                      <Link href="/preparing" className="btn-secondary px-4 py-2 text-sm inline-block">
                        Preparation Guide
                      </Link>
                    </div>
                  </div>

                  <div className="text-center">
                    <Link href="/" className="text-sage-green hover:underline">
                      ← Return to Home
                    </Link>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-contemplative">
      <Navigation />
      
      <main id="main-content" className="pt-20">
        {/* Hero Section */}
        <section data-window className="page-hero">
          <div className="container-contemplative relative z-10">
            <div className="breathing-space text-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h1 className="text-hero mb-8">
                  Begin Your{' '}<br />
                  Preparation Practice
                </h1>
                <p className="text-xl md:text-2xl font-light text-deep-brown/80 mb-12 max-w-4xl mx-auto leading-relaxed">
                  Three days, one intention, our own words. Settle in, take one slow breath, and begin.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Pledge Form */}
        <section className="bg-warm-white">
          <div className="container-contemplative breathing-space">
            <div className="max-w-2xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="text-center mb-12"
              >
                <h2 className="text-display mb-6">Your Practice Details</h2>
                <p className="text-xl text-deep-brown/80">
                  Simple information to shape our three days.
                </p>
              </motion.div>

              <motion.form
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
                onSubmit={handleSubmit}
                className="bg-sage-green/10 p-8 rounded-lg"
              >
                <div className="space-y-6">
                  {/* Location */}
                  <div>
                    <label htmlFor="city" className="block text-sm font-medium text-deep-brown mb-2">
                      City / Region <span className="text-sage-green">*</span>
                    </label>
                    <input
                      type="text"
                      id="city"
                      name="city"
                      required
                      value={formData.city}
                      onChange={handleInputChange}
                      placeholder="Where will you be practicing?"
                      className="w-full px-4 py-3 rounded-full border border-sage-green/30 focus:outline-none focus:ring-2 focus:ring-contemplative-gold focus:border-transparent"
                    />
                  </div>

                  {/* Timezone */}
                  <div>
                    <label htmlFor="timezone" className="block text-sm font-medium text-deep-brown mb-2">
                      Timezone
                    </label>
                    <input
                      type="text"
                      id="timezone"
                      name="timezone"
                      value={formData.timezone}
                      onChange={handleInputChange}
                      placeholder="Auto-detected or manual entry"
                      className="w-full px-4 py-3 rounded-full border border-sage-green/30 focus:outline-none focus:ring-2 focus:ring-contemplative-gold focus:border-transparent"
                    />
                  </div>

                  {/* Intention */}
                  <div>
                    <label htmlFor="intention" className="block text-sm font-medium text-deep-brown mb-2">
                      Your Intention <span className="text-sage-green">(optional)</span>
                    </label>
                    <textarea
                      id="intention"
                      name="intention"
                      value={formData.intention}
                      onChange={handleInputChange}
                      placeholder="What do you hope to discover or create space for?"
                      rows={3}
                      className="w-full px-4 py-3 rounded-lg border border-sage-green/30 focus:outline-none focus:ring-2 focus:ring-contemplative-gold focus:border-transparent resize-none"
                    />
                  </div>

                  {/* Checkboxes */}
                  {/* Privacy Note */}
                  <div className="bg-warm-white p-4 rounded-lg">
                    <p className="text-xs text-deep-brown/80">
                      <strong>Privacy:</strong> What you write here stays in this browser tab. It leaves when the page closes, so nothing is sent or saved.
                    </p>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full btn-contemplative py-4 font-medium tracking-wide"
                  >
                    Begin Preparing
                  </button>
                </div>
              </motion.form>
            </div>
          </div>
        </section>

        {/* Community Context */}
        <section className="bg-sage-green/5">
          <div className="container-contemplative breathing-space">
            <div className="max-w-3xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <h2 className="text-display mb-8">
                  We are preparing together
                </h2>
                <p className="text-xl leading-relaxed mb-8 text-deep-brown/80">
                  Each person who practices Three Days Off strengthens the whole. Your preparation
                  creates capacity for others to discover this practice. Together, we're building
                  a community that values time-awareness and intentional preparation.
                </p>
                
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="bg-warm-white p-6 rounded-lg">
                    <div className="w-12 h-12 bg-contemplative-gold rounded-full mx-auto mb-4 flex items-center justify-center">
                      <span className="text-warm-cream font-bold"><Globe className="glyph" aria-hidden="true" /></span>
                    </div>
                    <h3 className="font-semibold mb-2">Global Practice</h3>
                    <p className="text-sm text-deep-brown/80">
                      People preparing together, wherever they are
                    </p>
                  </div>

                  <div className="bg-warm-white p-6 rounded-lg">
                    <div className="w-12 h-12 bg-intention-purple rounded-full mx-auto mb-4 flex items-center justify-center">
                      <span className="text-warm-cream font-bold"><Handshake className="glyph" aria-hidden="true" /></span>
                    </div>
                    <h3 className="font-semibold mb-2">Shared Timing</h3>
                    <p className="text-sm text-deep-brown/80">
                      Individual practice within collective preparation window
                    </p>
                  </div>

                  <div className="bg-warm-white p-6 rounded-lg">
                    <div className="w-12 h-12 bg-success-harmony rounded-full mx-auto mb-4 flex items-center justify-center">
                      <span className="text-warm-cream font-bold"><Sprout className="glyph" aria-hidden="true" /></span>
                    </div>
                    <h3 className="font-semibold mb-2">Research-Backed</h3>
                    <p className="text-sm text-deep-brown/80">
                      HeartMath, neuroscience, and workplace studies validate this approach
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}