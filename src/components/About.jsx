import React, { useState } from 'react'

export default function About() {
  const [activeTab, setActiveTab] = useState('mission')

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Tabs */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-white rounded-full shadow-lg p-1">
            {['mission', 'vision', 'values'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-8 py-3 rounded-full capitalize font-medium transition ${
                  activeTab === tab 
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="bg-white rounded-3xl shadow-2xl p-12">
          {activeTab === 'mission' && (
            <div className="text-center max-w-3xl mx-auto">
              <div className="text-7xl mb-6">🎯</div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Mission</h2>
              <p className="text-xl text-gray-600 leading-relaxed">
                To empower students with the skills and confidence to build innovative technology 
                solutions that make a difference in the world.
              </p>
            </div>
          )}

          {activeTab === 'vision' && (
            <div className="text-center max-w-3xl mx-auto">
              <div className="text-7xl mb-6">🚀</div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Vision</h2>
              <p className="text-xl text-gray-600 leading-relaxed">
                A world where quality tech education is accessible to everyone, everywhere.
              </p>
            </div>
          )}

          {activeTab === 'values' && (
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { emoji: '💡', title: 'Innovation', desc: 'Always learning, always improving' },
                { emoji: '🤝', title: 'Community', desc: 'Supporting each other to succeed' },
                { emoji: '✨', title: 'Excellence', desc: 'Never settling for good enough' }
              ].map((val, i) => (
                <div key={i} className="text-center p-6 rounded-xl hover:bg-gray-50 transition">
                  <div className="text-5xl mb-4">{val.emoji}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{val.title}</h3>
                  <p className="text-gray-600">{val.desc}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Team Section */}
        <div className="mt-20">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Meet the Team</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'Dr. Sarah Chen', role: 'Founder', emoji: '👩‍🏫' },
              { name: 'Prof. James Wilson', role: 'Head of AI', emoji: '👨‍🔬' },
              { name: 'Lisa Rodriguez', role: 'Student Success', emoji: '👩‍💼' }
            ].map((person, i) => (
              <div key={i} className="bg-white rounded-xl shadow-lg p-8 text-center hover:shadow-2xl transition">
                <div className="text-7xl mb-4">{person.emoji}</div>
                <h3 className="text-xl font-bold text-gray-900">{person.name}</h3>
                <p className="text-blue-600">{person.role}</p>
                <p className="text-sm text-gray-500 mt-4">15+ years in tech education</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}