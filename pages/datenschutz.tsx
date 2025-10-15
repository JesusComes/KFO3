import React from 'react'
import Layout from '@/components/Layout'
import { motion } from 'framer-motion'

const DatenschutzPage: React.FC = () => {
  return (
    <Layout
      title="Datenschutz | KFO³ Dr. Jan Altrock Bonn | Datenschutzerklärung"
      description="Datenschutzerklärung der Kieferorthopädie-Praxis KFO³ Dr. Jan Altrock in Bonn. Informationen zur Datenverarbeitung gemäß DSGVO."
      canonical="https://kfo3.de/datenschutz"
    >
      <section className="pt-32 pb-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-8">
              Datenschutzerklärung
            </h1>
            
            <div className="bg-blue-50 rounded-2xl p-8 mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Datenschutz auf einen Blick</h2>
              <p className="text-gray-700 leading-relaxed">
                Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, 
                wenn Sie unsere Website besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie persönlich identifiziert 
                werden können. Ausführliche Informationen zum Thema Datenschutz entnehmen Sie unserer unter diesem Text 
                aufgeführten Datenschutzerklärung.
              </p>
            </div>
            
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Verantwortlicher</h2>
                <div className="bg-white border border-gray-200 rounded-xl p-6">
                  <p className="text-gray-700">
                    Verantwortlicher für die Datenverarbeitung auf dieser Website ist:<br /><br />
                    Dr. med. dent. Jan Altrock<br />
                    Hausdorffstraße 185<br />
                    53129 Bonn-Kessenich<br />
                    Deutschland<br /><br />
                    Telefon: 0228 550 7879<br />
                    E-Mail: info@kfo3.de
                  </p>
                </div>
              </div>
              
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Datenerfassung auf unserer Website</h2>
                
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Wer ist verantwortlich für die Datenerfassung auf dieser Website?</h3>
                <div className="bg-white border border-gray-200 rounded-xl p-6 mb-6">
                  <p className="text-gray-700">
                    Die Datenverarbeitung auf dieser Website erfolgt durch den Websitebetreiber. Dessen Kontaktdaten 
                    können Sie dem Impressum dieser Website entnehmen.
                  </p>
                </div>
                
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Wie erfassen wir Ihre Daten?</h3>
                <div className="bg-white border border-gray-200 rounded-xl p-6 mb-6">
                  <p className="text-gray-700 mb-4">
                    Ihre Daten werden zum einen dadurch erhoben, dass Sie uns diese mitteilen. Hierbei kann es sich z.B. um 
                    Daten handeln, die Sie in ein Kontaktformular eingeben.
                  </p>
                  <p className="text-gray-700">
                    Andere Daten werden automatisch beim Besuch der Website durch unsere IT-Systeme erfasst. Das sind vor 
                    allem technische Daten (z.B. Internetbrowser, Betriebssystem oder Uhrzeit des Seitenaufrufs). 
                    Die Erfassung dieser Daten erfolgt automatisch, sobald Sie unsere Website betreten.
                  </p>
                </div>
                
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Wofür nutzen wir Ihre Daten?</h3>
                <div className="bg-white border border-gray-200 rounded-xl p-6">
                  <p className="text-gray-700">
                    Ein Teil der Daten wird erhoben, um eine fehlerfreie Bereitstellung der Website zu gewährleisten. 
                    Andere Daten können zur Analyse Ihres Nutzerverhaltens verwendet werden. Daten aus Kontaktformularen 
                    werden zur Bearbeitung Ihrer Anfragen und zur Terminvereinbarung verwendet.
                  </p>
                </div>
              </div>
              
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Ihre Rechte</h2>
                <div className="bg-white border border-gray-200 rounded-xl p-6">
                  <p className="text-gray-700 mb-4">
                    Sie haben jederzeit das Recht unentgeltlich Auskunft über Herkunft, Empfänger und Zweck Ihrer 
                    gespeicherten personenbezogenen Daten zu erhalten. Sie haben außerdem ein Recht, die Berichtigung, 
                    Sperrung oder Löschung dieser Daten zu verlangen.
                  </p>
                  <p className="text-gray-700 mb-4">
                    Hierzu sowie zu weiteren Fragen zum Thema Datenschutz können Sie sich jederzeit unter der im Impressum 
                    angegebenen Adresse an uns wenden. Des Weiteren steht Ihnen ein Beschwerderecht bei der 
                    zuständigen Aufsichtsbehörde zu.
                  </p>
                  <p className="text-gray-700">
                    Außerdem haben Sie das Recht, unter bestimmten Umständen die Einschränkung der Verarbeitung Ihrer 
                    personenbezogenen Daten zu verlangen.
                  </p>
                </div>
              </div>
              
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Kontaktformular</h2>
                <div className="bg-white border border-gray-200 rounded-xl p-6">
                  <p className="text-gray-700 mb-4">
                    Wenn Sie uns per Kontaktformular Anfragen zukommen lassen, werden Ihre Angaben aus dem Anfrageformular 
                    inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung der Anfrage und für den Fall 
                    von Anschlussfragen bei uns gespeichert.
                  </p>
                  <p className="text-gray-700">
                    Diese Daten geben wir nicht ohne Ihre Einwilligung weiter. Die Verarbeitung der in das Kontaktformular 
                    eingegebenen Daten erfolgt somit ausschließlich auf Grundlage Ihrer Einwilligung (Art. 6 Abs. 1 lit. a DSGVO). 
                    Sie können diese Einwilligung jederzeit widerrufen.
                  </p>
                </div>
              </div>
              
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Server-Log-Dateien</h2>
                <div className="bg-white border border-gray-200 rounded-xl p-6">
                  <p className="text-gray-700 mb-4">
                    Der Provider der Seiten erhebt und speichert automatisch Informationen in so genannten Server-Log-Dateien, 
                    die Ihr Browser automatisch an uns übermittelt. Dies sind:
                  </p>
                  <ul className="list-disc list-inside text-gray-700 mb-4 space-y-1">
                    <li>Browsertyp und Browserversion</li>
                    <li>verwendetes Betriebssystem</li>
                    <li>Referrer URL</li>
                    <li>Hostname des zugreifenden Rechners</li>
                    <li>Uhrzeit der Serveranfrage</li>
                    <li>IP-Adresse</li>
                  </ul>
                  <p className="text-gray-700">
                    Eine Zusammenführung dieser Daten mit anderen Datenquellen wird nicht vorgenommen. Die Erfassung dieser 
                    Daten erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO. Der Websitebetreiber hat ein berechtigtes 
                    Interesse an der technisch fehlerfreien Darstellung und der Optimierung seiner Website.
                  </p>
                </div>
              </div>
              
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Patientendaten</h2>
                <div className="bg-white border border-gray-200 rounded-xl p-6">
                  <p className="text-gray-700 mb-4">
                    Als Zahnarztpraxis verarbeiten wir Ihre Gesundheitsdaten zur Durchführung der Behandlung. 
                    Die Verarbeitung erfolgt auf Grundlage von Art. 9 Abs. 2 lit. h DSGVO in Verbindung mit § 22 Abs. 1 Nr. 1 lit. b BDSG.
                  </p>
                  <p className="text-gray-700 mb-4">
                    Ihre Patientendaten werden gemäß den gesetzlichen Aufbewahrungsfristen gespeichert und nach Ablauf 
                    dieser Fristen sicher gelöscht. Die Aufbewahrungsfristen richten sich nach den berufsrechtlichen 
                    Bestimmungen und betragen in der Regel 10 Jahre nach Abschluss der Behandlung.
                  </p>
                  <p className="text-gray-700">
                    Eine Weitergabe Ihrer Patientendaten erfolgt nur in gesetzlich zulässigen Fällen, etwa an Krankenkassen 
                    zur Abrechnung oder an Überweisungsärzte mit Ihrer Einwilligung.
                  </p>
                </div>
              </div>
              
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">7. SSL- bzw. TLS-Verschlüsselung</h2>
                <div className="bg-white border border-gray-200 rounded-xl p-6">
                  <p className="text-gray-700">
                    Diese Seite nutzt aus Sicherheitsgründen und zum Schutz der Übertragung vertraulicher Inhalte, 
                    wie zum Beispiel Bestellungen oder Anfragen, die Sie an uns als Seitenbetreiber senden, eine 
                    SSL-bzw. TLS-Verschlüsselung. Eine verschlüsselte Verbindung erkennen Sie daran, dass die Adresszeile 
                    des Browsers von "http://" auf "https://" wechselt und an dem Schloss-Symbol in Ihrer Browserzeile.
                  </p>
                </div>
              </div>
              
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Widerspruch gegen Werbe-Mails</h2>
                <div className="bg-white border border-gray-200 rounded-xl p-6">
                  <p className="text-gray-700">
                    Der Nutzung von im Rahmen der Impressumspflicht veröffentlichten Kontaktdaten zur Übersendung von 
                    nicht ausdrücklich angeforderter Werbung und Informationsmaterialien wird hiermit widersprochen. 
                    Die Betreiber der Seiten behalten sich ausdrücklich rechtliche Schritte im Falle der unverlangten 
                    Zusendung von Werbeinformationen, etwa durch Spam-E-Mails, vor.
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

export default DatenschutzPage