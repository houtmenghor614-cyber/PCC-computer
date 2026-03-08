import React, { useState } from 'react'
import { 
  FileText, 
  Image, 
  Video, 
  Code, 
  Clock, 
  Users, 
  Star, 
  BookOpen,
  PenTool,
  Layout,
  Monitor,
  Edit3,
  Layers,
  Smartphone,
  Palette,
  Film,
  Camera,
  Mic,
  Scissors,
  Award,
  Download
} from 'lucide-react'

export default function Courses() {
  const [filter, setFilter] = useState('all')
  const [enrolledCourses, setEnrolledCourses] = useState([])

  const courses = [
    // Microsoft Office Courses
    {
      id: 1,
      title: 'Microsoft Office Mastery',
      category: 'office',
      icon: <FileText className="w-8 h-8" />,
      duration: '8 weeks',
      students: 3450,
      rating: 4.9,
      level: 'Beginner',
      description: 'Master Word, Excel, PowerPoint, and Outlook for professional productivity',
      tools: ['Word', 'Excel', 'PowerPoint', 'Outlook'],
      color: 'blue',
      popular: true
    },
    {
      id: 2,
      title: 'Advanced Excel & Data Analysis',
      category: 'office',
      icon: <FileText className="w-8 h-8" />,
      duration: '6 weeks',
      students: 2100,
      rating: 4.8,
      level: 'Intermediate',
      description: 'Pivot tables, macros, VBA, and data visualization techniques',
      tools: ['Excel', 'VBA', 'Power Query'],
      color: 'green',
      popular: false
    },
    {
      id: 3,
      title: 'PowerPoint Presentation Design',
      category: 'office',
      icon: <Monitor className="w-8 h-8" />,
      duration: '4 weeks',
      students: 1800,
      rating: 4.7,
      level: 'Beginner',
      description: 'Create stunning presentations with animations and professional layouts',
      tools: ['PowerPoint', 'Canva'],
      color: 'orange',
      popular: false
    },

    // Graphic Design Courses
    {
      id: 4,
      title: 'Adobe Photoshop Masterclass',
      category: 'graphic',
      icon: <Image className="w-8 h-8" />,
      duration: '10 weeks',
      students: 2800,
      rating: 4.9,
      level: 'Beginner to Advanced',
      description: 'Photo editing, digital art, retouching, and graphic design fundamentals',
      tools: ['Photoshop', 'Lightroom'],
      color: 'purple',
      popular: true
    },
    {
      id: 5,
      title: 'Adobe Illustrator & Vector Art',
      category: 'graphic',
      icon: <PenTool className="w-8 h-8" />,
      duration: '8 weeks',
      students: 1950,
      rating: 4.8,
      level: 'Intermediate',
      description: 'Logo design, illustrations, typography, and vector graphics',
      tools: ['Illustrator', 'Inkscape'],
      color: 'pink',
      popular: false
    },
    {
      id: 6,
      title: 'Canva for Beginners',
      category: 'graphic',
      icon: <Palette className="w-8 h-8" />,
      duration: '4 weeks',
      students: 3200,
      rating: 4.7,
      level: 'Beginner',
      description: 'Quick and easy graphic design for social media and marketing',
      tools: ['Canva', 'Adobe Express'],
      color: 'teal',
      popular: false
    },
    {
      id: 7,
      title: 'UI/UX Design Fundamentals',
      category: 'graphic',
      icon: <Layout className="w-8 h-8" />,
      duration: '8 weeks',
      students: 1450,
      rating: 4.8,
      level: 'Intermediate',
      description: 'Design user interfaces and experiences for web and mobile apps',
      tools: ['Figma', 'Adobe XD', 'Sketch'],
      color: 'indigo',
      popular: false
    },

    // Video Editor Courses
    {
      id: 8,
      title: 'Adobe Premiere Pro Mastery',
      category: 'video',
      icon: <Video className="w-8 h-8" />,
      duration: '12 weeks',
      students: 2200,
      rating: 4.9,
      level: 'Beginner to Advanced',
      description: 'Video editing, transitions, effects, color grading, and audio mixing',
      tools: ['Premiere Pro', 'Audition'],
      color: 'red',
      popular: true
    },
    {
      id: 9,
      title: 'After Effects & Motion Graphics',
      category: 'video',
      icon: <Film className="w-8 h-8" />,
      duration: '10 weeks',
      students: 1650,
      rating: 4.8,
      level: 'Intermediate',
      description: 'Create stunning animations, visual effects, and motion graphics',
      tools: ['After Effects', 'Cinema 4D'],
      color: 'purple',
      popular: false
    },
    {
      id: 10,
      title: 'DaVinci Resolve Color Grading',
      category: 'video',
      icon: <Camera className="w-8 h-8" />,
      duration: '6 weeks',
      students: 980,
      rating: 4.7,
      level: 'Intermediate',
      description: 'Professional color correction and grading for films and videos',
      tools: ['DaVinci Resolve'],
      color: 'orange',
      popular: false
    },
    {
      id: 11,
      title: 'CapCut Mobile Video Editing',
      category: 'video',
      icon: <Smartphone className="w-8 h-8" />,
      duration: '4 weeks',
      students: 2800,
      rating: 4.6,
      level: 'Beginner',
      description: 'Edit videos on your phone for TikTok, Instagram, and YouTube',
      tools: ['CapCut', 'InShot'],
      color: 'pink',
      popular: false
    },
    {
      id: 12,
      title: 'Sound Design & Audio Editing',
      category: 'video',
      icon: <Mic className="w-8 h-8" />,
      duration: '6 weeks',
      students: 750,
      rating: 4.8,
      level: 'Intermediate',
      description: 'Audio editing, noise reduction, and sound effects for videos',
      tools: ['Audacity', 'Adobe Audition'],
      color: 'green',
      popular: false
    },

    // Frontend Web Development
    {
      id: 13,
      title: 'HTML5 & CSS3 Fundamentals',
      category: 'frontend',
      icon: <Code className="w-8 h-8" />,
      duration: '6 weeks',
      students: 4200,
      rating: 4.9,
      level: 'Beginner',
      description: 'Learn HTML5 semantic tags, CSS3 styling, and responsive design basics',
      tools: ['HTML5', 'CSS3', 'VS Code'],
      color: 'blue',
      popular: true
    },
    {
      id: 14,
      title: 'Bootstrap 5 Masterclass',
      category: 'frontend',
      icon: <Layout className="w-8 h-8" />,
      duration: '4 weeks',
      students: 3800,
      rating: 4.8,
      level: 'Beginner',
      description: 'Build responsive websites quickly with Bootstrap framework',
      tools: ['Bootstrap 5', 'HTML5', 'CSS3'],
      color: 'purple',
      popular: true
    },
    {
      id: 15,
      title: 'Advanced CSS & Flexbox/Grid',
      category: 'frontend',
      icon: <Layers className="w-8 h-8" />,
      duration: '6 weeks',
      students: 2100,
      rating: 4.8,
      level: 'Intermediate',
      description: 'Master CSS layouts with Flexbox and Grid, animations, and transitions',
      tools: ['CSS3', 'SASS', 'PostCSS'],
      color: 'green',
      popular: false
    },
    {
      id: 16,
      title: 'Tailwind CSS Framework',
      category: 'frontend',
      icon: <Code className="w-8 h-8" />,
      duration: '4 weeks',
      students: 1650,
      rating: 4.7,
      level: 'Intermediate',
      description: 'Build modern websites quickly with utility-first Tailwind CSS',
      tools: ['Tailwind CSS', 'HTML5'],
      color: 'teal',
      popular: false
    },
    {
      id: 17,
      title: 'Responsive Web Design',
      category: 'frontend',
      icon: <Smartphone className="w-8 h-8" />,
      duration: '5 weeks',
      students: 2900,
      rating: 4.8,
      level: 'Beginner',
      description: 'Create websites that work perfectly on all devices',
      tools: ['HTML5', 'CSS3', 'Media Queries'],
      color: 'orange',
      popular: false
    },
    {
      id: 18,
      title: 'JavaScript for Frontend',
      category: 'frontend',
      icon: <Code className="w-8 h-8" />,
      duration: '8 weeks',
      students: 3100,
      rating: 4.9,
      level: 'Intermediate',
      description: 'Add interactivity to websites with JavaScript and DOM manipulation',
      tools: ['JavaScript', 'VS Code'],
      color: 'yellow',
      popular: true
    }
  ]

  const categories = [
    { id: 'all', name: 'All Courses', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'office', name: 'Microsoft Office', icon: <FileText className="w-4 h-4" /> },
    { id: 'graphic', name: 'Graphic Design', icon: <Image className="w-4 h-4" /> },
    { id: 'video', name: 'Video Editing', icon: <Video className="w-4 h-4" /> },
    { id: 'frontend', name: 'Frontend Web', icon: <Code className="w-4 h-4" /> }
  ]

  const filteredCourses = filter === 'all' 
    ? courses 
    : courses.filter(course => course.category === filter)

  const handleEnroll = (courseId) => {
    if (enrolledCourses.includes(courseId)) {
      setEnrolledCourses(enrolledCourses.filter(id => id !== courseId))
    } else {
      setEnrolledCourses([...enrolledCourses, courseId])
    }
  }

  const getCategoryCount = (categoryId) => {
    if (categoryId === 'all') return courses.length
    return courses.filter(c => c.category === categoryId).length
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pt-20">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Courses</h1>
          <p className="text-xl opacity-90 max-w-3xl">
            Choose from 18+ professional courses designed to boost your career
          </p>
        </div>
      </div>

      {/* Category Filter */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap gap-3 justify-center">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-medium transition-all duration-300 ${
                filter === cat.id
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg scale-105'
                  : 'bg-white text-gray-600 hover:bg-gray-100 shadow'
              }`}
            >
              {cat.icon}
              <span>{cat.name}</span>
              <span className={`ml-1 text-sm ${
                filter === cat.id ? 'text-white/80' : 'text-gray-400'
              }`}>
                ({getCategoryCount(cat.id)})
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Courses Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map((course) => (
            <div
              key={course.id}
              className={`bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 hover:scale-105 ${
                course.popular ? 'ring-2 ring-yellow-400 relative' : ''
              }`}
            >
              {course.popular && (
                <div className="absolute top-4 right-4 bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-xs font-bold z-10">
                  ⭐ Most Popular
                </div>
              )}
              
              {/* Header with color */}
              <div className={`h-2 bg-${course.color}-500`}></div>
              
              <div className="p-6">
                {/* Icon and Title */}
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 bg-${course.color}-100 rounded-xl text-${course.color}-600`}>
                    {course.icon}
                  </div>
                  <span className={`px-3 py-1 bg-${course.color}-100 text-${course.color}-600 rounded-full text-xs font-semibold`}>
                    {course.level}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-gray-800 mb-2">{course.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{course.description}</p>

                {/* Tools/Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {course.tools.map((tool, index) => (
                    <span key={index} className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">
                      {tool}
                    </span>
                  ))}
                </div>

                {/* Stats */}
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span>{course.students.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span>{course.rating}</span>
                  </div>
                </div>

                {/* Enroll Button */}
                <button
                  onClick={() => handleEnroll(course.id)}
                  className={`w-full py-3 rounded-xl font-semibold transition-all duration-300 ${
                    enrolledCourses.includes(course.id)
                      ? 'bg-green-500 text-white hover:bg-green-600'
                      : `bg-${course.color}-600 text-white hover:bg-${course.color}-700`
                  }`}
                >
                  {enrolledCourses.includes(course.id) ? '✓ Enrolled' : 'Enroll Now'}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredCourses.length === 0 && (
          <div className="text-center py-20">
            <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No courses found</h3>
            <p className="text-gray-500">Try selecting a different category</p>
          </div>
        )}
      </div>

      {/* Features Section */}
      <div className="bg-gray-50 py-16 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Why Learn With Us</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { icon: <Award className="w-8 h-8" />, title: 'Certified Courses', desc: 'Get industry-recognized certificates' },
              { icon: <Users className="w-8 h-8" />, title: 'Expert Instructors', desc: 'Learn from professionals' },
              { icon: <Download className="w-8 h-8" />, title: 'Lifetime Access', desc: 'Learn at your own pace' },
              { icon: <Star className="w-8 h-8" />, title: 'Projects & Portfolio', desc: 'Build real-world projects' }
            ].map((feature, i) => (
              <div key={i} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full flex items-center justify-center mx-auto mb-4">
                  {feature.icon}
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-500">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}