import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const Terms = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <Link to="/" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 mb-8">
            <ArrowLeft size={20} />
            Back to Home
          </Link>

          <h1 className="mb-8">Terms of Use</h1>
          
          <div className="prose prose-lg max-w-none space-y-6 text-foreground">
            <p className="text-muted-foreground text-sm">Last updated: {new Date().toLocaleDateString()}</p>

            <section>
              <h2 className="text-2xl font-bold mb-4">Agreement to Terms</h2>
              <p>
                By downloading, installing, or using No Poo Left Behind ("the App"), you agree to be bound by these 
                Terms of Use. If you don't agree to these terms, please do not use the App.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">License to Use</h2>
              <p>
                We grant you a limited, non-exclusive, non-transferable, revocable license to use the App for your 
                personal, non-commercial purposes, subject to these terms.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Intended Use</h2>
              <p>The App is designed to help you:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Remember locations where you've left dog waste bags</li>
                <li>Receive reminders to retrieve those bags</li>
                <li>Promote responsible dog ownership and environmental stewardship</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Your Responsibilities</h2>
              <p>You agree to:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Use the App in accordance with all applicable laws and regulations</li>
                <li>Actually retrieve bags you've marked - the App is a reminder tool, not a replacement for responsible behavior</li>
                <li>Not use the App for any illegal or unauthorized purpose</li>
                <li>Not interfere with or disrupt the App's functionality</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Location Services</h2>
              <p>
                The App requires access to your device's location services to function properly. You can control 
                location permissions through your device settings. Disabling location services may limit the App's 
                functionality.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Disclaimer of Warranties</h2>
              <p>
                The App is provided "as is" and "as available" without warranties of any kind, either express or implied. 
                We do not guarantee that:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>The App will be error-free or uninterrupted</li>
                <li>Location data will always be 100% accurate</li>
                <li>Reminders will always trigger at the exact right moment</li>
                <li>The App will work in all areas or conditions</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Limitation of Liability</h2>
              <p>
                To the maximum extent permitted by law, we shall not be liable for any indirect, incidental, special, 
                consequential, or punitive damages, or any loss of profits or revenues, whether incurred directly or 
                indirectly, or any loss of data, use, goodwill, or other intangible losses resulting from:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Your use or inability to use the App</li>
                <li>Any unauthorized access to or use of our servers</li>
                <li>Any bugs, viruses, or other harmful code</li>
                <li>Any content or behavior of other users</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Updates and Modifications</h2>
              <p>
                We reserve the right to modify, suspend, or discontinue the App at any time without notice. 
                We may also update these Terms from time to time. Continued use of the App after changes 
                constitutes acceptance of the new terms.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Offline Functionality</h2>
              <p>
                The App is designed to work offline. However, certain features (such as map tiles or initial setup) 
                may require an internet connection. We are not responsible if offline functionality is limited by 
                your device or circumstances.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Termination</h2>
              <p>
                We may terminate or suspend your access to the App immediately, without prior notice or liability, 
                for any reason, including breach of these Terms. Upon termination, your right to use the App will 
                immediately cease.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Governing Law</h2>
              <p>
                These Terms shall be governed by and construed in accordance with the laws of the jurisdiction in 
                which we operate, without regard to its conflict of law provisions.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Contact Information</h2>
              <p>
                If you have any questions about these Terms, please contact us at:
                <br />
                <a href="mailto:legal@nopooleftbehind.com" className="text-primary hover:underline">
                  legal@nopooleftbehind.com
                </a>
              </p>
            </section>

            <section className="border-t border-border pt-6 mt-8">
              <p className="text-sm text-muted-foreground">
                By using No Poo Left Behind, you acknowledge that you have read, understood, and agree to be bound 
                by these Terms of Use.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Terms;
