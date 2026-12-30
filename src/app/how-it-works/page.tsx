'use client'

import { Eye, Pause as PauseIcon , Circle } from 'lucide-react'
import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import Navigation from '@/components/Navigation'
import Sources from '@/components/Sources'
import Footer from '@/components/Footer'
import LanternWindow from '@/components/LanternWindow'

export default function HowItWorksPage() {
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
                  How Three Days Off{' '}<br />
                  actually works
                </h1>
                <p className="text-xl md:text-2xl font-light text-deep-brown/80 mb-12 max-w-4xl mx-auto leading-relaxed">
                  The science, research, and real-world application behind preparation practice—how intentional time builds capacity for what matters.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* The Science Foundation */}
        <section className="bg-warm-white">
          <div className="container-contemplative breathing-space">
            <div className="max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="text-center mb-16"
              >
                <h2 className="text-display mb-6 three-dots">The Research Foundation</h2>
                <p className="text-xl text-deep-brown/80 leading-relaxed">
                  Three Days Off builds on decades of neuroscience, workplace psychology, and health research.
                  The studies below looked at meditation, slow breathing, time off and shared rhythm. Three Days Off itself is new, and has yet to be studied. We share what is known, and where it ends.
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                  className="bg-warm-glow/20 p-8 rounded-lg border-l-4 border-ocean-teal"
                >
                  <h3 className="text-heading mb-4 ocean-teal">Mind</h3>
                  <p className="text-deep-brown/80 mb-4">
                    <strong>Anxiety:</strong> In a review of 47 randomised trials of meditation, the mindfulness programmes brought a small to moderate improvement in anxiety.
                  </p>
                  <p className="text-deep-brown/80">
                    <strong>Default Mode Network:</strong> When you step away from goal-directed thinking,
                    your brain's default mode network activates—a network linked with memory, self-reflection and imagining the future.
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                  className="bg-sage-green/10 p-8 rounded-lg"
                >
                  <h3 className="text-heading mb-4 text-sage-green">Body</h3>
                  <p className="text-deep-brown/80 mb-4">
                    <strong>Breath:</strong> Slow breathing raises heart rate variability, a sign of the body’s calming system at work. A review of 223 studies supports this.
                  </p>
                  <p className="text-deep-brown/80">
                    <strong>Stress:</strong> In a review of 45 randomised trials, meditation lowered markers of stress, including cortisol and blood pressure.
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  viewport={{ once: true }}
                  className="bg-warm-glow/20 p-8 rounded-lg border-l-4 border-ocean-teal"
                >
                  <h3 className="text-heading mb-4 ocean-teal">Creativity</h3>
                  <p className="text-deep-brown/80 mb-4">
                    <strong>Fresh ideas:</strong> A review of 117 studies found that setting a problem aside helps us solve it later. The effect is modest, and it is real.
                  </p>
                  <p className="text-deep-brown/80">
                    <strong>Time off:</strong> Designer Stefan Sagmeister closes the studio for a year in every seven, and traces the work that follows back to that time.
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  viewport={{ once: true }}
                  className="bg-sage-green/10 p-8 rounded-lg"
                >
                  <h3 className="text-heading mb-4 text-sage-green">Company</h3>
                  <p className="text-deep-brown/80 mb-4">
                    <strong>Together:</strong> In experiments, people who move in time with each other feel closer and cooperate more.
                  </p>
                  <p className="text-deep-brown/80">
                    <strong>Shared breath:</strong> In a small study of singers, heart rates rose and fell together as they breathed and sang in unison.
                  </p>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Sources */}
        <section id="sources" className="scroll-mt-24">
          <div className="container-contemplative breathing-space">
            <h2 className="text-display mb-4">Our sources</h2>
            <p className="text-xl text-deep-brown/80 mb-10">What was found, how far it reaches, and where to read it for ourselves.</p>
            <Sources />
          </div>
        </section>

        {/* The Framework */}
        <section className="bg-sage-green/5">
          <div className="container-contemplative breathing-space">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-display mb-6">The PAUSE • BREATHE • OBSERVE Framework</h2>
              <p className="text-xl text-deep-brown/80 max-w-3xl mx-auto">
                Three Days Off operates on a simple three-step process that anyone can adapt
                to their circumstances. This framework builds capacity through practical engagement
                with each element—adapt it to fit your life and what you're preparing for.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* PAUSE */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                viewport={{ once: true }}
                className="bg-warm-white p-8 rounded-lg text-center"
              >
                <div className="w-16 h-16 bg-sage-green rounded-full mx-auto mb-6 flex items-center justify-center">
                  <span className="text-warm-cream font-bold text-xl"><PauseIcon className="glyph" aria-hidden="true" /></span>
                </div>
                <h3 className="text-heading mb-4">PAUSE</h3>
                <p className="text-deep-brown/80 mb-6">
                  Intentionally interrupt the automatic flow of external input. It means choosing what receives our attention.
                </p>
                <div className="text-left">
                  <h4 className="font-semibold mb-2 text-sage-green">What This Looks Like:</h4>
                  <ul className="text-sm text-deep-brown/80 space-y-1">
                    <li>• Turning off notifications</li>
                    <li>• Choosing silence over music</li>
                    <li>• Sitting still instead of staying busy</li>
                    <li>• Creating buffer space between activities</li>
                    <li>• Practicing saying "later, with care"</li>
                  </ul>
                </div>
              </motion.div>

              {/* BREATHE */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
                className="bg-warm-white p-8 rounded-lg text-center"
              >
                <div className="w-16 h-16 bg-sage-green rounded-full mx-auto mb-6 flex items-center justify-center">
                  <Circle className="glyph" aria-hidden="true" />
                </div>
                <h3 className="text-heading mb-4">BREATHE</h3>
                <p className="text-deep-brown/80 mb-6">
                  Use conscious breathing to create a bridge between mind, body, and spirit. Your breath 
                  is the conversation between these three aspects of yourself.
                </p>
                <div className="text-left">
                  <h4 className="font-semibold mb-2 text-sage-green">What This Looks Like:</h4>
                  <ul className="text-sm text-deep-brown/80 space-y-1">
                    <li>• Notice your natural breath rhythm</li>
                    <li>• Extend exhales to activate calm</li>
                    <li>• Use breath as an anchor to present moment</li>
                    <li>• Breathe into areas of tension or emotion</li>
                    <li>• Let breath guide the pace of your day</li>
                  </ul>
                </div>
              </motion.div>

              {/* OBSERVE */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                viewport={{ once: true }}
                className="bg-warm-white p-8 rounded-lg text-center"
              >
                <div className="w-16 h-16 bg-sage-green rounded-full mx-auto mb-6 flex items-center justify-center">
                  <span className="text-warm-cream font-bold text-xl"><Eye className="glyph" aria-hidden="true" /></span>
                </div>
                <h3 className="text-heading mb-4">OBSERVE</h3>
                <p className="text-deep-brown/80 mb-6">
                  Practice witnessing your experience from three perspectives: mind (thoughts), 
                  body (sensations), and spirit (deeper knowing). Notice without needing to fix or change.
                </p>
                <div className="text-left">
                  <h4 className="font-semibold mb-2 text-sage-green">What This Looks Like:</h4>
                  <ul className="text-sm text-deep-brown/80 space-y-1">
                    <li>• Watch thoughts like clouds passing</li>
                    <li>• Feel sensations without judgment</li>
                    <li>• Notice what wants to emerge</li>
                    <li>• Observe patterns and preferences</li>
                    <li>• Trust what arises in the stillness</li>
                  </ul>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Cultural & Historical Context */}
        <section className="night-window">
          <LanternWindow />
          <div className="container-contemplative breathing-space">
            <div className="max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="text-center mb-16"
              >
                <h2 className="text-display mb-6">Historical Practices, Modern Research</h2>
                <p className="text-xl text-warm-cream/90 leading-relaxed">
                  Three Days Off draws from global preparation practices while grounding them in
                  contemporary research. Cultures worldwide have developed time-awareness practices—
                  and researchers are beginning to study some of them.
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                >
                  <h3 className="text-heading mb-4">Indigenous Traditions</h3>
                  <p className="text-warm-cream/80 mb-4">
                    <strong>Vision Quests:</strong> Native American traditions of solitary retreat for 
                    clarity and spiritual guidance belong to the nations that hold them. We learn from the respect they give to solitude.
                  </p>
                  <p className="text-warm-cream/80 mb-4">
                    <strong>African Rest Rituals:</strong> Diasporic traditions of "sitting with Spirit" 
                    and cyclical rest practices. As Tricia Hersey teaches, rest becomes resistance and restoration.
                  </p>
                  <p className="text-warm-cream/80">
                    <strong>Ubuntu Philosophy:</strong> "I am because we are"—individual preparation
                    strengthens community capacity. Your practice creates space for others to practice too.
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                >
                  <h3 className="text-heading mb-4">Contemplative Practices</h3>
                  <p className="text-warm-cream/80 mb-4">
                    <strong>Buddhist Retreats:</strong> Vipassana traditions use structured time-awareness
                    and observation as preparation for insight and clarity.
                  </p>
                  <p className="text-warm-cream/80 mb-4">
                    <strong>Yogic Practices:</strong> Pratyahara (sensory withdrawal) creates
                    space for integration and self-awareness development.
                  </p>
                  <p className="text-warm-cream/80">
                    <strong>Sabbath Traditions:</strong> Weekly practices of rest and reflection
                    across multiple cultures recognize rhythm as essential to human capacity.
                  </p>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                viewport={{ once: true }}
                className="bg-warm-cream/10 p-8 rounded-lg mt-12"
              >
                <h3 className="text-heading mb-4 text-center">Voices we learn from</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                  <div>
                    <h4 className="font-semibold mb-2">Audre Lorde</h4>
                    <p className="text-sm text-warm-cream/80">
                      "Caring for myself is not self-indulgence, it is self-preservation, 
                      and that is an act of political warfare."
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">adrienne maree brown</h4>
                    <p className="text-sm text-warm-cream/80">
                      Emergent strategy and pleasure activism emphasize rest, play, 
                      and somatic wisdom as liberation practices.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Dr. Mariel Buqué</h4>
                    <p className="text-sm text-warm-cream/80">
                      Radical healing through mindful pauses and ancestral connection, 
                      especially for BIPOC trauma recovery.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* The Transformation Process */}
        <section className="bg-warm-white">
          <div className="container-contemplative breathing-space">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-display mb-6 three-dots">What Actually Happens Day by Day</h2>
              <p className="text-xl text-deep-brown/80 max-w-3xl mx-auto">
                While everyone's experience unfolds uniquely, here is one shape the three days can take. Yours may look completely different.
              </p>
            </motion.div>

            <div className="max-w-4xl mx-auto space-y-8">
              {/* Day 1 */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="flex flex-col md:flex-row gap-8 items-center"
              >
                <div className="flex-shrink-0">
                  <div className="w-24 h-24 bg-sage-green rounded-full flex items-center justify-center">
                    <span className="text-warm-cream font-bold text-2xl">1</span>
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-heading mb-4">Day One: Nervous System Recalibration</h3>
                  <p className="text-deep-brown/80 mb-4">
                    Many people initially feel restless, anxious, or uncertain. This is your nervous system 
                    adjusting to the absence of constant stimulation. You might notice how much mental 
                    "noise" was running in the background.
                  </p>
                  <p className="text-sm text-sage-green font-medium">
                    Common experiences: Physical fidgeting, mental chatter, urges to check devices, 
                    awareness of habitual patterns
                  </p>
                </div>
              </motion.div>

              {/* Day 2 */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="flex flex-col md:flex-row-reverse gap-8 items-center"
              >
                <div className="flex-shrink-0">
                  <div className="w-24 h-24 bg-sage-green rounded-full flex items-center justify-center">
                    <span className="text-warm-cream font-bold text-2xl">2</span>
                  </div>
                </div>
                <div className="flex-1 md:text-right">
                  <h3 className="text-heading mb-4">Day Two: Deepening and Integration</h3>
                  <p className="text-deep-brown/80 mb-4">
                    The initial resistance usually softens. You begin to notice subtleties :: sounds, 
                    sensations, thoughts :: that were invisible when your attention was scattered. 
                    This is where the real conversation between mind, body, and spirit begins.
                  </p>
                  <p className="text-sm text-sage-green font-medium">
                    Common experiences: Increased sensory awareness, emotional surfacing, 
                    insights about life patterns, creative stirrings
                  </p>
                </div>
              </motion.div>

              {/* Day 3 */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="flex flex-col md:flex-row gap-8 items-center"
              >
                <div className="flex-shrink-0">
                  <div className="w-24 h-24 bg-sage-green rounded-full flex items-center justify-center">
                    <span className="text-warm-cream font-bold text-2xl">3</span>
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-heading mb-4">Day Three: Emergence and Clarity</h3>
                  <p className="text-deep-brown/80 mb-4">
                    Often the most profound day. With the nervous system settled and awareness expanded, 
                    new perspectives, solutions, or directions may emerge organically. You might feel 
                    clearer about decisions or discover insights about your life patterns.
                  </p>
                  <p className="text-sm text-sage-green font-medium">
                    Common experiences: Sudden clarity, creative breakthroughs, emotional release, 
                    sense of spaciousness, connection to larger purpose
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Why It Works for Everyone */}
        <section className="bg-sage-green/5">
          <div className="container-contemplative breathing-space">
            <div className="max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="text-center mb-12"
              >
                <h2 className="text-display mb-6">Why This Works for Everyone</h2>
                <p className="text-xl text-deep-brown/80">
                  Three Days Off builds on universal human biology and needs—rhythm, rest and breath
                  that transcend cultural differences, beliefs, or circumstances.
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.1 }}
                  viewport={{ once: true }}
                  className="bg-warm-white p-6 rounded-lg"
                >
                  <h3 className="text-heading mb-4 text-sage-green">Universal Biology</h3>
                  <p className="text-deep-brown/80">
                    Every human nervous system responds to rhythm, rest, and conscious breathing.
                    These are biological necessities that modern
                    life often overlooks. Three Days Off simply provides space for natural
                    restoration processes to function.
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  viewport={{ once: true }}
                  className="bg-warm-white p-6 rounded-lg"
                >
                  <h3 className="text-heading mb-4 text-sage-green">Innate Wisdom</h3>
                  <p className="text-deep-brown/80">
                    Every person already possesses the capacity for insight, self-regulation,
                    and wise decision-making. Three Days Off creates conditions where our existing wisdom can surface and be heard clearly.
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  viewport={{ once: true }}
                  className="bg-warm-white p-6 rounded-lg"
                >
                  <h3 className="text-heading mb-4 text-sage-green">Adaptable Structure</h3>
                  <p className="text-deep-brown/80">
                    The framework is simple enough to work in any circumstance yet sophisticated 
                    enough to accommodate diverse needs, schedules, and life situations. Whether 
                    you have hours or minutes, urban or rural settings, the core principles adapt.
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  viewport={{ once: true }}
                  className="bg-warm-white p-6 rounded-lg"
                >
                  <h3 className="text-heading mb-4 text-sage-green">Choice-Based Design</h3>
                  <p className="text-deep-brown/80">
                    Rather than prescribing specific actions, Three Days Off invites conscious 
                    choice about how you engage with stillness. This honors individual autonomy 
                    while providing supportive structure for exploration.
                  </p>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* The Ripple Effect */}
        <section className="bg-gradient-contemplative">
          <div className="container-contemplative breathing-space">
            <div className="max-w-3xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <h2 className="text-display mb-8">
                  Beyond Individual Benefits
                </h2>
                <p className="text-xl leading-relaxed mb-8 text-deep-brown/80">
                  As more of us prepare together, we hope to learn how much of this is shared.
                  Your individual practice contributes to a global demonstration that intentional
                  time-awareness creates capacity, for each of us and for our communities.
                </p>
                <div className="bg-warm-white/80 p-8 rounded-lg mb-8">
                  <h3 className="text-heading mb-4">Community Effects</h3>
                  <p className="text-deep-brown/80 leading-relaxed">
                    People who practice Three Days Off report shifts in how they show up—more present,
                    less reactive, clearer about priorities. Others notice. Your preparation creates
                    permission for others to prepare too. Your practice models what becomes possible
                    through intentional time-awareness.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-6 justify-center">
                  <Link 
                    href="/preparing" 
                    className="bg-sage-green text-warm-cream px-8 py-4 rounded-full font-medium tracking-wide hover:bg-deep-brown transition-all duration-300"
                  >
                    Prepare for Your Practice
                  </Link>
                  <Link 
                    href="/pledge" 
                    className="border-2 border-sage-green text-sage-green px-8 py-4 rounded-full font-medium tracking-wide hover:bg-sage-green hover:text-warm-cream transition-all duration-300"
                  >
                    Join the Global Practice
                  </Link>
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
