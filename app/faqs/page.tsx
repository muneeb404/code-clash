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
  Mail,
  MessageCircle
} from 'lucide-react';

const faqCategories = [
  {
    id: 'general',
    title: 'General Information',
    icon: HelpCircle,
    questions: [
      {
        question: 'What is Code Clash?',
        answer: 'Code Clash is an annual university-level coding competition organized by the Department of Computer Science at Riphah International College. It\'s a platform for students to showcase their programming skills, work on innovative projects, and compete for exciting prizes.'
      },
      {
        question: 'When and where is Code Clash Season 4?',
        answer: 'Code Clash Season 4 will be held on July 29, 2025, at 9:00 AM Pakistan Time. The venue is at Riphah International College, Thokar Campus, located at G7C9+R84, Sabzazar Block G, Sabzazar Housing Scheme Phase 1 & 2, Lahore, 54000.'
      },
      {
        question: 'Who can participate in Code Clash?',
        answer: 'Code Clash is open to all university students, regardless of their field of study. Whether you\'re a Computer Science student or from any other discipline, if you have a passion for coding and innovation, you\'re welcome to participate.'
      },
      {
        question: 'What programming languages are allowed?',
        answer: 'Participants can use any programming language of their choice. Popular languages include Python, JavaScript, Java, C++, C#, Go, Rust, and many others. The focus is on solving problems and building innovative solutions.'
      }
    ]
  },
  {
    id: 'participation',
    title: 'Participation & Teams',
    icon: Users,
    questions: [
      {
        question: 'Can I participate in teams?',
        answer: 'Yes! You can participate both individually or in teams. Teams can have 2-4 members. We encourage team participation as it promotes collaboration and allows you to combine different skills and perspectives.'
      },
      {
        question: 'How do I register for the competition?',
        answer: 'Registration will open soon on our website. You\'ll need to fill out the registration form with your details, team information (if applicable), and project category. Keep an eye on our social media channels for registration announcements.'
      },
      {
        question: 'Can I participate if I\'m not from the host university?',
        answer: 'Absolutely! While Code Clash is organized by Riphah International College, we welcome participants from all universities across Pakistan. It\'s a great opportunity to network with students from different institutions.'
      },
      {
        question: 'What if I don\'t have a team?',
        answer: 'No problem! You can participate individually, or we can help you find teammates through our Discord community. Many successful projects have been created by teams that formed during the event.'
      }
    ]
  },
  {
    id: 'competition',
    title: 'Competition Details',
    icon: Code,
    questions: [
      {
        question: 'What are the competition categories?',
        answer: 'Code Clash Season 4 features multiple categories: Web Development, Mobile Applications, AI/Machine Learning, Backend/API Development, Game Development, and UI/UX Design. You can choose the category that best fits your project.'
      },
      {
        question: 'How long is the competition?',
        answer: 'The main coding competition runs for 8 hours, from 9:00 AM to 5:00 PM. However, the event includes opening ceremony, mentorship sessions, networking breaks, and closing ceremony, making it a full-day experience.'
      },
      {
        question: 'Are there any themes or problem statements?',
        answer: 'Yes! Theme and problem statements will be announced at the opening ceremony. This ensures fairness and prevents teams from starting work beforehand. Previous themes have included sustainability, education technology, and healthcare innovation.'
      },
      {
        question: 'What resources are provided during the competition?',
        answer: 'We provide Wi-Fi, power outlets, workspace, meals, and refreshments. You\'ll need to bring your own laptop and any specific software you prefer. We also have mentors available to help with technical questions.'
      }
    ]
  },
  {
    id: 'logistics',
    title: 'Logistics & Fees',
    icon: DollarSign,
    questions: [
      {
        question: 'Is there any registration fee?',
        answer: 'No, Code Clash is completely free to participate! We believe in making coding competitions accessible to all students. This includes the competition, meals, refreshments, and all event materials.'
      },
      {
        question: 'Are meals provided?',
        answer: 'Yes! We provide breakfast, lunch, and snacks throughout the day. We also accommodate dietary restrictions and preferences. Just let us know your requirements during registration.'
      },
      {
        question: 'Is accommodation provided for out-of-city participants?',
        answer: 'While we don\'t provide accommodation directly, we can help you find nearby budget-friendly options. We also have a community chat where participants often coordinate shared accommodation.'
      },
      {
        question: 'What should I bring to the event?',
        answer: 'Bring your laptop (fully charged), charger, any specific software you need, a valid student ID, and enthusiasm! We recommend bringing a notebook, pen, and business cards for networking.'
      }
    ]
  },
  {
    id: 'prizes',
    title: 'Prizes & Recognition',
    icon: Award,
    questions: [
      {
        question: 'What are the prizes?',
        answer: 'Winners receive cash prizes, certificates, trophies, and mentorship opportunities. We also have category-wise prizes and special recognition awards. Prize details will be announced closer to the event date.'
      },
      {
        question: 'How are projects judged?',
        answer: 'Projects are evaluated by a panel of industry experts and faculty members. Judging criteria include innovation, technical implementation, user experience, presentation, and potential impact. Each team gets to present their project to the judges.'
      },
      {
        question: 'Are there any participation certificates?',
        answer: 'Yes! All participants receive digital certificates of participation. Winners and runners-up receive special certificates and physical trophies. These are great additions to your portfolio and LinkedIn profile.'
      },
      {
        question: 'Can I add this to my resume?',
        answer: 'Absolutely! Participating in Code Clash is a valuable addition to your resume. It demonstrates your coding skills, teamwork abilities, and passion for innovation. Many of our alumni have mentioned Code Clash in job interviews.'
      }
    ]
  }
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
              <Button size="lg" className="bg-primary hover:bg-primary/90">
                <Mail className="mr-2 h-4 w-4" />
                Contact Us
              </Button>
              <Button size="lg" variant="outline">
                <MessageCircle className="mr-2 h-4 w-4" />
                Join Discord
              </Button>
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