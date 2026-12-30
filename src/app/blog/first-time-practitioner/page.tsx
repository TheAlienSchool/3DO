'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

export default function FirstTimePractitionerPost() {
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
            <h1 className="text-display mb-6">“I never thought I could sit still”</h1>
            <p className="text-xl text-deep-brown/80 mb-4">For anyone who suspects stillness belongs to other people</p>
            <div className="text-sm text-deep-brown/80">
              Three Days Off • August 2025, rewritten December 2026 • Field Notes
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
            <p className="text-xl leading-relaxed mb-8">Some of us hear “three days of rest” and feel our shoulders rise. This one is for us.</p>

            <p className="text-lg leading-relaxed mb-6">Life may have rewarded us for moving fast. Emergencies, deadlines, children, second jobs: speed kept things together. Sitting still can feel like dropping something. So let us begin there, with both feet on the floor and one slow breath.</p>

            <h2 className="text-heading mt-12 mb-6">Restlessness is a fine place to start</h2>

            <p className="text-lg leading-relaxed mb-6">When the phone goes quiet, the mind often gets louder. Lists appear. Old conversations return. This is what a busy mind sounds like once there is room to hear it. We can let it talk, and keep breathing.</p>

            <h2 className="text-heading mt-12 mb-6">One shape the days can take</h2>

            <ul className="text-lg leading-relaxed mb-6 space-y-2">
              <li>• <strong>Day one, Pause:</strong> we meet the noise. Setting one thing down is enough.</li>
              <li>• <strong>Day two, Breathe:</strong> we bargain with ourselves, get bored, and perhaps get curious.</li>
              <li>• <strong>Day three, Observe:</strong> we notice what stayed. Something small often matters most.</li>
            </ul>

            <p className="text-lg leading-relaxed mb-6">Each of us will find a different shape. Some days will feel ordinary, and ordinary counts.</p>

            <h2 className="text-heading mt-12 mb-6">Ways in, for people who move</h2>

            <ul className="text-lg leading-relaxed mb-6 space-y-2">
              <li>• Walk slowly to the end of the street and back.</li>
              <li>• Wash one bowl with full attention.</li>
              <li>• Breathe in for four seconds and out for six, three times.</li>
              <li>• Lie down for ten minutes with a hand on the belly.</li>
              <li>• Sit beside someone, quietly, on purpose.</li>
            </ul>

            <h2 className="text-heading mt-12 mb-6">When stillness feels hard in another way</h2>

            <p className="text-lg leading-relaxed mb-6">For some of us, quiet brings up pain or fear. Eyes can stay open. Movement is welcome. Stopping is always allowed. A trusted friend, a doctor or a counselor can be part of our three days too.</p>

            <p className="text-lg leading-relaxed mb-6"><strong>About this note:</strong> the first version told the story of a research study we are unable to support with records, so we rewrote it. When people share their own three days with us, and agree to have them printed, their words will live here.</p>

          </motion.div>

          {/* Call to Action */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-16 text-center"
          >
            <div className="bg-warm-white p-8 rounded-lg">
              <h3 className="text-heading mb-4">Ready to Discover Your Own Capacity?</h3>
              <p className="text-lg mb-6 text-deep-brown/80">
                Join us in discovering what becomes possible in three days of conscious pause.
              </p>
              <Link 
                href="/pledge"
                className="btn-primary mr-4"
              >
                Create Space for What's Already Here
              </Link>
              <Link 
                href="/preparing"
                className="btn-secondary"
              >
                Learn About Preparing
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
            <h3 className="text-heading mb-8 text-center">Related Field Notes</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <Link href="/blog/collective-pause-research" className="block p-6 bg-warm-white rounded-lg hover:shadow-lg transition-shadow">
                <h4 className="font-semibold mb-2">What we know about pausing together</h4>
                <p className="text-deep-brown/80">Old practices, early research, and the questions still open.</p>
              </Link>
              <Link href="/blog/creating-sanctuary-spaces" className="block p-6 bg-warm-white rounded-lg hover:shadow-lg transition-shadow">
                <h4 className="font-semibold mb-2">Creating Sanctuary in Small Spaces</h4>
                <p className="text-deep-brown/80">Practical guidance for establishing preparation practice in any environment.</p>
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


