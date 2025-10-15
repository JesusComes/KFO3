import React from 'react'
import Layout from '@/components/Layout'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { 
  CpuChipIcon,
  EyeIcon,
  ClockIcon,
  ShieldCheckIcon,
  ArrowRightIcon,
  SparklesIcon
} from '@heroicons/react/24/outline'
import Link from 'next/link'

const DigitaleKfoPage: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const benefits = [
    {
      icon: <EyeIcon className="w-8 h-8" />,
      title: 'Präzise und genaue Planung',
      description: 'Die digitale Zahnbewegungsplanung ermöglicht es uns, die Bewegung der Zähne genau zu planen und somit ein optimales Ergebnis zu erzielen. Dies ist besonders wichtig bei komplexen Bewegungen.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: <ClockIcon className="w-8 h-8" />,
      title: 'Schnellere Ergebnisse',
      description: 'Durch die hohe Präzision der digitalen Zahnbewegungsplanung können Behandlungen in der Regel schneller durchgeführt werden. Das bedeutet weniger Zeit in der Praxis und weniger Kosten.',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: <ShieldCheckIcon className="w-8 h-8" />,
      title: 'Sichere Behandlung',
      description: 'Mögliche Fehlerquellen können wir dank der digitalen Planung frühzeitig erkennen und umgehen. Dadurch ist die Behandlung sicherer mit geringerem Risiko für Komplikationen.',
      color: 'from-emerald-500 to-teal-500'
    }
  ]

  const technologies = [
    {
      title: 'Abdruckfreie Zahnmedizin',
      description: 'Die Zähne werden nicht mit Abdruckmaterial erfasst, sondern digital mittels eines optischen Scanners. Daraus können digitale Zahnmodelle erstellt werden.',
      features: ['Kein unangenehmer Abdruck', 'Präzise 3D-Modelle', 'Sofortige Ergebnisse'],
      icon: '📷'
    },
    {
      title: 'Digitale Fallplanung',
      description: 'Mit der digitalen Fallplanung haben wir ein sehr mächtiges Tool. Verschiedenste diagnostische Unterlagen können nun digital gemergt werden.',
      features: ['3D-Visualisierung', 'Behandlungssimulation', 'Individuelles Lächeln-Design'],
      icon: '📊'
    },
    {
      title: 'Künstliche Intelligenz',
      description: 'Der Einsatz von KI ermöglicht es uns, Ihre Aligner-Behandlung zu optimieren und den optimalen Zeitpunkt für den Schienenwechsel zu bestimmen.',
      features: ['KI-optimierte Behandlung', 'Automatische Anpassung', 'Individueller Zeitplan'],
      icon: '🤖'
    },
    {
      title: 'Digitale Scan-Technik',
      description: 'Durch digitale Scans von zu Hause aus können Kontrolltermine reduziert werden. Die Tragezeit der Schienen wird wöchentlich individuell berechnet.',
      features: ['Scans von zu Hause', 'Weniger Termine', 'Flexible Behandlung'],
      icon: '📱'
    }
  ]

  return (
    <Layout
      title="Digitale Kieferorthopädie Bonn | Moderne KI-Technologie | KFO³"
      description="Neue Technologien der Kieferorthopädie bei KFO³ Bonn: Abdruckfreie Zahnmedizin, digitale Planung, KI-Optimierung und virtuelle Behandlungsplanung in 3D."
      keywords="digitale Kieferorthopädie Bonn, KI Zahnmedizin, 3D Planung, abdruckfrei, digitale Scans"
      canonical="https://kfo3.de/digitale-kfo"
    >
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm border border-gray-200 text-sm font-medium text-kfo-blue mb-6">
              <SparklesIcon className="w-4 h-4 mr-2" />
              innovativ. erleichternd. möglich.
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
              <span className="text-gradient">Digitale</span><br />
              Kieferorthopädie
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Neue Technologien bei KFO³ in Bonn: Vollständig digitale 
              Diagnoseverfahren, virtuelle Behandlungsplanung in 3D-Umgebung 
              und der Einsatz von künstlicher Intelligenz.
            </p>
            
            <Link href="/kontakt" className="btn-primary inline-flex items-center px-8 py-4 text-lg">
              Digitale Beratung vereinbaren
              <ArrowRightIcon className="ml-2 w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section ref={ref} className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Wir lieben den <span className="text-gradient">Fortschritt</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Die Nutzung digitaler Technik in Ihrer Behandlung bietet viele 
              Vorteile für Sie als Patienten. Eine genauere Planung, schnellere 
              Ergebnisse und weniger Komplikationen.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                className="group"
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
              >
                <div className="bg-white rounded-3xl shadow-soft hover:shadow-strong transition-all duration-500 p-8 h-full border border-gray-100 group-hover:border-transparent relative overflow-hidden">
                  <div className={`absolute inset-0 bg-gradient-to-br ${benefit.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
                  
                  <div className="relative">
                    <div className={`w-16 h-16 bg-gradient-to-br ${benefit.color} rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300`}>
                      {benefit.icon}
                    </div>
                    
                    <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 group-hover:bg-clip-text transition-all duration-300">
                      {benefit.title}
                    </h3>
                    
                    <p className="text-gray-600 leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                  
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies Section */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Unsere <span className="text-gradient">Technologien</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Stetige Fort- und Weiterbildung ermöglichen es uns, Ihnen als Patient 
              immer die bestmögliche kieferorthopädische Versorgung zu bieten.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {technologies.map((tech, index) => (
              <motion.div
                key={tech.title}
                className="bg-white rounded-3xl shadow-soft p-8 border border-gray-100"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="flex items-start space-x-4">
                  <div className="text-4xl">{tech.icon}</div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{tech.title}</h3>
                    <p className="text-gray-600 mb-4 leading-relaxed">{tech.description}</p>
                    
                    <ul className="space-y-2">
                      {tech.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-sm text-gray-600">
                          <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mr-3 flex-shrink-0"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              <span className="text-gradient">Vorher</span> vs. <span className="text-gradient">Heute</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Früher war es nur sehr umständlich, teuer und unpräzise möglich, 
              das Behandlungsergebnis zu visualisieren. Heute nutzen wir 
              revolutionäre Technologien.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Traditional Method */}
            <motion.div 
              className="bg-gray-50 rounded-3xl p-8 border border-gray-200"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-gray-400 rounded-full flex items-center justify-center text-white mx-auto mb-4">
                  <span className="text-2xl">🕰️</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-700 mb-2">Früher</h3>
                <p className="text-gray-600">Traditionelle Methoden</p>
              </div>
              
              <ul className="space-y-4">
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-gray-600">Unangenehme Abdrücke mit Abdruckpaste</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-gray-600">Umständliche und teure Visualisierung</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-gray-600">Unpräzise Ergebnisvorhersage</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-gray-600">Viele Kontrolltermine erforderlich</span>
                </li>
              </ul>
            </motion.div>

            {/* Modern Method */}
            <motion.div 
              className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-8 border border-blue-200"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white mx-auto mb-4">
                  <CpuChipIcon className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Heute</h3>
                <p className="text-gray-600">Digitale Technologien</p>
              </div>
              
              <ul className="space-y-4">
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-gray-600">Abdruckfreie digitale Scans</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-gray-600">Präzise 3D-Visualisierung des Ergebnisses</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-gray-600">KI-optimierte Behandlungsplanung</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-gray-600">Digitale Scans von zu Hause</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-white mb-6">
              Erleben Sie die Zukunft der Kieferorthopädie
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Lassen Sie sich von unseren digitalen Möglichkeiten begeistern 
              und vereinbaren Sie noch heute einen Beratungstermin.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/kontakt"
                className="inline-flex items-center bg-white text-blue-600 font-semibold px-8 py-4 rounded-xl hover:bg-gray-100 transition-colors duration-300 group"
              >
                Beratungstermin vereinbaren
                <ArrowRightIcon className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <Link 
                href="/behandlungen"
                className="inline-flex items-center border-2 border-white text-white font-semibold px-8 py-4 rounded-xl hover:bg-white hover:text-blue-600 transition-colors duration-300"
              >
                Behandlungen entdecken
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  )
}

export default DigitaleKfoPage