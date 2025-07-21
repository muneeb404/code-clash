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
  CircuitBoard,
  Palette
} from 'lucide-react';
import { ParticleBackground } from '@/components/particle-background';

const categories = [
  { id: 'all', name: 'All Projects', icon: Code },
  { id: 'web', name: 'Web Development', icon: Globe },
  { id: 'mobile', name: 'Mobile Apps', icon: Smartphone },
  { id: 'game', name: 'Game Development', icon: Gamepad2 },
  { id: 'dld', name: 'DLD', icon: CircuitBoard },
  { id: 'ai', name: 'Ai', icon: Brain },
  { id: 'database', name: 'Database', icon: Database },
  { id: 'oop', name: 'PF / OOP', icon: Brain },
];

const projects = [

  // 🟩 SEASON 1 PROJECTS
  {
    title: 'Employee Management System',
    description: 'Manage employees using C++ and JSON structure.',
    categories: ['oop'],
    techStack: ['C++', 'JSON'],
    image: '/oop-project-bg.jpg',
    members: ['Muneeb', 'Amna', 'Nabeel', 'Abdullah'],
    season: 'Season 1'
  },
  {
    title: 'Hospital Management System',
    description: 'Hospital record tracking using C++ and JSON.',
    categories: ['oop'],
    techStack: ['C++', 'JSON'],
    image: '/oop-project-bg.jpg',
    members: ['Ayaan', 'Rubab', 'Jawad'],
    season: 'Season 1'
  },
  {
    title: 'Tic Tac Toe Game',
    description: 'Classic Tic Tac Toe game using C++.',
    categories: ['oop'],
    techStack: ['C++', 'JSON'],
    image: '/oop-project-bg.jpg',
    members: ['Muneeb', 'Ahmad', 'Moeez Raza'],
    season: 'Season 1'
  },
  {
    title: 'Online Shopping Platform',
    description: 'Basic e-commerce prototype in C++.',
    categories: ['oop'],
    techStack: ['C++', 'JSON'],
    image: '/oop-project-bg.jpg',
    members: ['Shoaib Ishaaq', 'Zain ul Abideen', 'Tauseef', 'Zeeshan'],
    season: 'Season 1'
  },

  // 🟦 SEASON 2 PROJECTS
  {
    title: 'Color Detector',
    description: 'Arduino-based color detection system.',
    categories: ['dld'],
    techStack: ['Arduino'],
    image: '/dld-project-bg.jpg',
    members: ['Fardeen', 'Muaz', 'Faizan', 'Mansoor'],
    season: 'Season 2'
  },
  {
    title: 'Indoor Air Quality Monitoring system',
    description: 'Tracks indoor air using Arduino sensors.',
    categories: ['dld'],
    techStack: ['Arduino'],
    image: '/dld-project-bg.jpg',
    members: ['Rehan Arshad', 'M. Faizan', 'Daniyal', 'Junaid', 'Moeez', 'Ishmal'],
    season: 'Season 2'
  },
  {
    title: 'Homebase Automation System',
    description: 'Smart home automation with Arduino.',
    categories: ['dld'],
    techStack: ['Arduino'],
    image: '/dld-project-bg.jpg',
    members: ['Rohan', 'Zahid', 'Zeeshan', 'Asadullah', 'Mustafa', 'Abdullah'],
    season: 'Season 2'
  },
  {
    title: 'Smart Home',
    description: 'Arduino smart home with environmental sensors.',
    categories: ['dld'],
    techStack: ['Arduino'],
    image: '/dld-project-bg.jpg',
    members: ['Usama', 'Awais', 'Ubaid', 'Asia', 'Hadia', 'Rimsha Nazir'],
    season: 'Season 2'
  },
  {
    title: 'Anti Sleep Alarm for Drivers',
    description: 'Driver alertness detection using Arduino.',
    categories: ['dld'],
    techStack: ['Arduino'],
    image: '/dld-project-bg.jpg',
    members: ['Wajid', 'Zahra', 'Mahnoor', 'Maham'],
    season: 'Season 2'
  },
  {
    title: 'Attendance Management System',
    description: 'Multi-module attendance system in GUI using OpenCV and MySQL.',
    categories: ['oop', 'database', 'dld'],
    techStack: ['C++', 'OpenCV', 'mySQL', 'GUI'],
    image: '/oop-project-bg.jpg',
    members: ['Ayaan', 'Muneeb', 'Amna', 'Robab', 'Jawad', 'Fabia'],
    season: 'Season 2'
  },
  {
    title: 'Fir Fighting UGV',
    description: 'Arduino-based unmanned fire-fighting vehicle.',
    categories: ['oop', 'database', 'dld'],
    techStack: ['Arduino', 'C++'],
    image: '/oop-project-bg.jpg',
    members: ['Uzair', 'Qasim', 'Fatima', 'Haroon', 'Amna', 'Adnan'],
    season: 'Season 2'
  },
  {
    title: 'Weather App',
    description: 'Weather tracking app using OpenWeather API.',
    categories: ['oop'],
    techStack: ['C++', 'JSON', 'OpenWeatherAPI'],
    image: '/oop-project-bg.jpg',
    members: ['Fardeen', 'Muaz', 'Faizan', 'Mansoor'],
    season: 'Season 2'
  },
  {
    title: 'Hangman Game',
    description: 'Terminal-based hangman game in C++.',
    categories: ['oop'],
    techStack: ['C++', 'JSON'],
    image: '/oop-project-bg.jpg',
    members: ['Abdul Basit', 'Hassan Zahid', 'Abdur Rehman', 'Husnain Arshad', 'Saad Ali', 'Ali Raza'],
    season: 'Season 2'
  },
  {
    title: 'Live Wallpaper',
    description: 'Live wallpaper for Android in Java.',
    categories: ['mobile'],
    techStack: ['Java', 'Android Studio'],
    image: '/mobile-project-bg.jpg',
    members: ['Ismail', 'Fatima', 'Ayesha', 'Bisma', 'Izza'],
    season: 'Season 2'
  },
  {
    title: 'Calculator App',
    description: 'Basic calculator built with Android Studio.',
    categories: ['mobile'],
    techStack: ['Java', 'Android Studio'],
    image: '/mobile-project-bg.jpg',
    members: ['Nofal', 'Haseeb', 'Shiza', 'Husnain'],
    season: 'Season 2'
  },
  {
    title: 'E-Banking App',
    description: 'Digital banking interface on Android platform.',
    categories: ['mobile'],
    techStack: ['Java', 'Android Studio'],
    image: '/mobile-project-bg.jpg',
    members: ['Muneeb Arshad', 'Rabia', 'Ramin Mudasser'],
    season: 'Season 2'
  },

  // 🟥 SEASON 3 PROJECTS
  {
    title: 'ChatFusion',
    description: 'Real-time chat app with AI integration.',
    categories: ['web', 'ai'],
    techStack: ['React', 'Node.js', 'MongoDB', 'Socket.io'],
    image: '/web-project-bg.jpg',
    members: ['Mansoor', 'Muneeb', 'Ayaan', 'Jawad'],
    season: 'Season 3'
  },
  {
    title: 'Project Management System with ChatBot',
    description: 'AI-powered project collaboration and task manager.',
    categories: ['web', 'ai'],
    techStack: ['React', 'Node.js', 'Firebase'],
    image: '/web-project-bg.jpg',
    members: ['Rimsha', 'Habiba', 'Natasha', 'Daniya'],
    season: 'Season 3'
  },
  {
    title: 'A&H Restraunt Website',
    description: 'Restaurant website for online presence.',
    categories: ['web'],
    techStack: ['React'],
    image: '/web-project-bg.jpg',
    members: ['Amna Zahid', 'Hassan Raza', 'Ammar'],
    season: 'Season 3'
  },
  {
    title: 'Object Detection through Camera',
    description: 'Camera-based AI object detection system.',
    categories: ['ai', 'web'],
    techStack: ['TensorFlow', 'React'],
    image: '/web-project-bg.jpg',
    members: ['Fardeen', 'Muaz', 'Faizan Khan', 'Huzaifa'],
    season: 'Season 3'
  },
  {
    title: 'AI Content Generator',
    description: 'Generates written content using AI logic.',
    categories: ['web'],
    techStack: ['React'],
    image: '/web-project-bg.jpg',
    members: ['Zahid Riaz', 'Zeeshan', 'Rohan'],
    season: 'Season 3'
  },
  {
    title: 'Hotel Management System',
    description: 'Room and guest record system in C++.',
    categories: ['oop'],
    techStack: ['C++', 'JSON'],
    image: '/oop-project-bg.jpg',
    members: ['Jamshed', 'Ahsan', 'Azam', 'Talha'],
    season: 'Season 3'
  },
  {
    title: 'Stadium Management System',
    description: 'C++ stadium event and booking manager.',
    categories: ['oop'],
    techStack: ['C++', 'JSON'],
    image: '/oop-project-bg.jpg',
    members: ['Fateen ur Rehman', 'Ayesha', 'Fatima'],
    season: 'Season 3'
  },
  {
    title: 'Smart Mirror',
    description: 'Mirror with digital display and sensors.',
    categories: ['oop', 'database', 'dld'],
    techStack: ['C++', 'JSON'],
    image: '/oop-project-bg.jpg',
    members: ['Mohsin'],
    season: 'Season 3'
  },

   // 🟩 SEASON 4 PROJECTS
  {
    title: 'Insitute Management System',
    description: 'A web platform to streamline institute operations and records.',
    categories: ['web'],
    techStack: ['React', 'Node.js', 'MongoDB'],
    image: '/web-project-bg.jpg',
    members: ['Mohsin'],
    season: 'Season 4'
  },
  {
    title: 'E-Commerce Website',
    description: 'An online shopping website with user-friendly interface.',
    categories: ['web'],
    techStack: ['React'],
    image: '/web-project-bg.jpg',
    members: ['Ali Zain', 'Musa','Umer','Abdullah'],
    season: 'Season 4'
  },
  {
    title: 'Creators App',
    description: 'A mobile app for content creators to manage their work.',
    categories: ['mobile'],
    techStack: ['React Native', 'Android'],
    image: '/mobile-project-bg.jpg',
    members: ['Hadiya', 'Suneela', 'Areeba', 'Mahnoor'],
    season: 'Season 4'
  },
  {
    title: 'Smart Health Access',
    description: 'Healthcare app offering quick access to services and info.',
    categories: ['mobile'],
    techStack: ['React Native', 'Android'],
    image: '/mobile-project-bg.jpg',
    members: ['Aina Jamil', 'Amna Zahid', 'Laiba', 'Barira'],
    season: 'Season 4'
  },
  {
    title: 'Home Service App',
    description: 'Book electricians, plumbers, and more with one tap.',
    categories: ['mobile'],
    techStack: ['React Native', 'Android'],
    image: '/mobile-project-bg.jpg',
    members: ['Usama', 'Awais', 'Wajid', 'Ubaid'],
    season: 'Season 4'
  },
  {
    title: 'Alarm Clock App',
    description: 'Customizable alarm clock app with task-based dismissing.',
    categories: ['mobile'],
    techStack: ['React Native', 'Android'],
    image: '/mobile-project-bg.jpg',
    members: ['Asadullah', 'Kamran', 'Hammad'],
    season: 'Season 4'
  },
  {
    title: 'Multiplatform Game',
    description: 'A multiplayer game with real-time cross-platform gameplay.',
    categories: ['game'],
    techStack: ['Unity', 'C#'],
    image: '/game-project-bg.jpg',
    members: ['Natasha', 'Rimshah', 'Daniya', 'Umme Habiba'],
    season: 'Season 4'
  },
  {
    title: 'Memory Card Game',
    description: 'A fun card-flip memory game for all ages.',
    categories: ['game', 'mobile'],
    techStack: ['Unity', 'C#', 'React Native'],
    image: '/game-project-bg.jpg',
    members: ['Shehroz', 'Subhan', 'Sameer', 'Shahzaib'],
    season: 'Season 4'
  },
  {
    title: 'Dream Architecture Simulator',
    description: 'Design your dream home with interactive tools.',
    categories: ['game'],
    techStack: ['Unity', 'C#'],
    image: '/game-project-bg.jpg',
    members: ['Hadiya', 'Suneela', 'Areeba', 'Mahnoor'],
    season: 'Season 4'
  },
  {
    title: 'Uncle James Last Harvest',
    description: 'A farming simulation game with engaging storyline.',
    categories: ['game'],
    techStack: ['Unity', 'C#'],
    image: '/game-project-bg.jpg',
    members: ['Usama', 'Awais', 'Wajid', 'Ubaid'],
    season: 'Season 4'
  },
  {
    title: 'Angry Bird Game',
    description: 'Classic bird-shooting mechanics in a new form.',
    categories: ['game'],
    techStack: ['Unity', 'C#'],
    image: '/game-project-bg.jpg',
    members: ['Rehan', 'Faizan', 'Danial', 'Jawad'],
    season: 'Season 4'
  },
  {
    title: 'Snipper Shooter Game',
    description: 'Sniper shooting action with realistic gameplay.',
    categories: ['game'],
    techStack: ['Unity', 'C#'],
    image: '/game-project-bg.jpg',
    members: ['Hassan Zahid', 'Abdul Basit', 'Ahmed', 'Jawad'],
    season: 'Season 4'
  },
];


export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProjects = projects.filter(project => {
    const matchesCategory = selectedCategory === 'all' || project.categories.includes(selectedCategory);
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
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full bg-white/5 backdrop-blur-md rounded-xl overflow-hidden border border-white/10 hover:border-primary/40 transition-all">
                  <div className="relative aspect-video">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                    <div className="absolute bottom-4 left-4">
                      <h3 className="text-white text-lg font-semibold">{project.title}</h3>
                      <p className="text-white text-xs">
                        {project.members.join(', ')}
                      </p>
                    </div>
                    <div className="absolute top-4 right-4">
                      <Badge variant="secondary" className="bg-white/30 bg-gray-500 text-white">
                        {project.season}
                      </Badge>
                    </div>
                  </div>

                  <CardContent className="p-4">
                    <div className="flex flex-wrap gap-2 mb-2">
                      {project.categories.map((catId) => {
                        const cat = categories.find(c => c.id === catId);
                        return (
                          <Badge key={catId} variant="outline">
                            {cat?.name}
                          </Badge>
                        );
                      })}
                    </div>
                    <p className="text-muted-foreground text-sm line-clamp-3 mb-3">{project.description}</p>
                    <div className="flex flex-wrap gap-1">
                      {project.techStack.map((tech) => (
                        <Badge key={tech} variant="secondary" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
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