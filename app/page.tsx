"use client"

import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { CountdownTimer } from '@/components/countdown-timer';
import { ParticleBackground } from '@/components/particle-background';
import { 
  Code, 
  Calendar, 
  MapPin, 
  Users, 
  Trophy, 
  Rocket, 
  Award,
  Star,
  Brain, 
  Target,
  ArrowRight,
  Play
} from 'lucide-react';
import Link from 'next/link';
import { SkillsAnimation } from '@/components/SkillsAnimation';

const features = [
  {
    icon: Trophy,
    title: "Competitive Excellence",
    description: "Challenge yourself against the best programmers from universities nationwide",
    color: "#f59e0b",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description: "Work with talented peers and build lasting professional relationships",
    color: "#10b981",
  },
  {
    icon: Code,
    title: "Real-world Problems",
    description: "Solve industry-relevant challenges that mirror actual development scenarios",
    color: "#3b82f6",
  },
  {
    icon: Award,
    title: "Certificates & Honor",
    description: "Celebrate participation with official certificates and appreciation ceremony",
    color: "#8b5cf6",
  },
]

const previousSeasons = [
  {
    season: 'Season 1',
    year: 'Fall 2023',
    projects: 45,
    highlight: 'Kicked off the first Code Clash with great response and participation.',
    image: '/CC-Season1/1.JPG'
  },
  {
    season: 'Season 2',
    year: 'Spring 2024',
    projects: 78,
    highlight: 'Massive jump in creativity with cross-platform projects and new tech stacks.',
    image: '/CC-Season2/35.JPG'
  },
  {
    season: 'Season 3',
    year: 'Fall 2024',
    projects: 112,
    highlight: 'Record-breaking participation and energy throughout the event.',
    image: '/CC-Season3/68.jpg'
  },
];

export default function Home() {
  return (
    <div className="relative">
      <ParticleBackground />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 gradient-bg opacity-10" />
        <div className="absolute inset-0 tech-grid opacity-20" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-screen lg:min-h-0">
            {/* Left Column - Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6 text-center lg:text-left order-2 lg:order-1"
            >
              <div className="space-y-2">
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold">
                  <span className="gradient-text">Code Clash</span>
                </h1>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-blue-100">Season 4</h2>
              </div>

              <p className="text-lg sm:text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto lg:mx-0">
                The ultimate university coding competition where innovation meets excellence
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center text-blue-100">
                <div className="flex items-center space-x-2">
                  <Calendar className="h-5 w-5" />
                  <span className="text-sm sm:text-base">July 29, 2025 • 9:00 AM PKT</span>
                </div>
                <div className="hidden sm:block">•</div>
                <div className="flex items-center space-x-2">
                  <MapPin className="h-5 w-5" />
                  <Link className="underline text-sm sm:text-base" href="https://maps.app.goo.gl/begznNZdm5Jkt6Hx9">
                    Venue
                  </Link>
                </div>
              </div>

              {/* <CountdownTimer /> */}

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-8">
                <Link href="/projects">
                  <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground w-full sm:w-auto">
                    Explore Projects
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>

                <Link href="/gallery">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-blue-400 text-blue-100 hover:bg-blue-400/10 bg-transparent w-full sm:w-auto"
                    >
                    <Play className="mr-2 h-4 w-4" />
                    Watch Highlights
                  </Button>
                </Link>
              </div>
            </motion.div>

            {/* Right Column - Skills Animation */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex justify-center lg:justify-end order-1 lg:order-2"
            >
              <div className="hidden lg:block scale-75 sm:scale-90 lg:scale-100 flex-1 w-full max-w-[400px] sm:max-w-[500px] md:max-w-[550px] aspect-square">
                <SkillsAnimation />
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Features Section - Bento Grid Design */}
      <section className="py-20 bg-background relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-purple-500/5" />
          <div
            className="w-full h-full opacity-10"
            style={{
              backgroundImage: `
                linear-gradient(45deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px),
                linear-gradient(-45deg, rgba(147, 51, 234, 0.1) 1px, transparent 1px)
              `,
              backgroundSize: "30px 30px",
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Why Join <span className="gradient-text">Code Clash</span>?
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Experience the thrill of competitive programming and showcase your skills
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group"
              >
                <Card 
                className={`h-full bg-gradient-to-br from-card/90 to-background/50 backdrop-blur-sm border border-border/50 hover:border-primary/30 transition-all duration-300 overflow-hidden relative`}
                style={{
                  // Set initial border color
                  borderColor: feature.color + "30",
                }}>
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                    style={{ backgroundColor: feature.color }}
                  />
                  <CardContent className="p-6 relative z-10">
                    <div className="text-center space-y-4">
                      <motion.div
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        transition={{ duration: 0.3 }}
                        className="inline-flex items-center justify-center w-16 h-16 rounded-2xl"
                        style={{ backgroundColor: feature.color + "20" }}
                      >
                        <feature.icon className="h-8 w-8" style={{ color: feature.color }} />
                      </motion.div>
                      <h3 className="text-xl font-bold">{feature.title}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Previous Seasons */}
      <section className="py-20 bg-card/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Previous <span className="gradient-text">Seasons</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Journey through our successful seasons and growing community
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {previousSeasons.map((season, index) => (
              <motion.div
                key={season.season}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="overflow-hidden group hover:shadow-lg transition-shadow">
                  <div className="aspect-video relative overflow-hidden">
                    <img
                      src={season.image}
                      alt={season.season}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-4 left-4 text-white">
                      <h3 className="text-xl font-bold">{season.season}</h3>
                      <p className="text-sm opacity-90">{season.year}</p>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4 mb-3">
                      <div className="flex items-center space-x-2">
                        <Rocket className="h-4 w-4 text-primary" />
                        <span className="text-sm font-medium">{season.projects} Projects</span>
                      </div>
                    </div>
                    <p className="text-muted-foreground">{season.highlight}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-900/30 to-blue-800/10 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h2 className="text-3xl md:text-4xl font-bold">
            Excited for the Tech Showcase?
            </h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Join us at Code Clash Season 4 to explore innovative student projects and celebrate tech creativity!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link href="/projects">
                <Button size="lg" className="bg-white text-blue-900 hover:bg-blue-50">
                  See Projects
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/about">
                <Button size="lg" variant="outline" className="max-sm:w-full border-blue-300 text-blue-100 hover:bg-blue-100/10">
                  Learn More
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}