import React from 'react'
import Herosection from '../src/components/Herosection';
import Courses from '../src/components/Courses';
import About from '../src/components/About';
import Contact from '../src/components/Contact';

export default function HomePage() {
  return (
    <>
        <Herosection/>
        <About/>
        <Courses/>
        <Contact/>
    </>
  )
}
