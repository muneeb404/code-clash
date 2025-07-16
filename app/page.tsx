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
  Brain, 
  Target,
  ArrowRight,
  Play
} from 'lucide-react';
import Link from 'next/link';

const previousSeasons = [
  {
    season: 'Season 1',
    year: 'Fall 2023',
    projects: 45,
    highlight: 'Kicked off the first Code Clash with great response and participation.',
    image: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    season: 'Season 2',
    year: 'Spring 2024',
    projects: 78,
    highlight: 'Massive jump in creativity with cross-platform projects and new tech stacks.',
    image: 'https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    season: 'Season 3',
    year: 'Fall 2024',
    projects: 112,
    highlight: 'Record-breaking participation and energy throughout the event.',
    image: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
];

const features = [
  {
    icon: Code,
    title: 'Coding Excellence',
    description: 'Showcase your programming skills across multiple technologies'
  },
  {
    icon: Brain,
    title: 'Innovation',
    description: 'Create innovative solutions to real-world problems'
  },
  {
    icon: Users,
    title: 'Team Spirit',
    description: 'Collaborate with fellow developers and learn together'
  },
  {
    icon: Trophy,
    title: 'Recognition',
    description: 'Get recognized for your outstanding contributions'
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
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="space-y-2">
              <h1 className="text-5xl md:text-7xl font-bold">
                <span className="gradient-text">Code Clash</span>
              </h1>
              <h2 className="text-3xl md:text-4xl font-semibold text-blue-100">
                Season 4
              </h2>
            </div>
            
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
              The ultimate university coding competition where innovation meets excellence
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center text-blue-100">
              <div className="flex items-center space-x-2">
                <Calendar className="h-5 w-5" />
                <span>July 29, 2025 • 9:00 AM PKT</span>
              </div>
              <div className="hidden sm:block">•</div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-5 w-5" />
                <Link className='underline' href="https://maps.app.goo.gl/begznNZdm5Jkt6Hx9">Venue</Link>
              </div>
            </div>
            
            <CountdownTimer />
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <Link href="/projects">Explore Projects</Link>
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" className="border-blue-400 text-blue-100 hover:bg-blue-400/10">
                <Play className="mr-2 h-4 w-4" />
                <Link href="/gallery">Watch Highlights</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Join <span className="gradient-text">Code Clash</span>?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Experience the thrill of competitive programming and showcase your skills
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full border-border/50 hover:border-primary/50 transition-colors">
                  <CardContent className="p-6 text-center">
                    <feature.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                    <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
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
            Excited for the Competition?
            </h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Get ready to witness the biggest coding event of the semester Code Clash Season 4. Explore projects, connect with talent, and celebrate innovation!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button size="lg" className="bg-white text-blue-900 hover:bg-blue-50">
                <Link href="/projects">See Projects</Link>
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Link href="/about">
                <Button size="lg" variant="outline" className="border-blue-300 text-blue-100 hover:bg-blue-100/10">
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