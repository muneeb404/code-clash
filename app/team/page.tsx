"use client"

import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Github, Linkedin, Mail, Users, Heart, Code } from 'lucide-react';
import { ParticleBackground } from '@/components/particle-background';

const teamMembers = [
  {
    id: 1,
    name: 'Syed Moin Hassan Shah',
    role: 'Lead Organizer',
    bio: 'Computer Science student passionate about competitive programming and community building.',
    image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=300',
    github: 'https://github.com',
    // linkedin: 'https://linkedin.com',
    email: 'ahmed@example.com',
    skills: ['JavaScript', 'React', 'Node.js']
  },
  {
    id: 2,
    name: 'Fatima Ali',
    role: 'Technical Coordinator',
    bio: 'Full-stack developer with expertise in modern web technologies and project management.',
    image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=300',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    email: 'fatima@example.com',
    skills: ['Python', 'Django', 'PostgreSQL']
  },
  {
    id: 3,
    name: 'Usman Khan',
    role: 'Design Lead',
    bio: 'UI/UX designer focused on creating intuitive and accessible digital experiences.',
    image: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=300',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    email: 'usman@example.com',
    skills: ['Figma', 'Adobe XD', 'CSS']
  },
  {
    id: 4,
    name: 'Zara Sheikh',
    role: 'Marketing Manager',
    bio: 'Digital marketing specialist with a passion for tech events and community outreach.',
    image: 'https://images.pexels.com/photos/1181424/pexels-photo-1181424.jpeg?auto=compress&cs=tinysrgb&w=300',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    email: 'zara@example.com',
    skills: ['Social Media', 'Content Creation', 'Analytics']
  },
  {
    id: 5,
    name: 'Hassan Malik',
    role: 'Backend Developer',
    bio: 'Backend specialist focused on scalable architecture and database optimization.',
    image: 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=300',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    email: 'hassan@example.com',
    skills: ['Java', 'Spring Boot', 'MySQL']
  },
  {
    id: 6,
    name: 'Ayesha Noor',
    role: 'Events Coordinator',
    bio: 'Event management expert with experience in organizing large-scale tech conferences.',
    image: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=300',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    email: 'ayesha@example.com',
    skills: ['Event Planning', 'Project Management', 'Communication']
  },
  {
    id: 7,
    name: 'Omar Farooq',
    role: 'Mobile Developer',
    bio: 'Mobile app developer specializing in cross-platform development and user experience.',
    image: 'https://images.pexels.com/photos/1181695/pexels-photo-1181695.jpeg?auto=compress&cs=tinysrgb&w=300',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    email: 'omar@example.com',
    skills: ['React Native', 'Flutter', 'Firebase']
  },
  {
    id: 8,
    name: 'Sana Ahmed',
    role: 'Quality Assurance',
    bio: 'QA specialist ensuring high-quality deliverables and smooth event execution.',
    image: 'https://images.pexels.com/photos/1181700/pexels-photo-1181700.jpeg?auto=compress&cs=tinysrgb&w=300',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    email: 'sana@example.com',
    skills: ['Testing', 'Automation', 'Bug Tracking']
  },
  {
    id: 9,
    name: 'Bilal Hussain',
    role: 'DevOps Engineer',
    bio: 'DevOps engineer focused on CI/CD pipelines and cloud infrastructure management.',
    image: 'https://images.pexels.com/photos/1181717/pexels-photo-1181717.jpeg?auto=compress&cs=tinysrgb&w=300',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    email: 'bilal@example.com',
    skills: ['Docker', 'AWS', 'Jenkins']
  },
  {
    id: 10,
    name: 'Maryam Tariq',
    role: 'Community Manager',
    bio: 'Community builder passionate about connecting developers and fostering collaboration.',
    image: 'https://images.pexels.com/photos/1181721/pexels-photo-1181721.jpeg?auto=compress&cs=tinysrgb&w=300',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    email: 'maryam@example.com',
    skills: ['Community Building', 'Discord', 'Slack']
  },
  {
    id: 11,
    name: 'Imran Siddiqui',
    role: 'Security Specialist',
    bio: 'Cybersecurity expert ensuring secure practices in all development processes.',
    image: 'https://images.pexels.com/photos/1181728/pexels-photo-1181728.jpeg?auto=compress&cs=tinysrgb&w=300',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    email: 'imran@example.com',
    skills: ['Security', 'Penetration Testing', 'Compliance']
  },
  {
    id: 12,
    name: 'Khadija Awan',
    role: 'Data Analyst',
    bio: 'Data science enthusiast with expertise in analytics and machine learning.',
    image: 'https://images.pexels.com/photos/1181735/pexels-photo-1181735.jpeg?auto=compress&cs=tinysrgb&w=300',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    email: 'khadija@example.com',
    skills: ['Python', 'Pandas', 'Machine Learning']
  },
  {
    id: 13,
    name: 'Tariq Mehmood',
    role: 'AI/ML Specialist',
    bio: 'Machine learning researcher working on cutting-edge AI applications.',
    image: 'https://images.pexels.com/photos/1181740/pexels-photo-1181740.jpeg?auto=compress&cs=tinysrgb&w=300',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    email: 'tariq@example.com',
    skills: ['TensorFlow', 'PyTorch', 'Deep Learning']
  },
  {
    id: 14,
    name: 'Nida Raza',
    role: 'Documentation Lead',
    bio: 'Technical writer focused on creating comprehensive documentation and guides.',
    image: 'https://images.pexels.com/photos/1181745/pexels-photo-1181745.jpeg?auto=compress&cs=tinysrgb&w=300',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    email: 'nida@example.com',
    skills: ['Technical Writing', 'Documentation', 'GitBook']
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
      <section className="py-16 bg-background">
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
      </section>

      {/* Team Members Grid */}
      <section className="pb-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full group hover:shadow-lg transition-shadow border-border/50 hover:border-primary/50 rounded-lg overflow-hidden">
                  <div className="relative">
                    <div className="aspect-square overflow-hidden rounded-t-lg">
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-t-lg" />
                    <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="flex justify-center space-x-2">
                        {member.github && (
                          <a href={member.github} target="_blank" rel="noopener noreferrer">
                            <Button size="sm" variant="secondary" className="h-8 w-8 p-0">
                              <Github className="h-4 w-4" />
                            </Button>
                          </a>
                        )}
                        {member.linkedin && (
                          <a href={member.linkedin} target="_blank" rel="noopener noreferrer">
                            <Button size="sm" variant="secondary" className="h-8 w-8 p-0">
                              <Linkedin className="h-4 w-4" />
                            </Button>
                          </a>
                        )}
                        {member.email && (
                          <a href={`mailto:${member.email}`}>
                            <Button size="sm" variant="secondary" className="h-8 w-8 p-0">
                              <Mail className="h-4 w-4" />
                            </Button>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>

                  <CardContent className="p-6">
                    <div className="text-center space-y-3">
                      <div>
                        <h3 className="text-lg font-semibold">{member.name}</h3>
                        <p className="text-sm text-primary font-medium">{member.role}</p>
                      </div>

                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {member.bio}
                      </p>

                      <div className="flex flex-wrap gap-1 justify-center">
                        {member.skills.slice(0, 3).map((skill) => (
                          <Badge key={skill} variant="secondary" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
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