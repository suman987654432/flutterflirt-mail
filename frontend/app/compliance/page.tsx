import Link from 'next/link';
import { ArrowLeft, ShieldCheck, Lock, Server, KeyRound, EyeOff, FileCheck } from 'lucide-react';

export default function CompliancePage() {
  return (
    <div className="min-h-screen bg-[#f6f9fe] text-[#181c20] font-sans antialiased">
      <header className="sticky top-0 z-40 bg-[#f6f9fe]/90 backdrop-blur-xl border-b border-[#dfe3e8]">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-sm font-semibold text-[#315bdb] hover:underline">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <div className="flex items-center gap-3">
            <Link href="/privacy-policy" className="text-xs sm:text-sm font-medium text-[#434654] hover:text-[#315bdb]">
              Privacy
            </Link>
            <Link href="/terms" className="text-xs sm:text-sm font-medium text-[#434654] hover:text-[#315bdb]">
              Terms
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

      <main className="max-w-5xl mx-auto px-6 py-14 space-y-10">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e8edff] text-[#315bdb] font-mono text-xs font-bold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>TRUST CENTER • SECURITY &amp; COMPLIANCE</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Security &amp; Compliance</h1>
          <p className="text-[#434654] text-base max-w-2xl leading-relaxed">
            How FlutterFlirt Private Limited protects your business communications, enforces cryptographic email authentication, and maintains strict tenant isolation.
          </p>
        </div>

        {/* 6 Control Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              icon: Lock,
              title: 'TLS 1.3 Strict Transport',
              desc: 'All Webmail (HTTPS), IMAP (port 993 SSL/TLS), and SMTP (port 587 STARTTLS) connections enforce encrypted transport.',
            },
            {
              icon: KeyRound,
              title: '2048-Bit DKIM, SPF & DMARC',
              desc: 'Automated cryptographic signing and strict sender alignment prevent domain spoofing and protect inbox deliverability.',
            },
            {
              icon: Server,
              title: 'Multi-Tenant Isolation',
              desc: 'Domain namespaces, mailbox quotas, and administrative scopes are strictly isolated per organization.',
            },
            {
              icon: EyeOff,
              title: 'Zero Ad Surveillance',
              desc: 'Email payloads are never mined for advertising, AI model training, or third-party behavioral profiling.',
            },
            {
              icon: ShieldCheck,
              title: 'Rspamd Threat Filtering',
              desc: 'Real-time heuristic spam filtering, authentication verification, and rate-limiting protect every inbound and outbound queue.',
            },
            {
              icon: FileCheck,
              title: 'Open Portability',
              desc: 'Standard IMAP/SMTP access ensures zero vendor lock-in—export or migrate your mailboxes anytime.',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="bg-white rounded-2xl border border-[#dfe3e8] p-6 space-y-2.5 shadow-xs">
                <div className="w-9 h-9 rounded-xl bg-[#e8edff] text-[#315bdb] flex items-center justify-center">
                  <Icon className="w-4 h-4" />
                </div>
                <h2 className="font-bold text-base text-[#181c20]">{item.title}</h2>
                <p className="text-xs sm:text-sm text-[#434654] leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Detailed Compliance Alignment */}
        <div className="bg-white rounded-2xl border border-[#dfe3e8] p-6 sm:p-10 space-y-6 text-sm text-[#434654] leading-relaxed shadow-xs">
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#181c20]">Access Governance &amp; Credential Hygiene</h2>
            <p>
              Administrative access is restricted to authenticated domain administrators via role-scoped tokens. Mailbox passwords are stored using salted cryptographic hashing, and Webmail/Admin sessions enforce strict bearer-token validation.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#181c20]">Regulatory &amp; Privacy Alignment</h2>
            <p>
              FlutterFlirt Mail is engineered around data minimization, purpose limitation, and customer data ownership—aligning with India&apos;s Digital Personal Data Protection (DPDP) Act principles and GDPR-style data portability and erasure controls.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#181c20]">Responsible Vulnerability Disclosure</h2>
            <p>
              If you identify a security vulnerability or require a security questionnaire for your organization&apos;s procurement review, please contact our security team at{' '}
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
