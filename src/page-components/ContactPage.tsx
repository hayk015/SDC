"use client";
import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { OrderForm } from '../components/kringle/OrderForm';
import { SdcRadarStation } from '../components/ui/SdcRadarStation';
import { useNavigation } from '../context/NavigationContext';

const SDC_OFFICIAL_EMAIL = 'sdcofficial@cit.edu.in';

export function ContactPage() {
  const { navigate } = useNavigation();
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const copyToClipboard = (text: string, field: 'email' | 'phone') => {
    try {
      navigator.clipboard.writeText(text);
    } catch {}
    setCopiedField(field);
    window.setTimeout(() => setCopiedField(null), 2200);
  };

  return (
    <div className="bg-canvas text-ink">
      {/* 1. Vivid Logo-Magenta / Indigo Header Band */}
      <section className="relative overflow-hidden bg-logoMagenta pt-28 pb-24 text-white lg:pt-36 lg:pb-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full opacity-45 blur-[120px]"
          style={{ background: '#583DF6' }}
        />

        <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-8">
          <div className="inline-flex items-center gap-2.5 rounded-full bg-white/15 px-4 py-1.5 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-logoSky animate-pulse" />
            <span className="font-mono text-xs uppercase tracking-wider text-white">
              Open Mon – Fri · Replies &lt; 24H
            </span>
          </div>

          <h1 className="kringle-h1 mt-6 max-w-4xl text-white">
            Reach the cell.
          </h1>
          <p className="kringle-lead mt-5 max-w-2xl text-white/85">
            Have a project proposal, speed-coding enquiry, workshop pitch, or partnership idea? Fill out the studio ticket below or reach CIT Avinashi Road directly.
          </p>
        </div>
      </section>

      {/* 2. Tilted Kringle OrderForm Ticket */}
      <section className="relative z-20 -mt-14 pb-20">
        <div className="mx-auto max-w-[1040px] px-5 sm:px-8">
          <div className="lg:rotate-[0.6deg] transition-transform duration-500 hover:rotate-0">
            <OrderForm />
          </div>
        </div>
      </section>

      {/* 3. 4-Column Hairline Direct Channels */}
      <section className="bg-canvas py-[60px] lg:py-[90px]">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
          <div className="pb-10">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-inkSoft">
              ( Direct Channels )
            </span>
            <h2 className="kringle-h2 mt-2 text-ink">Get in touch</h2>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {/* Email */}
            <div className="flex flex-col justify-between border-t border-ink/15 pt-6">
              <div>
                <div className="flex items-center gap-2 text-logoMagenta">
                  <Mail size={16} />
                  <span className="font-mono text-xs uppercase tracking-wider text-inkSoft">
                    Official Email
                  </span>
                </div>
                <a
                  href={`mailto:${SDC_OFFICIAL_EMAIL}`}
                  className="mt-3 block font-display text-xl font-semibold text-ink hover:text-logoIndigo break-all"
                >
                  {SDC_OFFICIAL_EMAIL}
                </a>
                <p className="mt-2 text-sm text-inkSoft">
                  Direct inbox monitored by student coordinators. Replies within 24 hours.
                </p>
              </div>
              <button
                type="button"
                onClick={() => copyToClipboard(SDC_OFFICIAL_EMAIL, 'email')}
                className="mt-5 inline-flex w-fit items-center gap-1.5 rounded-full border border-ink/15 bg-white px-3.5 py-1.5 text-xs font-semibold text-ink hover:bg-canvasAlt"
              >
                {copiedField === 'email' ? <Check size={13} /> : <Copy size={13} />}
                <span>{copiedField === 'email' ? 'Copied' : 'Copy Email'}</span>
              </button>
            </div>

            {/* Hotline */}
            <div className="flex flex-col justify-between border-t border-ink/15 pt-6">
              <div>
                <div className="flex items-center gap-2 text-logoIndigo">
                  <Phone size={16} />
                  <span className="font-mono text-xs uppercase tracking-wider text-inkSoft">
                    Phone Hotline
                  </span>
                </div>
                <a
                  href="tel:+919148935974"
                  className="mt-3 block font-display text-xl font-semibold text-ink hover:text-logoIndigo"
                >
                  +91 91489 35974
                </a>
                <p className="mt-2 text-sm text-inkSoft">
                  Executive team point of contact during college working hours.
                </p>
              </div>
              <button
                type="button"
                onClick={() => copyToClipboard('+919148935974', 'phone')}
                className="mt-5 inline-flex w-fit items-center gap-1.5 rounded-full border border-ink/15 bg-white px-3.5 py-1.5 text-xs font-semibold text-ink hover:bg-canvasAlt"
              >
                {copiedField === 'phone' ? <Check size={13} /> : <Copy size={13} />}
                <span>{copiedField === 'phone' ? 'Copied' : 'Copy Number'}</span>
              </button>
            </div>

            {/* Campus HQ */}
            <div className="flex flex-col justify-between border-t border-ink/15 pt-6">
              <div>
                <div className="flex items-center gap-2 text-logoCyan">
                  <MapPin size={16} />
                  <span className="font-mono text-xs uppercase tracking-wider text-inkSoft">
                    CIT Campus HQ
                  </span>
                </div>
                <p className="mt-3 font-display text-lg font-semibold leading-snug text-ink">
                  Coimbatore Institute of Technology
                </p>
                <p className="mt-1.5 text-sm text-inkSoft">
                  Avinashi Road, Civil Aerodrome Post, Coimbatore, Tamil Nadu 641014
                </p>
              </div>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Coimbatore+Institute+of+Technology"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex w-fit items-center gap-1.5 rounded-full border border-ink/15 bg-white px-3.5 py-1.5 text-xs font-semibold text-ink hover:bg-canvasAlt"
              >
                <span>Open Maps</span>
                <ExternalLink size={12} />
              </a>
            </div>

            {/* Hours */}
            <div className="flex flex-col justify-between border-t border-ink/15 pt-6">
              <div>
                <div className="flex items-center gap-2 text-logoPurple">
                  <Clock size={16} />
                  <span className="font-mono text-xs uppercase tracking-wider text-inkSoft">
                    Schedule
                  </span>
                </div>
                <p className="mt-3 font-display text-lg font-semibold text-ink">
                  Mon – Fri · 9:00 AM – 5:00 PM
                </p>
                <p className="mt-1.5 text-sm text-inkSoft">
                  Speed coding pairing &amp; hack nights run every Friday evening.
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                <a
                  href="https://www.linkedin.com/company/sdc-cit/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full bg-ink px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-logoIndigo"
                >
                  LinkedIn <ArrowUpRight size={12} />
                </a>
                <a
                  href="https://www.instagram.com/sdc_cit?stkn=cGxmbmU5cXd2aG52"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full bg-logoMagenta px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-logoPurple"
                >
                  Instagram <ArrowUpRight size={12} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. 3-Column Tilted "Other Ways In" Cards + Telemetry Radar */}
      <section className="bg-canvasAlt py-[80px] lg:py-[110px]">
        <div className="mx-auto max-w-[1360px] space-y-14 px-5 sm:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="flex flex-col justify-between rounded-[28px] bg-logoLavender p-8 text-ink shadow-card md:-rotate-[1.5deg] transition-transform duration-500 hover:rotate-0">
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-logoPurpleDark">
                  01 · Membership
                </span>
                <h3 className="kringle-h3 mt-4 text-ink">Join the cell</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/80">
                  Recruiting engineers, AI builders, systems devs, and UI designers every semester across all years.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('team')}
                className="mt-6 inline-flex w-fit items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-white"
              >
                Meet 32 Members <ArrowUpRight size={14} />
              </button>
            </div>

            <div className="flex flex-col justify-between rounded-[28px] bg-logoSky p-8 text-ink shadow-card md:rotate-[1.2deg] transition-transform duration-500 hover:rotate-0">
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-ink/70">
                  02 · Mentorship
                </span>
                <h3 className="kringle-h3 mt-4 text-ink">Speak at SDC</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/80">
                  Alumni and engineers from Visa, Aqfer, KLA, and startups host hands-on tech deep dives with no slides fluff.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('events')}
                className="mt-6 inline-flex w-fit items-center gap-1.5 rounded-full bg-logoIndigo px-4 py-2 text-xs font-semibold text-white"
              >
                Explore 06 Past Sessions <ArrowUpRight size={14} />
              </button>
            </div>

            <div className="flex flex-col justify-between rounded-[28px] bg-logoIndigo p-8 text-white shadow-card md:-rotate-[1deg] transition-transform duration-500 hover:rotate-0">
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-logoSky">
                  03 · Weekly Protocol
                </span>
                <h3 className="kringle-h3 mt-4 text-white">Friday Hack Nights</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/80">
                  9-minute pairing sprints matching builders by lot — over 70% keep building together weeks later.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('about', 'about')}
                className="mt-6 inline-flex w-fit items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-ink"
              >
                Explore Speed Coding <ArrowUpRight size={14} />
              </button>
            </div>
          </div>

          {/* Harmonized Telemetry Station */}
          <div className="grid items-center gap-8 rounded-[32px] bg-canvas p-6 sm:p-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-logoMagenta">
                Campus Node Telemetry
              </span>
              <h3 className="kringle-h3 mt-2 text-ink">
                Live CIT Coimbatore Builder Relay
              </h3>
              <p className="kringle-body mt-3 text-inkSoft">
                Real-time campus cell beacon tracking Friday sprint cadence and active lab coordination.
              </p>
            </div>
            <div className="flex justify-center">
              <SdcRadarStation packetBytes={42} isTransmitting={false} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
