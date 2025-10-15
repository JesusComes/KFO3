import React from 'react'
import Layout from '@/components/Layout'
import Contact from '@/components/Contact'
import { motion } from 'framer-motion'
import { MapPinIcon, PhoneIcon, ClockIcon } from '@heroicons/react/24/outline'

const KontaktPage: React.FC = () => {
  return (
    <Layout
      title="Kontakt & Anfahrt | KFO³ Dr. Jan Altrock Bonn | Termin vereinbaren"
      description="Kontakt zur Kieferorthopädie-Praxis KFO³ in Bonn-Kessenich. Termin online buchen oder direkt anrufen. Öffnungszeiten, Anfahrt und alle Kontaktdaten."
      keywords="Kontakt KFO3 Bonn, Termin Kieferorthopäde, Anfahrt Bonn-Kessenich, Dr. Altrock Kontakt"
      canonical="https://kfo3.de/kontakt"
    >
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
              <span className="text-gradient">Kontakt</span> & Anfahrt
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Wir sind gerne für Sie da. Jetzt Beratungstermin vereinbaren.
            </p>
            
            {/* Quick Contact Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <motion.div 
                className="bg-white rounded-2xl shadow-soft p-6 text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center text-white mx-auto mb-4">
                  <PhoneIcon className="w-6 h-6" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Telefon</h3>
                <a href="tel:+492285507879" className="text-kfo-blue hover:underline">
                  0228 550 7879
                </a>
              </motion.div>
              
              <motion.div 
                className="bg-white rounded-2xl shadow-soft p-6 text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center text-white mx-auto mb-4">
                  <MapPinIcon className="w-6 h-6" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Adresse</h3>
                <p className="text-gray-600 text-sm">
                  Hausdorffstr. 185<br />
                  53129 Bonn-Kessenich
                </p>
              </motion.div>
              
              <motion.div 
                className="bg-white rounded-2xl shadow-soft p-6 text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center text-white mx-auto mb-4">
                  <ClockIcon className="w-6 h-6" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Öffnungszeiten</h3>
                <p className="text-gray-600 text-sm">
                  Mo-Do: 8:45-18:00<br />
                  Fr: 8:45-16:30
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Detailed Contact Section */}
      <Contact />

      {/* Map Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              So finden Sie uns
            </h2>
            <p className="text-gray-600">
              Direkt an der Haltestelle Pützstraße im Herzen von Bonn-Kessenich
            </p>
          </motion.div>
          
          <motion.div 
            className="bg-gray-100 rounded-3xl h-96 flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="text-center">
              <MapPinIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 font-medium">Google Maps Integration</p>
              <p className="text-gray-500 text-sm mt-2">
                Hausdorffstr. 185, 53129 Bonn-Kessenich
              </p>
              <a 
                href="https://maps.google.com/?q=Hausdorffstr.+185,+53129+Bonn" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-block mt-4 btn-primary"
              >
                In Google Maps öffnen
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Opening Hours Detail */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="bg-white rounded-3xl shadow-strong p-8 lg:p-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Öffnungszeiten
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="font-medium text-gray-900">Montag</span>
                  <div className="text-right text-gray-600">
                    <div>08:45 - 12:15 Uhr</div>
                    <div>13:45 - 18:00 Uhr</div>
                  </div>
                </div>
                
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="font-medium text-gray-900">Dienstag</span>
                  <div className="text-right text-gray-600">
                    <div>08:45 - 12:15 Uhr</div>
                    <div>13:45 - 18:00 Uhr</div>
                  </div>
                </div>
                
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="font-medium text-gray-900">Mittwoch</span>
                  <div className="text-right text-gray-600">
                    <div>08:45 - 12:15 Uhr</div>
                    <div>13:45 - 16:30 Uhr</div>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="font-medium text-gray-900">Donnerstag</span>
                  <div className="text-right text-gray-600">
                    <div>08:45 - 12:15 Uhr</div>
                    <div>13:45 - 18:00 Uhr</div>
                  </div>
                </div>
                
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="font-medium text-gray-900">Freitag</span>
                  <div className="text-right text-gray-600">
                    <div>08:45 - 12:15 Uhr</div>
                    <div>13:45 - 16:30 Uhr</div>
                  </div>
                </div>
                
                <div className="flex justify-between items-center py-3">
                  <span className="font-medium text-gray-900">Samstag / Sonntag</span>
                  <span className="text-gray-600">Geschlossen</span>
                </div>
              </div>
            </div>
            
            <div className="mt-8 text-center">
              <p className="text-gray-600 mb-6">
                Buchen Sie ganz bequem Ihren ersten Beratungstermin 
                an unseren freien Zeiten.
              </p>
              <a 
                href="#termin"
                className="btn-accent inline-flex items-center px-8 py-3"
              >
                Jetzt Termin buchen
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  )
}

export default KontaktPage