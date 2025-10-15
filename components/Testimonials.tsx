import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { StarIcon } from '@heroicons/react/24/solid'

const Testimonials: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const testimonials = [
    {
      name: 'Mutter einer Patientin',
      rating: 5,
      text: 'Meine Tochter benötigt eine Zahnkorrektur und hat eine feste Zahnspange. Wir sind seit dem ersten Tag sehr zufrieden mit der Behandlung von Herrn Altrock. Er hat eine ruhige, freundliche Art und auch seine Assistentinnen sind immer sehr lieb. Die Lage ist für uns optimal und das Wichtigste ist, dass wir uns fachlich und menschlich hier sehr gut aufgehoben fühlen.',
      treatment: 'Feste Zahnspange'
    },
    {
      name: 'Erwachsene Patientin',
      rating: 5,
      text: 'Dr. Altrock ging auf jeden Wunsch ein, erklärte mir genau und geduldig was meine Möglichkeiten sind. Ich entschied mich für eine ungewöhnliche Variante: im Oberkiefer eine innenliegende Zahnspange, im Unterkiefer eine äußere. Ich bin mit dem Endergebnis mehr als zufrieden und würde mich jederzeit wieder für Dr. Altrocks Praxis entscheiden! Das empathischste Praxisteam, bei dem ich bisher war.',
      treatment: 'Kombinierte Behandlung'
    },
    {
      name: 'Aligner-Patientin',
      rating: 5,
      text: 'Ich bin super zufrieden mit meiner Behandlung! Dank der freundlichen und kompetenten Beratung von Dr. Altrock habe ich mich für eine Aligner Behandlung entschieden. Besonders klasse war, dass ich aufgrund einer digitalen Scan Technik meine Kontrolltermine reduzieren konnte. Freue mich über das Ergebnis - kann jetzt wieder richtig schön lächeln! 😊',
      treatment: 'Aligner-Therapie'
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
            Was unsere <span className="text-gradient">Patienten</span> sagen
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Echte Erfahrungen von Patienten, die bereits erfolgreich 
            behandelt wurden. Ihr Lächeln ist unsere Mission.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              className="group"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
            >
              <div className="bg-white rounded-3xl shadow-soft hover:shadow-strong transition-all duration-500 p-8 h-full border border-gray-100 group-hover:border-blue-200 relative overflow-hidden">
                {/* Background Decoration */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-50 to-purple-50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 -translate-y-8 translate-x-8"></div>
                
                {/* Rating */}
                <div className="flex items-center space-x-1 mb-4 relative">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <StarIcon key={i} className="w-5 h-5 text-yellow-400" />
                  ))}
                </div>
                
                {/* Quote */}
                <blockquote className="text-gray-700 mb-6 leading-relaxed relative">
                  <span className="text-4xl text-blue-200 absolute -top-2 -left-2 font-serif leading-none">“</span>
                  <p className="relative z-10">{testimonial.text}</p>
                </blockquote>
                
                {/* Attribution */}
                <div className="relative">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-gray-900">{testimonial.name}</p>
                      <p className="text-sm text-gray-500">{testimonial.treatment}</p>
                    </div>
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center">
                      <span className="text-xl">😊</span>
                    </div>
                  </div>
                </div>
                
                {/* Hover Effect Line */}
                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Statistics */}
        <motion.div 
          className="mt-20 bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-8 lg:p-12"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl lg:text-4xl font-bold text-gradient mb-2">10+</div>
              <p className="text-gray-600">Jahre Erfahrung</p>
            </div>
            <div>
              <div className="text-3xl lg:text-4xl font-bold text-gradient mb-2">1000+</div>
              <p className="text-gray-600">Behandelte Patienten</p>
            </div>
            <div>
              <div className="text-3xl lg:text-4xl font-bold text-gradient mb-2">98%</div>
              <p className="text-gray-600">Zufriedenheit</p>
            </div>
            <div>
              <div className="text-3xl lg:text-4xl font-bold text-gradient mb-2">24/7</div>
              <p className="text-gray-600">Online Terminbuchung</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Testimonials