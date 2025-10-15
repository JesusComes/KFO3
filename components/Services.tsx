import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { ArrowRightIcon } from '@heroicons/react/24/outline'

const Services: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const services = [
    {
      title: 'Aligner-Therapie',
      subtitle: 'unauffällig. innovativ. präzise.',
      description: 'Die Alignertechnologie ist ein System aus mehreren herausnehmbaren, durchsichtigen Schienen. Nacheinander getragen rücken sie Ihre Zähne nach und nach in die richtige Position.',
      features: [
        'Für jedes Alter geeignet',
        'KI-optimierte Behandlung',
        'Weniger Termine durch digitale Scans',
        'Unsichtbare Zahnkorrektur'
      ],
      href: '/behandlungen/aligner',
      color: 'from-blue-500 to-cyan-500',
      icon: '🧮'
    },
    {
      title: 'Lingualtechnik',
      subtitle: 'innenliegend. schonend. präzise.',
      description: 'Bei der Lingualtechnik handelt es sich um eine unsichtbare, feste Zahnspange, die auf der Zahninnenseite befestigt wird. Kombiniert mit intelligenten Drähten.',
      features: [
        'Völlig unsichtbar von außen',
        'SureSmile® Technologie',
        'Einzigartig im Köln-Bonner-Raum',
        'Präzise Zahnbewegung'
      ],
      href: '/behandlungen/lingualtechnik',
      color: 'from-purple-500 to-pink-500',
      icon: '✨'
    },
    {
      title: 'Feste Zahnspangen',
      subtitle: 'schonend. festsitzend. präzise.',
      description: 'Starke Zahnfehlstellungen können meist nur mit festsitzenden Zahnspangen korrigiert werden. Verschiedene Materialien für jeden Bedarf.',
      features: [
        'Keramik oder Metall-Brackets',
        'SureSmile® intelligente Drähte',
        '30% weniger Behandlungszeit',
        'Weniger Kontrolltermine'
      ],
      href: '/behandlungen/feste-zahnspangen',
      color: 'from-emerald-500 to-teal-500',
      icon: '💪'
    }
  ]

  return (
    <section ref={ref} className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Unsere <span className="text-gradient">Zahnspangen</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Individuelle Lösungen für Ihr perfektes Ergebnis. Moderne Techniken 
            in der Kieferorthopädie ermöglichen eine schonende und unauffällige 
            Korrektur von Fehlstellungen.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className="group relative"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
            >
              <div className="relative bg-white rounded-3xl shadow-soft hover:shadow-strong transition-all duration-500 p-8 h-full border border-gray-100 group-hover:border-transparent overflow-hidden">
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
                
                {/* Icon */}
                <div className="relative mb-6">
                  <div className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-2xl flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    {service.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 group-hover:bg-clip-text transition-all duration-300">
                    {service.title}
                  </h3>
                  <p className={`text-sm font-semibold bg-gradient-to-r ${service.color} bg-clip-text text-transparent`}>
                    {service.subtitle}
                  </p>
                </div>

                {/* Description */}
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-600">
                      <div className={`w-2 h-2 bg-gradient-to-r ${service.color} rounded-full mr-3 flex-shrink-0`}></div>
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA Link */}
                <Link 
                  href={service.href}
                  className="inline-flex items-center text-sm font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-300"
                >
                  Mehr erfahren
                  <ArrowRightIcon className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                </Link>

                {/* Hover Effect */}
                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Digital Technology Section */}
        <motion.div 
          className="mt-20 bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-8 lg:p-12"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">
                Wir lieben den <span className="text-gradient">Fortschritt</span>
              </h3>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Neue Technologien der Kieferorthopädie: vollständig digitale 
                Diagnoseverfahren, virtuelle Behandlungsplanung in 3D-Umgebung 
                und der Einsatz von künstlicher Intelligenz.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-sm font-bold">1</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Präzise und genaue Planung</h4>
                    <p className="text-gray-600 text-sm">Die digitale Zahnbewegungsplanung ermöglicht optimale Ergebnisse bei komplexen Bewegungen.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-sm font-bold">2</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Schnellere Ergebnisse</h4>
                    <p className="text-gray-600 text-sm">Durch hohe Präzision können Behandlungen schneller durchgeführt werden - weniger Zeit, weniger Kosten.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-gradient-to-br from-pink-500 to-red-500 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-sm font-bold">3</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Sichere Behandlung</h4>
                    <p className="text-gray-600 text-sm">Mögliche Fehlerquellen werden frühzeitig erkannt und umgangen - geringeres Risiko für Komplikationen.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-white rounded-2xl shadow-strong p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full opacity-10 -translate-y-8 translate-x-8"></div>
                <div className="relative">
                  <h4 className="text-xl font-bold text-gray-900 mb-4">Digitale Kieferorthopädie</h4>
                  <p className="text-gray-600 mb-6">Modernste Technik für beste Ergebnisse</p>
                  
                  <Link 
                    href="/digitale-kfo"
                    className="btn-primary inline-flex items-center"
                  >
                    Mehr erfahren
                    <ArrowRightIcon className="ml-2 w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Services