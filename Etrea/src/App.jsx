import React from 'react'
import Lenis from 'lenis'
import Hero from './components/Homepage/Hero';
import Navbar from './components/Homepage/Navbar';
import About from './components/Homepage/About';
import Works from './components/Homepage/Works';
import Footer from './components/Footer';

const App = () => {
  // Initialize Lenis
  const lenis = new Lenis();

  // Use requestAnimationFrame to continuously update the scroll
  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }

  requestAnimationFrame(raf);

  return (
    <main className='relative'>
      <Navbar />
      <Hero />
      <About />
      <Works />
      <Footer />
    </main>
  )
}

export default App
