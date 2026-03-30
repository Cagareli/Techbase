'use client'

import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const images = ['main.png', 'main1.png', 'main2.png']

const MainPage = () => {
  const [current, setCurrent] = useState(0)

  // Auto slide every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent(prev => (prev + 1) % images.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  const handlePrev = () => {
    setCurrent(prev => (prev - 1 + images.length) % images.length)
  }

  const handleNext = () => {
    setCurrent(prev => (prev + 1) % images.length)
  }

  return (
    <section className="my-6 pt-[3rem] flex flex-col items-center px-4 sm:px-6">
      <div className='w-full max-w-[1264px] relative overflow-hidden rounded-2xl h-[400px] sm:h-[500px]'>

        <AnimatePresence initial={false}>
          <motion.img
            key={images[current]}
            src={images[current]}
            alt="main"
            className='absolute w-full h-full object-cover'
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.5 }}
          />
        </AnimatePresence>

        {/* Left Arrow */}
        <button
          onClick={handlePrev}
          className='absolute top-1/2 left-2 -translate-y-1/2 bg-white/50 hover:bg-white/80 text-black rounded-full p-3 z-10 text-2xl font-bold'
        >
          &#8249; {/* Left arrow symbol */}
        </button>

        {/* Right Arrow */}
        <button
          onClick={handleNext}
          className='absolute top-1/2 right-2 -translate-y-1/2 bg-white/50 hover:bg-white/80 text-black rounded-full p-3 z-10 text-2xl font-bold'
        >
          &#8250; {/* Right arrow symbol */}
        </button>

        {/* Dots */}
        <div className='absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2'>
          {images.map((_, idx) => (
            <span
              key={idx}
              onClick={() => setCurrent(idx)}
              className={`w-3 h-3 rounded-full cursor-pointer ${
                idx === current ? 'bg-white' : 'bg-white/50'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default MainPage
