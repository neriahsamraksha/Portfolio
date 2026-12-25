"use client"

import * as React from "react"
import { motion, useInView } from "framer-motion"
import { FlaskConical } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { researchProjects } from "@/config/portfolio"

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

const ownName = "Neriah Samraksha"

// Shows the author list with the site owner's name in bold, as on the CV.
function Authors({ authors }: { authors: string }) {
  const parts = authors.split(ownName)
  return (
    <>
      {parts.map((part, i) => (
        <React.Fragment key={i}>
          {part}
          {i < parts.length - 1 && (
            <strong className="font-semibold text-foreground">{ownName}</strong>
          )}
        </React.Fragment>
      ))}
    </>
  )
}

type ResearchProject = {
  title: string
  formerTitle?: string
  authors: string
  note?: string
  status: string
  description: string
}

export function ResearchSection() {
  const ref = React.useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const projects: ResearchProject[] = researchProjects

  return (
    <section id="research" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={staggerContainer}
          className="space-y-12"
        >
          {/* Section Header */}
          <motion.div variants={fadeInUp} className="space-y-4">
            <p className="museum-label">Research</p>
            <h2 className="font-serif text-4xl lg:text-5xl font-light text-foreground">
              Research Projects
            </h2>
          </motion.div>

          {/* Projects */}
          <div className="space-y-8">
            {projects.map((project, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <Card className="relative border-border/50 bg-card/50 backdrop-blur-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden">
                  <div className="absolute top-0 left-0 w-1 h-full bg-primary/60" />

                  <CardContent className="p-8 lg:p-10 space-y-4">
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-lg bg-primary/10 shrink-0">
                        <FlaskConical className="size-6 text-primary" />
                      </div>

                      <div className="space-y-2 min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-4">
                          <h3 className="flex-1 min-w-0 font-serif text-xl lg:text-2xl font-medium text-foreground leading-tight">
                            {project.title}
                          </h3>
                          <Badge variant="outline" className="text-xs shrink-0 mt-1">
                            {project.status}
                          </Badge>
                        </div>

                        {project.formerTitle && (
                          <p className="text-sm italic text-muted-foreground">
                            {project.formerTitle}
                          </p>
                        )}

                        <p className="text-sm italic text-muted-foreground">
                          Authors: <Authors authors={project.authors} />
                          {project.note && <> • {project.note}</>}
                        </p>
                      </div>
                    </div>

                    <p className="exhibition-text lg:pl-16">
                      {project.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
