'use client'

import { Flower2, Globe, Microscope, PenLine } from 'lucide-react'
import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import LanternWindow from '@/components/LanternWindow'

export default function BlogPage() {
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
                  Field notes{' '}<br />
                  from the pause
                </h1>
                <p className="text-xl md:text-2xl font-light text-deep-brown/80 mb-12 max-w-4xl mx-auto leading-relaxed">
                  Stories, insights, and discoveries from the global Three Days Off community. 
                  Real experiences from real people practicing the art of conscious pause.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Featured Posts */}
        <section className="bg-warm-white">
          <div className="container-contemplative breathing-space">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-display mb-6 three-dots">Featured Stories</h2>
              <p className="text-xl text-deep-brown/80">
                Highlights from our community of practitioners exploring what emerges in stillness.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Featured Post 1 */}
              <motion.article
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                viewport={{ once: true }}
                className="bg-sage-green/10 p-6 rounded-lg"
              >
                <div className="mb-4">
                  <span className="text-sm text-sage-green font-medium">Field Notes</span>
                  <span className="text-sm text-deep-brown/80 ml-2">August 12, 2025</span>
                </div>
                <h3 className="text-heading mb-3">
                  <Link href="/blog/first-time-practitioner" className="hover:text-sage-green transition-colors">
                    “I never thought I could sit still”
                  </Link>
                </h3>
                <p className="text-deep-brown/80 mb-4">
                  For anyone who suspects stillness belongs to other people. Restlessness is a fine place to start.
                </p>
                <Link 
                  href="/blog/first-time-practitioner" 
                  className="text-sage-green font-medium hover:underline"
                >
                  Read Full Story →
                </Link>
              </motion.article>

              {/* Featured Post 2 */}
              <motion.article
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
                className="bg-sage-green/10 p-6 rounded-lg"
              >
                <div className="mb-4">
                  <span className="text-sm text-sage-green font-medium">Research Update</span>
                  <span className="text-sm text-deep-brown/80 ml-2">August 10, 2025</span>
                </div>
                <h3 className="text-heading mb-3">
                  <Link href="/blog/collective-pause-research" className="hover:text-sage-green transition-colors">
                    What we know about pausing together
                  </Link>
                </h3>
                <p className="text-deep-brown/80 mb-4">
                  Old practices, early research on shared breath and rhythm, and the questions still open.
                </p>
                                  <Link 
                    href="/blog/collective-pause-research" 
                    className="text-sage-green font-medium hover:underline"
                  >
                    Read Insights →
                  </Link>
              </motion.article>

              {/* Featured Post 3 */}
              <motion.article
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                viewport={{ once: true }}
                className="bg-sage-green/10 p-6 rounded-lg"
              >
                <div className="mb-4">
                  <span className="text-sm text-sage-green font-medium">Practice Wisdom</span>
                  <span className="text-sm text-deep-brown/80 ml-2">August 8, 2025</span>
                </div>
                <h3 className="text-heading mb-3">
                  <Link href="/blog/creating-sanctuary-spaces" className="hover:text-sage-green transition-colors">
                    Creating Sanctuary in Small Spaces
                  </Link>
                </h3>
                <p className="text-deep-brown/80 mb-4">
                  Practical guidance for urban dwellers, busy parents, and anyone who needs to create 
                  contemplative space within the constraints of modern life.
                </p>
                <Link 
                  href="/blog/creating-sanctuary-spaces" 
                  className="text-sage-green font-medium hover:underline"
                >
                  Read Guide →
                </Link>
              </motion.article>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="bg-sage-green/5">
          <div className="container-contemplative breathing-space">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-display mb-6">Explore by Category</h2>
              <p className="text-xl text-deep-brown/80">
                Dive deeper into specific aspects of the Three Days Off practice and community.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Field Notes */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                viewport={{ once: true }}
                className="bg-warm-white p-6 rounded-lg text-center"
              >
                <div className="w-12 h-12 bg-sage-green rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-warm-cream font-bold"><PenLine className="glyph" aria-hidden="true" /></span>
                </div>
                <h3 className="text-heading mb-3">Field Notes</h3>
                <p className="text-deep-brown/80 mb-4 text-sm">
                  Notes for beginning, and room for our own stories as they arrive.
                </p>
                <span className="text-sage-green font-medium">
                  Browse Stories (Coming Soon)
                </span>
              </motion.div>

              {/* Practice Wisdom */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
                className="bg-warm-white p-6 rounded-lg text-center"
              >
                <div className="w-12 h-12 bg-sage-green rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-warm-cream font-bold"><Flower2 className="glyph" aria-hidden="true" /></span>
                </div>
                <h3 className="text-heading mb-3">Practice Wisdom</h3>
                <p className="text-deep-brown/80 mb-4 text-sm">
                  Practical guidance, techniques, and insights for deepening your stillness practice.
                </p>
                <Link href="/resources/library" className="text-sage-green hover:underline font-medium">
                  Explore Practice Guides →
                </Link>
              </motion.div>

              {/* Research Updates */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                viewport={{ once: true }}
                className="bg-warm-white p-6 rounded-lg text-center"
              >
                <div className="w-12 h-12 bg-sage-green rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-warm-cream font-bold"><Microscope className="glyph" aria-hidden="true" /></span>
                </div>
                <h3 className="text-heading mb-3">Research Updates</h3>
                <p className="text-deep-brown/80 mb-4 text-sm">
                  What studies of breath, rest and stillness have found, and what is still open.
                </p>
                <Link href="/resources/library" className="text-sage-green hover:underline font-medium">
                  See Research Library →
                </Link>
              </motion.div>

              {/* Community Stories */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                viewport={{ once: true }}
                className="bg-warm-white p-6 rounded-lg text-center"
              >
                <div className="w-12 h-12 bg-sage-green rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-warm-cream font-bold"><Globe className="glyph" aria-hidden="true" /></span>
                </div>
                <h3 className="text-heading mb-3">Community Stories</h3>
                <p className="text-deep-brown/80 mb-4 text-sm">
                  How a shared pause could take root where we live.
                </p>
                <span className="text-sage-green font-medium">
                  Read Impact (Coming Soon)
                </span>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Recent Posts */}
        <section className="bg-warm-white">
          <div className="container-contemplative breathing-space">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-display mb-6">Recent Posts</h2>
              <p className="text-xl text-deep-brown/80">
                The latest insights, stories, and discoveries from our global community.
              </p>
            </motion.div>

            <div className="space-y-8 max-w-4xl mx-auto">
              {/* Recent Post 1 */}
              <motion.article
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                viewport={{ once: true }}
                className="flex flex-col md:flex-row gap-6 p-6 bg-sage-green/5 rounded-lg"
              >
                <div className="flex-1">
                  <div className="mb-3">
                    <span className="text-sm text-sage-green font-medium">Field Notes</span>
                    <span className="text-sm text-deep-brown/80 ml-2">August 14, 2025</span>
                  </div>
                  <h3 className="text-heading mb-3">
                    <Link href="/blog/three-days-on-intensity" className="hover:text-sage-green transition-colors">
                      When Intensity Becomes Prayer: A Three Days On Experience
                    </Link>
                  </h3>
                  <p className="text-deep-brown/80 mb-4">
                    A software developer shares their experience with Three Days On — using intensive coding 
                    sessions as a form of moving meditation and discovering profound insights through 
                    conscious engagement with challenge...
                  </p>
                  <Link 
                    href="/blog/three-days-on-intensity" 
                    className="text-sage-green font-medium hover:underline"
                  >
                    Continue Reading →
                  </Link>
                </div>
              </motion.article>

              {/* Recent Post 2 */}
              <motion.article
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
                className="flex flex-col md:flex-row gap-6 p-6 bg-sage-green/5 rounded-lg"
              >
                <div className="flex-1">
                  <div className="mb-3">
                    <span className="text-sm text-sage-green font-medium">Practice Wisdom</span>
                    <span className="text-sm text-deep-brown/80 ml-2">August 13, 2025</span>
                  </div>
                  <h3 className="text-heading mb-3">
                    <Link href="/blog/boundary-templates-guide" className="hover:text-sage-green transition-colors">
                      The Art of Loving Boundaries: A Complete Guide
                    </Link>
                  </h3>
                  <p className="text-deep-brown/80 mb-4">
                    How to communicate your Three Days Off practice to family, friends, and colleagues 
                    in ways that honor both your needs and theirs. Includes templates for every 
                    relationship type and situation...
                  </p>
                  <Link 
                    href="/blog/boundary-templates-guide" 
                    className="text-sage-green font-medium hover:underline"
                  >
                    Read Guide →
                  </Link>
                </div>
              </motion.article>

              {/* Recent Post 3 */}
              <motion.article
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                viewport={{ once: true }}
                className="flex flex-col md:flex-row gap-6 p-6 bg-sage-green/5 rounded-lg"
              >
                <div className="flex-1">
                  <div className="mb-3">
                    <span className="text-sm text-sage-green font-medium">Community Stories</span>
                    <span className="text-sm text-deep-brown/80 ml-2">August 12, 2025</span>
                  </div>
                  <h3 className="text-heading mb-3">
                    <Link href="/blog/library-sanctuary-space" className="hover:text-sage-green transition-colors">
                      How a library could hold three days of quiet
                    </Link>
                  </h3>
                  <p className="text-deep-brown/80 mb-4">
                    A guide for librarians, neighbors and anyone with a public room. Small additions, open to everyone.
                  </p>
                  <Link 
                    href="/blog/library-sanctuary-space" 
                    className="text-sage-green font-medium hover:underline"
                  >
                    Learn More →
                  </Link>
                </div>
              </motion.article>
            </div>

          </div>
        </section>

        {/* Write to us */}
        <section className="night-window">
          <LanternWindow />
          <div className="container-contemplative breathing-space">
            <div className="max-w-2xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <h2 className="text-display mb-6">
                  Stay Connected to the Practice
                </h2>
                <p className="text-xl leading-relaxed mb-8 text-warm-cream/90">
                  Ask to hear when a new note is ready, or tell us about your own three days. We read what you send, and print a story only when you say yes.
                </p>
                <a
                  href="mailto:Community@ThreeDaysOff.com?subject=Field%20Notes"
                  className="btn-light"
                >
                  Write to us
                </a>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
