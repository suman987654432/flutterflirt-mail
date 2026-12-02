import Link from 'next/link';
import {
  ArrowLeft,
  BookOpen,
  Server,
  ShieldCheck,
  Mail,
  Terminal,
  CheckCircle2,
  Globe,
  Smartphone,
  AlertCircle,
  Lock,
  Settings,
} from 'lucide-react';

export default function DocsPage() {
  return (
    <div className="min-h-screen bg-[#f6f9fe] text-[#181c20] font-sans antialiased">
      {/* Top Navigation */}
      <header className="sticky top-0 z-40 bg-[#f6f9fe]/90 backdrop-blur-xl border-b border-[#dfe3e8]">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2 text-sm font-semibold text-[#315bdb] hover:underline">
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </Link>
            <span className="text-slate-300 hidden sm:inline">|</span>
            <span className="text-xs font-mono text-[#515e80] hidden sm:inline">FlutterFlirt Mail Docs</span>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/webmail"
              className="text-sm font-semibold text-[#434654] hover:text-[#315bdb] px-3 py-1.5 transition-colors"
            >
              Webmail
            </Link>
            <Link
              href="/#contact"
              className="text-sm font-semibold bg-[#315bdb] text-white px-4 py-2 rounded-lg hover:bg-[#274bb7] transition-colors"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-14 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Sidebar TOC */}
        <aside className="lg:col-span-3 space-y-6">
          <div className="lg:sticky lg:top-24 bg-white rounded-2xl border border-[#dfe3e8] p-5 space-y-4 shadow-xs">
            <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#315bdb]">
              On This Page
            </p>
            <nav className="flex flex-col gap-2.5 text-sm font-medium text-[#434654]">
              <a href="#quickstart" className="hover:text-[#315bdb] transition-colors">1. Quick-Start Onboarding</a>
              <a href="#dns-setup" className="hover:text-[#315bdb] transition-colors">2. DNS &amp; Deliverability</a>
              <a href="#imap-smtp" className="hover:text-[#315bdb] transition-colors">3. IMAP / SMTP Settings</a>
              <a href="#client-guides" className="hover:text-[#315bdb] transition-colors">4. Mail App Setup</a>
              <a href="#admin-ops" className="hover:text-[#315bdb] transition-colors">5. Admin Console Guide</a>
              <a href="#troubleshooting" className="hover:text-[#315bdb] transition-colors">6. Troubleshooting</a>
            </nav>
            <div className="pt-3 border-t border-[#dfe3e8] space-y-2">
              <p className="text-xs text-[#515e80]">Need migration help?</p>
              <a
                href="mailto:info@flutterflirt.com"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#315bdb] hover:underline"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>info@flutterflirt.com</span>
              </a>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <div className="lg:col-span-9 space-y-10">
          {/* Hero */}
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e8edff] text-[#315bdb] font-mono text-xs font-bold">
              <BookOpen className="w-3.5 h-3.5" />
              <span>TECHNICAL DOCUMENTATION</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
              FlutterFlirt Mail Documentation
            </h1>
            <p className="text-[#434654] text-base max-w-2xl leading-relaxed">
              Complete deployment, DNS authentication, and client synchronization reference for administrators and end-users on FlutterFlirt Mail.
            </p>
          </div>

          {/* 1. Quick Start */}
          <section id="quickstart" className="bg-white rounded-2xl border border-[#dfe3e8] p-6 sm:p-8 space-y-5 shadow-xs scroll-mt-24">
            <div className="flex items-center gap-2.5 text-[#315bdb]">
              <CheckCircle2 className="w-5 h-5" />
              <h2 className="text-xl font-bold text-[#181c20]">1. Quick-Start Onboarding (Under 10 Minutes)</h2>
            </div>
            <p className="text-sm text-[#434654] leading-relaxed">
              Follow these four steps to take your custom domain live on FlutterFlirt Mail without disrupting your existing website or registrar:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  step: '01',
                  title: 'Add Your Domain',
                  desc: 'Open the Admin Console and register your business domain (e.g. yourcompany.com).',
                },
                {
                  step: '02',
                  title: 'Publish DNS Records',
                  desc: 'Copy the generated MX, SPF, 2048-bit DKIM, and DMARC records into your DNS provider.',
                },
                {
                  step: '03',
                  title: 'Provision Mailboxes',
                  desc: 'Create employee accounts (e.g. founder@, sales@, support@) with dedicated storage quotas.',
                },
                {
                  step: '04',
                  title: 'Sign In & Sync',
                  desc: 'Access mail immediately via Webmail or connect Outlook, Apple Mail, and mobile apps.',
                },
              ].map((item) => (
                <div key={item.step} className="p-4 rounded-xl bg-[#f6f9fe] border border-[#dfe3e8] space-y-1">
                  <span className="font-mono text-xs font-bold text-[#315bdb]">STEP {item.step}</span>
                  <h3 className="text-sm font-bold text-[#181c20]">{item.title}</h3>
                  <p className="text-xs text-[#434654] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 2. DNS & Deliverability */}
          <section id="dns-setup" className="bg-white rounded-2xl border border-[#dfe3e8] p-6 sm:p-8 space-y-5 shadow-xs scroll-mt-24">
            <div className="flex items-center gap-2.5 text-[#315bdb]">
              <Globe className="w-5 h-5" />
              <h2 className="text-xl font-bold text-[#181c20]">2. Domain DNS &amp; Deliverability Records</h2>
            </div>
            <p className="text-sm text-[#434654] leading-relaxed">
              Proper DNS authentication ensures high inbox placement across Gmail, Microsoft 365, and corporate mail gateways. Retrieve your domain-specific values from your{' '}
              <strong className="text-[#181c20]">Admin Console</strong>.
            </p>

            <div className="overflow-x-auto border border-[#dfe3e8] rounded-xl">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead className="bg-[#f1f4f9] text-[#181c20] font-semibold">
                  <tr>
                    <th className="py-3 px-4 border-b border-[#dfe3e8]">Type</th>
                    <th className="py-3 px-4 border-b border-[#dfe3e8]">Host / Name</th>
                    <th className="py-3 px-4 border-b border-[#dfe3e8]">Purpose &amp; Example Value</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#dfe3e8] text-[#434654]">
                  <tr>
                    <td className="py-3 px-4 font-mono font-bold text-[#315bdb]">MX</td>
                    <td className="py-3 px-4 font-mono">@</td>
                    <td className="py-3 px-4 font-mono text-xs">
                      Priority 10 → mail.flutterflirtmail.com (routes incoming mail)
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-mono font-bold text-[#315bdb]">TXT (SPF)</td>
                    <td className="py-3 px-4 font-mono">@</td>
                    <td className="py-3 px-4 font-mono text-xs">
                      &lt;exact SPF record from your onboarding DNS setup&gt;
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-mono font-bold text-[#315bdb]">TXT (DKIM)</td>
                    <td className="py-3 px-4 font-mono">mail._domainkey</td>
                    <td className="py-3 px-4 font-mono text-xs">
                      v=DKIM1; k=rsa; p=&lt;2048-bit-public-key-from-onboarding&gt;
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-mono font-bold text-[#315bdb]">TXT (DMARC)</td>
                    <td className="py-3 px-4 font-mono">_dmarc</td>
                    <td className="py-3 px-4 font-mono text-xs">
                      v=DMARC1; p=quarantine; rua=mailto:postmaster@yourdomain.com
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <p>
                <strong>Cloudflare Users:</strong> Ensure any <code className="font-mono bg-amber-100 px-1 rounded">mail</code> A/CNAME record is set to{' '}
                <strong>DNS Only (grey cloud)</strong>. Proxying mail ports through Cloudflare orange-cloud will block IMAP and SMTP traffic.
              </p>
            </div>
          </section>

          {/* 3. IMAP / SMTP Settings */}
          <section id="imap-smtp" className="bg-white rounded-2xl border border-[#dfe3e8] p-6 sm:p-8 space-y-6 shadow-xs scroll-mt-24">
            <div className="flex items-center gap-2.5 text-[#315bdb]">
              <Server className="w-5 h-5" />
              <h2 className="text-xl font-bold text-[#181c20]">3. IMAP &amp; SMTP Server Configuration</h2>
            </div>
            <p className="text-sm text-[#434654] leading-relaxed">
              Use the following encrypted server settings to connect any desktop or mobile email client. Plaintext (unencrypted) connections are disabled by policy.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 rounded-xl bg-[#0D1B3A] text-white space-y-4">
                <div className="flex items-center justify-between border-b border-[#1F3A75] pb-3">
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-blue-300 font-bold">
                      Incoming Mail Server
                    </span>
                    <h3 className="text-base font-bold mt-0.5">IMAP (SSL / TLS)</h3>
                  </div>
                  <Mail className="w-5 h-5 text-blue-300" />
                </div>
                <dl className="space-y-2 text-sm font-mono">
                  <div className="flex justify-between gap-2">
                    <dt className="text-slate-400">Hostname</dt>
                    <dd className="text-white font-semibold">mail.flutterflirtmail.com</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-slate-400">Port</dt>
                    <dd className="text-emerald-300 font-semibold">993</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-slate-400">Encryption</dt>
                    <dd className="text-white">SSL / TLS</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-slate-400">Username</dt>
                    <dd className="text-white">Full email address</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-slate-400">Authentication</dt>
                    <dd className="text-white">Normal Password</dd>
                  </div>
                </dl>
              </div>

              <div className="p-6 rounded-xl bg-[#0D1B3A] text-white space-y-4">
                <div className="flex items-center justify-between border-b border-[#1F3A75] pb-3">
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-emerald-300 font-bold">
                      Outgoing Mail Server
                    </span>
                    <h3 className="text-base font-bold mt-0.5">SMTP (STARTTLS)</h3>
                  </div>
                  <Terminal className="w-5 h-5 text-emerald-300" />
                </div>
                <dl className="space-y-2 text-sm font-mono">
                  <div className="flex justify-between gap-2">
                    <dt className="text-slate-400">Hostname</dt>
                    <dd className="text-white font-semibold">mail.flutterflirtmail.com</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-slate-400">Port</dt>
                    <dd className="text-emerald-300 font-semibold">587 (or 465 SSL)</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-slate-400">Encryption</dt>
                    <dd className="text-white">STARTTLS (587) / SSL (465)</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-slate-400">Username</dt>
                    <dd className="text-white">Full email address</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-slate-400">SMTP Auth</dt>
                    <dd className="text-white">Required (Same as IMAP)</dd>
                  </div>
                </dl>
              </div>
            </div>
          </section>

          {/* 4. Mail App Setup */}
          <section id="client-guides" className="bg-white rounded-2xl border border-[#dfe3e8] p-6 sm:p-8 space-y-5 shadow-xs scroll-mt-24">
            <div className="flex items-center gap-2.5 text-[#315bdb]">
              <Smartphone className="w-5 h-5" />
              <h2 className="text-xl font-bold text-[#181c20]">4. Desktop &amp; Mobile Client Guides</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="p-4 rounded-xl border border-[#dfe3e8] space-y-1.5">
                <h3 className="font-bold text-[#181c20]">Microsoft Outlook (Windows / Mac)</h3>
                <p className="text-xs text-[#434654] leading-relaxed">
                  Go to <strong>File → Add Account → Advanced options → Let me set up my account manually → IMAP</strong>. Enter port <strong>993 (SSL/TLS)</strong> for incoming and <strong>587 (STARTTLS)</strong> for outgoing.
                </p>
              </div>
              <div className="p-4 rounded-xl border border-[#dfe3e8] space-y-1.5">
                <h3 className="font-bold text-[#181c20]">Apple Mail (iPhone / iPad / macOS)</h3>
                <p className="text-xs text-[#434654] leading-relaxed">
                  Open <strong>Settings → Mail → Accounts → Add Account → Other → Add Mail Account</strong>. Use your full email as the username for both Incoming and Outgoing servers.
                </p>
              </div>
              <div className="p-4 rounded-xl border border-[#dfe3e8] space-y-1.5">
                <h3 className="font-bold text-[#181c20]">Android (Gmail App / FairEmail)</h3>
                <p className="text-xs text-[#434654] leading-relaxed">
                  Choose <strong>Add Account → Other (IMAP)</strong>. Enable &ldquo;Require sign-in&rdquo; for SMTP on port 587 with STARTTLS security.
                </p>
              </div>
              <div className="p-4 rounded-xl border border-[#dfe3e8] space-y-1.5">
                <h3 className="font-bold text-[#181c20]">FlutterFlirt Webmail</h3>
                <p className="text-xs text-[#434654] leading-relaxed">
                  Zero client setup required. Sign in from any modern browser at{' '}
                  <Link href="/webmail" className="text-[#315bdb] font-semibold hover:underline">/webmail</Link> for instant search, tasks, and SPF/DKIM inspection.
                </p>
              </div>
            </div>
          </section>

          {/* 5. Admin Console Guide */}
          <section id="admin-ops" className="bg-white rounded-2xl border border-[#dfe3e8] p-6 sm:p-8 space-y-4 shadow-xs scroll-mt-24">
            <div className="flex items-center gap-2.5 text-[#315bdb]">
              <Settings className="w-5 h-5" />
              <h2 className="text-xl font-bold text-[#181c20]">5. Admin Console Operations</h2>
            </div>
            <ul className="space-y-2.5 text-sm text-[#434654] leading-relaxed">
              <li className="flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-[#315bdb] shrink-0 mt-1" />
                <span>
                  <strong className="text-[#181c20]">Mailbox Provisioning:</strong> Create or suspend employee mailboxes, reset passwords, and allocate storage quotas in real time from your organization&apos;s Admin Console.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Lock className="w-4 h-4 text-[#315bdb] shrink-0 mt-1" />
                <span>
                  <strong className="text-[#181c20]">Aliases &amp; Role Addresses:</strong> Route shared addresses such as <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">sales@</code>,{' '}
                  <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">billing@</code>, or <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">support@</code> to designated team members.
                </span>
              </li>
            </ul>
          </section>

          {/* 6. Troubleshooting */}
          <section id="troubleshooting" className="bg-white rounded-2xl border border-[#dfe3e8] p-6 sm:p-8 space-y-4 shadow-xs scroll-mt-24">
            <h2 className="text-xl font-bold text-[#181c20]">6. Troubleshooting &amp; Support</h2>
            <div className="space-y-3 text-sm text-[#434654] leading-relaxed">
              <p>
                <strong className="text-[#181c20]">DNS Changes Not Reflecting:</strong> Most DNS providers propagate MX and TXT changes within 5–15 minutes, though legacy TTLs can take up to 24 hours.
              </p>
              <p>
                <strong className="text-[#181c20]">Authentication Errors in Mail Apps:</strong> Always use your <em>full email address</em> (including <code className="font-mono text-xs bg-slate-100 px-1 rounded">@yourdomain.com</code>) as the IMAP and SMTP username.
              </p>
              <p>
                <strong className="text-[#181c20]">Direct Engineering Support:</strong> Reach our onboarding team at{' '}
                <a href="mailto:info@flutterflirt.com" className="text-[#315bdb] font-semibold hover:underline">
                  info@flutterflirt.com
                </a>{' '}
                or submit a request via the <Link href="/#contact" className="text-[#315bdb] font-semibold hover:underline">setup form</Link>.
              </p>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
