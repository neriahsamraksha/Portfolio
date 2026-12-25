"use client"

import * as React from "react"
import { motion, useInView } from "framer-motion"
import { Briefcase, MapPin, Calendar, GraduationCap, Presentation } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { experience, internships, workshops } from "@/config/portfolio"

type SimpleEntry = {
  title: string
  organisation: string
  period: string
  location?: string
  highlights: string[]
}

function EntryCard({ entry, icon: Icon }: { entry: SimpleEntry, icon: typeof Briefcase }) {
  return (
    <Card className="h-full border-border/50 bg-card/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300">
      <CardContent className="p-6 lg:p-8 space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div className="p-2 rounded-lg bg-primary/10">
            <Icon className="size-5 text-primary" />
          </div>
          <Badge variant="outline" className="text-xs shrink-0">
            {entry.period.split(' – ')[0]}
          </Badge>
        </div>

        <div className="space-y-2">
          <h3 className="font-serif text-xl font-medium text-foreground">
            {entry.title}
          </h3>
          <p className="text-sm font-medium text-muted-foreground">
            {entry.organisation}
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Calendar className="size-3" />
              {entry.period}
            </span>
            {entry.location && (
              <span className="flex items-center gap-1">
                <MapPin className="size-3" />
                {entry.location}
              </span>
            )}
          </div>
        </div>

        <ul className="space-y-2">
          {entry.highlights.map((highlight, i) => (
            <li
              key={i}
              className="text-sm text-muted-foreground pl-4 relative before:content-[''] before:absolute before:left-0 before:top-2 before:size-1.5 before:rounded-full before:bg-primary/50"
            >
              {highlight}
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 }
  }
}

export function ExperienceSection() {
  const ref = React.useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="experience" className="py-24 lg:py-32 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={staggerContainer}
          className="space-y-16"
        >
          {/* Section Header */}
          <motion.div variants={fadeInUp} className="space-y-4">
            <p className="museum-label">Professional Journey</p>
            <h2 className="font-serif text-4xl lg:text-5xl font-light text-foreground">
              Experience & Teaching
            </h2>
            <p className="exhibition-text max-w-2xl">
              A trajectory of computational modeling, research analysis, and academic mentorship 
              across diverse domains and institutions.
            </p>
          </motion.div>

          {/* Experience Timeline */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-1/2 hidden md:block" />

            <div className="space-y-8">
              {experience.map((exp, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className={`relative flex flex-col md:flex-row gap-8 ${
                    index % 2 === 0 ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-0 md:left-1/2 top-0 size-4 rounded-full bg-primary border-4 border-background md:-translate-x-1/2 hidden md:block" />

                  {/* Empty Space for alternating layout */}
                  <div className="hidden md:block md:w-1/2" />

                  {/* Card */}
                  <div className="md:w-1/2">
                    <Card className="border-border/50 bg-card/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300">
                      <CardContent className="p-6 lg:p-8 space-y-4">
                        <div className="flex items-start justify-between gap-4">
                          <div className="p-2 rounded-lg bg-primary/10">
                            <Briefcase className="size-5 text-primary" />
                          </div>
                          <Badge variant="outline" className="text-xs shrink-0">
                            {exp.period.split(' – ')[0]}
                          </Badge>
                        </div>

                        <div className="space-y-2">
                          <h3 className="font-serif text-xl font-medium text-foreground">
                            {exp.title}
                          </h3>
                          <p className="text-sm font-medium text-muted-foreground">
                            {exp.company}
                          </p>
                          <div className="flex items-center gap-4 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Calendar className="size-3" />
                              {exp.period}
                            </span>
                            <span className="flex items-center gap-1">
                              <MapPin className="size-3" />
                              {exp.location}
                            </span>
                          </div>
                        </div>

                        <ul className="space-y-2">
                          {exp.highlights.map((highlight, i) => (
                            <li
                              key={i}
                              className="text-sm text-muted-foreground pl-4 relative before:content-[''] before:absolute before:left-0 before:top-2 before:size-1.5 before:rounded-full before:bg-primary/50"
                            >
                              {highlight}
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Internships */}
          <div id="internships" className="space-y-8 scroll-mt-24">
            <motion.h3 variants={fadeInUp} className="font-serif text-3xl lg:text-4xl font-light text-foreground">
              Internships
            </motion.h3>
            <div className="grid md:grid-cols-2 gap-8">
              {internships.map((item, index) => (
                <motion.div key={index} variants={fadeInUp}>
                  <EntryCard
                    icon={GraduationCap}
                    entry={{
                      title: item.title,
                      organisation: item.company,
                      period: item.period,
                      location: item.location,
                      highlights: item.highlights
                    }}
                  />
                </motion.div>
              ))}
            </div>
          </div>

          {/* Workshops & Invited Teaching */}
          <div id="workshops" className="space-y-8 scroll-mt-24">
            <motion.h3 variants={fadeInUp} className="font-serif text-3xl lg:text-4xl font-light text-foreground">
              Workshops & Invited Teaching
            </motion.h3>
            <div className="grid md:grid-cols-2 gap-8">
              {workshops.map((item, index) => (
                <motion.div key={index} variants={fadeInUp} className="md:col-span-2">
                  <EntryCard
                    icon={Presentation}
                    entry={{
                      title: item.title,
                      organisation: item.venue,
                      period: item.date,
                      highlights: [item.description, ...item.highlights]
                    }}
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
