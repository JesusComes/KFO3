import React from 'react'
import Layout from '@/components/Layout'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { 
  AcademicCapIcon,
  StarIcon,
  UserGroupIcon,
  TrophyIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline'
import Link from 'next/link'

const PraxisPage: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const timeline = [
    {
      year: '2003',
      title: 'Studium Zahnmedizin',
      description: 'Abschluss des Studiums der Zahnmedizin und Approbation als Zahnarzt an der Christian-Albrechts-Universität in Kiel.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      year: '2003-2010',
      title: 'Lehrjahre',
      description: 'Jahre des Feinschliffs in der allgemeinen Zahnmedizin, bis das Herz in der Kieferorthopädie aufgegangen ist.',
      color: 'from-purple-500 to-pink-500'
    },
    {
      year: '2010',
      title: 'Fachzahnarzt',
      description: 'Anerkennung zum Spezialisten "Fachzahnarzt für Kieferorthopädie" - ein wichtiger Meilenstein.',
      color: 'from-emerald-500 to-teal-500'
    },
    {
      year: '2010-2015',
      title: 'Niederlande',
      description: 'Viele Jahre Arbeit in den Niederlanden - eine andere, pragmatische Sichtweise auf die Kieferorthopädie.',
      color: 'from-orange-500 to-red-500'
    },
    {
      year: '2015',
      title: 'Gründung KFO³',
      description: 'Erfüllung in der Selbständigkeit mit der Gründung von KFO3. Digitale Kieferorthopädie in Bonn.',
      color: 'from-indigo-500 to-purple-500'
    }
  ]

  const achievements = [
    {
      icon: <AcademicCapIcon className="w-8 h-8" />,
      title: 'Fachzahnarzt',
      subtitle: 'für Kieferorthopädie',
      description: 'Spezialisierung seit 2010',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: <StarIcon className="w-8 h-8" />,
      title: 'Pionier',
      subtitle: 'Digitale KFO',
      description: 'Erste Praxis in Bonn',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: <TrophyIcon className="w-8 h-8" />,
      title: 'Innovation',
      subtitle: 'Künstliche Intelligenz',
      description: 'KI-optimierte Behandlung',
      color: 'from-emerald-500 to-teal-500'
    },
    {
      icon: <UserGroupIcon className="w-8 h-8" />,
      title: 'Erfahrung',
      subtitle: '1000+ Patienten',
      description: 'Erfolgreiche Behandlungen',
      color: 'from-orange-500 to-red-500'
    }
  ]

  return (
    <Layout
      title="Kieferorthopädie-Praxis in Bonn-Kessenich | KFO³ Dr. Jan Altrock"
      description="In unserer Praxis in Bonn-Kessenich haben wir uns der digitalen Kieferorthopädie verschrieben. Modernste Technologie für effiziente Behandlungen."
      keywords="Praxis Kieferorthopädie Bonn, Dr. Jan Altrock, digitale KFO, moderne Praxis, Team"
      canonical="https://kfo3.de/praxis"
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
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
              Praxis für <span className="text-gradient">innovative</span><br />
              Kieferorthopädie
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              <strong>smart. ästhetisch. persönlich.</strong><br />
              In unserer Praxis in Bonn-Kessenich haben wir uns der digitalen 
              Kieferorthopädie verschrieben.
            </p>
          </motion.div>
        </div>
      </section>

      {/* About Practice */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Modernste <span className="text-gradient">Technologie</span>
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Wir nutzen modernste Technologie, um Ihre Behandlung oder die 
                Ihres Kindes möglichst effizient zu gestalten. Zahnkorrekturen 
                können sowohl medizinische als auch ästhetische Gründe haben 
                und in jedem Alter stattfinden.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Uns ist es wichtig, jeden Patienten individuell zu betrachten 
                und die Zahnsituation optimal auf seine/ihre Bedürfnisse anzupassen. 
                Wir bieten diverse Methoden moderner, diskreter, angenehmer und 
                schneller Zahnkorrektur.
              </p>
              
              <blockquote className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6 border-l-4 border-blue-500 mb-8">
                <p className="text-lg text-gray-700 italic mb-4">
                  "Lassen Sie sich beraten – für gerade Zähne gibt es kein „zu spät“."
                </p>
              </blockquote>
              
              <Link href="/kontakt" className="btn-primary inline-flex items-center">
                Beratungstermin vereinbaren
                <ArrowRightIcon className="ml-2 w-4 h-4" />
              </Link>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-3xl p-8 lg:p-12">
                <div className="grid grid-cols-2 gap-6">
                  {achievements.map((achievement, index) => (
                    <motion.div
                      key={achievement.title}
                      className="bg-white rounded-2xl p-6 text-center shadow-soft"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <div className={`w-12 h-12 bg-gradient-to-br ${achievement.color} rounded-xl flex items-center justify-center text-white mx-auto mb-3`}>
                        {achievement.icon}
                      </div>
                      <h3 className="font-bold text-gray-900 text-sm mb-1">{achievement.title}</h3>
                      <p className="text-xs text-gray-600 mb-1">{achievement.subtitle}</p>
                      <p className="text-xs text-gray-500">{achievement.description}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Dr. Altrock's Journey */}
      <section ref={ref} className="py-24 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              <span className="text-gradient">Vita</span> Dr. Jan Altrock
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Die Weiterentwicklung hat mich stets angetrieben und erfüllt mich 
              nach vielen Jahren noch. Hingabe und Begeisterung für den Menschen 
              und die Technik sind meine Triebfedern.
            </p>
          </motion.div>

          {/* Timeline */}
          <div className="max-w-4xl mx-auto">
            {timeline.map((item, index) => (
              <motion.div
                key={item.year}
                className="relative flex items-center mb-12 last:mb-0"
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
              >
                {/* Timeline line */}
                {index < timeline.length - 1 && (
                  <div className="absolute left-1/2 top-16 w-px h-20 bg-gray-300 transform -translate-x-1/2 hidden lg:block"></div>
                )}
                
                {/* Content */}
                <div className={`w-full lg:w-5/12 ${index % 2 === 0 ? 'lg:pr-8' : 'lg:pl-8 lg:ml-auto'}`}>
                  <div className="bg-white rounded-2xl shadow-soft p-6 border border-gray-100">
                    <div className={`inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br ${item.color} rounded-xl text-white font-bold text-sm mb-4`}>
                      {item.year}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{item.description}</p>
                  </div>
                </div>
                
                {/* Center dot for larger screens */}
                <div className={`hidden lg:block absolute left-1/2 top-6 w-4 h-4 bg-gradient-to-br ${item.color} rounded-full transform -translate-x-1/2 border-4 border-white shadow-medium`}></div>
              </motion.div>
            ))}
          </div>

          {/* Quote */}
          <motion.div 
            className="mt-16 text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 1.0 }}
          >
            <div className="bg-white rounded-3xl shadow-strong p-8 lg:p-12 max-w-4xl mx-auto">
              <div className="flex items-center justify-center mb-6">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center">
                  <span className="text-3xl">👨‍⚕️</span>
                </div>
              </div>
              <blockquote className="text-2xl text-gray-700 italic mb-6">
                "Wir heben Sie mit revolutionären Technologien auf ein neues Level 
                der kieferorthopädischen Möglichkeiten."
              </blockquote>
              <cite className="text-kfo-blue font-semibold">
                Dr. med. dent. Jan Altrock<br />
                <span className="text-gray-600 text-sm">Fachzahnarzt für Kieferorthopädie in Bonn</span>
              </cite>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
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
              Unser <span className="text-gradient">Praxisteam</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Ihr Lächeln ist unsere Mission. Unser Team im Herzen von Bonn-Kessenich 
              unterstützt Sie oder Ihr Kind während der gesamten Behandlung.
            </p>
          </motion.div>

          <motion.div 
            className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-8 lg:p-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-3xl font-bold text-gray-900 mb-6">
                  Mit viel <span className="text-gradient">Empathie</span> und Ruhe
                </h3>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  Unser erfahrenes Team behandelt sowohl Kinder und Jugendliche 
                  als auch Erwachsene. Mit viel Empathie und stets offenen Ohren 
                  für die Anliegen unserer kleinen und großen Patient*innen begleiten 
                  wir Sie auf dem Weg zu geraden Zähnen.
                </p>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  Bekannte Gesichter und eine familiäre Stimmung sorgen für ein 
                  gutes Gefühl – vor und nach der Behandlung.
                </p>
                
                <Link href="/kontakt" className="btn-primary inline-flex items-center">
                  Team kennenlernen
                  <ArrowRightIcon className="ml-2 w-4 h-4" />
                </Link>
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                {[1, 2, 3, 4].map((member) => (
                  <motion.div
                    key={member}
                    className="bg-white rounded-2xl p-6 text-center shadow-soft"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: member * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <span className="text-2xl">👩‍⚕️</span>
                    </div>
                    <h4 className="font-semibold text-gray-900 mb-1">Team-Mitglied</h4>
                    <p className="text-sm text-gray-600">ZFA</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  )
}

export default PraxisPage