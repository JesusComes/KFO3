import React from 'react'
import Layout from '@/components/Layout'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { 
  UserIcon,
  EyeSlashIcon,
  SparklesIcon,
  ShieldCheckIcon,
  ArrowRightIcon,
  HeartIcon
} from '@heroicons/react/24/outline'
import Link from 'next/link'

const ErwachsenePage: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const treatments = [
    {
      title: 'Aligner-Schienentherapie',
      description: 'Das Behandlungskonzept: durchdachtes System aus mehreren herausnehmbaren, unsichtbaren Schienen. Diese werden nacheinander getragen und rücken die Zähne Schritt für Schritt gerade.',
      features: ['Unsichtbare Zahnkorrektur', 'Herausnehmbar', 'Komfortabel', 'Alltagstauglich'],
      href: '/behandlungen/aligner',
      icon: '🧮',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Feste Zahnspangen',
      description: 'Bei gewissen Fehlstellungen führen ausschließlich feste Zahnspangen zum gewünschten Therapieerfolg. Dezente Keramik- oder Minibrackets sorgen für unauffällige Korrektur.',
      features: ['Keramik-Brackets', 'Minibrackets', 'SureSmile® Drähte', 'Effektive Korrektur'],
      href: '/behandlungen/feste-zahnspangen',
      icon: '💪',
      color: 'from-purple-500 to-pink-500'
    },
    {
      title: 'Lingualtechnik',
      description: 'Diese festen Zahnspangen sind unsichtbar. Wir fixieren sie an der Zahninnenseite, sodass sie von außen nicht zu erkennen sind. Unauffällig im Alltag.',
      features: ['Völlig unsichtbar', 'Innenliegend', 'Nicht störend', 'Präzise Bewegung'],
      href: '/behandlungen/lingualtechnik',
      icon: '✨',
      color: 'from-emerald-500 to-teal-500'
    },
    {
      title: 'Erfolgssicherung durch Retainer',
      description: 'Nach der aktiven Behandlung sorgen Retainer dafür, dass die Zähne in ihrer neuen Position bleiben. Langfristiger Erfolg für Ihr neues Lächeln.',
      features: ['Langfristiger Erhalt', 'Unsichtbare Retainer', 'Komfortabel', 'Zuverlässig'],
      href: '/kontakt',
      icon: '🔒',
      color: 'from-orange-500 to-red-500'
    }
  ]

  const advantages = [
    {
      icon: <EyeSlashIcon className="w-6 h-6" />,
      title: 'Unauffällige Behandlung',
      description: 'Moderne Techniken ermöglichen diskrete Zahnkorrekturen, die Ihren Alltag nicht beeinträchtigen.'
    },
    {
      icon: <SparklesIcon className="w-6 h-6" />,
      title: 'Digitale Prozesse',
      description: 'KI-optimierte Behandlungsplanung und 3D-Visualisierung für bestmögliche Ergebnisse.'
    },
    {
      icon: <ShieldCheckIcon className="w-6 h-6" />,
      title: 'Erfahrung & Expertise',
      description: 'Speziell ausgebildet für die Bedürfnisse erwachsener Patienten mit modernsten Methoden.'
    },
    {
      icon: <HeartIcon className="w-6 h-6" />,
      title: 'Empathische Betreuung',
      description: 'Angst- und schmerzfreies Umfeld mit verständnisvoller und professioneller Begleitung.'
    }
  ]

  return (
    <Layout
      title="Kieferorthopädie für Erwachsene in Bonn | Unauffällige Zahnkorrektur | KFO³"
      description="Denn für gerade Zähne gibt es kein richtiges Alter. Unsere Praxis behandelt Zahnfehlstellungen diskret und unauffällig - spezialisiert auf erwachsene Patienten."
      keywords="Kieferorthopädie Erwachsene Bonn, Aligner Erwachsene, unsichtbare Zahnspange, diskrete Zahnkorrektur"
      canonical="https://kfo3.de/erwachsene"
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
              <UserIcon className="w-4 h-4 mr-2" />
              unauffällig. ästhetisch. zielführend.
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
              Kieferorthopädie<br />für <span className="text-gradient">Erwachsene</span>
            </h1>
            <p className="text-2xl font-semibold text-kfo-blue mb-4">
              Denn für gerade Zähne gibt es kein richtiges Alter.
            </p>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Unsere Fachzahnarztpraxis für Kieferorthopädie in Bonn-Kessenich 
              behandelt Zahnfehlstellungen diskret und unauffällig. Wir sind 
              spezialisiert auf die Bedürfnisse von erwachsenen Patienten.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/kontakt" className="btn-primary inline-flex items-center px-8 py-4 text-lg">
                Beratung vereinbaren
                <ArrowRightIcon className="ml-2 w-5 h-5" />
              </Link>
              
              <Link href="#behandlungen" className="btn-outline inline-flex items-center px-8 py-4 text-lg">
                Behandlungen ansehen
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Adult Orthodontics */}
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
                Zu alt für eine <span className="text-gradient">Zahnspange</span>?
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Entgegen der allseits bekannten These, die Kieferorthopädie 
                beschäftige sich hauptsächlich mit der Zahnkorrektur von Kindern 
                und Jugendlichen, freuen wir uns über viele erwachsene Patienten 
                jenseits der 21 in unserer Praxis in Bonn.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Zahnkorrekturen im Erwachsenenalter sind ein sensibles Thema, 
                das wir nur ungern mit anderen teilen. Umso wichtiger ist ein 
                Kieferorthopäde, bei dem wir uns wohlfühlen und fallen lassen können.
              </p>
              
              <blockquote className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6 border-l-4 border-blue-500 mb-8">
                <p className="text-lg text-gray-700 italic">
                  "Lassen Sie sich gerne beraten - durch die Lingualtechnik gibt 
                  es diverse Methoden, Zahnschiefstand im Erwachsenenalter diskret 
                  zu korrigieren."
                </p>
              </blockquote>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="grid grid-cols-2 gap-6">
                {advantages.map((advantage, index) => (
                  <motion.div
                    key={advantage.title}
                    className="bg-white rounded-2xl shadow-soft p-6 border border-gray-100 text-center"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center text-white mx-auto mb-4">
                      {advantage.icon}
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2 text-sm">{advantage.title}</h3>
                    <p className="text-xs text-gray-600 leading-relaxed">{advantage.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Treatments Section */}
      <section id="behandlungen" ref={ref} className="py-24 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Unsere <span className="text-gradient">Behandlungen</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Mit Erfahrung, Expertise, Empathie und den modernsten medizinischen 
              Methoden unterstützen wir Sie auf Ihrem Weg zum strahlenden Lächeln.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {treatments.map((treatment, index) => (
              <motion.div
                key={treatment.title}
                className="group"
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              >
                <div className="bg-white rounded-3xl shadow-soft hover:shadow-strong transition-all duration-500 p-8 h-full border border-gray-100 group-hover:border-transparent overflow-hidden relative">
                  <div className={`absolute inset-0 bg-gradient-to-br ${treatment.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
                  
                  <div className="relative">
                    <div className="flex items-start space-x-4 mb-6">
                      <div className={`w-16 h-16 bg-gradient-to-br ${treatment.color} rounded-2xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-300`}>
                        {treatment.icon}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 group-hover:bg-clip-text transition-all duration-300">
                          {treatment.title}
                        </h3>
                      </div>
                    </div>
                    
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {treatment.description}
                    </p>
                    
                    <ul className="space-y-3 mb-8">
                      {treatment.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-sm text-gray-600">
                          <div className={`w-2 h-2 bg-gradient-to-r ${treatment.color} rounded-full mr-3 flex-shrink-0`}></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                    
                    <Link 
                      href={treatment.href}
                      className="inline-flex items-center text-sm font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-300"
                    >
                      Mehr erfahren
                      <ArrowRightIcon className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                    </Link>
                  </div>
                  
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Digital Processes */}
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
                Digitale Prozesse für<br /><span className="text-gradient">effiziente Behandlungen</span>
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                KFO3 ist immer am Puls der Zeit. Ständig reflektieren wir unsere 
                Prozesse und optimieren sie mit den modernsten Methoden. Nicht 
                umsonst gelten wir als Pionier für innovative Kieferorthopädie 
                für Erwachsene.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Von künstlicher Intelligenz über digitale 3D-Behandlungspläne 
                bis hin zu 100 Prozent virtuellen Diagnoseverfahren – wir 
                integrieren den technischen und medizinischen Fortschritt 
                in unseren Arbeitsalltag.
              </p>
              
              <Link href="/digitale-kfo" className="btn-primary inline-flex items-center">
                Digitale KFO entdecken
                <ArrowRightIcon className="ml-2 w-4 h-4" />
              </Link>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-8">
                <div className="space-y-6">
                  {[
                    { icon: '🤖', title: 'Künstliche Intelligenz', desc: 'KI-optimierte Behandlungsplanung' },
                    { icon: '📊', title: '3D-Behandlungspläne', desc: 'Virtuelle Visualisierung des Ergebnisses' },
                    { icon: '📱', title: 'Digitale Scans', desc: 'Von zu Hause aus möglich' },
                    { icon: '⏱️', title: 'Weniger Termine', desc: 'Effiziente Behandlungsabläufe' }
                  ].map((item, idx) => (
                    <motion.div
                      key={item.title}
                      className="flex items-center space-x-4 bg-white rounded-xl p-4 shadow-soft"
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: idx * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <div className="text-2xl">{item.icon}</div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{item.title}</h3>
                        <p className="text-sm text-gray-600">{item.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-24 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-8">
              <span className="text-4xl">👨‍⚕️</span>
            </div>
            
            <blockquote className="text-3xl font-bold text-white mb-6">
              "Wir heben Sie mit revolutionären Technologien auf ein neues Level 
              der kieferorthopädischen Möglichkeiten."
            </blockquote>
            
            <cite className="text-blue-100 text-lg">
              Dr. med. dent. Jan Altrock<br />
              <span className="text-sm opacity-75">Fachzahnarzt für Kieferorthopädie in Bonn</span>
            </cite>
            
            <div className="mt-12">
              <p className="text-xl text-blue-100 mb-8">
                Lassen Sie sich jederzeit von unseren Spezialisten beraten 
                und kommen Sie Ihrem Traumlächeln Stück für Stück näher. 
                Denn Ihr Lächeln ist unsere Priorität.
              </p>
              
              <Link 
                href="/kontakt"
                className="inline-flex items-center bg-white text-blue-600 font-semibold px-8 py-4 rounded-xl hover:bg-gray-100 transition-colors duration-300 group"
              >
                Jetzt Beratung vereinbaren
                <ArrowRightIcon className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Practice Environment */}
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
              Kieferorthopädie für Erwachsene –<br />für uns <span className="text-gradient">kein Tabu</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Da kommt das angenehme Ambiente bei KFO3 gerade recht. Die modernen 
              Räumlichkeiten, umsichtigen Mitarbeiter und empathischen Kieferorthopäden 
              schaffen ein angst- und schmerzfreies Umfeld.
            </p>
          </motion.div>
          
          <motion.div 
            className="bg-white rounded-3xl shadow-strong p-8 lg:p-12 max-w-4xl mx-auto text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <HeartIcon className="w-16 h-16 text-accent-500 mx-auto mb-6" />
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Ein Umfeld, in dem Sie sich sicher und geborgen fühlen
            </h3>
            <p className="text-gray-600 mb-8 leading-relaxed">
              In unserem angenehmen Ambiente können Sie sich wohlfühlen und fallen lassen. 
              Wir verstehen die besonderen Bedürfnisse erwachsener Patienten und schaffen 
              eine atmosphäre des Vertrauens und der Professionalität.
            </p>
            
            <Link href="/praxis" className="btn-accent inline-flex items-center">
              Unsere Praxis kennenlernen
              <ArrowRightIcon className="ml-2 w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  )
}

export default ErwachsenePage