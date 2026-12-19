"use client";
import { FormEvent, useState } from 'react';
import { ArrowUpRight, Check, Copy, ExternalLink, Mail, Send } from 'lucide-react';
import clsx from 'clsx';

const SDC_EMAIL = 'sdcofficial@cit.edu.in';

const TOPICS = [
  'Speed Coding Friday',
  'a Hackathon / Sprint',
  'AI / Web Collaboration',
  'a Technical Workshop',
  'Club Sponsorship',
];

const CHANNELS = ['email reply', 'campus lab meetup', 'Discord / WhatsApp', 'Google Meet'];

export function OrderForm() {
  const [name, setName] = useState('');
  const [org, setOrg] = useState('');
  const [topic, setTopic] = useState('');
  const [channel, setChannel] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [bad, setBad] = useState<Record<string, boolean>>({});
  const [status, setStatus] = useState<'idle' | 'missing' | 'success'>('idle');
  const [copied, setCopied] = useState(false);

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const getEmailBody = () => {
    const lines = [
      `Hi SDC CIT, I'm ${name.trim()}${org.trim() ? ` from ${org.trim()}` : ''}.`,
      `I'd like to collaborate on ${topic}${channel ? ` via ${channel}` : ''}.`,
      `You can reach me at ${email.trim()}.`,
    ];
    if (message.trim()) lines.push('', message.trim());
    return {
      subject: `SDC CIT Enquiry: ${topic}${org.trim() ? ` · ${org.trim()}` : ''}`,
      body: lines.join('\n'),
    };
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextBad = {
      name: !name.trim(),
      topic: !topic,
      email: !emailRegex.test(email.trim()),
    };
    setBad(nextBad);
    if (nextBad.name || nextBad.topic || nextBad.email) {
      setStatus('missing');
      return;
    }
    const { subject, body } = getEmailBody();
    const mailto = `mailto:${encodeURIComponent(SDC_EMAIL)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    try {
      window.location.href = mailto;
    } catch {}
    setStatus('success');
  };

  const copyPayload = () => {
    navigator.clipboard.writeText(getEmailBody().body);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const { subject, body } = getEmailBody();
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${SDC_EMAIL}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const mailtoUrl = `mailto:${SDC_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  return (
    <div className="w-full rounded-[32px] bg-canvas p-6 sm:p-10 md:p-12 shadow-[0_40px_60px_-30px_rgba(17,14,27,0.45)] md:-rotate-1 transition-transform duration-500 ease-kringle hover:rotate-0">
      {/* Dashed Ticket Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-dashed border-ink/25 pb-5">
        <h4 className="kringle-h4 text-ink">Your dispatch</h4>
        <span className="kringle-body text-inkSoft">Fill in the blanks, we’ll take it from here</span>
      </div>

      {status === 'success' ? (
        <div className="mt-8 rounded-[24px] border border-ink/15 bg-white p-6 sm:p-8 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-logoMagenta text-white">
            <Check size={26} strokeWidth={2.5} />
          </div>
          <h3 className="mt-4 kringle-h3 text-ink">Dispatch prepped for SDC CIT!</h3>
          <p className="mt-2 kringle-body mx-auto max-w-md text-inkSoft">
            Thanks, <strong className="text-ink">{name}</strong>. Use your preferred mail client below or copy the formatted message directly to{' '}
            <strong className="text-ink">{SDC_EMAIL}</strong>.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-3 text-left">
            <a
              href={gmailUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col justify-between rounded-[20px] bg-logoMagenta p-4 text-white transition-transform hover:-translate-y-1"
            >
              <div className="flex items-center justify-between text-xs font-medium opacity-80">
                <span>Option 01</span>
                <ExternalLink size={14} />
              </div>
              <div className="mt-4 flex items-center gap-2 font-display text-lg font-semibold">
                <Mail size={16} />
                <span>Gmail Web</span>
              </div>
            </a>

            <a
              href={mailtoUrl}
              className="flex flex-col justify-between rounded-[20px] bg-logoIndigo p-4 text-white transition-transform hover:-translate-y-1"
            >
              <div className="flex items-center justify-between text-xs font-medium opacity-80">
                <span>Option 02</span>
                <Send size={14} />
              </div>
              <div className="mt-4 flex items-center gap-2 font-display text-lg font-semibold">
                <ExternalLink size={16} />
                <span>Mail App</span>
              </div>
            </a>

            <button
              type="button"
              onClick={copyPayload}
              className="flex flex-col justify-between rounded-[20px] bg-logoSky p-4 text-ink transition-transform hover:-translate-y-1 text-left"
            >
              <div className="flex items-center justify-between text-xs font-medium opacity-70">
                <span>Option 03</span>
                {copied ? <Check size={14} /> : <Copy size={14} />}
              </div>
              <div className="mt-4 flex items-center gap-2 font-display text-lg font-semibold">
                <span>{copied ? 'Copied!' : 'Copy Text'}</span>
              </div>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setStatus('idle')}
            className="mt-6 kringle-ui text-inkSoft underline underline-offset-4 hover:text-ink"
          >
            ← Edit or send another dispatch
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="mt-8 flex flex-col gap-8">
          {/* Mad-libs Inline Sentence Form */}
          <div className="flex flex-wrap items-center gap-x-3.5 gap-y-4 font-display text-[26px] sm:text-[36px] lg:text-[42px] font-semibold leading-[1.15] tracking-[-0.035em] text-ink">
            <span>Hi SDC, I’m</span>
            <input
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setBad((b) => ({ ...b, name: false }));
                if (status === 'missing') setStatus('idle');
              }}
              placeholder="your name"
              aria-label="Your name"
              className={clsx(
                'w-full sm:w-[240px] rounded-[14px] border-2 border-dashed px-4 py-1.5 font-display text-[24px] sm:text-[34px] font-semibold leading-[1.2] text-ink placeholder:text-ink/35 focus:border-solid focus:outline-none transition-colors',
                bad.name
                  ? 'border-red-600 bg-red-500/10'
                  : 'border-logoMagenta/70 bg-logoMagenta/10 focus:border-logoMagenta focus:bg-logoMagenta/15'
              )}
            />
            <span>from</span>
            <input
              type="text"
              value={org}
              onChange={(e) => setOrg(e.target.value)}
              placeholder="dept or org"
              aria-label="Department or organization"
              className="w-full sm:w-[250px] rounded-[14px] border-2 border-dashed border-logoMagenta/70 bg-logoMagenta/10 px-4 py-1.5 font-display text-[24px] sm:text-[34px] font-semibold leading-[1.2] text-ink placeholder:text-ink/35 focus:border-solid focus:border-logoMagenta focus:bg-logoMagenta/15 focus:outline-none transition-colors"
            />
            <span className="hidden sm:inline">.</span>

            <span>We’d love to connect about</span>
            <select
              value={topic}
              onChange={(e) => {
                setTopic(e.target.value);
                setBad((b) => ({ ...b, topic: false }));
                if (status === 'missing') setStatus('idle');
              }}
              aria-label="Topic"
              className={clsx(
                'w-full sm:w-[340px] cursor-pointer rounded-[14px] border-2 border-dashed px-4 py-1.5 font-display text-[24px] sm:text-[34px] font-semibold leading-[1.2] focus:border-solid focus:outline-none transition-colors',
                topic ? 'text-ink' : 'text-ink/35',
                bad.topic
                  ? 'border-red-600 bg-red-500/10'
                  : 'border-logoMagenta/70 bg-logoMagenta/10 focus:border-logoMagenta focus:bg-logoMagenta/15'
              )}
            >
              <option value="" disabled>
                pick a topic
              </option>
              {TOPICS.map((t) => (
                <option key={t} value={t} className="text-base text-ink">
                  {t}
                </option>
              ))}
            </select>

            <span>and chat via</span>
            <select
              value={channel}
              onChange={(e) => setChannel(e.target.value)}
              aria-label="Preferred channel"
              className={clsx(
                'w-full sm:w-[290px] cursor-pointer rounded-[14px] border-2 border-dashed border-logoMagenta/70 bg-logoMagenta/10 px-4 py-1.5 font-display text-[24px] sm:text-[34px] font-semibold leading-[1.2] focus:border-solid focus:border-logoMagenta focus:bg-logoMagenta/15 focus:outline-none transition-colors',
                channel ? 'text-ink' : 'text-ink/35'
              )}
            >
              <option value="" disabled>
                pick a channel
              </option>
              {CHANNELS.map((c) => (
                <option key={c} value={c} className="text-base text-ink">
                  {c}
                </option>
              ))}
            </select>
            <span className="hidden sm:inline">.</span>

            <span>You can reach me at</span>
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setBad((b) => ({ ...b, email: false }));
                if (status === 'missing') setStatus('idle');
              }}
              placeholder="name@cit.edu.in"
              aria-label="Your email"
              className={clsx(
                'w-full sm:w-[400px] rounded-[14px] border-2 border-dashed px-4 py-1.5 font-display text-[24px] sm:text-[34px] font-semibold leading-[1.2] text-ink placeholder:text-ink/35 focus:border-solid focus:outline-none transition-colors',
                bad.email
                  ? 'border-red-600 bg-red-500/10'
                  : 'border-logoMagenta/70 bg-logoMagenta/10 focus:border-logoMagenta focus:bg-logoMagenta/15'
              )}
            />
            <span className="hidden sm:inline">.</span>
          </div>

          {/* Note Textarea */}
          <div className="flex flex-col gap-3">
            <label htmlFor="sdc-note" className="kringle-h4 text-ink">
              Oh, and one more thing…
            </label>
            <textarea
              id="sdc-note"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Project links, GitHub repo, hackathon idea, or questions — anything that helps."
              className="h-[135px] w-full resize-y rounded-[18px] border border-ink/15 bg-ink/[0.04] px-5 py-4 text-[16px] text-ink placeholder:text-ink/40 focus:border-logoMagenta focus:outline-none transition-colors"
            />
          </div>

          {/* Dashed Submit Footer */}
          <div className="flex flex-col items-stretch justify-between gap-5 border-t-2 border-dashed border-ink/25 pt-6 sm:flex-row sm:items-center">
            <div className="flex flex-col gap-0.5">
              <span
                className={clsx(
                  'kringle-micro',
                  status === 'missing' ? 'text-red-600 font-semibold' : 'text-inkSoft'
                )}
              >
                {status === 'missing'
                  ? 'Fill in your name, topic, and a valid email first.'
                  : 'Direct campus line'}
              </span>
              <span className="kringle-h4 text-ink">Free &amp; open to all CIT builders</span>
            </div>

            <button
              type="submit"
              className="group flex w-full sm:w-[300px] items-center justify-between gap-4 rounded-full bg-ink py-4 pl-6 pr-4 text-[14px] font-medium text-white transition-all duration-300 ease-kringle hover:-translate-y-0.5 hover:bg-logoIndigo"
            >
              <span>Send my dispatch</span>
              <span className="flex h-[30px] w-[30px] items-center justify-center rounded-full bg-logoMagenta text-white transition-transform duration-500 ease-kringle group-hover:rotate-45">
                <ArrowUpRight size={15} strokeWidth={2} />
              </span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
