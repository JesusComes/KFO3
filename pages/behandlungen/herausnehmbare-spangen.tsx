import React from 'react'
import Layout from '@/components/Layout'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { 
  HomeIcon,
  PlayIcon,
  ClockIcon,
  UserGroupIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  CogIcon
} from '@heroicons/react/24/outline'
import Link from 'next/link'

const HerausnehmbareSpangenPage: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const advantages = [
    'Ideal für Kinder und Jugendliche',
    'Herausnehmbar zum Essen und Putzen',
    'Kiefer- und Zahnentwicklung steuerbar',
    'Frühzeitige Korrektur möglich',
    'Kombinierbar mit anderen Behandlungen',
    'Weniger aufwendige Mundhygiene'
  ]

  const applianceTypes = [
    {
      name: 'Funktionskieferorthopädie',
      description: 'Beeinflussung des Kieferwachstums in der Entwicklung',
      features: ['Aktivator', 'Bionator', 'Twin-Block'],
      icon: <CogIcon className="w-8 h-8" />,
      ageGroup: '6-12 Jahre'
    },
    {
      name: 'Plattenapparaturen',
      description: 'Bewegung einzelner Zähne und Platzerweiterung',
      features: ['Dehnplatten', 'Retraktionsplatten', 'Aufbissplatten'],
      icon: <HomeIcon className="w-8 h-8" />,
      ageGroup: '8-16 Jahre'
    },
    {
      name: 'Retainer',
      description: 'Stabilisierung nach Abschluss der aktiven Behandlung',
      features: ['Positioner', 'Retentionsplatten', 'Schienen'],
      icon: <CheckCircleIcon className="w-8 h-8" />,
      ageGroup: 'Alle Altersgruppen'
    }
  ]

  const treatmentGoals = [
    {
      title: 'Kieferentwicklung fördern',
      description: 'Unterstützung des natürlichen Wachstums',
      icon: <UserGroupIcon className="w-6 h-6" />
    },
    {
      title: 'Zahnfehlstellungen korrigieren',
      description: 'Sanfte Bewegung einzelner Zähne',
      icon: <PlayIcon className="w-6 h-6" />
    },
    {
      title: 'Platz schaffen',
      description: 'Erweiterung des Zahnbogens',
      icon: <HomeIcon className="w-6 h-6" />
    },
    {
      title: 'Stabilisierung',
      description: 'Langfristige Sicherung der Ergebnisse',
      icon: <CheckCircleIcon className="w-6 h-6" />
    }
  ]

  const careInstructions = [
    'Tragen Sie die Spange wie empfohlen (meist 14-16 Stunden täglich)',
    'Herausnahme nur zum Essen, Trinken und Zähneputzen',
    'Tägliche Reinigung der Spange mit Zahnbürste und mildem Reiniger',
    'Aufbewahrung in der mitgegebenen Spangenbox',
    'Regelmäßige Kontrollterminte wahrnehmen'
  ]

  return (
    <Layout
      title="Herausnehmbare Zahnspangen in Bonn | KFO³ Dr. Jan Altrock | Funktionskieferorthopädie"
      description="Herausnehmbare Zahnspangen in Bonn: Funktionskieferorthopädie für Kinder und Jugendliche. Dehnplatten, Aktivator, Bionator bei Dr. Jan Altrock."
      keywords="herausnehmbare Zahnspange Bonn, Funktionskieferorthopädie, Dehnplatte, Aktivator, Bionator, Kieferorthopädie Kinder, Dr. Altrock"
      canonical="https://kfo3.de/behandlungen/herausnehmbare-spangen"
    >
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-green-50 via-white to-blue-50 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-green-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse-slow"></div>
          <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm border border-gray-200 text-sm font-medium text-green-600 mb-6">
                <HomeIcon className="w-4 h-4 mr-2" />
                Herausnehmbar & flexibel
              </div>

              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                <span className="text-gradient">Herausnehmbare</span>{' '}
                Zahnspangen
              </h1>

              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Die sanfte Lösung für Kinder und Jugendliche. Herausnehmbare Spangen fördern 
                das natürliche Wachstum und korrigieren Zahnfehlstellungen schonend.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  href="/kontakt#termin" 
                  className="btn-primary inline-flex items-center justify-center px-8 py-4 text-lg font-semibold group"
                >
                  Beratung für Ihr Kind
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
                <div className="w-full h-96 bg-gradient-to-br from-green-100 to-blue-100 rounded-3xl shadow-strong overflow-hidden">
                  {/* Floating Elements */}
                  <motion.div 
                    className="absolute top-1/4 left-1/4 w-16 h-16 bg-white rounded-2xl shadow-soft flex items-center justify-center"
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <HomeIcon className="w-8 h-8 text-green-500" />
                  </motion.div>
                  
                  <motion.div 
                    className="absolute bottom-1/4 right-1/3 w-20 h-20 bg-white rounded-2xl shadow-soft flex items-center justify-center"
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                  >
                    <UserGroupIcon className="w-10 h-10 text-blue-500" />
                  </motion.div>
                  
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-5xl font-bold text-gradient mb-4">
                        Flexibel
                      </div>
                      <p className="text-green-600 font-semibold text-lg">
                        & schonend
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
              Vorteile <span className="text-gradient">herausnehmbarer</span> Spangen
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Herausnehmbare Spangen bieten viele Vorteile, besonders für Kinder und Jugendliche 
              in der Wachstumsphase.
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
                <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <CheckCircleIcon className="w-5 h-5 text-white" />
                </div>
                <span className="text-gray-800 font-medium">{advantage}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Appliance Types */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              <span className="text-gradient">Arten</span> herausnehmbarer Spangen
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Je nach Alter und Behandlungsziel setzen wir verschiedene Arten 
              herausnehmbarer Apparaturen ein.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {applianceTypes.map((type, index) => (
              <motion.div
                key={type.name}
                className="bg-white rounded-3xl shadow-soft p-8 text-center hover:shadow-medium transition-shadow duration-300"
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
              >
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-blue-500 rounded-2xl flex items-center justify-center text-white mx-auto mb-6">
                  {type.icon}
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{type.name}</h3>
                <div className="inline-flex px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium mb-4">
                  {type.ageGroup}
                </div>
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

      {/* Treatment Goals */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              <span className="text-gradient">Behandlungsziele</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Mit herausnehmbaren Spangen können wir verschiedene kieferorthopädische 
              Probleme gezielt behandeln.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {treatmentGoals.map((goal, index) => (
              <motion.div
                key={goal.title}
                className="text-center p-6 bg-gray-50 rounded-2xl hover:bg-white hover:shadow-soft transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-blue-500 rounded-xl flex items-center justify-center text-white mx-auto mb-4">
                  {goal.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{goal.title}</h3>
                <p className="text-gray-600">{goal.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Care Instructions */}
      <section className="py-20 bg-gradient-to-br from-green-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              <span className="text-gradient">Pflege</span> & Handhabung
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Die richtige Pflege und Handhabung Ihrer herausnehmbaren Spange 
              ist entscheidend für den Behandlungserfolg.
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            {careInstructions.map((instruction, index) => (
              <motion.div
                key={instruction}
                className="flex items-start space-x-6 mb-8 last:mb-0"
                initial={{ opacity: 0, x: -50 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
              >
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-blue-500 rounded-xl flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                  {index + 1}
                </div>
                <div className="flex-1 pt-2">
                  <p className="text-lg text-gray-800 leading-relaxed">{instruction}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Fördern Sie das Wachstum Ihres Kindes
            </h2>
            <p className="text-xl text-green-100 mb-8 max-w-3xl mx-auto">
              Vereinbaren Sie jetzt einen Beratungstermin und erfahren Sie, 
              wie herausnehmbare Spangen Ihrem Kind helfen können.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/kontakt#termin" 
                className="inline-flex items-center bg-white text-green-600 font-semibold px-8 py-4 rounded-xl hover:bg-gray-100 transition-colors duration-300 group"
              >
                Jetzt Termin vereinbaren
                <ArrowRightIcon className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <a 
                href="tel:+492285507879" 
                className="inline-flex items-center border-2 border-white text-white font-semibold px-8 py-4 rounded-xl hover:bg-white hover:text-green-600 transition-colors duration-300"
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

export default HerausnehmbareSpangenPage
