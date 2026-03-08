import React from 'react'
import { 
  Heart, 
  Facebook, 
  Twitter, 
  Instagram, 
  Youtube, 
  Linkedin,
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  ChevronRight,
  Award,
  BookOpen,
  Code,
  Video,
  Image
} from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { name: 'Home', href: '#', icon: <ChevronRight className="w-4 h-4" /> },
    { name: 'About Us', href: '#', icon: <ChevronRight className="w-4 h-4" /> },
    { name: 'Courses', href: '#', icon: <ChevronRight className="w-4 h-4" /> },
    { name: 'Contact', href: '#', icon: <ChevronRight className="w-4 h-4" /> },
    { name: 'FAQs', href: '#', icon: <ChevronRight className="w-4 h-4" /> }
  ]

  const courses = [
    { name: 'Microsoft Office', href: '#', icon: <BookOpen className="w-4 h-4" /> },
    { name: 'Graphic Design', href: '#', icon: <Image className="w-4 h-4" /> },
    { name: 'Video Editing', href: '#', icon: <Video className="w-4 h-4" /> },
    { name: 'Frontend Web Dev', href: '#', icon: <Code className="w-4 h-4" /> },
    { name: 'Certification', href: '#', icon: <Award className="w-4 h-4" /> }
  ]

  const contactInfo = [
    { icon: <Phone className="w-5 h-5" />, text: '+92 300 1234567' },
    { icon: <Mail className="w-5 h-5" />, text: 'info@pcccomputer.edu.pk' },
    { icon: <MapPin className="w-5 h-5" />, text: '123 Main Boulevard, Gulberg, Lahore' },
    { icon: <Clock className="w-5 h-5" />, text: 'Mon-Fri: 9am-8pm | Sat: 10am-4pm' }
  ]

  const socialMedia = [
    { icon: <Facebook />, href: '#', name: 'Facebook', color: 'hover:bg-blue-600' },
    { icon: <Twitter />, href: '#', name: 'Twitter', color: 'hover:bg-sky-500' },
    { icon: <Instagram />, href: '#', name: 'Instagram', color: 'hover:bg-pink-600' },
    { icon: <Youtube />, href: '#', name: 'YouTube', color: 'hover:bg-red-600' },
    { icon: <Linkedin />, href: '#', name: 'LinkedIn', color: 'hover:bg-blue-700' }
  ]

  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          
          {/* About Section */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Code className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                PCC Computer
              </h3>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Empowering students with industry-relevant tech skills since 2010. 
              Join thousands of successful graduates in your tech journey.
            </p>
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <Heart className="w-4 h-4 text-red-500 fill-current" />
              <span>Making tech education accessible</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 relative inline-block">
              Quick Links
              <span className="absolute bottom-0 left-0 w-12 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600"></span>
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href}
                    className="flex items-center gap-2 text-gray-400 hover:text-white transition group"
                  >
                    <span className="text-blue-500 group-hover:translate-x-1 transition">
                      {link.icon}
                    </span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Courses */}
          <div>
            <h3 className="text-lg font-semibold mb-4 relative inline-block">
              Popular Courses
              <span className="absolute bottom-0 left-0 w-12 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600"></span>
            </h3>
            <ul className="space-y-2">
              {courses.map((course, index) => (
                <li key={index}>
                  <a 
                    href={course.href}
                    className="flex items-center gap-2 text-gray-400 hover:text-white transition group"
                  >
                    <span className="text-purple-500">{course.icon}</span>
                    {course.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4 relative inline-block">
              Get In Touch
              <span className="absolute bottom-0 left-0 w-12 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600"></span>
            </h3>
            <ul className="space-y-3">
              {contactInfo.map((item, index) => (
                <li key={index} className="flex items-start gap-3 text-gray-400">
                  <span className="text-blue-500 mt-1">{item.icon}</span>
                  <span className="text-sm">{item.text}</span>
                </li>
              ))}
            </ul>

            {/* Social Icons */}
            <div className="mt-6">
              <h4 className="text-sm font-medium text-gray-300 mb-3">Follow Us</h4>
              <div className="flex gap-2">
                {socialMedia.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    className={`w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:scale-110 transition-all duration-300 ${social.color}`}
                    aria-label={social.name}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="border-t border-gray-800 pt-8 pb-6">
          <div className="grid md:grid-cols-2 items-center gap-6">
            <div>
              <h3 className="text-xl font-bold mb-2">Subscribe to Our Newsletter</h3>
              <p className="text-gray-400 text-sm">
                Get the latest updates on new courses, tech tips, and special offers.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1 relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full bg-gray-800 text-white pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2">
                <Send className="w-4 h-4" />
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 mt-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <div className="text-sm text-gray-400">
              © {currentYear} PCC Computer School. All rights reserved.
            </div>

            {/* Bottom Links */}
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <a href="#" className="text-gray-400 hover:text-white transition">
                Privacy Policy
              </a>
              <span className="text-gray-600">|</span>
              <a href="#" className="text-gray-400 hover:text-white transition">
                Terms of Service
              </a>
              <span className="text-gray-600">|</span>
              <a href="#" className="text-gray-400 hover:text-white transition">
                Sitemap
              </a>
              <span className="text-gray-600">|</span>
              <a href="#" className="text-gray-400 hover:text-white transition">
                Careers
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Bottom Wave */}
      <div className="mt-8 h-1 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600"></div>
    </footer>
  )
}