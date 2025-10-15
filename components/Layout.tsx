import React, { ReactNode } from 'react'
import Head from 'next/head'
import Navbar from './Navbar'
import Footer from './Footer'
import { motion } from 'framer-motion'

interface LayoutProps {
  children: ReactNode
  title?: string
  description?: string
  keywords?: string
  canonical?: string
}

const Layout: React.FC<LayoutProps> = ({
  children,
  title = 'KFO³ - Moderne Kieferorthopädie in Bonn | Dr. Jan Altrock',
  description = 'Praxis für innovative Kieferorthopädie in Bonn. Invisalign, Lingualtechnik & feste Zahnspangen. Smart, ästhetisch, persönlich - Ihr Spezialist für Zahnkorrekturen.',
  keywords = 'Kieferorthopäde Bonn, Dr. Jan Altrock, Invisalign, Lingualtechnik, feste Zahnspange, Zahnkorrektur, KFO3, digitale Kieferorthopädie',
  canonical = 'https://kfo3.de'
}) => {
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="keywords" content={keywords} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="robots" content="index, follow" />
        <meta name="author" content="KFO³ - Dr. Jan Altrock" />
        
        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={canonical} />
        <meta property="og:site_name" content="KFO³ Bonn" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        
        {/* Canonical */}
        <link rel="canonical" href={canonical} />
        
        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        
        {/* Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        
        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Dentist",
              "name": "KFO³ - Dr. Jan Altrock",
              "description": "Praxis für innovative Kieferorthopädie in Bonn",
              "url": "https://kfo3.de",
              "telephone": "+49-228-550-7879",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Hausdorffstr. 185",
                "addressLocality": "Bonn",
                "addressRegion": "NRW",
                "postalCode": "53129",
                "addressCountry": "DE"
              },
              "openingHours": [
                "Mo-Do 08:45-12:15,13:45-18:00",
                "Fr 08:45-12:15,13:45-16:30"
              ],
              "priceRange": "€€",
              "speciality": "Kieferorthopädie",
              "hasOfferCatalog": {
                "@type": "OfferCatalog",
                "name": "Kieferorthopädische Behandlungen",
                "itemListElement": [
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Aligner-Therapie"
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Lingualtechnik"
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Feste Zahnspangen"
                    }
                  }
                ]
              }
            })
          }}
        />
      </Head>
      
      <div className="min-h-screen flex flex-col bg-white">
        <Navbar />
        
        <motion.main 
          className="flex-grow"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {children}
        </motion.main>
        
        <Footer />
      </div>
    </>
  )
}

export default Layout