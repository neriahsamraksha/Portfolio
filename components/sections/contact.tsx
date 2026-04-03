"use client"

import * as React from "react"
import { motion, useInView } from "framer-motion"
import { Mail, Phone, MapPin, ExternalLink, FileText, Linkedin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { siteConfig } from "@/config/portfolio"

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 }
  }
}

export function ContactSection() {
  const ref = React.useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="contact" className="py-24 lg:py-32 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={staggerContainer}
          className="space-y-16"
        >
          {/* Section Header */}
          <motion.div variants={fadeInUp} className="space-y-4 text-center">
            <p className="museum-label">Get in Touch</p>
            <h2 className="font-serif text-4xl lg:text-5xl font-light text-foreground">
              Contact Info
            </h2>
            <p className="exhibition-text max-w-2xl mx-auto">
              Interested in collaboration, research opportunities, or academic positions? 
              I would be delighted to connect with you.
            </p>
          </motion.div>

          {/* Contact Cards */}
          <motion.div variants={fadeInUp} className="grid md:grid-cols-3 gap-6">
            {/* Email */}
            <Card className="border-border/50 bg-card/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300 group cursor-pointer"
              onClick={() => window.open(`mailto:${siteConfig.email}`, '_blank')}
            >
              <CardContent className="p-6 space-y-4 text-center">
                <div className="mx-auto p-4 rounded-full bg-primary/10 w-fit group-hover:bg-primary/20 transition-colors">
                  <Mail className="size-6 text-primary" />
                </div>
                <div className="space-y-1">
                  <p className="museum-label">Email</p>
                  <p className="text-sm text-foreground font-medium break-all">
                    {siteConfig.email}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Phone */}
            <Card className="border-border/50 bg-card/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300 group cursor-pointer"
              onClick={() => window.open(`tel:${siteConfig.phone}`, '_blank')}
            >
              <CardContent className="p-6 space-y-4 text-center">
                <div className="mx-auto p-4 rounded-full bg-accent/20 w-fit group-hover:bg-accent/30 transition-colors">
                  <Phone className="size-6 text-accent" />
                </div>
                <div className="space-y-1">
                  <p className="museum-label">Phone</p>
                  <p className="text-sm text-foreground font-medium">
                    {siteConfig.phone}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Location */}
            <Card className="border-border/50 bg-card/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300">
              <CardContent className="p-6 space-y-4 text-center">
                <div className="mx-auto p-4 rounded-full bg-muted w-fit">
                  <MapPin className="size-6 text-muted-foreground" />
                </div>
                <div className="space-y-1">
                  <p className="museum-label">Location</p>
                  <p className="text-sm text-foreground font-medium">
                    {siteConfig.location}
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Links */}
          <motion.div variants={fadeInUp} className="flex flex-wrap justify-center gap-4">
            <Button
              size="lg"
              className="gap-2"
              onClick={() => window.open(siteConfig.resumeUrl, '_blank')}
            >
              <FileText className="size-4" />
              Download Resume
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
            <Button
              variant="outline"
              size="lg"
              className="gap-2"
              onClick={() => window.open(siteConfig.links.linkedin, '_blank')}
            >
              <Linkedin className="size-4" />
              LinkedIn
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}