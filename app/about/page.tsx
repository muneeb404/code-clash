"use client"

import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Target, 
  Eye, 
  Heart, 
  Users, 
  Code, 
  Trophy,
  Calendar,
  TrendingUp,
  Lightbulb,
  Cpu
} from 'lucide-react';
import { ParticleBackground } from '@/components/particle-background';

// const timeline = [
//   {
//     year: '2022',
//     season: 'Season 1',
//     projects: 45,
//     participants: 120,
//     highlight: 'Inaugural season with focus on web development',
//     achievements: ['First Code Clash launch', 'Partnership with tech companies', 'Student mentorship program']
//   },
//   {
//     year: '2023',
//     season: 'Season 2',
//     projects: 78,
//     participants: 200,
//     highlight: 'Introduction of AI/ML and mobile app categories',
//     achievements: ['AI/ML category added', 'Industry expert judging panel', 'Increased prize pool']
//   },
//   {
//     year: '2024',
//     season: 'Season 3',
//     projects: 112,
//     participants: 300,
//     highlight: 'Record-breaking participation with international recognition',
//     achievements: ['International participation', 'Live streaming event', 'Alumni network expansion']
//   },
//   {
//     year: '2025',
//     season: 'Season 4',
//     projects: 'TBD',
//     participants: 'Expected 400+',
//     highlight: 'Biggest season yet with enhanced virtual participation',
//     achievements: ['Hybrid event format', 'Enhanced virtual experience', 'New partnership opportunities']
//   }
// ];

const timeline = [
  {
    year: 'Fall 2023',
    season: 'Season 1',
    projects: 45,
    participants: 120,
    highlight: 'The official launch of Code Clash – a humble start with great energy.',
    achievements: [
      'First ever Code Clash successfully held',
      'Focused on web development projects',
      'Strong student engagement and feedback'
    ]
  },
  {
    year: 'Spring 2024',
    season: 'Season 2',
    projects: 78,
    participants: '240+',
    highlight: 'A mind-blowing season that set new benchmarks for creativity and collaboration.',
    achievements: [
      'Record-breaking project quality and diversity',
      'Incredible student response and participation',
      'Guest talks and workshops elevated the experience'
    ]
  },
  {
    year: 'Fall 2024',
    season: 'Season 3',
    projects: 112,
    participants: '300+',
    highlight: 'A solid continuation with more participants and better structure.',
    achievements: [
      'Highly organized with smooth execution',
      'Expanded project categories including mobile apps',
      'Great support from organizing team and faculty'
    ]
  },
  {
    year: 'Spring 2025',
    season: 'Season 4',
    projects: 213,
    participants: '400+',
    highlight: 'The most anticipated season – guaranteed to be the best one yet.',
    achievements: [
      'Improved event format and user experience',
      'More outreach across departments',
      'High energy, bigger team, and solid execution'
    ]
  }
];


const stats = [
  { icon: Users, label: 'Total Participants', value: '400+' },
  { icon: Code, label: 'Projects Submitted', value: '210+' },
  { icon: Cpu, label: 'Tech Stacks', value: '15+' },
  { icon: TrendingUp, label: 'Growth Rate', value: '150%' }
];

export default function About() {
  return (
    <div className="py-20 pt-2">
      <ParticleBackground/>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-blue-900/30 to-blue-800/10 text-white">
        <div className="absolute inset-0 tech-grid opacity-20" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center space-y-6"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              About <span className="gradient-text">Code Clash</span>
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
              Empowering the next generation of developers through competitive programming and innovation
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission, Vision, Goals */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Card className="h-full border-border/50 hover:border-primary/50 transition-colors">
                <CardContent className="p-8 text-center">
                  <Target className="h-12 w-12 text-primary mx-auto mb-6" />
                  <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                  <p className="text-muted-foreground">
                    To provide a platform for students to showcase their coding skills, foster innovation, 
                    and build a strong community of developers who can solve real-world problems through technology.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Card className="h-full border-border/50 hover:border-primary/50 transition-colors">
                <CardContent className="p-8 text-center">
                  <Eye className="h-12 w-12 text-primary mx-auto mb-6" />
                  <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
                  <p className="text-muted-foreground">
                    To become the premier coding competition in the region, inspiring creativity and excellence 
                    in software development while bridging the gap between academia and industry.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card className="h-full border-border/50 hover:border-primary/50 transition-colors">
                <CardContent className="p-8 text-center">
                  <Heart className="h-12 w-12 text-primary mx-auto mb-6" />
                  <h3 className="text-2xl font-bold mb-4">Our Goals</h3>
                  <p className="text-muted-foreground">
                    To encourage collaborative learning, promote open-source contributions, and create 
                    opportunities for students to connect with industry professionals and fellow developers.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-20 bg-card/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Code Clash <span className="gradient-text">Impact</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Numbers that showcase our growing community and success
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="bg-primary/10 rounded-full p-6 w-24 h-24 mx-auto mb-4 flex items-center justify-center">
                  <stat.icon className="h-8 w-8 text-primary" />
                </div>
                <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-background overflow-x-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 overflow-x-hidden">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Our <span className="gradient-text">Journey</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              From a small competition to a major tech event - here's our story
            </p>
          </motion.div>

          <div className="relative flex flex-col gap-16">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-primary to-primary/20 hidden lg:block" />

            {timeline.map((item, index) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative flex items-center lg:mb-16 ${
                  index % 2 === 0 ? 'lg:justify-start' : 'lg:justify-end'
                } flex-col lg:flex-row`}
              >
                <div className={`w-full max-w-md ${index % 2 === 0 ? 'lg:pr-8' : 'lg:pl-8'}`}>
                  <Card className="border-border/50 hover:border-primary/50 transition-colors">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-bold">{item.season}</h3>
                          <p className="text-sm text-muted-foreground">{item.year}</p>
                        </div>
                        <Calendar className="h-5 w-5 text-primary" />
                      </div>
                      
                      <div className="space-y-3">
                        <div className="flex flex-wrap gap-2">
                          <Badge variant="secondary">{item.projects} Projects</Badge>
                          <Badge variant="outline">{item.participants} Participants</Badge>
                        </div>
                        
                        <p className="text-sm text-muted-foreground mb-4">{item.highlight}</p>
                        
                        <div className="space-y-2">
                          <h4 className="text-sm font-semibold flex items-center">
                            <Lightbulb className="h-4 w-4 mr-2 text-primary" />
                            Key Achievements
                          </h4>
                          <ul className="text-sm text-muted-foreground space-y-1">
                            {item.achievements.map((achievement, i) => (
                              <li key={i} className="flex items-start">
                                <span className="text-primary mr-2">•</span>
                                {achievement}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Timeline dot */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-background shadow-lg hidden lg:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-blue-900/30 to-blue-800/10 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h2 className="text-3xl md:text-4xl font-bold">
              Be Part of Our Story
            </h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Join Code Clash Season 4 and become part of the largest coding competition in the region. 
              Your innovation could be the next success story!
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}