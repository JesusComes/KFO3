import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRightIcon } from '@heroicons/react/24/outline'

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-50 via-white to-pink-50">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse-slow"></div>
        <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-1/4 left-1/3 w-56 h-56 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse-slow" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div 
            className="text-center lg:text-left"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Badge */}
            <motion.div
              className="inline-flex items-center px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm border border-gray-200 text-sm font-medium text-kfo-blue mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              🧮 Innovative Kieferorthopädie in Bonn
            </motion.div>

            {/* Main Headline */}
            <motion.h1 
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Praxis für{' '}
              <span className="text-gradient">innovative</span>{' '}
              Kieferorthopädie
            </motion.h1>

            {/* Tagline */}
            <motion.p 
              className="text-2xl font-semibold text-kfo-blue mb-4 font-display"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              smart. ästhetisch. persönlich.
            </motion.p>

            {/* Description */}
            <motion.p 
              className="text-lg text-gray-600 mb-8 leading-relaxed max-w-2xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              Ihre Fachzahnarztpraxis für <strong>Kieferorthopädie</strong> in Bonn-Kessenich. 
              Wir korrigieren die Zähne von Patienten jeden Alters mit den modernsten 
              Verfahren der digitalen Kieferorthopädie.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.0 }}
            >
              <Link 
                href="/kontakt#termin" 
                className="btn-primary inline-flex items-center justify-center px-8 py-4 text-lg font-semibold group"
              >
                Beratungstermin vereinbaren
                <ArrowRightIcon className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <Link 
                href="/behandlungen" 
                className="btn-outline inline-flex items-center justify-center px-8 py-4 text-lg font-semibold"
              >
                Behandlungen entdecken
              </Link>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div 
              className="mt-12 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-8 text-sm text-gray-600"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.2 }}
            >
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span>Digitale Kieferorthopädie</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <span>Fachzahnarzt für KFO</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                <span>Künstliche Intelligenz</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Hero Image/Illustration */}
          <motion.div 
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="relative">
              {/* Main Image Placeholder */}
              <div className="relative w-full h-96 lg:h-[500px] bg-gradient-to-br from-blue-100 to-pink-100 rounded-3xl shadow-strong overflow-hidden">
                {/* Floating Elements */}
                <motion.div 
                  className="absolute top-1/4 left-1/4 w-16 h-16 bg-white rounded-2xl shadow-soft flex items-center justify-center"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                >
                  <div className="text-2xl">🧮</div>
                </motion.div>
                
                <motion.div 
                  className="absolute top-1/3 right-1/4 w-12 h-12 bg-blue-500 rounded-full opacity-20"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                ></motion.div>
                
                <motion.div 
                  className="absolute bottom-1/4 left-1/3 w-20 h-20 bg-white rounded-2xl shadow-soft flex items-center justify-center"
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                >
                  <div className="text-3xl font-bold text-gradient">KFO<sup className="text-lg">3</sup></div>
                </motion.div>
                
                <motion.div 
                  className="absolute bottom-1/3 right-1/3 w-14 h-14 bg-pink-500 rounded-full opacity-20"
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                ></motion.div>
                
                {/* Center Content */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-6xl font-bold text-gradient mb-4 font-display">
                      KFO<sup className="text-3xl">3</sup>
                    </div>
                    <p className="text-kfo-blue font-semibold text-lg">
                      Dr. Jan Altrock
                    </p>
                    <p className="text-gray-600 text-sm">
                      Digitale Kieferorthopädie
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating Cards */}
              <motion.div 
                className="absolute -top-6 -right-6 bg-white rounded-2xl shadow-strong p-4 max-w-xs"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 1.4 }}
              >
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">Modernste Technik</p>
                    <p className="text-xs text-gray-600">KI-optimierte Behandlung</p>
                  </div>
                </div>
              </motion.div>
              
              <motion.div 
                className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-strong p-4 max-w-xs"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 1.6 }}
              >
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">Seit 2015</p>
                    <p className="text-xs text-gray-600">Erfahrung in Bonn</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Hero