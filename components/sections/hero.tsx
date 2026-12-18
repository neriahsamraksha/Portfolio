"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { ArrowDown, Mail, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ThreeScene } from "@/components/three-scene"
import { siteConfig } from "@/config/portfolio"

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.6,
      ease: "easeOut"
    }
  })
}

export function HeroSection() {
  const scrollToAbout = () => {
    const element = document.querySelector("#about")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02] dark:opacity-[0.05]">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="currentColor" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8 w-full py-20 lg:py-0">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left: Content */}
          <div className="space-y-8">
            <motion.div
              initial="hidden"
              animate="visible"
              className="space-y-6"
            >
              {/* Label */}
              <motion.p 
                custom={0}
                variants={fadeInUp}
                className="museum-label"
              >
                Cognitive Neuroscience Researcher
              </motion.p>

              {/* Name */}
              <motion.h1 
                custom={1}
                variants={fadeInUp}
                className="gallery-title"
              >
                <span className="font-light">Neriah</span>
                <br />
                <span className="font-medium text-primary">Samraksha</span>
              </motion.h1>

              {/* Intro */}
              <motion.p 
                custom={2}
                variants={fadeInUp}
                className="exhibition-text max-w-lg"
              >
                Hello, I'm Neriah Samraksha. I am a Cognitive Neuroscience researcher and Lead Computational Neuroscientist driven by a deep curiosity about the nature of consciousness, human intimacy, and the architecture of thought. My interdisciplinary approach bridges neuroscience, psychology, and computational modeling to explore how subjective experience arises from neural processes, and how we can scientifically approach concepts once thought ineffable.
              </motion.p>

              {/* CTAs */}
              <motion.div 
                custom={3}
                variants={fadeInUp}
                className="flex flex-wrap gap-4 pt-4"
              >
                <Button 
                  size="lg" 
                  className="gap-2"
                  onClick={() => window.open(`mailto:${siteConfig.email}`, '_blank')}
                >
                  <Mail className="size-4" />
                  Get in Touch
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  className="gap-2"
                  onClick={() => window.open(siteConfig.links.googleScholar, '_blank')}
                >
                  <ExternalLink className="size-4" />
                  Google Scholar
                </Button>
              </motion.div>
            </motion.div>
          </div>

          {/* Right: Three.js Scene */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative h-[400px] lg:h-[600px] overflow-hidden rounded-2xl"
          >            
            <div className="absolute inset-0">
              <ThreeScene />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.button
        onClick={scrollToAbout}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
        aria-label="Scroll to about section"
      >
        <span className="museum-label">Explore</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <ArrowDown className="size-5" />
        </motion.div>
      </motion.button>
    </section>
  )
}
