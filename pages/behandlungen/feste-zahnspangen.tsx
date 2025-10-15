import React from 'react'
import Layout from '@/components/Layout'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { 
  ShieldCheckIcon,
  SparklesIcon,
  ClockIcon,
  CpuChipIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  WrenchScrewdriverIcon
} from '@heroicons/react/24/outline'
import Link from 'next/link'

const FesteZahnspangenPage: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const advantages = [
    'Bewährte Methode seit Jahrzehnten',
    'Präzise Kontrolle der Zahnbewegung',
    'Geeignet für komplexe Fälle',
    'Kontinuierliche Krafteinwirkung',
    'Verschiedene Bracket-Materialien',
    'Optimale Ergebnisse bei Jugendlichen'
  ]

  const bracketTypes = [
    {
      name: 'Metallbrackets',
      description: 'Bewährte Standardlösung mit höchster Effizienz',
      features: ['Sehr robust', 'Kostengünstig', 'Schnelle Behandlung'],
      icon: <WrenchScrewdriverIcon className="w-8 h-8" />
    },
    {
      name: 'Keramikbrackets',
      description: 'Zahnfarbene Brackets für eine dezente Optik',
      features: ['Unauffällig', 'Biokompatibel', 'Fleckenresistent'],
      icon: <SparklesIcon className="w-8 h-8" />
    },
    {
      name: 'Selbstligierende Brackets',
      description: 'Moderne Brackets ohne Gummiringe',
      features: ['Weniger Termine', 'Bessere Hygiene', 'Komfortabler'],
      icon: <CpuChipIcon className="w-8 h-8" />
    }
  ]

  const treatmentSteps = [
    'Ausführliche Diagnostik und Behandlungsplanung',
    'Professionelle Zahnreinigung vor Behandlungsbeginn',
    'Präzise Bracket-Positionierung mit modernen Hilfsmitteln',
    'Regelmäßige Kontrollen und Drahtaktivierungen',
    'Abschluss mit Retainer für dauerhaften Erfolg'
  ]

  return (
    <Layout
      title="Feste Zahnspangen in Bonn | KFO³ Dr. Jan Altrock | Metallbrackets & Keramikbrackets"
      description="Feste Zahnspangen in Bonn: Bewährte kieferorthopädische Behandlung mit Metallbrackets, Keramikbrackets oder selbstligierenden Systemen. Erfahrung seit 2015."
      keywords="feste Zahnspange Bonn, Metallbrackets, Keramikbrackets, selbstligierende Brackets, Kieferorthopädie Bonn, Dr. Altrock"
      canonical="https://kfo3.de/behandlungen/feste-zahnspangen"
    >
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-blue-50 via-white to-purple-50 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse-slow"></div>
          <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm border border-gray-200 text-sm font-medium text-kfo-blue mb-6">
                <ShieldCheckIcon className="w-4 h-4 mr-2" />
                Bewährte Methode
              </div>

              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                <span className="text-gradient">Feste</span>{' '}
                Zahnspangen
              </h1>

              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Die bewährte Lösung für präzise Zahnkorrekturen. Mit modernen Bracket-Systemen 
                erreichen wir auch bei komplexen Fällen optimale Ergebnisse.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  href="/kontakt#termin" 
                  className="btn-primary inline-flex items-center justify-center px-8 py-4 text-lg font-semibold group"
                >
                  Beratung vereinbaren
                  <ArrowRightIcon className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                
                <Link 
                  href="/behandlungen" 
                  className="btn-outline inline-flex items-center justify-center px-8 py-4 text-lg font-semibold"
                >
                  Alle Behandlungen
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="relative">
                <div className="w-full h-96 bg-gradient-to-br from-blue-100 to-purple-100 rounded-3xl shadow-strong overflow-hidden">
                  {/* Floating Elements */}
                  <motion.div 
                    className="absolute top-1/4 left-1/4 w-16 h-16 bg-white rounded-2xl shadow-soft flex items-center justify-center"
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <ShieldCheckIcon className="w-8 h-8 text-blue-500" />
                  </motion.div>
                  
                  <motion.div 
                    className="absolute bottom-1/4 right-1/3 w-20 h-20 bg-white rounded-2xl shadow-soft flex items-center justify-center"
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                  >
                    <WrenchScrewdriverIcon className="w-10 h-10 text-purple-500" />
                  </motion.div>
                  
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-5xl font-bold text-gradient mb-4">
                        Präzise
                      </div>
                      <p className="text-kfo-blue font-semibold text-lg">
                        Zahnkorrektur
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Advantages Section */}
      <section className="py-20 bg-white" ref={ref}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Warum <span className="text-gradient">feste Zahnspangen</span>?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Feste Zahnspangen sind die bewährteste Methode der Kieferorthopädie 
              und ermöglichen präzise Korrekturen auch bei komplexen Zahnfehlstellungen.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {advantages.map((advantage, index) => (
              <motion.div
                key={advantage}
                className="flex items-center space-x-4 p-6 bg-gray-50 rounded-2xl"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <CheckCircleIcon className="w-5 h-5 text-white" />
                </div>
                <span className="text-gray-800 font-medium">{advantage}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bracket Types */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              <span className="text-gradient">Bracket-Systeme</span> im Vergleich
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Je nach Ihren Wünschen und Anforderungen wählen wir das optimale Bracket-System für Sie aus.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {bracketTypes.map((type, index) => (
              <motion.div
                key={type.name}
                className="bg-white rounded-3xl shadow-soft p-8 text-center hover:shadow-medium transition-shadow duration-300"
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center text-white mx-auto mb-6">
                  {type.icon}
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{type.name}</h3>
                <p className="text-gray-600 mb-6">{type.description}</p>
                
                <div className="space-y-3">
                  {type.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center justify-center space-x-2">
                      <CheckCircleIcon className="w-5 h-5 text-green-500 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Treatment Process */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Der <span className="text-gradient">Behandlungsablauf</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Von der ersten Beratung bis zum strahlenden Lächeln - 
              so läuft Ihre Behandlung mit festen Zahnspangen ab.
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            {treatmentSteps.map((step, index) => (
              <motion.div
                key={step}
                className="flex items-start space-x-6 mb-8 last:mb-0"
                initial={{ opacity: 0, x: -50 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
              >
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                  {index + 1}
                </div>
                <div className="flex-1 pt-2">
                  <p className="text-lg text-gray-800 leading-relaxed">{step}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Bereit für Ihr neues Lächeln?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Vereinbaren Sie jetzt einen Beratungstermin und erfahren Sie, 
              welches Bracket-System am besten zu Ihnen passt.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/kontakt#termin" 
                className="inline-flex items-center bg-white text-blue-600 font-semibold px-8 py-4 rounded-xl hover:bg-gray-100 transition-colors duration-300 group"
              >
                Jetzt Termin vereinbaren
                <ArrowRightIcon className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <a 
                href="tel:+492285507879" 
                className="inline-flex items-center border-2 border-white text-white font-semibold px-8 py-4 rounded-xl hover:bg-white hover:text-blue-600 transition-colors duration-300"
              >
                0228 550 7879
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  )
}

export default FesteZahnspangenPage
