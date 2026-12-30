import React, { useMemo } from 'react';
import { ArrowRight, Building2, CheckCircle2, Clock, HeartHandshake, MapPin, QrCode, ShieldCheck, Split, UtensilsCrossed } from 'lucide-react';
import { BackdropAtmosphere, BrandEmblem, BrandTitle } from '../components/Brand';
import { useApp } from '../components/AppContext';
import { computeAnalyticsSummary } from '../lib/analytics';

export function HomePage() {
  const { navigate, requireAuthFor, publicDonations, publicOrgs } = useApp();

  const analytics = useMemo(
    () => computeAnalyticsSummary(publicDonations, [], publicOrgs),
    [publicDonations, publicOrgs]
  );

  const featuredOrgs = useMemo(
    () => publicOrgs.filter((o) => !o.isTestData && o.verificationStatus === 'Verified' && o.publicConsent).slice(0, 3),
    [publicOrgs]
  );

  return (
    <div className="w-full">
      {/* Hero Section (reuses Phase 0 exact emblem, title, backdrop & atmosphere) */}
      <section className="relative overflow-hidden py-14 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 border-b border-[#17283d]/10">
        <BackdropAtmosphere softer />
        <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center text-center gap-5 sm:gap-6">
          <BrandEmblem className="w-[min(48vw,220px)] sm:w-[240px]" />

          <div className="space-y-3">
            <BrandTitle as="h1" className="text-[clamp(2.15rem,6.5vw,3.6rem)]" />
            <p className="text-xs sm:text-sm font-semibold tracking-[0.16em] uppercase text-[#17283d]">
              Food Rescue &amp; Donation
            </p>
            <div className="w-14 h-0.5 bg-[#b86b43]/60 rounded-full mx-auto" aria-hidden="true" />
            <p className="font-tamil text-base sm:text-xl font-bold text-[#14264a] pt-1">
              உணவை காப்போம், உயிர்களை காப்போம்.
            </p>
            <p className="text-sm sm:text-lg text-[#30343b] max-w-2xl mx-auto leading-relaxed">
              Save Food. Save Lives. Turn surplus food into hope. Connect weddings, caterers, campuses, and households with verified organisations nearby.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => requireAuthFor('donate')}
              className="inline-flex items-center gap-2 px-6 py-3 min-h-[46px] rounded-xl bg-[#ffc83d] text-[#17283d] text-sm font-bold shadow-sm hover:bg-[#f2b929] transition-colors cursor-pointer whitespace-nowrap"
            >
              <UtensilsCrossed className="w-4 h-4" />
              Donate Food
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => navigate('find-food')}
              className="inline-flex items-center gap-2 px-6 py-3 min-h-[46px] rounded-xl bg-[#fff8e8] border border-[#17283d]/25 text-[#17283d] text-sm font-bold hover:bg-[#ede5d5] transition-colors cursor-pointer whitespace-nowrap"
            >
              <MapPin className="w-4 h-4 text-[#299b65]" />
              Find Food
            </button>
          </div>
        </div>
      </section>

      {/* 1. The Problem & 2. The Solution */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          <div className="bg-[#fff8e8] border border-[#17283d]/12 rounded-2xl p-7 sm:p-8 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <p className="text-xs font-semibold text-[#b86b43] uppercase tracking-wider">01. The Problem</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#14264a] text-balance leading-tight">
                Fresh meals are discarded every day while nearby communities go without.
              </h2>
              <p className="text-sm sm:text-base text-[#30343b] leading-relaxed">
                Weddings, festivals, corporate events, colleges, and catering halls regularly finish with hundreds of untouched servings. Without fast verification, fair splitting, and reliable pickup coordination, safe food expires before reaching shelters and orphanages just a few kilometres away.
              </p>
            </div>
            <div className="pt-3 border-t border-[#17283d]/10 text-xs text-[#30343b]/80 flex flex-wrap gap-x-4 gap-y-1">
              <span>Unmatched bulk surpluses</span>
              <span aria-hidden="true">·</span>
              <span>Short safe-distribution windows</span>
              <span aria-hidden="true">·</span>
              <span>Missed pickups with no backup</span>
            </div>
          </div>

          <div className="bg-[#e6f3eb] border border-[#299b65]/25 rounded-2xl p-7 sm:p-8 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <p className="text-xs font-semibold text-[#1c6b45] uppercase tracking-wider">02. The Solution</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#14264a] text-balance leading-tight">
                Coordinated rescue built on food safety, privacy, and fair splitting.
              </h2>
              <p className="text-sm sm:text-base text-[#30343b] leading-relaxed">
                UYIRAMUDHU verifies receiving organisations, protects residential addresses until pickup is accepted, splits large donations automatically across multiple recipients, verifies handovers via single-use QR codes, and triggers a Rescue Cascade if a receiver misses a deadline.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 pt-3 border-t border-[#299b65]/20 text-xs font-semibold text-[#14264a]">
              <div className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-[#299b65]" />Verified receivers only</div>
              <div className="flex items-center gap-2"><Split className="w-4 h-4 text-[#299b65]" />Smart Food Splitter</div>
              <div className="flex items-center gap-2"><QrCode className="w-4 h-4 text-[#299b65]" />Single-use QR handover</div>
              <div className="flex items-center gap-2"><Clock className="w-4 h-4 text-[#299b65]" />Automatic Rescue Cascade</div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. How It Works */}
      <section className="bg-[#ede5d5]/45 border-y border-[#17283d]/10 py-14 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-[#b86b43] uppercase tracking-wider">03. How It Works</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#14264a] mt-1">Three disciplined steps from surplus to meal.</h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('how-it-works')}
              className="text-sm font-semibold text-[#17283d] hover:text-[#b86b43] inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
            >
              Read full process <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                num: '01',
                title: 'Donate with safety details',
                desc: 'Post servings, category, preparation time, storage, allergens, safe deadline, and approximate pickup location. Exact addresses stay private until accepted.',
              },
              {
                num: '02',
                title: 'Smart split & verified match',
                desc: 'Our rule-based splitter ranks nearby verified NGOs by distance, demand, readiness, and reliability—optionally assisted by AI logistics insights.',
              },
              {
                num: '03',
                title: 'QR handover & safe delivery',
                desc: 'Pickup representatives present a single-use QR token (no personal data) or 6-character code. Missed deadlines automatically trigger backup offers.',
              },
            ].map((step) => (
              <div key={step.num} className="bg-[#fff8e8] border border-[#17283d]/10 rounded-2xl p-6 space-y-3">
                <span className="text-2xl font-bold text-[#b86b43] tabular-nums">{step.num}.</span>
                <h3 className="text-lg font-bold text-[#14264a]">{step.title}</h3>
                <p className="text-sm text-[#30343b] leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Impact (strictly live records — honest empty state when zero) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#1c6b45] uppercase tracking-wider">04. Live Impact</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#14264a] mt-1">Measured from verified deliveries only.</h2>
          </div>
          <button
            type="button"
            onClick={() => navigate('impact')}
            className="text-sm font-semibold text-[#17283d] hover:text-[#299b65] inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
          >
            View impact breakdown <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { label: 'Meals Redistributed', value: analytics.stats.totalMealsDelivered.toLocaleString('en-IN') },
            { label: 'Food Rescued (est. kg)', value: analytics.stats.totalFoodKg.toLocaleString('en-IN') },
            { label: 'Completed Donations', value: analytics.stats.completedDonations.toLocaleString('en-IN') },
            { label: 'Verified Organisations', value: analytics.stats.verifiedOrganisations.toLocaleString('en-IN') },
            { label: 'Active Donors (90 days)', value: analytics.stats.activeDonors.toLocaleString('en-IN') },
            { label: 'Active Listings', value: analytics.activeDonations.toLocaleString('en-IN') },
          ].map((stat) => (
            <div key={stat.label} className="bg-[#fff8e8] border border-[#17283d]/12 rounded-2xl p-5 sm:p-6">
              <p className="text-xs font-medium text-[#30343b]/75">{stat.label}</p>
              <p className="text-2xl sm:text-3xl font-bold text-[#14264a] mt-2 tabular-nums">{stat.value}</p>
            </div>
          ))}
        </div>
        {analytics.stats.totalMealsDelivered === 0 && (
          <p className="text-xs text-[#30343b]/75">
            Live counters start at zero until real donations are delivered and confirmed. Test fixtures are strictly excluded.
          </p>
        )}
      </section>

      {/* 5. Featured Organisations */}
      <section className="bg-[#fff8e8] border-y border-[#17283d]/10 py-14 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-[#1c6b45] uppercase tracking-wider">05. Featured Organisations</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#14264a] mt-1">Verified partners open for public listing.</h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('organisations')}
              className="text-sm font-semibold text-[#17283d] hover:text-[#299b65] inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
            >
              Browse nearby organisations <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {featuredOrgs.length === 0 ? (
            <div className="bg-[#f7f4ec] border border-[#17283d]/12 rounded-2xl p-8 text-center space-y-3">
              <Building2 className="w-8 h-8 text-[#17283d]/40 mx-auto" />
              <h3 className="text-base font-bold text-[#14264a]">No publicly listed verified organisations yet</h3>
              <p className="text-sm text-[#30343b]/80 max-w-md mx-auto">
                Organisations appear here automatically after admin verification and explicit public listing consent.
              </p>
              <button
                type="button"
                onClick={() => requireAuthFor('find-food')}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#17283d] text-white text-xs font-semibold hover:bg-[#14264a] cursor-pointer"
              >
                Register an Organisation
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featuredOrgs.map((org) => (
                <article key={org.orgId} className="bg-[#f7f4ec] border border-[#17283d]/12 rounded-2xl p-6 space-y-3">
                  <div className="text-xs text-[#1c6b45] font-semibold flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Verified · {org.orgType}
                  </div>
                  <h3 className="text-lg font-bold text-[#14264a]">{org.name}</h3>
                  <p className="text-xs text-[#30343b]/80">
                    {org.area}, {org.city}
                  </p>
                  <p className="text-sm text-[#30343b] line-clamp-2">
                    {org.description || 'Verified community partner accepting surplus food donations.'}
                  </p>
                  <div className="pt-2 border-t border-[#17283d]/10 flex items-center justify-between text-xs text-[#30343b]/80 tabular-nums">
                    <span>Capacity: {org.servingCapacity} meals</span>
                    <span>Demand: {org.currentDemand}</span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 6. Call to Action */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="bg-[#17283d] text-[#f7f4ec] rounded-3xl p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2 text-[#f2c97d] text-xs font-semibold uppercase tracking-wider">
              <HeartHandshake className="w-4 h-4" />
              Take Part Today
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white leading-tight text-balance">
              Share surplus responsibly or register your organisation to receive safe meals.
            </h2>
            <p className="text-sm sm:text-base text-[#f7f4ec]/80 leading-relaxed">
              Every verified listing protects privacy, tracks quantity atomically, and ensures food reaches people who need it before its safe deadline.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => requireAuthFor('donate')}
              className="px-6 py-3 rounded-xl bg-[#ffc83d] text-[#17283d] text-sm font-bold hover:bg-[#f2b929] transition-colors cursor-pointer whitespace-nowrap"
            >
              Donate Food
            </button>
            <button
              type="button"
              onClick={() => requireAuthFor('find-food')}
              className="px-6 py-3 rounded-xl bg-white/10 border border-white/25 text-white text-sm font-bold hover:bg-white/20 transition-colors cursor-pointer whitespace-nowrap"
            >
              Register Organisation
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
