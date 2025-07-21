"use client"

import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { 
  HelpCircle, 
  Users, 
  DollarSign, 
  Calendar, 
  Award,
  Code,
  Camera,
  Mail,
  MessageCircle
} from 'lucide-react';
import Link from 'next/link';

const faqCategories = [
  {
    id: 'general',
    title: 'General Information',
    icon: HelpCircle,
    questions: [
      {
        question: 'What is Code Clash?',
        answer:
          "Code Clash is a semester-end university-level tech exhibition and competition organized by the Department of Computer Science at Riphah International College, Thokar Campus. It's a platform for students to build and showcase innovative tech projects, connect with peers, and get recognized by faculty and industry professionals."
      },
      {
        question: 'When and where is Code Clash Season 4?',
        answer:
          "Code Clash Season 4 will be held on July 29, 2025, starting at 9:00 AM (Pakistan Time). The venue is G7C9+R84, Sabzazar Block G, Sabzazar Housing Scheme Phase 1 & 2, Lahore, 54000."
      },
      {
        question: 'Who can attend Code Clash?',
        answer:
          "The event is open to students from Riphah International College Thokar Campus. Whether you're a participant or just curious to explore innovative student projects, you're welcome to attend."
      },
    ]
  },
  {
    id: 'exhibition',
    title: 'Project Exhibition',
    icon: Code,
    questions: [
      {
        question: 'What types of projects are displayed?',
        answer:
          "Projects range from Web and Mobile Apps to AI, Game Development, and UI/UX prototypes. You'll find creative solutions, interactive demos, and innovations in technology."
      },
      {
        question: 'How are the projects showcased?',
        answer:
          "Each team or individual is assigned a booth where they present and demonstrate their project live to visitors and judges."
      },
      {
        question: 'Are there live demos or presentations?',
        answer:
          "Yes! Many participants include live demos of their work, allowing you to experience the functionality of their projects in real-time."
      },
      {
        question: 'Can we interact with the project teams?',
        answer:
          "Absolutely! Visitors are encouraged to ask questions, give feedback, and engage with the teams to learn more about their work."
      }
    ]
  },
  {
    id: 'eventday',
    title: 'Event Day & Logistics',
    icon: Calendar,
    questions: [
      {
        question: 'What time should I arrive?',
        answer:
          "The event begins at 9:00 AM sharp, so we recommend arriving by 8:30 AM to check in, find your way, and settle in before the opening session starts."
      },
      {
        question: 'Are meals or refreshments provided?',
        answer:
          "Yes, we provide refreshments for participants and guests during the event. Stay energized and enjoy your experience!"
      },
      {
        question: 'What should I bring to the event?',
        answer:
          "Bring your university ID, your curiosity, and a notebook if you like to take notes. If you're a participant, make sure you have your laptop, charger, and all files ready."
      }
    ]
  },
  {
    id: 'gallery',
    title: 'Photos & Media',
    icon: Camera,
    questions: [
      {
        question: 'Will event photos be available?',
        answer:
          "Yes! Photos and highlight reels from the event will be uploaded to the Gallery section of this website after the event concludes."
      },
      {
        question: 'Can I find myself in the event photos?',
        answer:
          "Definitely. We aim to tag and organize photos so you can easily spot yourself and download or share your favorite memories."
      },
      {
        question: 'Can I share photos on social media?',
        answer:
          "Yes! We encourage you to share your experience on social media. Don’t forget to tag us and use the official hashtag #CodeClash2025."
      }
    ]
  },
];


export default function FAQs() {
  return (
    <div className="py-20  pt-2">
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
              {/* <HelpCircle className="h-12 w-12 text-blue-400" /> */}
              <h1 className="text-4xl md:text-5xl font-bold">
                Frequently Asked <span className="gradient-text">Questions</span>
              </h1>
            </div>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
              Find answers to common questions about Code Clash Season 4
            </p>
          </motion.div>
        </div>
      </section>

      {/* FAQ Categories */}
      <section className="py-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {faqCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              >
                <Card className="border-border/50">
                  <CardContent className="p-8">
                    <div className="flex items-center space-x-3 mb-6">
                      <category.icon className="h-6 w-6 text-primary" />
                      <h2 className="text-2xl font-bold">{category.title}</h2>
                    </div>
                    
                    <Accordion type="single" collapsible className="w-full">
                      {category.questions.map((faq, index) => (
                        <AccordionItem key={index} value={`item-${categoryIndex}-${index}`}>
                          <AccordionTrigger className="text-left hover:text-primary transition-colors">
                            {faq.question}
                          </AccordionTrigger>
                          <AccordionContent className="text-muted-foreground">
                            {faq.answer}
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="py-20 bg-card/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="flex items-center justify-center space-x-4">
              <MessageCircle className="h-8 w-8 text-primary" />
              <h2 className="text-3xl md:text-4xl font-bold">
                Still Have Questions?
              </h2>
            </div>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Can't find what you're looking for? Our team is here to help. 
              Reach out to us and we'll get back to you as soon as possible.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link href="/contact">
                <Button size="lg" className="bg-primary hover:bg-primary/90">
                  <Mail className="mr-2 h-4 w-4" />
                  Contact Us
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quick Tips */}
      <section className="py-20 bg-gradient-to-r from-blue-900 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Quick Tips for Success
            </h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Make the most of your Code Clash experience with these helpful tips
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-center"
            >
              <div className="bg-white/10 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Users className="h-8 w-8 text-blue-300" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Form a Diverse Team</h3>
              <p className="text-blue-100">
                Combine different skills - frontend, backend, design, and project management
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center"
            >
              <div className="bg-white/10 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Code className="h-8 w-8 text-blue-300" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Start Simple</h3>
              <p className="text-blue-100">
                Build a working prototype first, then add features. It's better to have a simple working solution
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-center"
            >
              <div className="bg-white/10 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Award className="h-8 w-8 text-blue-300" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Practice Your Pitch</h3>
              <p className="text-blue-100">
                Prepare a clear, compelling presentation. You'll have limited time to impress the judges
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}