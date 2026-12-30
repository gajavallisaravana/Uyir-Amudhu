import React, { useState } from 'react';
import { CheckCircle2, Mail, ShieldAlert, ShieldCheck } from 'lucide-react';
import { BrandEmblem, BrandTitle } from '../components/Brand';
import { useApp } from '../components/AppContext';
import { submitContactMessage } from '../lib/db';

export function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="space-y-3">
        <p className="text-xs font-semibold text-[#b86b43] uppercase tracking-wider">About UYIRAMUDHU</p>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#14264a] text-balance">
          Dignified food rescue built for speed, safety, and trust.
        </h1>
        <p className="font-tamil text-lg font-bold text-[#17283d]">உணவை காப்போம், உயிர்களை காப்போம்.</p>
        <p className="text-base text-[#30343b] leading-relaxed max-w-3xl">
          UYIRAMUDHU (Uyir Amudhu — “Nectar of Life”) connects surplus cooked meals, packaged food, and fresh produce from events, institutions, caterers, and households with verified NGOs, orphanages, trusts, ashrams, shelters, and community kitchens.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-[#fff8e8] border border-[#17283d]/12 rounded-2xl p-6 space-y-2.5">
          <h2 className="text-lg font-bold text-[#14264a]">Our Conflict Resolution Order</h2>
          <ol className="list-decimal list-inside text-sm text-[#30343b] space-y-1.5 leading-relaxed">
            <li>Food safety and lawful handling</li>
            <li>Privacy and security (never exposing residential addresses publicly)</li>
            <li>Data correctness and atomic quantities</li>
            <li>Dependable working workflows</li>
            <li>Calm, accessible visual clarity</li>
          </ol>
        </div>

        <div className="bg-[#e6f3eb] border border-[#299b65]/25 rounded-2xl p-6 space-y-2.5">
          <div className="flex items-center gap-2 text-[#1c6b45] font-bold text-lg">
            <ShieldAlert className="w-5 h-5" />
            FSSAI Surplus Food Notice
          </div>
          <p className="text-sm text-[#30343b] leading-relaxed">
            Donors remain solely responsible for hygienic preparation, safe temperature control, allergen disclosure, and compliance with applicable FSSAI surplus food donation rules (Food Safety and Standards — Recovery and Distribution of Surplus Food Regulations). Receivers should physically inspect food at pickup and may refuse any item with a recorded reason. AI tools provide informational guidance only and never certify food safety.
          </p>
        </div>
      </div>
    </div>
  );
}

export function HowItWorksPage() {
  const { requireAuthFor, navigate } = useApp();
  const steps = [
    {
      num: '01',
      title: 'Donors list surplus food with safety metadata',
      detail: 'Preparation timestamp, category, veg/non-veg status, storage temperature, allergens, safe distribution deadline, quantity + unit (converted to estimated servings), and pickup window.',
    },
    {
      num: '02',
      title: 'Privacy-preserving location sharing',
      detail: 'Exact pickup addresses and coordinates are saved in an isolated collection. Public listings show only area and rounded straight-line Haversine distance.',
    },
    {
      num: '03',
      title: 'Smart Food Splitter ranks verified receivers',
      detail: 'Unverified, suspended, incompatible, full-capacity, or already-allocated organisations are excluded. Remaining candidates are scored on distance, demand, readiness, and past reliability.',
    },
    {
      num: '04',
      title: 'Atomic reservation prevents over-allocation',
      detail: 'Approval and acceptance run inside Firestore transactions ensuring remaining servings never drop below zero and locking safety fields once committed.',
    },
    {
      num: '05',
      title: 'Single-use QR handover & delivery confirmation',
      detail: 'Acceptance issues an expiring opaque QR token (zero personal data) plus a 6-character fallback code. Donors verify handover; receivers confirm final delivered quantity.',
    },
    {
      num: '06',
      title: 'Rescue Cascade protects against missed pickups',
      detail: 'Expired offers and overdue pickups release quantities and trigger backup offers to the next eligible verified organisation when automatic backup consent is enabled.',
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="space-y-2">
        <p className="text-xs font-semibold text-[#b86b43] uppercase tracking-wider">Workflow Guide</p>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#14264a]">How UYIRAMUDHU Works</h1>
        <p className="text-sm sm:text-base text-[#30343b] max-w-2xl">
          Every donation follows strict, auditable status transitions designed for Indian community food rescue.
        </p>
      </div>

      <div className="space-y-4">
        {steps.map((s) => (
          <div key={s.num} className="bg-[#fff8e8] border border-[#17283d]/12 rounded-2xl p-6 flex flex-col sm:flex-row gap-4 sm:items-start">
            <span className="text-2xl font-bold text-[#b86b43] tabular-nums shrink-0">{s.num}.</span>
            <div className="space-y-1">
              <h2 className="text-lg font-bold text-[#14264a]">{s.title}</h2>
              <p className="text-sm text-[#30343b] leading-relaxed">{s.detail}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-3 pt-2">
        <button
          type="button"
          onClick={() => requireAuthFor('donate')}
          className="px-6 py-3 rounded-xl bg-[#ffc83d] text-[#17283d] text-sm font-bold hover:bg-[#f2b929] cursor-pointer"
        >
          Start a Donation
        </button>
        <button
          type="button"
          onClick={() => navigate('find-food')}
          className="px-6 py-3 rounded-xl bg-[#fff8e8] border border-[#17283d]/25 text-[#17283d] text-sm font-bold hover:bg-[#ede5d5] cursor-pointer"
        >
          Browse Available Food
        </button>
      </div>
    </div>
  );
}

export function ContactPage() {
  const { notify } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [websiteHoneypot, setWebsiteHoneypot] = useState('');
  const [busy, setBusy] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (websiteHoneypot) return; // Silent honeypot spam trap

    const nextErr: Record<string, string> = {};
    if (name.trim().length < 2) nextErr.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) nextErr.email = 'Enter a valid email address.';
    if (body.trim().length < 10) nextErr.body = 'Please share at least 10 characters in your message.';
    setErrors(nextErr);
    if (Object.keys(nextErr).length > 0) return;

    setBusy(true);
    try {
      await submitContactMessage({ name, email, subject, body });
      setSubmitted(true);
      setName('');
      setEmail('');
      setSubject('');
      setBody('');
      notify('Message sent to the UYIRAMUDHU admin team.', 'success');
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Could not send message. Please try again.', 'error');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
      <div className="space-y-2">
        <p className="text-xs font-semibold text-[#b86b43] uppercase tracking-wider">Contact Us</p>
        <h1 className="text-3xl font-bold text-[#14264a]">Reach the UYIRAMUDHU Team</h1>
        <p className="text-sm text-[#30343b]">
          Questions about organisation verification, food safety guidelines, or community partnerships? Messages are stored securely and visible only to authorised admins.
        </p>
      </div>

      {submitted ? (
        <div className="bg-[#e6f3eb] border border-[#299b65]/25 rounded-2xl p-8 text-center space-y-3">
          <CheckCircle2 className="w-8 h-8 text-[#299b65] mx-auto" />
          <h2 className="text-xl font-bold text-[#14264a]">Message received</h2>
          <p className="text-sm text-[#30343b]">Thank you for writing to us. An admin will review your note shortly.</p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="px-4 py-2 rounded-lg bg-[#17283d] text-white text-xs font-semibold cursor-pointer"
          >
            Send Another Message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="bg-[#fff8e8] border border-[#17283d]/12 rounded-2xl p-6 sm:p-8 space-y-4">
          {/* Spam honeypot (hidden from humans and screen readers) */}
          <div className="hidden" aria-hidden="true">
            <label>
              Leave blank
              <input type="text" tabIndex={-1} autoComplete="off" value={websiteHoneypot} onChange={(e) => setWebsiteHoneypot(e.target.value)} />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#14264a] mb-1">Your Name *</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-lg border border-[#17283d]/20 bg-white px-3 py-2.5 text-sm text-[#30343b]"
                placeholder="Full name"
              />
              {errors.name && <p className="text-xs text-[#9c3e1b] mt-1">{errors.name}</p>}
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#14264a] mb-1">Email Address *</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-[#17283d]/20 bg-white px-3 py-2.5 text-sm text-[#30343b]"
                placeholder="you@example.org"
              />
              {errors.email && <p className="text-xs text-[#9c3e1b] mt-1">{errors.email}</p>}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#14264a] mb-1">Subject</label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full rounded-lg border border-[#17283d]/20 bg-white px-3 py-2.5 text-sm text-[#30343b]"
              placeholder="Verification, donation support, partnership…"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#14264a] mb-1">Message *</label>
            <textarea
              rows={5}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              className="w-full rounded-lg border border-[#17283d]/20 bg-white px-3 py-2.5 text-sm text-[#30343b]"
              placeholder="How can we help?"
            />
            {errors.body && <p className="text-xs text-[#9c3e1b] mt-1">{errors.body}</p>}
          </div>

          <button
            type="submit"
            disabled={busy}
            className="inline-flex items-center gap-2 px-6 py-2.5 min-h-[44px] rounded-xl bg-[#17283d] text-white text-sm font-semibold hover:bg-[#14264a] disabled:opacity-60 cursor-pointer"
          >
            <Mail className="w-4 h-4" />
            {busy ? 'Sending…' : 'Send Message'}
          </button>
        </form>
      )}
    </div>
  );
}

export function AuthPage() {
  const { signInWithGoogle, firebaseUser, intendedPage, navigate } = useApp();
  const [role, setRole] = useState<'donor' | 'receiver'>('donor');
  const [busy, setBusy] = useState(false);

  if (firebaseUser) {
    return (
      <div className="max-w-md mx-auto px-4 py-16 text-center space-y-4">
        <ShieldCheck className="w-10 h-10 text-[#299b65] mx-auto" />
        <h1 className="text-2xl font-bold text-[#14264a]">You are signed in</h1>
        <p className="text-sm text-[#30343b]">Signed in as {firebaseUser.email}</p>
        <button
          type="button"
          onClick={() => navigate(intendedPage ?? 'profile')}
          className="px-5 py-2.5 rounded-xl bg-[#17283d] text-white text-sm font-semibold cursor-pointer"
        >
          Continue
        </button>
      </div>
    );
  }

  const handleGoogle = async () => {
    setBusy(true);
    try {
      await signInWithGoogle(role);
    } catch {
      // Handled with toast inside AppContext
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-14">
      <div className="bg-[#fff8e8] border border-[#17283d]/12 rounded-3xl p-8 space-y-6 text-center shadow-sm">
        <div className="flex flex-col items-center gap-3">
          <BrandEmblem className="w-20" />
          <BrandTitle className="text-2xl" />
          <p className="text-xs text-[#30343b]/75">
            {intendedPage ? `Sign in to continue to ${intendedPage.replace('-', ' ')}` : 'Secure sign-in for Donors & Verified Organisations'}
          </p>
        </div>

        <div className="space-y-2 text-left">
          <span className="block text-xs font-semibold text-[#14264a]">Select your starting role (new accounts only)</span>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setRole('donor')}
              className={`px-3 py-2.5 rounded-xl border text-xs font-semibold cursor-pointer transition-colors ${
                role === 'donor'
                  ? 'bg-[#ffc83d] border-[#17283d]/30 text-[#17283d]'
                  : 'bg-white border-[#17283d]/15 text-[#30343b]'
              }`}
            >
              Food Donor
            </button>
            <button
              type="button"
              onClick={() => setRole('receiver')}
              className={`px-3 py-2.5 rounded-xl border text-xs font-semibold cursor-pointer transition-colors ${
                role === 'receiver'
                  ? 'bg-[#e6f3eb] border-[#299b65]/40 text-[#1c6b45]'
                  : 'bg-white border-[#17283d]/15 text-[#30343b]'
              }`}
            >
              Receiver / NGO
            </button>
          </div>
          <p className="text-[11px] text-[#30343b]/70">
            Admin access cannot be self-registered and is granted only through trusted server configuration.
          </p>
        </div>

        <button
          type="button"
          disabled={busy}
          onClick={handleGoogle}
          className="w-full min-h-[46px] px-5 py-3 rounded-xl bg-[#17283d] text-white text-sm font-semibold hover:bg-[#14264a] disabled:opacity-60 transition-colors cursor-pointer"
        >
          {busy ? 'Opening Google Sign-In…' : 'Continue with Google'}
        </button>

        <p className="text-[11px] text-[#30343b]/70 leading-relaxed">
          By signing in, you acknowledge our privacy notice: exact addresses are kept strictly private and shared only after an allocation is accepted.
        </p>
      </div>
    </div>
  );
}
