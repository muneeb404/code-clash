"use client"

import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Github, Linkedin, Mail, Users, Heart, Code, Phone } from 'lucide-react';
import { ParticleBackground } from '@/components/particle-background';
import Fardeen from "../../public/CC-Team/Fardeen.jpg"
import Image from 'next/image';

const teamMembers = [
  
  {
    id: 1,
    name: 'M. Zia Shaukat',
    role: 'Campus Head',
    bio: 'Event management expert with experience in organizing large-scale tech conferences.',
    image: "/CC-Team/ZiaShaukat.jpg",
    // phone: '+923044756144',
    // linkedin: 'https://www.linkedin.com/in/syed-moin-hassan-shah-a5a10a306',
    email: 'm.ziashaukat@yahoo.com',
    skills: ['Event Planning', 'Project Management', 'Communication']
  },

  {
    id: 1,
    name: 'Syed Moin Shah',
    role: 'HOD Computer Science',
    bio: 'Event management expert with experience in organizing large-scale tech conferences.',
    image: "/CC-Team/Moin.jpg",
    phone: '+923044756144',
    linkedin: 'https://www.linkedin.com/in/syed-moin-hassan-shah-a5a10a306',
    email: 'moinhassan3@gmail.com',
    skills: ['Event Planning', 'Project Management', 'Communication']
  },

  {
    id: 1,
    name: 'Miss Tallat Fatima',
    role: 'Head Organizer',
    bio: 'Event management expert with experience in organizing large-scale tech conferences.',
    image: "/CC-Team/Tallat.jpg",
    // phone: '+923367408010',
    email: 'tallatfatima786@gmail.com',
    skills: ['Event Planning', 'Project Management', 'Communication']
  },

  {
    id: 1,
    name: 'Miss Aqsa Liaqat',
    role: 'Head Organizer',
    bio: 'Event management expert with experience in organizing large-scale tech conferences.',
    image: "/CC-Team/Aqsa.jpg",
    // phone: '+923440364153',
    email: 'aqsa03153@gmail.com',
    skills: ['Event Planning', 'Project Management', 'Communication']
  },

  
  {
    id: 1,
    name: 'Ahmad Abdullah',
    role: 'Head Organizer',
    bio: 'Event management expert with experience in organizing large-scale tech conferences.',
    image: "/CC-Team/AhmadAbdullah.jpg",
    // phone: '+923367408010',
    // email: 'tallatfatima786@gmail.com',
    skills: ['Event Planning', 'Project Management', 'Communication']
  },

  {
    id: 1,
    name: 'Usman Azam',
    role: 'Organizer',
    bio: 'Event management expert with experience in organizing large-scale tech conferences.',
    image: "/CC-Team/Usman.jpg",
    phone: '+923475166191',
    email: 'uazam1105@gmail.com',
    skills: ['Event Planning', 'Project Management', 'Communication']
  },

  {
    id: 1,
    name: 'Rimsha Arshad',
    role: 'Organizer',
    bio: 'Event management expert with experience in organizing large-scale tech conferences.',
    image: "/CC-Team/Rimsha.jpg",
    // phone: '+923475166191',
    email: 'rimarshad1@gmail.com',
    skills: ['Event Planning', 'Project Management', 'Communication']
  },

  {
    id: 1,
    name: 'M. Mohsin Siddiqui',
    role: 'Organizer',
    bio: 'Event management expert with experience in organizing large-scale tech conferences.',
    image: "/CC-Team/Mohsin.jpg",
    linkedin: 'https://www.linkedin.com/in/mohsinnsiddiqui26/',
    phone: '+923224179264',
    email: 'mohsinsiddiqui2690@gmail.com',
    skills: ['Event Planning', 'Project Management', 'Communication']
  },

  {
    id: 1,
    name: 'M. Fardeen Hashmi',
    role: 'Organizer',
    bio: 'Event management expert with experience in organizing large-scale tech conferences.',
    image: "/CC-Team/Fardeen.jpg",
    // github: 'https://github.com',
    // linkedin: 'https://linkedin.com',
    phone: '+923249005300',
    email: 'mohammadfardeenhashmi@gmail.com',
    skills: ['Event Planning', 'Project Management', 'Communication']
  },

  {
    id: 1,
    name: 'M. Muaz Nazir',
    role: 'Organizer',
    bio: 'Event management expert with experience in organizing large-scale tech conferences.',
    image: "/CC-Team/Muaz.jpg",
    // github: 'https://github.com',
    // linkedin: 'https://linkedin.com',
    phone: '+923014786322',
    email: 'muaznazir1150@gmail.com',
    skills: ['Event Planning', 'Project Management', 'Communication']
  },

  {
    id: 1,
    name: 'M. Mansoor Alam',
    role: 'Organizer',
    bio: 'Event management expert with experience in organizing large-scale tech conferences.',
    image: "/CC-Team/Mansoor.jpg",
    // github: 'https://github.com',
    // linkedin: 'https://linkedin.com',
    phone: '+923265958238',
    email: 'alampatosh@gmail.com',
    skills: ['Event Planning', 'Project Management', 'Communication']
  },

  {
    id: 1,
    name: 'Ayaan Ali',
    role: 'Organizer',
    bio: 'Event management expert with experience in organizing large-scale tech conferences.',
    image: "/CC-Team/Ayan.jpg",
    phone: '+923091400121',
    email: 'ayaan.ali.07612@gmail.com',
    skills: ['Event Planning', 'Project Management', 'Communication']
  },

  {
    id: 1,
    name: 'M. Faizan Khan',
    role: 'Organizer',
    bio: 'Event management expert with experience in organizing large-scale tech conferences.',
    image: "/CC-Team/Faizan.jpg",
    // linkedin: 'https://www.linkedin.com/in/rohanyousuf/',
    phone: '+923298833918',
    email: 'xkhan0012@gmail.com',
    skills: ['Event Planning', 'Project Management', 'Communication']
  },

  {
    id: 1,
    name: 'Muneeb Ahmad',
    role: 'Organizer',
    bio: 'Event management expert with experience in organizing large-scale tech conferences.',
    image: "/CC-Team/MuneebAhmad.jpg",
    github: 'https://github.com/muneeb404',
    linkedin: 'https://www.linkedin.com/in/muneeb404/',
    phone: '+923077043550',
    email: 'muneeb404.dev@gmail.com',
    skills: ['Event Planning', 'Project Management', 'Communication']
  },

  {
    id: 1,
    name: 'Rohan Yousuf',
    role: 'Organizer',
    bio: 'Event management expert with experience in organizing large-scale tech conferences.',
    image: "/CC-Team/Rohan.jpg",
    linkedin: 'https://www.linkedin.com/in/rohanyousuf/',
    phone: '+923090161351',
    email: 'rouhanyousuf31@gmail.com',
    skills: ['Event Planning', 'Project Management', 'Communication']
  },

  {
    id: 1,
    name: 'Zeeshan Qadir',
    role: 'Organizer',
    bio: 'Event management expert with experience in organizing large-scale tech conferences.',
    image: "/CC-Team/Zeeshan.jpg",
    linkedin: 'https://www.linkedin.com/in/zeeshan-qadir/',
    phone: '+923090161351',
    email: 'zeeshanqadir278@gmail.com',
    skills: ['Event Planning', 'Project Management', 'Communication']
  },

];

export default function Team() {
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
            <div className="flex items-center justify-center space-x-4 mb-6">
              {/* <Users className="h-12 w-12 text-blue-400" /> */}
              <h1 className="text-4xl md:text-5xl font-bold">
                Meet Our <span className="gradient-text">Team</span>
              </h1>
            </div>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
              The passionate organizers behind Code Clash Season 4 - dedicated to creating an amazing experience for all participants
            </p>
          </motion.div>
        </div>
      </section>

      {/* Team Stats */}
      {/* <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-2"
            >
              <div className="text-4xl font-bold text-primary">14</div>
              <div className="text-muted-foreground">Team Members</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-2"
            >
              <div className="text-4xl font-bold text-primary">4</div>
              <div className="text-muted-foreground">Years Experience</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-2"
            >
              <div className="text-4xl font-bold text-primary">600+</div>
              <div className="text-muted-foreground">Students Impacted</div>
            </motion.div>
          </div>
        </div>
      </section> */}

      {/* Team Members Grid */}
      <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="h-full group hover:shadow-lg transition-shadow border-border/50 hover:border-primary/50 rounded-3xl overflow-hidden bg-white/10 relative">
                <div className="relative overflow-hidden">
                  <div className="aspect-square overflow-hidden rounded-3xl m-4 mb-0">
                    <Image
                      src={member.image}
                      alt={member.name}
                      width={100}
                      height={100}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 rounded-3xl"
                      priority
                    />
                  </div>
                  <div className="absolute inset-4 inset-b-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl" />
                  <div className="absolute bottom-8 left-8 right-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="flex justify-center space-x-2">
                      {member.github && (
                        <a href={member.github} target="_blank" rel="noopener noreferrer">
                          <Button size="sm" variant="secondary" className="h-8 w-8 p-0 rounded-full bg-white/95 hover:bg-white shadow-md">
                            <Github className="h-4 w-4 text-primary" />
                          </Button>
                        </a>
                      )}
                      {member.linkedin && (
                        <a href={member.linkedin} target="_blank" rel="noopener noreferrer">
                          <Button size="sm" variant="secondary" className="h-8 w-8 p-0 rounded-full bg-white/95 hover:bg-white shadow-md">
                            <Linkedin className="h-4 w-4 text-primary" />
                          </Button>
                        </a>
                      )}
                      {member.email && (
                        <a href={`mailto:${member.email}`}>
                          <Button size="sm" variant="secondary" className="h-8 w-8 p-0 rounded-full bg-white/95 hover:bg-white shadow-md">
                            <Mail className="h-4 w-4 text-primary" />
                          </Button>
                        </a>
                      )}
                      {member.phone && (
                        <a href={`tel:${member.phone}`}>
                          <Button size="sm" variant="secondary" className="h-8 w-8 p-0 rounded-full bg-white/95 hover:bg-white shadow-md">
                            <Phone className="h-4 w-4 text-primary" />
                          </Button>
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                <CardContent className="p-6 pt-4 relative pb-14">
                  <div className="absolute -top-6 left-6 right-6">
                    <div className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100">
                      <div className="text-center space-y-2">
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">{member.name}</h3>
                          <p className="text-sm text-primary font-medium">{member.role}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* <div className="mt-16 text-center space-y-3">
                    <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">
                      {member.bio}
                    </p>

                    <div className="flex flex-wrap gap-1 justify-center">
                      {member.skills.slice(0, 3).map((skill) => (
                        <Badge key={skill} variant="secondary" className="text-xs font rounded-full bg-primary/20 hover:bg-primary/30 text-primary border-0 px-3 py-1">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div> */}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

      {/* Call to Action */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="flex items-center justify-center space-x-4">
              <Heart className="h-8 w-8 text-red-500" />
              <h2 className="text-3xl md:text-4xl font-bold">
                Want to Join Our Team?
              </h2>
            </div>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            While our current organizing team is complete, we always love seeing passionate energy! 
            Stay connected — you might be part of the next season’s crew!
            </p>
            {/* <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90">
                <Code className="mr-2 h-4 w-4" />
                Join Our Team
              </Button>
              <Button size="lg" variant="outline">
                <Mail className="mr-2 h-4 w-4" />
                Contact Us
              </Button>
            </div> */}
          </motion.div>
        </div>
      </section>
    </div>
  );
}