import React from 'react'
import Layout from '@/components/Layout'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { 
  EyeSlashIcon,
  SparklesIcon,
  ClockIcon,
  CpuChipIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  XCircleIcon
} from '@heroicons/react/24/outline'
import Link from 'next/link'

const AlignerPage: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const advantages = [
    'Für jedes Alter geeignet!',
    'Herausnehmbar für Essen und Trinken',
    'Optimaler Zeitpunkt durch KI bestimmt',
    'Weniger Termine durch digitale Scans',
    'Unsichtbare Zahnkorrektur',
    'Individueller Behandlungsplan'
  ]

  const disadvantages = [
    'Erfordert hohe Disziplin (22h/Tag)',
    'Konsequent hygienisches Verhalten nötig',
    'Mögliches leichtes Lispeln zu Beginn',
    'Regelmäßige Reinigung erforderlich'
  ]

  const processSteps = [
    {
      step: '1',
      title: 'Digitale Erfassung',
      description: 'Mit Hilfe digitaler Kieferorthopädie erfassen wir Ihre Zahnsituation mittels 3D-Scanner.',
      icon: '📷'
    },
    {
      step: '2',
      title: 'KI-Optimierung',
      description: 'Unser Knowhow kombiniert mit modernster Technik und KI ermittelt Ihre ideale Zahnstellung.',
      icon: '🤖'
    },
    {
      step: '3',
      title: '3D-Visualisierung',
      description: 'Durch digitale 3D-Modelle besprechen wir das Endergebnis und stimmen Vorstellungen ab.',
      icon: '📊'
    },
    {
      step: '4',
      title: 'Aligner-Herstellung',
      description: 'Individuelle Herstellung Ihrer transparenten Schienen nach präzisem Behandlungsplan.',
      icon: '🧮'
    },
    {
      step: '5',
      title: 'Behandlung',
      description: 'Schienen werden nacheinander getragen und rücken Zähne in die richtige Position.',
      icon: '⏰'
    },
    {
      step: '6',
      title: 'Digitale Kontrolle',
      description: 'Kontrollen teilweise von zu Hause durch digitale Scan-Technik möglich.',
      icon: '📱'
    }
  ]

  return (
    <Layout
      title="Aligner-Therapie Bonn | Unsichtbare Zahnkorrektur mit KI | KFO³"
      description="Aligner-Therapie in Bonn mit KI-Optimierung. Herausnehmbare, durchsichtige Schienen für jedes Alter. Weniger Termine durch digitale Scan-Technik von zu Hause."
      keywords="Aligner Bonn, Invisalign, durchsichtige Zahnschienen, KI Kieferorthopädie, digitale Scan-Technik"
      canonical="https://kfo3.de/behandlungen/aligner"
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
              <EyeSlashIcon className="w-4 h-4 mr-2" />
              unauffällig. innovativ. präzise.
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
              <span className="text-gradient">Aligner-Therapie</span>
            </h1>
            <p className="text-2xl font-semibold text-kfo-blue mb-4">
              Mit der Aligner-Therapie gegen Zahnfehlstellungen
            </p>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Die Alignertechnologie ist ein System aus mehreren herausnehmbaren, 
              durchsichtigen Schienen. Nacheinander getragen rücken sie Ihre Zähne 
              nach und nach in die richtige Position.
            </p>
            
            <Link href="/kontakt" className="btn-primary inline-flex items-center px-8 py-4 text-lg">
              Aligner-Beratung vereinbaren
              <ArrowRightIcon className="ml-2 w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* What are Aligners */}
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
                <span className="text-gradient">Aligner</span> – was ist das?
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Aligner sind flexible und transparente Kunststoffschienen, mit 
                denen Sie über einen Zeitraum von 6 bis 18 Monaten Fehlstellungen 
                Ihrer Zähne korrigieren und sie dauerhaft neu ausrichten lassen können.
              </p>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Sowohl bei Erwachsenen als auch Jugendlichen ab ca. 13 Jahren 
                gehören dazu schiefe oder auseinanderstehende Zähne, Zahnlücken 
                oder zu eng stehende und daher schmerzende Zähne.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Oft werden diese unsichtbaren Zahnschienen den festsitzenden, 
                für Dritte gut sichtbaren Zahnspangen vorgezogen. Indem die 
                Zahnschienen transparent sind, fallen sie in Alltag und Beruf 
                nicht weiter auf.
              </p>
              
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6">
                <h3 className="font-semibold text-gray-900 mb-3">Die unsichtbare Zahnkorrektur</h3>
                <p className="text-gray-600">
                  Lässt sich als überaus effektiv und nachhaltig bezeichnen durch 
                  den aufeinander gestaffelten, phasenweise verlaufenden Therapieplan.
                </p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-3xl p-8 lg:p-12">
                <div className="text-center mb-8">
                  <div className="w-32 h-32 bg-white rounded-full shadow-strong mx-auto mb-6 flex items-center justify-center">
                    <span className="text-6xl">🧮</span>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Transparente Schienen</h3>
                  <p className="text-gray-600">Unsichtbare Zahnkorrektur</p>
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="bg-white rounded-xl p-4">
                    <div className="text-2xl mb-2">⏰</div>
                    <div className="text-sm font-semibold text-gray-900">6-18 Monate</div>
                    <div className="text-xs text-gray-600">Behandlungsdauer</div>
                  </div>
                  <div className="bg-white rounded-xl p-4">
                    <div className="text-2xl mb-2">🎯</div>
                    <div className="text-sm font-semibold text-gray-900">22 Stunden</div>
                    <div className="text-xs text-gray-600">Tägliche Tragezeit</div>
                  </div>
                  <div className="bg-white rounded-xl p-4">
                    <div className="text-2xl mb-2">👥</div>
                    <div className="text-sm font-semibold text-gray-900">Ab 13 Jahren</div>
                    <div className="text-xs text-gray-600">Altersempfehlung</div>
                  </div>
                  <div className="bg-white rounded-xl p-4">
                    <div className="text-2xl mb-2">🤖</div>
                    <div className="text-sm font-semibold text-gray-900">KI-optimiert</div>
                    <div className="text-xs text-gray-600">Nur bei KFO³</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section ref={ref} className="py-24 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Mit Hilfe <span className="text-gradient">digitaler Kieferorthopädie</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Unser Knowhow kombiniert mit modernster Technik ermittelt Ihre 
              ideale Zahnstellung und damit auch Ihr optimales Lächeln.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.step}
                className="relative"
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              >
                <div className="bg-white rounded-2xl shadow-soft p-6 h-full border border-gray-100">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center text-white font-bold mr-4">
                      {step.step}
                    </div>
                    <div className="text-3xl">{step.icon}</div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
                </div>
                
                {index < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-px bg-gradient-to-r from-blue-500 to-purple-500 transform -translate-y-1/2"></div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Behavior Rules */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Sind <span className="text-gradient">Aligner</span> für mich geeignet?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Wir kennen nur drei Verhaltensregeln während der Behandlung
            </p>
          </motion.div>

          <motion.div 
            className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-8 lg:p-12 text-center text-white mb-16"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold mb-6">Disziplin. Disziplin. Disziplin.</h3>
            <p className="text-xl opacity-90 mb-8 max-w-3xl mx-auto">
              Als unsere Patienten sollten Sie so selten wie möglich dem Drang 
              nachgeben, die Aligner Zahnschienen über eine längere Zeit abzunehmen.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div className="bg-white/10 rounded-xl p-6">
                <ClockIcon className="w-12 h-12 mx-auto mb-4" />
                <h4 className="font-semibold mb-2">22 Stunden täglich</h4>
                <p className="text-sm opacity-75">Mindest-Tragezeit für optimale Ergebnisse</p>
              </div>
              <div className="bg-white/10 rounded-xl p-6">
                <SparklesIcon className="w-12 h-12 mx-auto mb-4" />
                <h4 className="font-semibold mb-2">Reinigung vor Wiedereinsetzen</h4>
                <p className="text-sm opacity-75">Hygiene ist entscheidend für den Erfolg</p>
              </div>
              <div className="bg-white/10 rounded-xl p-6">
                <XCircleIcon className="w-12 h-12 mx-auto mb-4" />
                <h4 className="font-semibold mb-2">Keine zucker-/säurehaltigen Getränke</h4>
                <p className="text-sm opacity-75">Vermeidung von Kariesbildung</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Advantages vs Disadvantages */}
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
              <span className="text-gradient">Vorteile</span> & Nachteile
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Eine ehrliche Betrachtung aller Aspekte der Aligner-Therapie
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
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Vorteile von Alignern</h3>
                <p className="text-gray-600">Unsere Praxis ist zukunftsweisend.</p>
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
                Die Aligner Schienen lassen sich herausnehmen, so dass Sie 
                zwischendurch normal essen können. Diese Methode gilt als besonders 
                wirksam, weil sich die Schienen mit dem Behandlungsfortschritt verändern.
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
                  <XCircleIcon className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Jetzt mal ehrlich.</h3>
                <p className="text-gray-600">Nachteile von Alignern</p>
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
                Manchmal geraten Vorteile zu Nachteilen. Weil die Aligner herausnehmbar 
                sind, besteht die Gefahr, dass die Tragedauer von 22 Stunden täglich 
                nicht eingehalten wird. Hier wird auf jeden Fall ein hohes Maß an 
                Disziplin gefordert.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* KI Technology Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-3xl p-8">
                <div className="text-center">
                  <CpuChipIcon className="w-20 h-20 text-blue-600 mx-auto mb-6" />
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    KI-Optimierung
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Das gibt es nur bei KFO³: Künstliche Intelligenz optimiert 
                    Ihre Aligner-Behandlung.
                  </p>
                  
                  <div className="space-y-4">
                    <div className="bg-white rounded-xl p-4 text-left">
                      <h4 className="font-semibold text-gray-900 mb-2">📊 Individueller Zeitplan</h4>
                      <p className="text-sm text-gray-600">KI berechnet den optimalen Zeitpunkt für den Schienenwechsel</p>
                    </div>
                    <div className="bg-white rounded-xl p-4 text-left">
                      <h4 className="font-semibold text-gray-900 mb-2">📱 Digitale Scans</h4>
                      <p className="text-sm text-gray-600">Von zu Hause aus - weniger Praxistermine erforderlich</p>
                    </div>
                    <div className="bg-white rounded-xl p-4 text-left">
                      <h4 className="font-semibold text-gray-900 mb-2">⏱️ Schnellere Ergebnisse</h4>
                      <p className="text-sm text-gray-600">Optimierte Behandlungsdauer durch präzise Planung</p>
                    </div>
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
                Wir optimieren Ihre Behandlung <span className="text-gradient">dank künstlicher Intelligenz</span>
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                So wechseln Sie Ihre Aligner zum optimalen Zeitpunkt und kommen 
                so schneller an Ihr Traumlächeln. Das gibt es nur bei KFO³.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Besonders praktisch: Sie können aufgrund einer digitalen Scan-Technik 
                Ihre Kontrolltermine reduzieren. Haben Sie dann von zu Hause aus 
                Ihre Zähne scannen können, wird dadurch die Tragezeit der Schienen 
                wöchentlich individuell ausgerechnet und angepasst.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span className="text-gray-700">Weniger Kontrolltermine in der Praxis</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                  <span className="text-gray-700">Individuelle wöchentliche Anpassung</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-gray-700">Maximale Flexibilität für Sie</span>
                </div>
              </div>
              
              <Link href="/digitale-kfo" className="btn-primary inline-flex items-center">
                Mehr über digitale KFO
                <ArrowRightIcon className="ml-2 w-4 h-4" />
              </Link>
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
              Bereit für Ihr neues Lächeln?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Erfahren Sie in einem persönlichen Beratungsgespräch, ob die 
              Aligner-Therapie für Sie geeignet ist. Wir freuen uns auf Sie!
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/kontakt"
                className="inline-flex items-center bg-white text-blue-600 font-semibold px-8 py-4 rounded-xl hover:bg-gray-100 transition-colors duration-300 group"
              >
                Aligner-Beratung vereinbaren
                <ArrowRightIcon className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <a 
                href="tel:+492285507879"
                className="inline-flex items-center border-2 border-white text-white font-semibold px-8 py-4 rounded-xl hover:bg-white hover:text-blue-600 transition-colors duration-300"
              >
                Jetzt anrufen: 0228 550 7879
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  )
}

export default AlignerPage