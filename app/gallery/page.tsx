"use client"

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import mediaItems from '@/components/galleryData'
import { 
  Camera, 
  Video, 
  X, 
  ChevronLeft, 
  ChevronRight,
  Calendar,
  Users,
  Trophy,
  CalendarCheck,           // For Season 1
  Code2,                   // For Season 2
  FolderKanban,            // For Season 3
  Star,                    // For Season 4

  Code
} from 'lucide-react';
import { ParticleBackground } from '@/components/particle-background';


const filters = [
  { id: 'all', name: 'All Media', icon: Camera },
  { id: 'season1', name: 'Season 1', icon: CalendarCheck }, // Initial stage
  { id: 'season2', name: 'Season 2', icon: Code2 },         // Dev-oriented
  { id: 'season3', name: 'Season 3', icon: FolderKanban },  // Organized projects
  { id: 'season4', name: 'Season 4', icon: Star },          // Latest/highlight season
];

export default function Gallery() {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [selectedMedia, setSelectedMedia] = useState<typeof mediaItems[0] | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const filteredMedia = mediaItems.filter(item => 
    selectedFilter === 'all' || item.category === selectedFilter
  );

  const openLightbox = (media: typeof mediaItems[0], index: number) => {
    setSelectedMedia(media);
    setCurrentIndex(index);
  };

  const closeLightbox = () => {
    setSelectedMedia(null);
  };

  const goToPrevious = () => {
    const newIndex = currentIndex > 0 ? currentIndex - 1 : filteredMedia.length - 1;
    setCurrentIndex(newIndex);
    setSelectedMedia(filteredMedia[newIndex]);
  };

  const goToNext = () => {
    const newIndex = currentIndex < filteredMedia.length - 1 ? currentIndex + 1 : 0;
    setCurrentIndex(newIndex);
    setSelectedMedia(filteredMedia[newIndex]);
  };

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
              {/* <Camera className="h-12 w-12 text-blue-400" /> */}
              <h1 className="text-4xl md:text-5xl font-bold">
                Event <span className="gradient-text">Gallery</span>
              </h1>
            </div>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
              Relive the excitement and memories from previous Code Clash seasons
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-12 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-4 justify-center">
            {filters.map((filter) => (
              <Button
                key={filter.id}
                variant={selectedFilter === filter.id ? "default" : "outline"}
                onClick={() => setSelectedFilter(filter.id)}
                className="flex items-center space-x-2"
              >
                <filter.icon className="h-4 w-4" />
                <span>{filter.name}</span>
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="pb-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredMedia.map((media, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group cursor-pointer"
                onClick={() => openLightbox(media, index)}
              >
                <Card className="overflow-hidden hover:shadow-lg transition-shadow border-border/50 hover:border-primary/50">
                  <div className="aspect-video relative overflow-hidden">
                    <img
                      src={media.thumbnail}
                      alt={"Gallery Pic"}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      {media.type === 'video' ? (
                        <Video className="h-12 w-12 text-white" />
                      ) : (
                        <Camera className="h-12 w-12 text-white" />
                      )}
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          {filteredMedia.length === 0 && (
            <div className="text-center py-16">
              <Camera className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">No Media Found</h3>
              <p className="text-muted-foreground">
                Try selecting a different filter to see more content.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {selectedMedia && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
          <div className="relative max-w-4xl max-h-full">
            <Button
              onClick={closeLightbox}
              variant="ghost"
              size="sm"
              className="absolute top-4 right-4 z-10 bg-black/50 hover:bg-black/70 text-white"
            >
              <X className="h-4 w-4" />
            </Button>
            
            <Button
              onClick={goToPrevious}
              variant="ghost"
              size="sm"
              className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 bg-black/50 hover:bg-black/70 text-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            
            <Button
              onClick={goToNext}
              variant="ghost"
              size="sm"
              className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 bg-black/50 hover:bg-black/70 text-white"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>

            <div className="bg-card rounded-lg overflow-hidden">
              {selectedMedia.type === 'video' ? (
                <div className="aspect-video">
                  <iframe
                    width="100%"
                    height="100%"
                    src={selectedMedia.url}
                    title={"video"}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ) : (
                <img
                  src={selectedMedia.url}
                  alt={"Gallery PIcture"}
                  className="w-full h-auto max-h-[70vh] object-contain"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}