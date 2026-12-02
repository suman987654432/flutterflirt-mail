import Link from 'next/link';
import { ArrowLeft, FileText } from 'lucide-react';

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#f6f9fe] text-[#181c20] font-sans antialiased">
      <header className="sticky top-0 z-40 bg-[#f6f9fe]/90 backdrop-blur-xl border-b border-[#dfe3e8]">
        <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-sm font-semibold text-[#315bdb] hover:underline">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <div className="flex items-center gap-3">
            <Link href="/privacy-policy" className="text-xs sm:text-sm font-medium text-[#434654] hover:text-[#315bdb]">
              Privacy
            </Link>
            <Link href="/compliance" className="text-xs sm:text-sm font-medium text-[#434654] hover:text-[#315bdb]">
              Compliance
            </Link>
            <Link
              href="/#contact"
              className="text-sm font-semibold bg-[#315bdb] text-white px-4 py-2 rounded-lg hover:bg-[#274bb7] transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-14 space-y-8">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e8edff] text-[#315bdb] font-mono text-xs font-bold">
            <FileText className="w-3.5 h-3.5" />
            <span>LEGAL • MASTER SUBSCRIPTION TERMS</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Terms of Service</h1>
          <p className="text-sm text-[#515e80]">
            Effective Date: January 1, {new Date().getFullYear()} • Provider: FlutterFlirt Private Limited
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-[#dfe3e8] p-6 sm:p-10 space-y-8 text-sm text-[#434654] leading-relaxed shadow-xs">
          <section className="space-y-2.5">
            <h2 className="text-lg font-bold text-[#181c20]">1. Agreement to Terms</h2>
            <p>
              These Terms of Service (&ldquo;Terms&rdquo;) govern your access to and use of <strong>FlutterFlirt Mail</strong>, operated by <strong>FlutterFlirt Private Limited</strong>. By provisioning a domain, creating a mailbox, or signing into Webmail or the Admin Console, you agree to be bound by these Terms on behalf of yourself or the business entity you represent.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg font-bold text-[#181c20]">2. Service Provisioning &amp; Customer Responsibilities</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="text-[#181c20]">Domain Ownership:</strong> You represent that you own or are authorized to manage the custom domain(s) configured on FlutterFlirt Mail and are responsible for maintaining accurate MX, SPF, DKIM, and DMARC DNS records.
              </li>
              <li>
                <strong className="text-[#181c20]">Account Security:</strong> Administrators and users must safeguard their credentials, use strong passwords, and promptly notify us of any suspected unauthorized access.
              </li>
              <li>
                <strong className="text-[#181c20]">Data Ownership:</strong> You retain 100% ownership and intellectual property rights over all email content, attachments, and business records transmitted or stored through your mailboxes.
              </li>
            </ul>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg font-bold text-[#181c20]">3. Acceptable Use Policy (AUP) &amp; Anti-Spam</h2>
            <p>
              To preserve high email deliverability and IP reputation for all tenants, you agree not to use FlutterFlirt Mail to:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Transmit unsolicited bulk email (spam), purchased mailing lists, or deceptive marketing campaigns.</li>
              <li>Distribute phishing lures, malware, ransomware, trojans, or fraudulent impersonation messages.</li>
              <li>Conduct automated credential stuffing, port scanning, or denial-of-service activity against our infrastructure or third parties.</li>
            </ul>
            <p>
              Violation of this Acceptable Use Policy may result in immediate rate-limiting, outbound mail suspension, or account termination without refund.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg font-bold text-[#181c20]">4. Subscription Plans, Billing &amp; Cancellation</h2>
            <p>
              FlutterFlirt Mail is offered under our Basic Plan (<strong>₹99/month</strong> billed monthly or <strong>₹999/year</strong> billed annually) as well as tailored Custom Plans.
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong className="text-[#181c20]">Renewals:</strong> Subscriptions renew automatically at the end of each monthly or annual billing cycle unless cancelled prior to the renewal date.
              </li>
              <li>
                <strong className="text-[#181c20]">Cancellation &amp; Data Export:</strong> You may cancel at any time. Upon cancellation, service continues through the end of the paid billing period, during which you may export your mailboxes via IMAP.
              </li>
              <li>
                <strong className="text-[#181c20]">Taxes:</strong> Prices are exclusive of applicable statutory taxes (such as GST) unless stated otherwise on your invoice.
              </li>
            </ul>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg font-bold text-[#181c20]">5. Availability, Maintenance &amp; Support</h2>
            <p>
              We strive to maintain high availability for Webmail, IMAP, and SMTP services. Scheduled maintenance windows are planned to minimize disruption. Technical support is available via{' '}
              <a href="mailto:info@flutterflirt.com" className="text-[#315bdb] font-semibold hover:underline">
                info@flutterflirt.com
              </a>.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg font-bold text-[#181c20]">6. Limitation of Liability</h2>
            <p>
              To the maximum extent permitted by applicable law, FlutterFlirt Private Limited shall not be liable for any indirect, incidental, special, or consequential damages, or loss of profits or data, arising from third-party DNS misconfigurations, recipient mail server rejections, or force majeure events. Our aggregate liability under these Terms shall not exceed the total subscription fees paid by you in the twelve (12) months preceding the claim.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg font-bold text-[#181c20]">7. Governing Law &amp; Contact</h2>
            <p>
              These Terms are governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of the competent courts in India. For legal notices, contact{' '}
              <a href="mailto:info@flutterflirt.com" className="text-[#315bdb] font-semibold hover:underline">
                info@flutterflirt.com
              </a>.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
