"use client"

import * as React from "react"
import { motion, useInView } from "framer-motion"
import { Wrench, Languages } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { skills } from "@/config/portfolio"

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

export function SkillsSection() {
  const ref = React.useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="skills" className="py-24 lg:py-32">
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
            <p className="museum-label">Skills</p>
            <h2 className="font-serif text-4xl lg:text-5xl font-light text-foreground">
              Skills & Languages
            </h2>
          </motion.div>

          {/* Skill Categories */}
          <div className="grid md:grid-cols-2 gap-6">
            {skills.technical.map((skill, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <Card className="h-full border-border/50 bg-card/50 backdrop-blur-sm hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-6 lg:p-8 space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-primary/10 shrink-0">
                        <Wrench className="size-5 text-primary" />
                      </div>
                      <h3 className="font-serif text-xl font-medium text-foreground">
                        {skill.category}
                      </h3>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {skill.items}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}

            {/* Languages */}
            <motion.div variants={fadeInUp}>
              <Card className="h-full border-border/50 bg-card/50 backdrop-blur-sm hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6 lg:p-8 space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-accent/20 shrink-0">
                      <Languages className="size-5 text-accent" />
                    </div>
                    <h3 className="font-serif text-xl font-medium text-foreground">
                      Languages
                    </h3>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {skills.languages}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
