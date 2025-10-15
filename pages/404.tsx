import React from 'react'
import Layout from '@/components/Layout'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { HomeIcon, ArrowRightIcon } from '@heroicons/react/24/outline'

const NotFoundPage: React.FC = () => {
  return (
    <Layout
      title="Seite nicht gefunden | KFO³ Dr. Jan Altrock Bonn"
      description="Die angeforderte Seite wurde nicht gefunden. Kehren Sie zur Startseite zurück oder verwenden Sie die Navigation."
    >
      <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* 404 Number */}
            <div className="mb-8">
              <span className="text-8xl lg:text-9xl font-bold text-gradient">
                404
              </span>
            </div>
            
            {/* Error Message */}
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Seite nicht gefunden
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 max-w-lg mx-auto">
              Die angeforderte Seite existiert nicht oder wurde verschoben. 
              Kehren Sie zur Startseite zurück oder verwenden Sie die Navigation.
            </p>
            
            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/"
                className="btn-primary inline-flex items-center px-8 py-4 text-lg"
              >
                <HomeIcon className="w-5 h-5 mr-2" />
                Zur Startseite
              </Link>
              
              <Link 
                href="/kontakt"
                className="btn-outline inline-flex items-center px-8 py-4 text-lg"
              >
                Kontakt aufnehmen
                <ArrowRightIcon className="ml-2 w-5 h-5" />
              </Link>
            </div>
            
            {/* Quick Links */}
            <div className="mt-12">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Beliebte Seiten:
              </h2>
              <div className="flex flex-wrap justify-center gap-4">
                <Link href="/behandlungen/aligner" className="text-blue-600 hover:underline">
                  Aligner-Therapie
                </Link>
                <Link href="/erwachsene" className="text-blue-600 hover:underline">
                  Für Erwachsene
                </Link>
                <Link href="/praxis" className="text-blue-600 hover:underline">
                  Unsere Praxis
                </Link>
                <Link href="/digitale-kfo" className="text-blue-600 hover:underline">
                  Digitale KFO
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  )
}

export default NotFoundPage