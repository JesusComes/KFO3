import React from 'react'
import Layout from '@/components/Layout'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { 
  EyeSlashIcon,
  ShieldCheckIcon,
  SparklesIcon,
  CpuChipIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline'
import Link from 'next/link'

const LingualtechnikPage: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const advantages = [
    'Völlig unsichtbar von außen',
    'SureSmile® intelligente Drähte',
    'Einzigartig im Köln-Bonner-Raum',
    'Präzise Zahnbewegung',
    'Nicht störend beim Sprechen',
    'Kombinierbar mit anderen Techniken'
  ]

  const disadvantages = [
    'Höhere Kosten als herkömmliche Spangen',
    'Selbstzahlerleistung für Erwachsene',
    'Aufwendigere Mundhygiene',
    'Gewöhnungszeit erforderlich'
  ]

  const features = [
    {
      icon: <EyeSlashIcon className="w-8 h-8" />,
      title: 'Unsichtbare Zahnspange',
      description: 'Von außen völlig unsichtbar, da die Brackets an der Zahninnenseite befestigt werden.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: <CpuChipIcon className="w-8 h-8" />,
      title: 'SureSmile® Technologie',
      description: 'Intelligente Drähte ermöglichen präzise Zahnbewegungen und verkürzen die Behandlungszeit.',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: <SparklesIcon className="w-8 h-8" />,
      title: 'Einzigartiges Angebot',
      description: 'Wir sind die einzige Praxis im Köln-Bonner-Raum, die diese fortschrittliche Technik anbietet.',
      color: 'from-emerald-500 to-teal-500'
    },
    {
      icon: <ShieldCheckIcon className="w-8 h-8" />,
      title: 'Bewährte Methode',
      description: 'Feste Brackets und Drähte bieten zuverlässige Ergebnisse bei komplexen Fehlstellungen.',
      color: 'from-orange-500 to-red-500'
    }
  ]

  return (
    <Layout
      title="Lingualtechnik Bonn | Unsichtbare Zahnspange innen | KFO³"
      description="Lingualtechnik in Bonn: Unsichtbare, feste Zahnspange an der Zahninnenseite. Mit SureSmile® Technologie - einzigartig im Köln-Bonner-Raum bei KFO³."
      keywords="Lingualtechnik Bonn, unsichtbare Zahnspange, innenliegende Spange, SureSmile, feste Zahnspange unsichtbar"
      canonical="https://kfo3.de/behandlungen/lingualtechnik"
    >
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm border border-gray-200 text-sm font-medium text-kfo-blue mb-6">
              <SparklesIcon className="w-4 h-4 mr-2" />
              innenliegend. schonend. präzise.
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
              <span className="text-gradient">Lingualtechnik</span>
            </h1>
            <p className="text-2xl font-semibold text-kfo-blue mb-4">
              Innenliegende Zahnspangen – für Zahnkorrekturen ohne Kompromisse
            </p>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Bei der Lingualtechnik handelt es sich um eine unsichtbare, feste 
              Zahnspange, die auf der Zahninnenseite befestigt wird. Kombiniert 
              mit intelligenten Drähten von SureSmile®.
            </p>
            
            <Link href="/kontakt" className="btn-primary inline-flex items-center px-8 py-4 text-lg">
              Lingualtechnik-Beratung
              <ArrowRightIcon className="ml-2 w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* What is Lingual Technique */}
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
                Die <span className="text-gradient">Lingualtechnik</span>:<br />
                Optisch unsichtbare Zahnspangen
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Bei der Lingualtechnik handelt es sich um eine innenliegende 
                Zahnspange. Aus diesem Grund genießt sie den Ruf als unsichtbare 
                Zahnspange. Wie bei der klassischen festsitzenden Spange basiert 
                sie auf festen Brackets sowie Bögen aus Draht.
              </p>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Der große Unterschied liegt darin, dass die Spange an der Zunge 
                zugewandten Zahnseite, d. h. an der Innenseite der zu behandelnden 
                Zahnreihe, angebracht wird und daher von außen nicht zu sehen ist.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Mit unserer langjährigen kieferorthopädischen Erfahrung beraten 
                wir Sie gerne. Diese Methode ist besonders bei erwachsenen 
                Patienten beliebt, die eine unauffällige Lösung wünschen.
              </p>
              
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6">
                <h3 className="font-semibold text-gray-900 mb-3">Einzigartig im Köln-Bonner-Raum</h3>
                <p className="text-gray-600">
                  Wir sind die einzige Praxis im Köln-Bonner-Raum, die diese 
                  fortschrittliche Lingualtechnik kombiniert mit SureSmile® 
                  Technologie anbieten kann.
                </p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-3xl p-8 lg:p-12">
                <div className="text-center mb-8">
                  <div className="w-32 h-32 bg-white rounded-full shadow-strong mx-auto mb-6 flex items-center justify-center">
                    <span className="text-6xl">✨</span>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Unsichtbare Spange</h3>
                  <p className="text-gray-600">Innenliegende Befestigung</p>
                </div>
                
                <div className="space-y-4">
                  <div className="bg-white rounded-xl p-4 flex items-center space-x-3">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-sm text-gray-700">Völlig unsichtbar von außen</span>
                  </div>
                  <div className="bg-white rounded-xl p-4 flex items-center space-x-3">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    <span className="text-sm text-gray-700">SureSmile® Technologie</span>
                  </div>
                  <div className="bg-white rounded-xl p-4 flex items-center space-x-3">
                    <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                    <span className="text-sm text-gray-700">Nicht störend im Alltag</span>
                  </div>
                  <div className="bg-white rounded-xl p-4 flex items-center space-x-3">
                    <div className="w-3 h-3 bg-pink-500 rounded-full"></div>
                    <span className="text-sm text-gray-700">Für alle Altersgruppen</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section ref={ref} className="py-24 bg-gradient-to-br from-gray-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Wir sind Ihre <span className="text-gradient">Spezialisten</span><br />
              für Zahnkorrekturen
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Mit unserer langjährigen kieferorthopädischen Erfahrung beraten 
              wir Sie gerne zu dieser innovativen Behandlungsmethode.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                className="group"
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              >
                <div className="bg-white rounded-3xl shadow-soft hover:shadow-strong transition-all duration-500 p-8 h-full border border-gray-100 group-hover:border-transparent overflow-hidden relative">
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
                  
                  <div className="relative">
                    <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300`}>
                      {feature.icon}
                    </div>
                    
                    <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-600 group-hover:to-pink-600 group-hover:bg-clip-text transition-all duration-300">
                      {feature.title}
                    </h3>
                    
                    <p className="text-gray-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                  
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-pink-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Adult Treatment */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-3xl p-8">
                <div className="text-center mb-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white mx-auto mb-4">
                    <span className="text-3xl">👥</span>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Besonders beliebt bei Erwachsenen
                  </h3>
                </div>
                
                <div className="space-y-4">
                  <div className="bg-white rounded-xl p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">💼 Berufstätige</h4>
                    <p className="text-sm text-gray-600">Perfekt für Menschen im Berufsleben, die Wert auf Ästhetik legen</p>
                  </div>
                  <div className="bg-white rounded-xl p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">🎭 Öffentliche Auftritte</h4>
                    <p className="text-sm text-gray-600">Ideal für Personen mit häufigen öffentlichen Auftritten</p>
                  </div>
                  <div className="bg-white rounded-xl p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">👦 Erwachsenenbehandlung</h4>
                    <p className="text-sm text-gray-600">Diskrete Lösung für Zahnkorrekturen im Erwachsenenalter</p>
                  </div>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Zu alt für eine <span className="text-gradient">Zahnspange</span>?
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Entgegen der allseits bekannten These beschäftigen wir uns nicht 
                nur mit der Zahnkorrektur von Kindern und Jugendlichen. Wir 
                freuen uns über viele erwachsene Patienten jenseits der 21 
                in unserer Praxis in Bonn.
              </p>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Kieferorthopädische Behandlungen im Erwachsenenalter stellen 
                mitunter eine Belastung dar. Besonders die klassischen metallenen 
                Brackets sind optisch nicht zu kaschieren und aus diesem Grund 
                bei Personen im Berufsleben unbeliebt.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                In unserer kieferorthopädischen Praxis bieten wir eine 
                Alternative durch die fast unsichtbare Zahnspange. Lassen Sie 
                sich gerne beraten – durch die Lingualtechnik gibt es diverse 
                Methoden, Zahnschiefstand im Erwachsenenalter diskret zu korrigieren.
              </p>
              
              <Link href="/erwachsene" className="btn-primary inline-flex items-center">
                Mehr zur Erwachsenenbehandlung
                <ArrowRightIcon className="ml-2 w-4 h-4" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Advantages vs Disadvantages */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              <span className="text-gradient">Vorteile</span> von innenliegenden Zahnspangen
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Innenliegende Zahnspangen sind in der Lage, die meisten 
              Zahnfehlstellungen zu korrigieren und bieten dabei maximale Diskretion.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Advantages */}
            <motion.div 
              className="bg-white rounded-3xl shadow-soft p-8 border border-gray-100"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center text-white mx-auto mb-4">
                  <CheckCircleIcon className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Vorteile</h3>
                <p className="text-gray-600">Die Methode ist unauffällig und beeinträchtigt nicht</p>
              </div>
              
              <ul className="space-y-4">
                {advantages.map((advantage, idx) => (
                  <li key={idx} className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-gray-700">{advantage}</span>
                  </li>
                ))}
              </ul>
              
              <p className="text-sm text-gray-600 mt-6 leading-relaxed">
                Die Methode ist unauffällig und schränkt insbesondere erwachsene 
                Patient*innen nicht in ihrem (Berufs-)Alltag ein. Das persönliche 
                Wohlempfinden während der kieferorthopädischen Behandlung bleibt erhalten.
              </p>
            </motion.div>

            {/* Disadvantages */}
            <motion.div 
              className="bg-white rounded-3xl shadow-soft p-8 border border-gray-100"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center text-white mx-auto mb-4">
                  <ExclamationTriangleIcon className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Gibt es auch Nachteile?</h3>
                <p className="text-gray-600">Ehrliche Betrachtung aller Aspekte</p>
              </div>
              
              <ul className="space-y-4">
                {disadvantages.map((disadvantage, idx) => (
                  <li key={idx} className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-gray-700">{disadvantage}</span>
                  </li>
                ))}
              </ul>
              
              <p className="text-sm text-gray-600 mt-6 leading-relaxed">
                Feste Zahnspangen werden, bei ausreichender medizinischer Indikation 
                und insbesondere bei Kindern und Jugendlichen, von der gesetzlichen 
                Krankenkasse bezuschusst. Die Lingualtechnik, die meist im 
                Erwachsenenalter Anwendung findet, gilt als Selbstzahlerleistung.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Digital Technology */}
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
                Wir lieben den <span className="text-gradient">Fortschritt</span>
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Die Nutzung digitaler Technik in Ihrer Behandlung in unserer 
                KFO3 Kieferorthopädiepraxis in Bonn bietet viele Vorteile für 
                Sie als Patienten.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Eine genauere Planung Ihres Behandlungsverlaufes, schneller 
                sichtbare Ergebnisse und weniger Komplikationen machen Ihre 
                Zahnarztbesuche angenehmer.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-sm font-bold">1</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Präzise und genaue Planung</h4>
                    <p className="text-gray-600 text-sm">Digitale Zahnbewegungsplanung für optimale Ergebnisse</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-sm font-bold">2</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Schnellere Ergebnisse</h4>
                    <p className="text-gray-600 text-sm">Weniger Zeit in der Praxis, weniger Kosten</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-gradient-to-br from-pink-500 to-red-500 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-sm font-bold">3</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Sichere Behandlung</h4>
                    <p className="text-gray-600 text-sm">Geringeres Risiko für Komplikationen</p>
                  </div>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-3xl p-8">
                <div className="text-center mb-6">
                  <CpuChipIcon className="w-20 h-20 text-purple-600 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Digitale Technik
                  </h3>
                  <p className="text-gray-600">In Ihrer Behandlung</p>
                </div>
                
                <div className="space-y-4">
                  <div className="bg-white rounded-xl p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">📊 3D-Planung</h4>
                    <p className="text-sm text-gray-600">Virtuelle Behandlungsplanung für präzise Ergebnisse</p>
                  </div>
                  <div className="bg-white rounded-xl p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">🤖 SureSmile®</h4>
                    <p className="text-sm text-gray-600">Intelligente Drähte für optimale Zahnbewegung</p>
                  </div>
                  <div className="bg-white rounded-xl p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">📷 Digitale Scans</h4>
                    <p className="text-sm text-gray-600">Abdruckfreie Erfassung der Zahnsituation</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-purple-600 to-pink-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-white mb-6">
              Interesse an der Lingualtechnik?
            </h2>
            <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
              Vereinbaren Sie einen Beratungstermin und erfahren Sie mehr über 
              diese einzigartige, unsichtbare Behandlungsmethode.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/kontakt"
                className="inline-flex items-center bg-white text-purple-600 font-semibold px-8 py-4 rounded-xl hover:bg-gray-100 transition-colors duration-300 group"
              >
                Beratung vereinbaren
                <ArrowRightIcon className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <a 
                href="tel:+492285507879"
                className="inline-flex items-center border-2 border-white text-white font-semibold px-8 py-4 rounded-xl hover:bg-white hover:text-purple-600 transition-colors duration-300"
              >
                Anrufen: 0228 550 7879
              </a>
            </div>
            
            <p className="text-sm text-purple-200 mt-6">
              Einzigartig im Köln-Bonner-Raum • SureSmile® Technologie • Unsichtbare Behandlung
            </p>
          </motion.div>
        </div>
      </section>
    </Layout>
  )
}

export default LingualtechnikPage