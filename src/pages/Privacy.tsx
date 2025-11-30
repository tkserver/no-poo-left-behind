import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const Privacy = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <Link to="/" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 mb-8">
            <ArrowLeft size={20} />
            Back to Home
          </Link>

          <h1 className="mb-8">Privacy Policy</h1>
          
          <div className="prose prose-lg max-w-none space-y-6 text-foreground">
            <p className="text-muted-foreground text-sm">Last updated: {new Date().toLocaleDateString()}</p>

            <section>
              <h2 className="text-2xl font-bold mb-4">Your Privacy Matters</h2>
              <p>
                No Poo Left Behind is designed with privacy at its core. We believe your location data should stay with you, 
                always. This policy explains exactly what data we collect, how we use it, and your rights.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Data We Collect</h2>
              <h3 className="text-xl font-semibold mb-3">Location Data</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li>GPS coordinates when you drop a pin (stored locally on your device only)</li>
                <li>Your current location for map display and proximity reminders</li>
                <li>This data never leaves your device and is never transmitted to our servers</li>
              </ul>

              <h3 className="text-xl font-semibold mb-3 mt-4">Usage Data</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li>Anonymous app usage statistics (e.g., number of pins created, app opens)</li>
                <li>Crash reports to help us fix bugs</li>
                <li>This data is anonymized and cannot be linked to you personally</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">How We Use Your Data</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Pin Management:</strong> Store your dropped pins locally for reminder functionality</li>
                <li><strong>Proximity Reminders:</strong> Calculate distance to remind you when near a pin</li>
                <li><strong>App Improvement:</strong> Use anonymous analytics to make the app better</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Data Storage</h2>
              <p>
                All your pins and location data are stored exclusively on your device using secure local storage. 
                We do not have access to this data, and it is never uploaded to any cloud service or server.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">No Account Required</h2>
              <p>
                We don't require you to create an account, which means we don't collect or store any personal 
                information like email addresses, names, or phone numbers.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Third-Party Services</h2>
              <p>We use the following third-party services:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Map Services:</strong> For displaying your location on a map (subject to their privacy policies)</li>
                <li><strong>Analytics:</strong> Anonymous usage statistics (no personal data shared)</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Your Rights</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>Delete all your data at any time by clearing app data or uninstalling</li>
                <li>Disable location permissions in your device settings</li>
                <li>Opt out of anonymous analytics in app settings</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Children's Privacy</h2>
              <p>
                Our app is not directed to children under 13. We do not knowingly collect personal information 
                from children under 13.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Changes to This Policy</h2>
              <p>
                We may update this privacy policy from time to time. We will notify you of any changes by 
                posting the new policy in the app and updating the "Last updated" date.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
              <p>
                If you have questions about this privacy policy, please contact us at:
                <br />
                <a href="mailto:privacy@nopooleftbehind.com" className="text-primary hover:underline">
                  privacy@nopooleftbehind.com
                </a>
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Privacy;
