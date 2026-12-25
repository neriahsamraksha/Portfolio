"use client"

import * as React from "react"
import { motion, useInView } from "framer-motion"
import Autoplay from "embla-carousel-autoplay"
import { ExternalLink, FileText, Clock } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { publications, conferences } from "@/config/portfolio"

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

function PublicationCard({ pub, index }: { pub: typeof publications.published[0], index: number }) {
  const isFirstAuthor = pub.authors.startsWith("Neriah")
  
  return (
    <Card className="h-full border-border/50 bg-card/50 backdrop-blur-sm hover:shadow-lg transition-all duration-300 group">
      <CardContent className="p-6 space-y-4 h-full flex flex-col">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            {isFirstAuthor && (
              <Badge className="text-xs">First Author</Badge>
            )}
            {pub.ranking && (
              <Badge variant="outline" className="text-xs">
                {pub.ranking}
              </Badge>
            )}
            {pub.status === "Accepted" && (
              <Badge variant="secondary" className="text-xs">
                Accepted
              </Badge>
            )}
          </div>
          {pub.year && (
            <span className="text-xs text-muted-foreground shrink-0">{pub.year}</span>
          )}
        </div>

        <div className="flex-1 space-y-2">
          <h4 className="font-serif text-lg font-medium text-foreground leading-tight line-clamp-3 group-hover:text-primary transition-colors">
            {pub.title}
          </h4>
          <p className="text-sm text-muted-foreground line-clamp-2">
            {pub.authors}
          </p>
          <p className="text-sm text-muted-foreground/80 italic">
            {pub.journal}
          </p>
          {pub.status && pub.status !== "Accepted" && (
            <p className="text-xs italic text-muted-foreground">
              {pub.status}
            </p>
          )}
        </div>

        {pub.doi && (
          <Button
            variant="ghost"
            size="sm"
            className="w-fit gap-2 text-primary hover:text-primary"
            onClick={() => window.open(pub.doi, '_blank')}
          >
            <ExternalLink className="size-4" />
            View Publication
          </Button>
        )}
      </CardContent>
    </Card>
  )
}

function ConferenceCard({ conf }: { conf: typeof conferences[0] }) {
  const typeLabel =
    conf.type === "poster"
      ? "Poster"
      : conf.type === "co-presentation"
      ? "Co-Presentation"
      : "Paper"

  return (
    <Card className="h-full border-border/50 bg-card/50 backdrop-blur-sm hover:shadow-lg transition-all duration-300 group">
      <CardContent className="p-6 space-y-4">
        <div className="flex items-start justify-between gap-2">
          <Badge variant={conf.type === "poster" ? "secondary" : "default"} className="text-xs">
            {typeLabel}
          </Badge>
          <span className="text-xs text-muted-foreground">{conf.date}</span>
        </div>

        <div className="space-y-2">
          <h4 className="font-serif text-lg font-medium text-foreground leading-tight group-hover:text-primary transition-colors">
            {conf.paper}
          </h4>
          <p className="text-sm font-medium text-muted-foreground">
            {conf.name}
          </p>
          <p className="text-xs text-muted-foreground">
            {conf.venue}
          </p>
        </div>

        <p className="text-sm text-muted-foreground/80 line-clamp-3">
          {conf.description}
        </p>

        {conf.note && (
          <p className="text-xs italic text-muted-foreground">
            {conf.note}
          </p>
        )}

        {conf.link && (
          <Button
            variant="ghost"
            size="sm"
            className="w-fit gap-2 text-primary hover:text-primary"
            onClick={() => window.open(conf.link, '_blank')}
          >
            <ExternalLink className="size-4" />
            View on ResearchGate
          </Button>
        )}
      </CardContent>
    </Card>
  )
}

export function PublicationsSection() {
  const ref = React.useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const autoplayPlugin = React.useRef(
    Autoplay({ delay: 4000, stopOnInteraction: true, stopOnMouseEnter: true })
  )

  const presentedCount = conferences.filter((c) => c.type !== "accepted").length

  return (
    <section id="publications" className="py-24 lg:py-32">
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
            <p className="museum-label">Research Output</p>
            <h2 className="font-serif text-4xl lg:text-5xl font-light text-foreground">
              Publications & Presentations
            </h2>
            <p className="exhibition-text max-w-2xl">
              Peer-reviewed publications and conference presentations spanning cognitive neuroscience, 
              human-AI interaction, digital health, and educational policy.
            </p>
          </motion.div>

          {/* Publication Stats */}
          <motion.div variants={fadeInUp} className="flex flex-wrap gap-8">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <FileText className="size-5 text-primary" />
              </div>
              <div>
                <p className="font-serif text-2xl font-light">{publications.published.length}</p>
                <p className="museum-label">Published / Accepted</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-accent/20">
                <Clock className="size-5 text-accent" />
              </div>
              <div>
                <p className="font-serif text-2xl font-light">{publications.underReview.length}</p>
                <p className="museum-label">Under Review</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-secondary">
                <FileText className="size-5 text-muted-foreground" />
              </div>
              <div>
                <p className="font-serif text-2xl font-light">{publications.inPreparation.length}</p>
                <p className="museum-label">In Preparation</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-muted">
                <FileText className="size-5 text-muted-foreground" />
              </div>
              <div>
                <p className="font-serif text-2xl font-light">{presentedCount}</p>
                <p className="museum-label">Conference Presentations</p>
              </div>
            </div>
          </motion.div>

          {/* Tabs */}
          <motion.div variants={fadeInUp}>
            <Tabs defaultValue="published" className="space-y-8">
              <TabsList className="bg-secondary/50 flex-wrap h-auto">
                <TabsTrigger value="published">Published & Accepted</TabsTrigger>
                <TabsTrigger value="review">Under Review</TabsTrigger>
                <TabsTrigger value="preparation">In Preparation</TabsTrigger>
                <TabsTrigger value="conferences">Conferences</TabsTrigger>
              </TabsList>

              <TabsContent value="published" className="space-y-6">
                <Carousel
                  opts={{
                    align: "start",
                    loop: true,
                  }}
                  plugins={[autoplayPlugin.current]}
                  className="w-full"
                >
                  <CarouselContent className="-ml-4">
                    {publications.published.map((pub, index) => (
                      <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/3">
                        <PublicationCard pub={pub} index={index} />
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <div className="flex items-center justify-center gap-2 mt-6">
                    <CarouselPrevious className="relative inset-0 translate-y-0" />
                    <CarouselNext className="relative inset-0 translate-y-0" />
                  </div>
                </Carousel>
              </TabsContent>

              <TabsContent value="review" className="space-y-6">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {publications.underReview.map((pub, index) => (
                    <Card key={index} className="border-border/50 bg-card/50 backdrop-blur-sm">
                      <CardContent className="p-6 space-y-4">
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="text-xs">
                            Under Review
                          </Badge>
                          {pub.ranking && (
                            <Badge variant="secondary" className="text-xs">
                              {pub.ranking}
                            </Badge>
                          )}
                        </div>
                        <h4 className="font-serif text-lg font-medium text-foreground leading-tight">
                          {pub.title}
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          {pub.authors}
                        </p>
                        <p className="text-sm text-muted-foreground/80 italic">
                          {pub.journal}
                        </p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="preparation" className="space-y-6">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {publications.inPreparation.map((pub, index) => (
                    <Card key={index} className="border-border/50 bg-card/50 backdrop-blur-sm">
                      <CardContent className="p-6 space-y-4">
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="text-xs">
                            In Preparation
                          </Badge>
                        </div>
                        <h4 className="font-serif text-lg font-medium text-foreground leading-tight">
                          {pub.title}
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          {pub.authors}
                        </p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="conferences" className="space-y-6">
                <Carousel
                  opts={{
                    align: "start",
                    loop: true,
                  }}
                  plugins={[autoplayPlugin.current]}
                  className="w-full"
                >
                  <CarouselContent className="-ml-4">
                    {conferences.map((conf, index) => (
                      <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/3">
                        <ConferenceCard conf={conf} />
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <div className="flex items-center justify-center gap-2 mt-6">
                    <CarouselPrevious className="relative inset-0 translate-y-0" />
                    <CarouselNext className="relative inset-0 translate-y-0" />
                  </div>
                </Carousel>
              </TabsContent>
            </Tabs>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
