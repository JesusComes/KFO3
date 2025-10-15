import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { motion, AnimatePresence } from 'framer-motion'
import { Bars3Icon, XMarkIcon, ChevronDownIcon } from '@heroicons/react/24/outline'

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const router = useRouter()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navigation = [
    {
      name: 'Home',
      href: '/',
      current: router.pathname === '/'
    },
    {
      name: 'Behandlungen',
      href: '#',
      current: router.pathname.startsWith('/behandlungen'),
      dropdown: [
        { name: 'Aligner-Therapie', href: '/behandlungen/aligner' },
        { name: 'Feste Zahnspangen', href: '/behandlungen/feste-zahnspangen' },
        { name: 'Lingualtechnik', href: '/behandlungen/lingualtechnik' },
        { name: 'Herausnehmbare Spangen', href: '/behandlungen/herausnehmbare-spangen' }
      ]
    },
    {
      name: 'Für Erwachsene',
      href: '/erwachsene',
      current: router.pathname === '/erwachsene'
    },
    {
      name: 'Digitale KFO',
      href: '/digitale-kfo',
      current: router.pathname === '/digitale-kfo'
    },
    {
      name: 'Praxis',
      href: '/praxis',
      current: router.pathname === '/praxis'
    },
    {
      name: 'Kontakt',
      href: '/kontakt',
      current: router.pathname === '/kontakt'
    }
  ]

  const toggleDropdown = (name: string) => {
    setActiveDropdown(activeDropdown === name ? null : name)
  }

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-lg shadow-soft' 
          : 'bg-transparent'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link 
              href="/" 
              className="flex items-center space-x-2 group"
            >
              <div className="text-3xl font-bold text-gradient font-display">
                KFO<sup className="text-lg">3</sup>
              </div>
              <div className="hidden sm:block text-sm text-kfo-gray group-hover:text-kfo-blue transition-colors">
                <div className="font-medium">Dr. Jan Altrock</div>
                <div className="text-xs">Kieferorthopädie Bonn</div>
              </div>
            </Link>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navigation.map((item) => (
              <div key={item.name} className="relative group">
                {item.dropdown ? (
                  <>
                    <button
                      className={`flex items-center space-x-1 px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                        item.current
                          ? 'text-kfo-blue bg-blue-50'
                          : 'text-kfo-gray hover:text-kfo-blue hover:bg-gray-50'
                      }`}
                      onMouseEnter={() => setActiveDropdown(item.name)}
                    >
                      <span>{item.name}</span>
                      <ChevronDownIcon className="w-4 h-4" />
                    </button>
                    
                    <AnimatePresence>
                      {activeDropdown === item.name && (
                        <motion.div
                          className="absolute top-full left-0 mt-2 w-64 bg-white rounded-xl shadow-strong border border-gray-100"
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.2 }}
                          onMouseLeave={() => setActiveDropdown(null)}
                        >
                          <div className="p-2">
                            {item.dropdown.map((subItem) => (
                              <Link
                                key={subItem.name}
                                href={subItem.href}
                                className="block px-4 py-3 text-sm text-kfo-gray hover:text-kfo-blue hover:bg-blue-50 rounded-lg transition-colors"
                              >
                                {subItem.name}
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </>
                ) : (
                  <Link
                    href={item.href}
                    className={`px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                      item.current
                        ? 'text-kfo-blue bg-blue-50'
                        : 'text-kfo-gray hover:text-kfo-blue hover:bg-gray-50'
                    }`}
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            ))}
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link 
                href="/kontakt#termin" 
                className="btn-primary inline-flex items-center px-6 py-2 text-sm"
              >
                Termin buchen
              </Link>
            </motion.div>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-kfo-gray hover:text-kfo-blue hover:bg-gray-50 transition-colors"
            >
              {isOpen ? (
                <XMarkIcon className="w-6 h-6" />
              ) : (
                <Bars3Icon className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="lg:hidden bg-white border-t border-gray-100"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="px-4 py-6 space-y-3">
              {navigation.map((item) => (
                <div key={item.name}>
                  {item.dropdown ? (
                    <>
                      <button
                        onClick={() => toggleDropdown(item.name)}
                        className="flex items-center justify-between w-full px-3 py-2 text-base font-medium text-kfo-gray hover:text-kfo-blue transition-colors"
                      >
                        <span>{item.name}</span>
                        <ChevronDownIcon 
                          className={`w-5 h-5 transition-transform ${
                            activeDropdown === item.name ? 'rotate-180' : ''
                          }`} 
                        />
                      </button>
                      
                      <AnimatePresence>
                        {activeDropdown === item.name && (
                          <motion.div
                            className="pl-6 space-y-2 mt-2"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                          >
                            {item.dropdown.map((subItem) => (
                              <Link
                                key={subItem.name}
                                href={subItem.href}
                                className="block px-3 py-2 text-sm text-kfo-gray hover:text-kfo-blue transition-colors"
                                onClick={() => setIsOpen(false)}
                              >
                                {subItem.name}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <Link
                      href={item.href}
                      className={`block px-3 py-2 text-base font-medium transition-colors ${
                        item.current
                          ? 'text-kfo-blue bg-blue-50 rounded-lg'
                          : 'text-kfo-gray hover:text-kfo-blue'
                      }`}
                      onClick={() => setIsOpen(false)}
                    >
                      {item.name}
                    </Link>
                  )}
                </div>
              ))}
              
              <div className="pt-4 border-t border-gray-200">
                <Link 
                  href="/kontakt#termin" 
                  className="btn-primary block text-center py-3 text-base"
                  onClick={() => setIsOpen(false)}
                >
                  Termin buchen
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}

export default Navbar