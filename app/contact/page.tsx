"use client"

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Send,
  MessageCircle,
  Users,
  Building,
  ExternalLink
} from 'lucide-react';
import { ParticleBackground } from '@/components/particle-background';
import Image from 'next/image';

const contactInfo = [
  {
    icon: Mail,
    title: 'Email',
    details: 'codeclash.ric@gmail.com',
    subtitle: 'We\'ll respond within 24 hours'
  },
  {
    icon: Phone,
    title: 'Phone',
    details: '+92 304 4756144',
    subtitle: 'Available Mon-Fri, 9AM-5PM'
  },
  {
    icon: MapPin,
    title: 'Campus Location',
    details: 'Riphah International College',
    subtitle: 'Thokar Campus, Lahore'
  },
  {
    icon: Clock,
    title: 'Office Hours',
    details: 'Mon-Fri: 9AM-5PM',
    subtitle: 'Sat: 9AM-2PM'
  }
];

const teamContacts = [
  {
    name: 'M. Zia Shaukat',
    role: 'Campus Head',
    email: 'm.ziashaukat@yahoo.com', // Email not provided
    // phone: '+923044756144',
    image: '/CC-Team/ZiaShaukat.jpg'
  },
  {
    name: 'Syed Moin Shah',
    role: 'HOD Computer Science',
    email: 'moinhassan3@gmail.com',
    phone: '+923044756144',
    image: '/CC-Team/Moin.jpg'
  }
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
  
    const payload = {
      ...formData,
      access_key: "bb6aef5e-b4b7-4fed-bdd1-a494672fafd3",
      subject: `Code Clash Inquiry | ${formData.subject}`,
    };
  
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
  
      if (res.ok) {
        alert("Message sent successfully!");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        alert("Failed to send message. Try again.");
      }
    } catch (error) {
      alert("Network error. Please check your connection.");
    }
  };
  

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="pt-2">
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
              {/* <MessageCircle className="h-12 w-12 text-blue-400" /> */}
              <h1 className="text-4xl md:text-5xl font-bold">
                Get In <span className="gradient-text">Touch</span>
              </h1>
            </div>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
              Have questions about Code Clash Season 4? We're here to help!
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full text-center border-border/50 hover:border-primary/50 transition-colors">
                  <CardContent className="p-6">
                    <div className="bg-primary/10 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                      <info.icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{info.title}</h3>
                    <p className="text-foreground font-medium mb-1">{info.details}</p>
                    <p className="text-sm text-muted-foreground">{info.subtitle}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form and Map */}
      <section className="pb-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Send className="h-5 w-5 text-primary" />
                    <span>Send us a Message</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <form
                    onSubmit={handleSubmit}
                    className="space-y-4"
                    noValidate
                  >
                    {/* Web3Forms Hidden Fields */}
                    <input
                      type="hidden"
                      name="access_key"
                      value={"bb6aef5e-b4b7-4fed-bdd1-a494672fafd3"}
                    />
                    {/* <input type="hidden" name="redirect" value="https://codeclash.vercel.app/thank-you" /> */}
                    <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />

                    {/* Name + Email */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Name</Label>
                        <Input
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          placeholder="Your full name"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          placeholder="your.email@example.com"
                        />
                      </div>
                    </div>

                    {/* Subject */}
                    <div className="space-y-2">
                      <Label htmlFor="subject">Subject</Label>
                      <Input
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        placeholder="What's this about?"
                      />
                    </div>

                    {/* Message */}
                    <div className="space-y-2">
                      <Label htmlFor="message">Message</Label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        placeholder="Tell us more about your inquiry..."
                        rows={6}
                      />
                    </div>

                    {/* Submit */}
                    <Button type="submit" className="w-full">
                      <Send className="mr-2 h-4 w-4" />
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>

            {/* Map */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Card className="h-full border-border/50">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <MapPin className="h-5 w-5 text-primary" />
                    <span>Find Us</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="aspect-video h-64 w-full mx-auto rounded-lg overflow-hidden">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4427.8896693647275!2d74.24568012879203!3d31.473097748548515!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3919034a190c7019%3A0x80260aad57281c53!2sRiphah%20International%20College%2C%20Thokar%20Campus-I%2C%20Lahore!5e0!3m2!1sen!2s!4v1752840730541!5m2!1sen!2s"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                  <div className="p-6 space-y-4">
                    <div className="flex items-start space-x-3">
                      <Building className="h-5 w-5 text-primary mt-0.5" />
                      <div>
                        <h4 className="font-semibold">Riphah International College</h4>
                        <p className="text-sm text-muted-foreground">
                          Thokar Campus<br />
                        </p>
                      </div>
                    </div>
                    <a 
                    href={`https://maps.app.goo.gl/vYV8Ta9E4v53eB4P7`}
                    className='' >
                      <Button variant="outline" className="w-full mt-5">
                        <ExternalLink className="mr-2 h-4 w-4" />
                        View on Google Maps
                      </Button>
                    </a>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team Contacts */}
      <section className="py-20 bg-card/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Meet Our <span className="gradient-text">Head Organizers</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Get in touch with our team leaders for specific inquiries
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {teamContacts.map((contact, index) => (
              <motion.div
                key={contact.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="text-center border-border/50 hover:border-primary/50 transition-colors">
                  <CardContent className="p-6">
                    <div className="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden">
                      <Image
                        src={contact.image}
                        alt={contact.name}
                        width={96}
                        height={96}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h3 className="text-lg font-semibold mb-1">{contact.name}</h3>
                    <p className="text-sm text-primary mb-4">{contact.role}</p>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center justify-center space-x-2">
                        <Mail className="h-4 w-4 text-muted-foreground" />
                        <a
                          href={`mailto:${contact.email}`}
                          className="text-muted-foreground hover:underline"
                        >
                          {contact.email}
                        </a>
                      </div>
                      {/* <div className="flex items-center justify-center space-x-2">
                        <Phone className="h-4 w-4 text-muted-foreground" />
                        <a
                          href={`tel:${contact.phone}`}
                          className="text-muted-foreground hover:underline"
                        >
                          {contact.phone}
                        </a>
                      </div> */}
                    </div>

                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      {/* <section className="py-20  bg-gradient-to-r from-blue-900/30 to-blue-800/10 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="flex items-center justify-center space-x-4">
              <Users className="h-8 w-8 text-blue-300" />
              <h2 className="text-3xl md:text-4xl font-bold">
                Join Our Community
              </h2>
            </div>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Stay connected with Code Clash updates, announcements, and connect with fellow participants
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button size="lg" className="bg-white text-blue-900 hover:bg-blue-50">
                <MessageCircle className="mr-2 h-4 w-4" />
                Join Discord
              </Button>
              <Button size="lg" variant="outline" className="border-blue-300 text-blue-100 hover:bg-blue-100/10">
                <Mail className="mr-2 h-4 w-4" />
                Subscribe to Newsletter
              </Button>
            </div>
          </motion.div>
        </div>
      </section> */}
    </div>
  );
}