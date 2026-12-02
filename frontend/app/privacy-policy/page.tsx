import Link from 'next/link';
import { ArrowLeft, Shield } from 'lucide-react';

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#f6f9fe] text-[#181c20] font-sans antialiased">
      <header className="sticky top-0 z-40 bg-[#f6f9fe]/90 backdrop-blur-xl border-b border-[#dfe3e8]">
        <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-sm font-semibold text-[#315bdb] hover:underline">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <div className="flex items-center gap-3">
            <Link href="/terms" className="text-xs sm:text-sm font-medium text-[#434654] hover:text-[#315bdb]">
              Terms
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
            <Shield className="w-3.5 h-3.5" />
            <span>LEGAL • PRIVACY NOTICE</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Privacy Policy</h1>
          <p className="text-sm text-[#515e80]">
            Effective Date: January 1, {new Date().getFullYear()} • Data Controller / Processor: FlutterFlirt Private Limited
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-[#dfe3e8] p-6 sm:p-10 space-y-8 text-sm text-[#434654] leading-relaxed shadow-xs">
          <section className="space-y-2.5">
            <h2 className="text-lg font-bold text-[#181c20]">1. Scope &amp; Commitment to Zero Surveillance</h2>
            <p>
              This Privacy Policy describes how <strong>FlutterFlirt Private Limited</strong> (&ldquo;FlutterFlirt&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) collects, processes, and safeguards information in connection with <strong>FlutterFlirt Mail</strong> (including our Webmail client, Admin Console, IMAP/SMTP relays, and public website).
            </p>
            <p>
              <strong>Zero Ad-Tech Guarantee:</strong> We operate on a strict subscription business model. We never scan, index, profile, or monetize the contents of your emails, attachments, contacts, or calendar/task entries for advertising, behavioral targeting, or third-party data brokerage.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg font-bold text-[#181c20]">2. Categories of Information We Process</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="text-[#181c20]">Account &amp; Organization Information:</strong> Organization name, administrator full name, billing contact email, phone/WhatsApp number (when voluntarily submitted via onboarding forms), and subscription tier.
              </li>
              <li>
                <strong className="text-[#181c20]">Domain &amp; Mailbox Metadata:</strong> Custom domain names, MX/SPF/DKIM/DMARC verification status, mailbox addresses, aliases, and allocated storage quotas configured in the Admin Console.
              </li>
              <li>
                <strong className="text-[#181c20]">Customer Mail Content:</strong> Messages, headers, attachments, drafts, and tasks stored in your mailboxes are processed strictly on your behalf as a data processor to deliver and synchronize your email.
              </li>
              <li>
                <strong className="text-[#181c20]">Operational &amp; Security Telemetry:</strong> Authentication timestamps, IP addresses, SMTP delivery status codes, and anti-spam/anti-abuse verdicts (such as Rspamd, SPF, DKIM, and DMARC checks) retained for abuse prevention and troubleshooting.
              </li>
            </ul>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg font-bold text-[#181c20]">3. Purpose &amp; Legal Basis of Processing</h2>
            <p>We process personal and organizational data strictly to:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Provision, operate, and maintain your hosted business email infrastructure and Webmail/IMAP/SMTP access (performance of contract).</li>
              <li>Enforce domain authentication, prevent spam, phishing, brute-force attacks, and unauthorized access (legitimate security interest).</li>
              <li>Process billing, invoices, and tax compliance records under applicable law (legal obligation).</li>
              <li>Respond to onboarding, DNS migration, and technical support requests initiated by you.</li>
            </ul>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg font-bold text-[#181c20]">4. Data Isolation, Encryption &amp; Sub-Processors</h2>
            <p>
              All client-to-server traffic—including HTTPS Webmail, IMAP (port 993 SSL/TLS), and SMTP (port 587 STARTTLS)—is encrypted in transit using modern TLS ciphers. Passwords are stored using cryptographic one-way hashing, and tenant domains are logically isolated.
            </p>
            <p>
              We do not sell personal data. We share data only with essential infrastructure and payment/transactional providers bound by strict confidentiality and data-protection obligations, or where required by a valid, binding legal order.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg font-bold text-[#181c20]">5. Data Retention &amp; Deletion Lifecycle</h2>
            <p>
              Mailbox content is retained for as long as your subscription remains active or until deleted by your domain administrator or mailbox user. Upon account cancellation or domain removal, mailbox data enters a limited grace period before irreversible cryptographic deletion from active storage and scheduled backup rotation. Operational mail logs are rotated automatically on a rolling security window.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg font-bold text-[#181c20]">6. Your Rights &amp; Data Portability</h2>
            <p>
              Depending on your jurisdiction (including under India&apos;s Digital Personal Data Protection Act and GDPR-aligned principles), you have the right to access, correct, export (via standard IMAP/EML/mbox portability), or request erasure of your personal data. Organization administrators may manage user mailboxes directly via the Admin Console.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg font-bold text-[#181c20]">7. Contact &amp; Privacy Grievance Officer</h2>
            <p>
              For privacy questions, data processing addenda, or erasure requests, please contact FlutterFlirt Private Limited at{' '}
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
