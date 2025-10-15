import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { 
  AcademicCapIcon, 
  StarIcon, 
  UserGroupIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline'

const About: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const achievements = [
    {
      icon: <AcademicCapIcon className="w-8 h-8" />,
      title: 'Fachzahnarzt',
      description: 'für Kieferorthopädie seit 2010',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: <StarIcon className="w-8 h-8" />,
      title: 'Seit 2015',
      description: 'Gründung von KFO³ in Bonn',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: <UserGroupIcon className="w-8 h-8" />,
      title: 'Tausende',
      description: 'zufriedene Patienten',
      color: 'from-emerald-500 to-teal-500'
    }
  ]

  return (
    <section ref={ref} className="py-24 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-8">
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                Über <span className="text-gradient">Dr. Jan Altrock</span>
              </h2>
              <p className="text-xl text-gray-600 leading-relaxed mb-6">
                Die Weiterentwicklung hat mich stets angetrieben und erfüllt mich 
                nach vielen Jahren noch. Hingabe und Begeisterung für den Menschen 
                und die Technik sind meine Triebfedern.
              </p>
            </div>

            {/* Career Timeline */}
            <div className="space-y-6 mb-8">
              <div className="flex items-start space-x-4">
                <div className="w-4 h-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h3 className="font-semibold text-gray-900">2003 - Studium Zahnmedizin</h3>
                  <p className="text-gray-600 text-sm">Approbation als Zahnarzt an der Christian-Albrechts-Universität Kiel</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-4 h-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h3 className="font-semibold text-gray-900">2010 - Fachzahnarzt</h3>
                  <p className="text-gray-600 text-sm">Anerkennung zum Spezialisten "Fachzahnarzt für Kieferorthopädie"</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-4 h-4 bg-gradient-to-r from-pink-500 to-red-500 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h3 className="font-semibold text-gray-900">2015 - Gründung KFO³</h3>
                  <p className="text-gray-600 text-sm">Start der Selbständigkeit mit Fokus auf digitale Kieferorthopädie</p>
                </div>
              </div>
            </div>

            {/* Quote */}
            <motion.blockquote 
              className="bg-white rounded-2xl p-6 shadow-soft border-l-4 border-gradient-to-b border-blue-500 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <p className="text-lg text-gray-700 italic mb-4">
                "Wir heben Sie mit revolutionären Technologien auf ein neues Level 
                der kieferorthopädischen Möglichkeiten."
              </p>
              <cite className="text-sm font-semibold text-kfo-blue">
                Dr. med. dent. Jan Altrock, Fachzahnarzt für Kieferorthopädie
              </cite>
            </motion.blockquote>

            {/* CTA */}
            <Link 
              href="/praxis"
              className="btn-primary inline-flex items-center"
            >
              Mehr über unsere Praxis
              <ArrowRightIcon className="ml-2 w-4 h-4" />
            </Link>
          </motion.div>

          {/* Image and Achievements */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Doctor Image Placeholder */}
            <div className="relative mb-8">
              <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-3xl h-80 lg:h-96 shadow-strong overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-32 h-32 bg-white rounded-full shadow-soft mx-auto mb-4 flex items-center justify-center">
                      <span className="text-4xl">👨‍⚕️</span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Dr. Jan Altrock</h3>
                    <p className="text-gray-600">Fachzahnarzt für Kieferorthopädie</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Achievements */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={achievement.title}
                  className="bg-white rounded-2xl p-6 shadow-soft text-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.4 + index * 0.1 }}
                >
                  <div className={`w-12 h-12 bg-gradient-to-br ${achievement.color} rounded-xl flex items-center justify-center text-white mx-auto mb-3`}>
                    {achievement.icon}
                  </div>
                  <h4 className="font-bold text-gray-900 mb-1">{achievement.title}</h4>
                  <p className="text-sm text-gray-600">{achievement.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Team Section */}
        <motion.div 
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <h3 className="text-3xl font-bold text-gray-900 mb-6">
            Unser <span className="text-gradient">Praxisteam</span>
          </h3>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-8">
            Mit viel Empathie und Ruhe behandelt unser erfahrenes Team sowohl 
            Kinder und Jugendliche als auch Erwachsene. Bekannte Gesichter und 
            eine familiäre Stimmung sorgen für ein gutes Gefühl.
          </p>
          
          <div className="bg-white rounded-3xl shadow-strong p-12 max-w-4xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[1, 2, 3, 4].map((member) => (
                <div key={member} className="text-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full mx-auto mb-3 flex items-center justify-center">
                    <span className="text-2xl">👩‍⚕️</span>
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-1">Team-Mitglied {member}</h4>
                  <p className="text-sm text-gray-600">Zahnmedizinische Fachangestellte</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About