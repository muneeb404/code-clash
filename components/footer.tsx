"use client"
import Link from "next/link"
import { Mail, MapPin, Calendar, Phone, Globe, Cpu, Users, PartyPopper, Cake } from "lucide-react"
import Image from "next/image"
import { motion } from "framer-motion"
import logo from "@/public/CC-Logo.png"

export function Footer() {
  const stats = [
    { icon: PartyPopper, label: "All Season Participants", value: "2,000+" },
    { icon: Cpu, label: "Tech Stacks", value: "15+" },
    { icon: Cake, label: "Seasons Celebrated", value: "4" },
    { icon: Users, label: "Community Reached", value: "5,000+" },
  ]

  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stats Section - Hidden on mobile, visible on tablet+ */}
        <motion.div
          className="hidden md:block py-8 lg:py-12 border-b border-border"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="text-center group"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="w-12 h-12 lg:w-16 lg:h-16 bg-primary/10 rounded-xl lg:rounded-2xl flex items-center justify-center mx-auto mb-3 lg:mb-4 group-hover:bg-primary/20 transition-colors">
                  <stat.icon className="h-6 w-6 lg:h-8 lg:w-8 text-primary" />
                </div>
                <div className="text-2xl lg:text-3xl font-bold text-foreground mb-1">{stat.value}</div>
                <div className="text-xs lg:text-sm text-muted-foreground font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Main Footer Content */}
        <div className="py-12 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Company Info - Full width on mobile, spans more on desktop */}
            <motion.div
              className="md:col-span-2 lg:col-span-5 space-y-4 lg:space-y-6"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div>
                <Link href="/" className="flex items-center space-x-3 mb-4 lg:mb-6">
                  <div className="w-10 h-10 lg:w-12 lg:h-12 bg-muted/50 rounded-lg lg:rounded-xl flex items-center justify-center">
                    <Image
                      className="w-6 h-6 lg:w-8 lg:h-8"
                      src={logo || "/placeholder.svg"}
                      alt="logo"
                      width={32}
                      height={32}
                      priority
                    />
                  </div>
                  <div>
                    <span className="text-xl lg:text-2xl font-bold">Code Clash</span>
                    <div className="text-xs lg:text-sm text-primary font-semibold">Season 4</div>
                  </div>
                </Link>
                <p className="text-sm lg:text-base text-muted-foreground leading-relaxed mb-4 lg:mb-6">
                  The ultimate university coding competition organized by the Department of Computer Science at Riphah
                  International College Thokar Campus. Join us for an exciting journey of innovation, collaboration, and
                  technical excellence.
                </p>
              </div>

              {/* Contact Cards - Stack on mobile, side by side on larger screens */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 lg:gap-4">
                <div className="bg-muted/50 rounded-lg lg:rounded-xl p-3 lg:p-4 border border-border">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 lg:w-10 lg:h-10 flex-shrink-0 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Phone className="h-4 w-4 lg:h-5 lg:w-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-xs lg:text-sm font-semibold text-foreground">Call Us</div>
                      <div className="text-xs lg:text-sm text-muted-foreground">+92 XXX XXXXXXX</div>
                    </div>
                  </div>
                </div>
                <div className="bg-muted/50 rounded-lg lg:rounded-xl p-3 lg:p-4 border border-border">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 lg:w-10 lg:h-10 flex-shrink-0 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Mail className="h-4 w-4 lg:h-5 lg:w-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-xs lg:text-sm font-semibold text-foreground">Email Us</div>
                      <div className="text-xs lg:text-sm text-muted-foreground">codeclash@gmail.com</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Navigation Links */}
            <motion.div
              className="lg:col-span-2 space-y-4 lg:space-y-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <h3 className="text-base lg:text-lg font-semibold text-foreground">Navigation</h3>
              <ul className="grid grid-cols-2 md:grid-cols-1 gap-2 lg:gap-3">
                {["About", "Projects", "Team", "Gallery", "FAQs"].map((item) => (
                  <li key={item}>
                    <Link
                      href={`/${item.toLowerCase()}`}
                      className="text-sm lg:text-base text-muted-foreground hover:text-primary transition-colors flex items-center group"
                    >
                      <span className="w-1 h-1 lg:w-1.5 lg:h-1.5 bg-muted-foreground rounded-full mr-2 lg:mr-3 group-hover:bg-primary transition-colors"></span>
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Event Information */}
            <motion.div
              className="md:col-span-2 lg:col-span-3 space-y-4 lg:space-y-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <h3 className="text-base lg:text-lg font-semibold text-foreground">Event Information</h3>
              <div className="space-y-3 lg:space-y-4">
                <div className="bg-primary/5 rounded-lg lg:rounded-xl p-3 lg:p-4 border border-primary/20">
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 lg:w-10 lg:h-10 flex-shrink-0 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Calendar className="h-4 w-4 lg:h-5 lg:w-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-sm lg:text-base font-semibold text-foreground">Event Date</div>
                      <div className="text-xs lg:text-sm text-muted-foreground">July 29, 2025</div>
                      <div className="text-xs lg:text-sm text-muted-foreground">9:00 AM PKT</div>
                    </div>
                  </div>
                </div>
                <div className="bg-green-500/20 rounded-lg lg:rounded-xl p-3 lg:p-4 border border-green-500/20">
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 lg:w-10 lg:h-10 flex-shrink-0 bg-green-500/10 rounded-lg flex items-center justify-center">
                      <MapPin className="h-4 w-4 lg:h-5 lg:w-5 text-green-500" />
                    </div>
                    <div>
                      <div className="text-sm lg:text-base font-semibold text-foreground">Venue</div>
                      <div className="text-xs lg:text-sm text-muted-foreground">
                        <a href="https://maps.app.goo.gl/begznNZdm5Jkt6Hx9">Al Karim Marquee, <br /> Sabzazar Block G Sabzazar Housing Scheme Phase 1 & 2 Lahore, 54000</a>
                      </div>
                      {/* <div className="text-xs lg:text-sm text-muted-foreground">Thokar Campus</div> */}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Organization Info */}
            <motion.div
              className="lg:col-span-2 space-y-4 lg:space-y-6"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <h3 className="text-base lg:text-lg font-semibold text-foreground">Organization</h3>
              <div className="bg-muted/50 rounded-lg lg:rounded-xl p-4 lg:p-6 border border-border">
                <div className="text-center flex flex-col">
                  <div className="w-8 h-8 lg:w-10 lg:h-10 flex flex-shrink-0 bg-muted rounded-lg  items-center justify-center mx-auto mb-3 lg:mb-4">
                    <Globe className="h-4 w-4 lg:h-5 lg:w-5 text-muted-foreground" />
                  </div>
                  {/* <div className="text-sm lg:text-base font-semibold text-foreground mb-2">
                    Department of Computer Science
                  </div> */}
                  <div className="text-xs lg:text-sm text-muted-foreground leading-relaxed">
                    <b className="text-white">Department of Computer Science, </b>
                    Riphah International College
                    <br />
                    Thokar Campus
                    <br />
                    Lahore, Pakistan
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Section */}
        <motion.div
          className="py-6 lg:py-8 border-t border-border"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex flex-col space-y-4 md:space-y-0 md:flex-row md:justify-between md:items-center">
            <div className="flex flex-col space-y-2 md:space-y-0 md:flex-row md:items-center md:space-x-6">
              <p className="text-xs lg:text-sm text-muted-foreground">
                © 2025 Code Clash Season 4. All rights reserved.
              </p>
              <div className="flex space-x-4 text-xs lg:text-sm">
                <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">
                  Privacy Policy
                </Link>
                <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">
                  Terms of Service
                </Link>
              </div>
            </div>
            <p className="text-xs lg:text-sm text-muted-foreground flex items-center">
              Made with <span className="text-red-500 mx-1 animate-pulse">❤️</span> by Department of Computer Science
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
