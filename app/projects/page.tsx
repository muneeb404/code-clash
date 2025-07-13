"use client"

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Search, 
  Filter, 
  ExternalLink, 
  Github, 
  Globe, 
  Code, 
  Smartphone,
  Brain,
  Database,
  Gamepad2,
  Palette
} from 'lucide-react';
import { ParticleBackground } from '@/components/particle-background';

const categories = [
  { id: 'all', name: 'All Projects', icon: Code },
  { id: 'web', name: 'Web Development', icon: Globe },
  { id: 'mobile', name: 'Mobile Apps', icon: Smartphone },
  { id: 'game', name: 'Game Development', icon: Gamepad2 },
  { id: 'design', name: 'UI/UX Design', icon: Palette },
  { id: 'backend', name: 'Database', icon: Database },
  { id: 'ai', name: 'PF / OOP', icon: Brain },
];

const projects = [
  {
    id: 1,
    title: 'EcoTracker',
    description: 'A comprehensive environmental monitoring app that tracks carbon footprint and suggests eco-friendly alternatives.',
    category: 'mobile',
    techStack: ['React Native', 'Node.js', 'MongoDB', 'Firebase'],
    image: 'https://images.pexels.com/photos/1181676/pexels-photo-1181676.jpeg?auto=compress&cs=tinysrgb&w=600',
    githubUrl: '#',
    liveUrl: '#',
    team: 'Green Coders',
    season: 'Season 3'
  },
  {
    id: 2,
    title: 'StudyBuddy AI',
    description: 'An AI-powered study companion that creates personalized learning paths and provides intelligent tutoring.',
    category: 'ai',
    techStack: ['Python', 'TensorFlow', 'React', 'FastAPI'],
    image: 'https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=600',
    githubUrl: '#',
    liveUrl: '#',
    team: 'AI Innovators',
    season: 'Season 3'
  },
  {
    id: 3,
    title: 'CodeCollab',
    description: 'Real-time collaborative coding platform with integrated video chat and code review features.',
    category: 'web',
    techStack: ['Next.js', 'Socket.io', 'PostgreSQL', 'Docker'],
    image: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=600',
    githubUrl: '#',
    liveUrl: '#',
    team: 'Code Warriors',
    season: 'Season 3'
  },
  {
    id: 4,
    title: 'FinanceFlow',
    description: 'Personal finance management app with budget tracking, expense categorization, and investment insights.',
    category: 'mobile',
    techStack: ['Flutter', 'Firebase', 'Node.js', 'Chart.js'],
    image: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=600',
    githubUrl: '#',
    liveUrl: '#',
    team: 'FinTech Pioneers',
    season: 'Season 2'
  },
  {
    id: 5,
    title: 'GameEngine2D',
    description: 'A lightweight 2D game engine with physics simulation and visual scripting capabilities.',
    category: 'game',
    techStack: ['C++', 'OpenGL', 'ImGui', 'Box2D'],
    image: 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=600',
    githubUrl: '#',
    liveUrl: '#',
    team: 'Game Devs',
    season: 'Season 2'
  },
  {
    id: 6,
    title: 'DesignSystem Pro',
    description: 'Comprehensive design system with component library, design tokens, and documentation generator.',
    category: 'design',
    techStack: ['Figma', 'React', 'Storybook', 'Tailwind CSS'],
    image: 'https://images.pexels.com/photos/1181280/pexels-photo-1181280.jpeg?auto=compress&cs=tinysrgb&w=600',
    githubUrl: '#',
    liveUrl: '#',
    team: 'Design Masters',
    season: 'Season 1'
  },
];

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProjects = projects.filter(project => {
    const matchesCategory = selectedCategory === 'all' || project.category === selectedCategory;
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.techStack.some(tech => tech.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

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
              Student <span className="gradient-text">Projects</span>
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
              Discover amazing projects created by talented students across all seasons of Code Clash
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters and Search */}
      <section className="py-12 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-6 mb-8">
            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search projects by name, description, or technology..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category.id)}
                  className="flex items-center space-x-2"
                >
                  <category.icon className="h-4 w-4" />
                  <span>{category.name}</span>
                </Button>
              ))}
            </div>
          </div>

          {/* Results Count */}
          <div className="flex items-center justify-between mb-8">
            <p className="text-muted-foreground">
              Showing {filteredProjects.length} of {projects.length} projects
            </p>
            <div className="flex items-center space-x-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">
                {selectedCategory === 'all' ? 'All Categories' : 
                 categories.find(cat => cat.id === selectedCategory)?.name}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="pb-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full overflow-hidden group hover:shadow-lg transition-shadow border-border/50 hover:border-primary/50">
                  <div className="aspect-video relative overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute top-4 right-4">
                      <Badge variant="secondary" className="bg-black/50 text-white">
                        {project.season}
                      </Badge>
                    </div>
                  </div>
                  
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-xl mb-2">{project.title}</CardTitle>
                        <p className="text-sm text-muted-foreground mb-3">{project.team}</p>
                      </div>
                      <Badge variant="outline" className="ml-2">
                        {categories.find(cat => cat.id === project.category)?.name}
                      </Badge>
                    </div>
                  </CardHeader>
                  
                  <CardContent>
                    <p className="text-muted-foreground mb-4 line-clamp-2">
                      {project.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.techStack.map((tech) => (
                        <Badge key={tech} variant="secondary" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                    
                    {/* <div className="flex gap-3">
                      <Button size="sm" variant="outline" className="flex-1">
                        <Github className="h-4 w-4 mr-2" />
                        Code
                      </Button>
                      <Button size="sm" className="flex-1">
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Live Demo
                      </Button>
                    </div> */}

                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* No Results */}
          {filteredProjects.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <Code className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">No Projects Found</h3>
              <p className="text-muted-foreground mb-4">
                Try adjusting your search terms or selecting a different category.
              </p>
              <Button 
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('all');
                }}
                variant="outline"
              >
                Reset Filters
              </Button>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}