import React from 'react'
import Layout from '@/components/Layout'
import { motion } from 'framer-motion'

const ImpressumPage: React.FC = () => {
  return (
    <Layout
      title="Impressum | KFO³ Dr. Jan Altrock Bonn | Rechtliche Angaben"
      description="Impressum der Kieferorthopädie-Praxis KFO³ Dr. Jan Altrock in Bonn. Alle rechtlichen Angaben und Kontaktdaten gemäß TMG."
      canonical="https://kfo3.de/impressum"
    >
      <section className="pt-32 pb-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-8">
              Impressum
            </h1>
            
            <div className="bg-gray-50 rounded-2xl p-8 mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Angaben gemäß § 5 TMG</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Praxisinhaber</h3>
                  <p className="text-gray-700">
                    Dr. med. dent. Jan Altrock<br />
                    Fachzahnarzt für Kieferorthopädie
                  </p>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Anschrift</h3>
                  <p className="text-gray-700">
                    Hausdorffstraße 185<br />
                    53129 Bonn-Kessenich<br />
                    Deutschland
                  </p>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Kontakt</h3>
                  <p className="text-gray-700">
                    Telefon: 0228 550 7879<br />
                    E-Mail: info@kfo3.de
                  </p>
                </div>
              </div>
            </div>
            
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Berufsbezeichnung und berufsrechtliche Regelungen</h2>
                <div className="bg-white border border-gray-200 rounded-xl p-6">
                  <p className="text-gray-700 mb-4">
                    <strong>Berufsbezeichnung:</strong> Zahnarzt (verliehen in Deutschland)
                  </p>
                  <p className="text-gray-700 mb-4">
                    <strong>Zuständige Kammer:</strong><br />
                    Zahnärztekammer Nordrhein<br />
                    Emanuel-Leutze-Straße 8<br />
                    40547 Düsseldorf<br />
                    Internet: <a href="https://www.zkno.de" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">www.zkno.de</a>
                  </p>
                  <p className="text-gray-700">
                    <strong>Berufsrechtliche Regelungen:</strong><br />
                    - Heilberufsgesetz NRW<br />
                    - Berufsordnung für Zahnärzte in Nordrhein<br />
                    - Gebührenordnung für Zahnärzte (GOZ)
                  </p>
                </div>
              </div>
              
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Umsatzsteuer-ID</h2>
                <div className="bg-white border border-gray-200 rounded-xl p-6">
                  <p className="text-gray-700">
                    Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:<br />
                    [Umsatzsteuer-ID wird auf Anfrage mitgeteilt]
                  </p>
                </div>
              </div>
              
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Aufsichtsbehörde</h2>
                <div className="bg-white border border-gray-200 rounded-xl p-6">
                  <p className="text-gray-700">
                    Zahnärztekammer Nordrhein<br />
                    Emanuel-Leutze-Straße 8<br />
                    40547 Düsseldorf
                  </p>
                </div>
              </div>
              
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Angaben zur Berufshaftpflichtversicherung</h2>
                <div className="bg-white border border-gray-200 rounded-xl p-6">
                  <p className="text-gray-700">
                    <strong>Name und Sitz des Versicherers:</strong><br />
                    [Versicherungsangaben werden auf Anfrage mitgeteilt]<br /><br />
                    <strong>Geltungsraum der Versicherung:</strong><br />
                    Deutschland
                  </p>
                </div>
              </div>
              
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV</h2>
                <div className="bg-white border border-gray-200 rounded-xl p-6">
                  <p className="text-gray-700">
                    Dr. med. dent. Jan Altrock<br />
                    Hausdorffstraße 185<br />
                    53129 Bonn-Kessenich
                  </p>
                </div>
              </div>
              
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Haftung für Inhalte</h2>
                <div className="bg-white border border-gray-200 rounded-xl p-6">
                  <p className="text-gray-700 mb-4">
                    Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht unter der Verpflichtung, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.
                  </p>
                  <p className="text-gray-700">
                    Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach den allgemeinen Gesetzen bleiben hiervon unberührt. Eine diesbezügliche Haftung ist jedoch erst ab dem Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung möglich. Bei Bekanntwerden von entsprechenden Rechtsverletzungen werden wir diese Inhalte umgehend entfernen.
                  </p>
                </div>
              </div>
              
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Haftung für Links</h2>
                <div className="bg-white border border-gray-200 rounded-xl p-6">
                  <p className="text-gray-700 mb-4">
                    Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich.
                  </p>
                  <p className="text-gray-700">
                    Die verlinkten Seiten wurden zum Zeitpunkt der Verlinkung auf mögliche Rechtsverstöße überprüft. Rechtswidrige Inhalte waren zum Zeitpunkt der Verlinkung nicht erkennbar. Eine permanente inhaltliche Kontrolle der verlinkten Seiten ist jedoch ohne konkrete Anhaltspunkte einer Rechtsverletzung nicht zumutbar. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Links umgehend entfernen.
                  </p>
                </div>
              </div>
              
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Urheberrecht</h2>
                <div className="bg-white border border-gray-200 rounded-xl p-6">
                  <p className="text-gray-700 mb-4">
                    Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.
                  </p>
                  <p className="text-gray-700">
                    Downloads und Kopien dieser Seite sind nur für den privaten, nicht kommerziellen Gebrauch gestattet. Soweit die Inhalte auf dieser Seite nicht vom Betreiber erstellt wurden, werden die Urheberrechte Dritter beachtet. Insbesondere werden Inhalte Dritter als solche gekennzeichnet. Sollten Sie trotzdem auf eine Urheberrechtsverletzung aufmerksam werden, bitten wir um einen entsprechenden Hinweis. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Inhalte umgehend entfernen.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="mt-12 text-center">
              <p className="text-sm text-gray-500">
                Stand: Oktober 2025
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  )
}

export default ImpressumPage