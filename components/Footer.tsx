import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { 
  MapPinIcon, 
  PhoneIcon, 
  ClockIcon,
  EnvelopeIcon
} from '@heroicons/react/24/outline'

const Footer: React.FC = () => {
  const quickLinks = [
    { name: 'Aligner-Therapie', href: '/behandlungen/aligner' },
    { name: 'Feste Zahnspangen', href: '/behandlungen/feste-zahnspangen' },
    { name: 'Lingualtechnik', href: '/behandlungen/lingualtechnik' },
    { name: 'Digitale KFO', href: '/digitale-kfo' },
    { name: 'Erwachsenenbehandlung', href: '/erwachsene' },
    { name: 'Kontakt', href: '/kontakt' }
  ]

  const legalLinks = [
    { name: 'Impressum', href: '/impressum' },
    { name: 'Datenschutz', href: '/datenschutz' },
    { name: 'Cookie-Einstellungen', href: '#cookie-settings' }
  ]

  const openingHours = [
    { day: 'Montag - Donnerstag', time: '08:45 - 12:15 Uhr\n13:45 - 18:00 Uhr' },
    { day: 'Freitag', time: '08:45 - 12:15 Uhr\n13:45 - 16:30 Uhr' }
  ]

  return (
    <footer className="bg-gradient-to-br from-slate-50 to-blue-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Logo & Mission */}
          <motion.div 
            className="lg:col-span-1"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="mb-6">
              <div className="text-3xl font-bold text-gradient font-display mb-2">
                KFO<sup className="text-lg">3</sup>
              </div>
              <p className="text-kfo-gray font-medium">
                Dr. med. dent. Jan Altrock
              </p>
              <p className="text-sm text-gray-500">
                Fachzahnarzt für Kieferorthopädie
              </p>
            </div>
            
            <div className="mb-6">
              <p className="text-lg font-semibold text-kfo-blue mb-2">
                smart. ästhetisch. persönlich.
              </p>
              <p className="text-gray-600 text-sm leading-relaxed">
                Ihr Lächeln ist unsere Mission. Moderne Kieferorthopädie 
                mit den neuesten digitalen Technologien in Bonn-Kessenich.
              </p>
            </div>
            
            {/* Social Media Links */}
            <div className="flex space-x-4">
              <a 
                href="https://www.instagram.com/kieferorthopaediebonn/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white rounded-full shadow-soft flex items-center justify-center text-gray-600 hover:text-accent-500 hover:shadow-medium transition-all duration-300"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a 
                href="https://www.facebook.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white rounded-full shadow-soft flex items-center justify-center text-gray-600 hover:text-blue-600 hover:shadow-medium transition-all duration-300"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold text-kfo-blue mb-6">Behandlungen</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="text-gray-600 hover:text-kfo-blue transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold text-kfo-blue mb-6">Kontakt</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPinIcon className="w-5 h-5 text-accent-500 mt-0.5 flex-shrink-0" />
                <div className="text-sm text-gray-600">
                  <p className="font-medium">Hausdorffstr. 185</p>
                  <p>53129 Bonn-Kessenich</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <PhoneIcon className="w-5 h-5 text-accent-500 flex-shrink-0" />
                <a 
                  href="tel:+492285507879" 
                  className="text-sm text-gray-600 hover:text-kfo-blue transition-colors"
                >
                  0228 550 7879
                </a>
              </div>
              
              <div className="flex items-center space-x-3">
                <EnvelopeIcon className="w-5 h-5 text-accent-500 flex-shrink-0" />
                <a 
                  href="mailto:info@kfo3.de" 
                  className="text-sm text-gray-600 hover:text-kfo-blue transition-colors"
                >
                  info@kfo3.de
                </a>
              </div>
            </div>
          </motion.div>

          {/* Opening Hours */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold text-kfo-blue mb-6">Öffnungszeiten</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <ClockIcon className="w-5 h-5 text-accent-500 mt-0.5 flex-shrink-0" />
                <div className="space-y-3">
                  {openingHours.map((schedule, index) => (
                    <div key={index} className="text-sm">
                      <p className="font-medium text-gray-700">{schedule.day}</p>
                      <p className="text-gray-600 whitespace-pre-line">{schedule.time}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            {/* CTA Button */}
            <div className="mt-6">
              <Link 
                href="/kontakt#termin"
                className="btn-accent inline-flex items-center px-4 py-2 text-sm"
              >
                Jetzt Termin buchen
              </Link>
            </div>
          </motion.div>
        </div>
        
        {/* Bottom Bar */}
        <motion.div 
          className="mt-12 pt-8 border-t border-gray-200"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-gray-500">
              © 2025 KFO³ Dr. Jan Altrock. Alle Rechte vorbehalten.
            </div>
            
            <div className="flex space-x-6">
              {legalLinks.map((link) => (
                <Link 
                  key={link.name}
                  href={link.href}
                  className="text-sm text-gray-500 hover:text-kfo-blue transition-colors duration-200"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer