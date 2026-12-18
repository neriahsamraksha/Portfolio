"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { GraduationCap, Award, BookOpen } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { education, dissertation } from "@/config/portfolio"

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 }
  }
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
}

export function AboutSection() {
  const ref = React.useRef(null)
  const isInView = useInView(ref, {
    once: true,
    margin: "-100px"
  })

  return (
    <section id="about" className="py-24 lg:py-32 bg-secondary/30">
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
            <p className="museum-label">Background</p>

            <h2 className="font-serif text-4xl lg:text-5xl font-light text-foreground">
              Education & Research
            </h2>

            <p className="exhibition-text max-w-2xl">
              A dedicated pursuit of understanding the human mind through rigorous academic training
              and interdisciplinary research across cognitive neuroscience, psychology, and computational methods.
            </p>
          </motion.div>

          {/* Education Cards */}
          <div className="grid lg:grid-cols-2 gap-8">
            {education.map((edu, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <Card className="h-full border-border/50 bg-card/50 backdrop-blur-sm hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-8 space-y-6">

                    {/* Icon + CGPA */}
                    <div className="flex items-start justify-between gap-4">
                      <div className="p-3 rounded-lg bg-primary/10">
                        <GraduationCap className="size-6 text-primary" />
                      </div>

                      <Badge variant="secondary" className="text-xs">
                        {edu.cgpa}
                      </Badge>
                    </div>

                    {/* Education Details */}
                    <div className="space-y-2">
                      <h3 className="font-serif text-xl font-medium text-foreground">
                        {edu.institution}
                      </h3>

                      <p className="text-sm text-muted-foreground">
                        {edu.degree}
                      </p>

                      {edu.subtitle && (
                        <p className="text-sm text-muted-foreground">
                          {edu.subtitle}
                        </p>
                      )}

                      <p className="text-xs text-muted-foreground">
                        {edu.period} | {edu.location}
                      </p>
                    </div>

                    {/* Achievements */}
                    {edu.achievements && (
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <Award className="size-4 text-accent" />

                          <span className="text-sm font-medium text-foreground">
                            Achievements
                          </span>
                        </div>

                        <ul className="space-y-1">
                          {edu.achievements.map((achievement, i) => (
                            <li
                              key={i}
                              className="text-sm text-muted-foreground pl-6 relative before:content-[''] before:absolute before:left-2 before:top-2 before:size-1.5 before:rounded-full before:bg-primary/50"
                            >
                              {achievement}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Key Coursework */}
                    {edu.coursework && (
                      <div className="space-y-2">
                        <span className="text-sm font-medium text-foreground">
                          Key Coursework
                        </span>

                        <div className="flex flex-wrap gap-1.5">
                          {edu.coursework.map((course, i) => (
                            <Badge
                              key={i}
                              variant="outline"
                              className="text-xs font-normal"
                            >
                              {course}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Electives */}
                    {edu.electives && (
                      <div className="space-y-2">
                        <span className="text-sm font-medium text-foreground">
                          Electives
                        </span>

                        <div className="flex flex-wrap gap-1.5">
                          {edu.electives.map((elective, i) => (
                            <Badge
                              key={i}
                              variant="outline"
                              className="text-xs font-normal"
                            >
                              {elective}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Activities */}
                    {edu.activities && (
                      <div className="space-y-2">
                        <span className="text-sm font-medium text-foreground">
                          Activities
                        </span>

                        <ul className="space-y-1">
                          {edu.activities.map((activity, i) => (
                            <li
                              key={i}
                              className="text-sm text-muted-foreground pl-6 relative before:content-[''] before:absolute before:left-2 before:top-2 before:size-1.5 before:rounded-full before:bg-primary/50"
                            >
                              {activity}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Dissertation */}
          <motion.div variants={fadeInUp}>
            <Card className="relative border-primary/20 bg-card/80 backdrop-blur-sm overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-primary" />

              <CardContent className="p-8 lg:p-10 space-y-6">

                {/* Dissertation Header */}
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-primary/10 shrink-0">
                    <BookOpen className="size-6 text-primary" />
                  </div>

                  <div className="space-y-1">
                    <p className="museum-label">
                      Master&apos;s Dissertation
                    </p>

                    <h3 className="font-serif text-xl lg:text-2xl font-medium text-foreground leading-tight">
                      {dissertation.title}
                    </h3>

                    <p className="text-sm text-muted-foreground">
                      Supervisor: {dissertation.supervisor} · {dissertation.period}
                    </p>
                  </div>
                </div>

                {/* Dissertation Highlights */}
                <ul className="space-y-3 lg:pl-16">
                  {dissertation.highlights.map((highlight, i) => (
                    <li
                      key={i}
                      className="exhibition-text pl-6 relative before:content-[''] before:absolute before:left-0 before:top-2.5 before:size-1.5 before:rounded-full before:bg-primary"
                    >
                      {highlight}
                    </li>
                  ))}
                </ul>

              </CardContent>
            </Card>
          </motion.div>

        </motion.div>
      </div>
    </section>
  )
}
