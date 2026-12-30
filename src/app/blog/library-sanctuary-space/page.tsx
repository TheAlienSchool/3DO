'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

export default function LibraryPracticeSpacePost() {
  return (
    <div className="min-h-screen bg-gradient-preparation">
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
            <h1 className="text-display mb-6">How a library could hold three days of quiet</h1>
            <p className="text-xl text-deep-brown/80 mb-4">A guide for librarians, neighbors and anyone with a public room</p>
            <div className="text-sm text-deep-brown/80">
              Three Days Off • August 2025, rewritten December 2026 • Practice Guidance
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
            <p className="text-xl leading-relaxed mb-8">Libraries already know how to hold quiet. They are free, they are warm, and everyone belongs there. That makes them natural homes for a shared pause.</p>

            <p className="text-lg leading-relaxed mb-6">This is an invitation to imagine it, and a list of small things that would make it real.</p>

            <h2 className="text-heading mt-12 mb-6">What a library already has</h2>

            <ul className="text-lg leading-relaxed mb-6 space-y-2">
              <li>• A shared understanding of quiet</li>
              <li>• Chairs made for staying a while</li>
              <li>• Natural light, and shelves that soften sound</li>
              <li>• Free entry, for people of every age and background</li>
            </ul>

            <h2 className="text-heading mt-12 mb-6">What we could add in an afternoon</h2>

            <ul className="text-lg leading-relaxed mb-6 space-y-2">
              <li>• One corner with a clear sign: a place to pause</li>
              <li>• A small lamp, and a plant or two</li>
              <li>• Cards with a single question to carry home</li>
              <li>• A slow breathing guide: four seconds in, six seconds out</li>
              <li>• A shelf of books on rest, art and care</li>
            </ul>

            <h2 className="text-heading mt-12 mb-6">Keeping it open to everyone</h2>

            <ul className="text-lg leading-relaxed mb-6 space-y-2">
              <li>• Use everyday words, with room for every faith and for none.</li>
              <li>• Keep the corner optional, beside the library’s usual life.</li>
              <li>• Leave space for wheelchairs, and offer seats with backs and arms.</li>
              <li>• Keep scents, sudden sounds and flashing light out of the room.</li>
              <li>• Show staff where to turn if a visitor is in distress.</li>
            </ul>

            <h2 className="text-heading mt-12 mb-6">How we would know it helped</h2>

            <p className="text-lg leading-relaxed mb-6">Ask. A box of blank cards by the door will tell us more than a visitor count. What felt good? What was missing? Would we come back?</p>

            <p className="text-lg leading-relaxed mb-6"><strong>About this note:</strong> the first version described a library and a librarian we are unable to confirm, so we turned it into a guide. If your library tries this, we would love to tell your story, with your permission.</p>

          </motion.div>

          {/* Call to Action */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-16 text-center"
          >
            <div className="bg-warm-white p-8 rounded-lg">
              <h3 className="text-heading mb-4">Create Practice in Your Community</h3>
              <p className="text-lg mb-6 text-deep-brown/80">
                Every community has spaces with preparation potential. Help bring practice space to your area.
              </p>
              <Link 
                href="/venues"
                className="btn-primary mr-4"
              >
                Offer a Practice Space
              </Link>
              <Link 
                href="/pledge"
                className="btn-secondary"
              >
                Join the Movement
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
            <h3 className="text-heading mb-8 text-center">Related Stories</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <Link href="/blog/creating-sanctuary-spaces" className="block p-6 bg-warm-white rounded-lg hover:shadow-lg transition-shadow">
                <h4 className="font-semibold mb-2">Creating Practice in Small Spaces</h4>
                <p className="text-deep-brown/80">Practical guidance for establishing preparation practice in any environment.</p>
              </Link>
              <Link href="/blog/collective-pause-research" className="block p-6 bg-warm-white rounded-lg hover:shadow-lg transition-shadow">
                <h4 className="font-semibold mb-2">What we know about pausing together</h4>
                <p className="text-deep-brown/80">Old practices, early research, and the questions still open.</p>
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


