import React, { useMemo, useState } from 'react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Loader2, Sparkles } from 'lucide-react';
import { useApp } from '../components/AppContext';
import { computeAnalyticsSummary } from '../lib/analytics';
import { fetchAiImpactSummary, type ImpactSummaryResponse } from '../lib/ai';

export function ImpactPage() {
  const { publicDonations, publicOrgs, notify } = useApp();
  const [aiSummary, setAiSummary] = useState<ImpactSummaryResponse | null>(null);
  const [aiLoading, setAiLoading] = useState(false);

  const summary = useMemo(
    () => computeAnalyticsSummary(publicDonations, [], publicOrgs),
    [publicDonations, publicOrgs]
  );

  const handleGenerateSummary = async () => {
    setAiLoading(true);
    try {
      const res = await fetchAiImpactSummary({
        totalMealsDelivered: summary.stats.totalMealsDelivered,
        totalFoodKg: summary.stats.totalFoodKg,
        completedDonations: summary.stats.completedDonations,
        activeDonors: summary.stats.activeDonors,
        verifiedOrganisations: summary.stats.verifiedOrganisations,
        successfulPickups: summary.stats.successfulPickups,
        topCities: summary.byCity.slice(0, 5).map((c) => c.city),
      });
      setAiSummary(res);
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Unable to generate AI impact summary.', 'error');
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-[#1c6b45] uppercase tracking-wider">Verified Transparency</p>
          <h1 className="text-3xl font-bold text-[#14264a]">Community Impact</h1>
          <p className="text-sm text-[#30343b]">
            Aggregated strictly from real non-test records. Only confirmed delivered quantities count as redistributed.
          </p>
        </div>

        <button
          type="button"
          onClick={handleGenerateSummary}
          disabled={aiLoading}
          className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-xl bg-[#fff8e8] border border-[#17283d]/20 text-xs font-semibold text-[#17283d] hover:bg-[#ffc83d] disabled:opacity-60 cursor-pointer whitespace-nowrap"
        >
          {aiLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4 text-[#b86b43]" />}
          AI Bilingual Summary
        </button>
      </div>

      {aiSummary && (
        <div className="bg-[#e6f3eb] border border-[#299b65]/25 rounded-2xl p-6 space-y-2">
          <p className="text-xs font-semibold text-[#1c6b45]">AI Summary (grounded in verified figures above)</p>
          <p className="text-sm text-[#14264a] leading-relaxed">{aiSummary.englishSummary}</p>
          <p className="font-tamil text-sm text-[#17283d] leading-relaxed pt-1">{aiSummary.tamilSummary}</p>
        </div>
      )}

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {[
          { label: 'Meals Delivered', value: summary.stats.totalMealsDelivered },
          { label: 'Est. kg Rescued', value: summary.stats.totalFoodKg },
          { label: 'Completed', value: summary.stats.completedDonations },
          { label: 'Active Donors (90d)', value: summary.stats.activeDonors },
          { label: 'Verified Orgs', value: summary.stats.verifiedOrganisations },
          { label: 'Active Listings', value: summary.activeDonations },
        ].map((k) => (
          <div key={k.label} className="bg-[#fff8e8] border border-[#17283d]/12 rounded-2xl p-5">
            <p className="text-xs text-[#30343b]/75">{k.label}</p>
            <p className="text-2xl font-bold text-[#14264a] mt-1.5 tabular-nums">
              {k.value.toLocaleString('en-IN')}
            </p>
          </div>
        ))}
      </div>

      <div className="bg-[#fff8e8] border border-[#17283d]/12 rounded-2xl p-6 space-y-4">
        <h2 className="text-lg font-bold text-[#14264a]">Distribution by City</h2>
        {summary.byCity.length === 0 ? (
          <p className="text-sm text-[#30343b]/75 py-8 text-center">
            No live city distribution records yet. Create and deliver a real donation to populate this chart.
          </p>
        ) : (
          <div className="w-full h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={summary.byCity}>
                <CartesianGrid strokeDasharray="3 3" stroke="#17283d18" />
                <XAxis dataKey="city" stroke="#30343b" fontSize={12} />
                <YAxis stroke="#30343b" fontSize={12} />
                <Tooltip />
                <Bar dataKey="donationsCount" name="Donations" fill="#17283d" radius={[6, 6, 0, 0]} />
                <Bar dataKey="mealsDelivered" name="Meals Delivered" fill="#299b65" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </div>
  );
}
