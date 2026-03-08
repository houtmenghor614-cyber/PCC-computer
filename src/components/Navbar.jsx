import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'  // Import Link and useLocation

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()  // Get current location for active link

  // Change navbar style on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false)
  }, [location])

  // Function to check if link is active
  const isActive = (path) => {
    return location.pathname === path
  }

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-white/95 backdrop-blur-md shadow-lg py-2' 
        : 'bg-white py-4'
    }`}>
      <div className="container mx-auto px-4 md:px-56">
        <div className="flex justify-between items-center">
          {/* Logo with gradient text - wrapped in Link */}
          <Link to="/" className="flex items-center space-x-3">
            <div className="relative">
              <img 
                src="./img/logo pcc.jpg" 
                alt="PCC Computer School" 
                className="w-14 h-14 rounded-xl object-cover shadow-md"
              />
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full animate-pulse"></div>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                PCC Computer
              </h1>
              <p className="text-xs text-gray-500">School of Technology</p>
            </div>
          </Link>

          {/* Desktop Menu with hover effects */}
          <div className="hidden md:flex items-center space-x-8">
            <Link 
              to="/" 
              className={`relative font-medium group ${
                isActive('/') ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'
              }`}
            >
              Home
              <span className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 transition-all duration-300 ${
                isActive('/') ? 'w-full' : 'w-0 group-hover:w-full'
              }`}></span>
            </Link>
            
            <Link 
              to="/about" 
              className={`relative font-medium group ${
                isActive('/about') ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'
              }`}
            >
              About
              <span className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 transition-all duration-300 ${
                isActive('/about') ? 'w-full' : 'w-0 group-hover:w-full'
              }`}></span>
            </Link>
            
            <Link 
              to="/courses" 
              className={`relative font-medium group ${
                isActive('/courses') ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'
              }`}
            >
              Courses
              <span className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 transition-all duration-300 ${
                isActive('/courses') ? 'w-full' : 'w-0 group-hover:w-full'
              }`}></span>
            </Link>
            
            <Link 
              to="/contact" 
              className={`relative font-medium group ${
                isActive('/contact') ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'
              }`}
            >
              Contact
              <span className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 transition-all duration-300 ${
                isActive('/contact') ? 'w-full' : 'w-0 group-hover:w-full'
              }`}></span>
            </Link>
            
            {/* CTA Button - wrapped in Link */}
          </div>

          {/* Mobile Menu Button with animation */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden relative w-10 h-10 flex flex-col justify-center items-center group"
            aria-label="Toggle menu"
          >
            <span className={`w-6 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 transition-all duration-300 ${
              isOpen ? 'rotate-45 translate-y-1.5' : ''
            }`}></span>
            <span className={`w-6 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 my-1.5 transition-all duration-300 ${
              isOpen ? 'opacity-0' : ''
            }`}></span>
            <span className={`w-6 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 transition-all duration-300 ${
              isOpen ? '-rotate-45 -translate-y-1.5' : ''
            }`}></span>
          </button>
        </div>

        {/* Mobile Menu with smooth animation */}
        <div className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${
          isOpen ? 'max-h-96 opacity-100 mt-4' : 'max-h-0 opacity-0'
        }`}>
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-4">
            <div className="flex flex-col space-y-2">
              <Link 
                to="/" 
                className={`px-4 py-3 rounded-xl transition-all duration-300 flex items-center ${
                  isActive('/') 
                    ? 'bg-white text-blue-600 font-medium' 
                    : 'text-gray-700 hover:text-blue-600 hover:bg-white font-medium'
                }`}
                onClick={() => setIsOpen(false)}
              >
                <svg className="w-5 h-5 mr-3 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                Home
              </Link>
              
              <Link 
                to="/about" 
                className={`px-4 py-3 rounded-xl transition-all duration-300 flex items-center ${
                  isActive('/about') 
                    ? 'bg-white text-blue-600 font-medium' 
                    : 'text-gray-700 hover:text-blue-600 hover:bg-white font-medium'
                }`}
                onClick={() => setIsOpen(false)}
              >
                <svg className="w-5 h-5 mr-3 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                About
              </Link>
              
              <Link 
                to="/courses" 
                className={`px-4 py-3 rounded-xl transition-all duration-300 flex items-center ${
                  isActive('/courses') 
                    ? 'bg-white text-blue-600 font-medium' 
                    : 'text-gray-700 hover:text-blue-600 hover:bg-white font-medium'
                }`}
                onClick={() => setIsOpen(false)}
              >
                <svg className="w-5 h-5 mr-3 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
                Courses
              </Link>
              
              <Link 
                to="/contact" 
                className={`px-4 py-3 rounded-xl transition-all duration-300 flex items-center ${
                  isActive('/contact') 
                    ? 'bg-white text-blue-600 font-medium' 
                    : 'text-gray-700 hover:text-blue-600 hover:bg-white font-medium'
                }`}
                onClick={() => setIsOpen(false)}
              >
                <svg className="w-5 h-5 mr-3 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Contact
              </Link>
              
              {/* Mobile CTA Button - wrapped in Link */}
            </div>
          </div>
        </div>
      </div>

      {/* Decorative bottom border */}
      <div className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 transform scale-x-0 transition-transform duration-500 ${
        scrolled ? 'scale-x-100' : ''
      }`}></div>
    </nav>
  )
}