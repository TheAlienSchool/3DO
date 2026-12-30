'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

export default function CollectivePauseResearchPost() {
  return (
    <div className="min-h-screen bg-gradient-contemplative">
      <Navigation />
      
      <main id="main-content" className="pt-20">
        <article className="post">
          
          {/* Article Header */}
          <motion.header
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            data-window
            className="post-hero"
          >
            <div className="mb-6">
              <Link href="/blog" className="text-sage-green hover:text-deep-brown transition-colors">
                ← Field Notes
              </Link>
            </div>
            <h1 className="text-display mb-6">What we know about pausing together</h1>
            <p className="text-xl text-deep-brown/80 mb-4">Old practices, early research, and the questions still open</p>
            <div className="text-sm text-deep-brown/80">
              Three Days Off • August 2025, rewritten December 2026 • Research Insights
            </div>
          </motion.header>

          <div className="paper-sheet">

          {/* Article Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="prose prose-lg max-w-none"
          >
            
            {/* Opening */}
            <p className="text-xl leading-relaxed mb-8">People have gathered in silence for a very long time: in Quaker meetings, in Zen halls, in evening prayer. What happens when we pause together? Here is what studies can tell us so far.</p>

            <h2 className="text-heading mt-12 mb-6">Hearts can move together</h2>

            <p className="text-lg leading-relaxed mb-6">In a <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3705176/" target="_blank" rel="noopener noreferrer" className="underline">small Swedish study</a>, people sang in unison. Their breathing lined up, and their heart rates rose and fell at the same time. Song set the breath, and the breath moved the heart.</p>

            <h2 className="text-heading mt-12 mb-6">Shared rhythm can bring us closer</h2>

            <p className="text-lg leading-relaxed mb-6">A <a href="https://doi.org/10.1016/j.jesp.2017.03.009" target="_blank" rel="noopener noreferrer" className="underline">review of experiments</a> found that people who move in time with each other feel closer and cooperate more. The effects are small to medium. <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9987344/" target="_blank" rel="noopener noreferrer" className="underline">Other researchers</a> argue that expectation explains some of it.</p>

            <h2 className="text-heading mt-12 mb-6">Slow breath reaches the heart</h2>

            <p className="text-lg leading-relaxed mb-6">A <a href="https://doi.org/10.1016/j.neubiorev.2022.104711" target="_blank" rel="noopener noreferrer" className="underline">review of 223 studies</a> found that slow breathing raises heart rate variability, a sign of the body’s calming system at work.</p>

            <h2 className="text-heading mt-12 mb-6">What is still open</h2>

            <ul className="text-lg leading-relaxed mb-6 space-y-2">
              <li>• Does pausing at the same moment, far apart, change anything we can measure? We have found no study that answers this.</li>
              <li>• How long does a shared pause stay with us?</li>
              <li>• What do three days add to three breaths?</li>
            </ul>

            <p className="text-lg leading-relaxed mb-6">So we hold the big idea with open hands. A shared pause is worth making for its own sake: it is company, it is solidarity, and it costs nothing. If it also turns out to be measurable, wonderful.</p>

            <p className="text-lg leading-relaxed mb-6">Every study we lean on is listed, with its limits, in <Link href="/how-it-works#sources" className="underline">our sources</Link>.</p>

          </motion.div>

          {/* Call to Action */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-16 text-center"
          >
            <div className="bg-warm-white p-8 rounded-lg">
              <h3 className="text-heading mb-4">Experience Collective Practice</h3>
              <p className="text-lg mb-6 text-deep-brown/80">
                Be among the first of us to pause together.
              </p>
              <Link
                href="/pledge"
                className="btn-primary mr-4"
              >
                Join the Global Network
              </Link>
              <Link
                href="/venues"
                className="btn-secondary"
              >
                Create a Practice Space
              </Link>
            </div>
          </motion.div>

          {/* Related Posts */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-16"
          >
            <h3 className="text-heading mb-8 text-center">Related Research</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <Link href="/blog/first-time-practitioner" className="block p-6 bg-warm-white rounded-lg hover:shadow-lg transition-shadow">
                <h4 className="font-semibold mb-2">“I never thought I could sit still”</h4>
                <p className="text-deep-brown/80">For anyone who suspects stillness belongs to other people.</p>
              </Link>
              <Link href="/blog/three-days-on-intensity" className="block p-6 bg-warm-white rounded-lg hover:shadow-lg transition-shadow">
                <h4 className="font-semibold mb-2">When Intensity Builds Capacity</h4>
                <p className="text-deep-brown/80">On choosing intensity with care, and an ending.</p>
              </Link>
            </div>
          </motion.div>

        </div>
        </article>
      </main>

      <Footer />
    </div>
  )
}
