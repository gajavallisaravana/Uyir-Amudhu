import React, { useMemo, useState } from 'react';
import { Building2, CheckCircle2, MapPin, Navigation } from 'lucide-react';
import { useApp } from '../components/AppContext';
import { NearbyMap } from '../components/NearbyMap';
import { filterByRadiusKm, formatStraightLineKm } from '../lib/geo';

export function OrganisationsPage() {
  const { publicOrgs, profile, dataLoading } = useApp();
  const [radiusKm, setRadiusKm] = useState<number>(0);
  const [view, setView] = useState<'list' | 'map'>('list');
  const [cityFilter, setCityFilter] = useState('');
  const [includeTest, setIncludeTest] = useState(false);
  const [origin, setOrigin] = useState<{ lat: number; lng: number } | undefined>(
    profile?.lat !== undefined && profile?.lng !== undefined
      ? { lat: profile.lat, lng: profile.lng }
      : undefined
  );
  const [locError, setLocError] = useState<string | null>(null);

  const visibleOrgs = useMemo(() => {
    return publicOrgs.filter((o) => {
      if (!includeTest && o.isTestData) return false;
      if (o.verificationStatus !== 'Verified' || !o.publicConsent) return false;
      if (cityFilter.trim() && !`${o.city} ${o.area} ${o.name}`.toLowerCase().includes(cityFilter.trim().toLowerCase())) {
        return false;
      }
      return true;
    });
  }, [publicOrgs, cityFilter, includeTest]);

  const ranked = useMemo(
    () => filterByRadiusKm(visibleOrgs, origin?.lat, origin?.lng, radiusKm || undefined),
    [visibleOrgs, origin, radiusKm]
  );

  const handleUseMyGps = () => {
    setLocError(null);
    if (!navigator.geolocation) {
      setLocError('Geolocation is not supported in this browser.');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setOrigin({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        if (!radiusKm) setRadiusKm(25);
      },
      () => setLocError('Could not read your GPS position. Showing all verified organisations.')
    );
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-[#1c6b45] uppercase tracking-wider">Verified Network</p>
          <h1 className="text-3xl font-bold text-[#14264a]">Nearby Organisations</h1>
          <p className="text-sm text-[#30343b]">
            Approved NGOs, orphanages, trusts, ashrams, and shelters that consented to public listing. Distances shown are straight-line estimates.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleUseMyGps}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-xl bg-[#fff8e8] border border-[#17283d]/20 text-xs font-semibold text-[#17283d] hover:bg-[#ffc83d] cursor-pointer whitespace-nowrap"
          >
            <Navigation className="w-3.5 h-3.5" />
            Sort by My Location
          </button>
          <div className="inline-flex rounded-xl border border-[#17283d]/15 bg-[#ede5d5]/50 p-1">
            <button
              type="button"
              onClick={() => setView('list')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${view === 'list' ? 'bg-white text-[#14264a] shadow-sm' : 'text-[#30343b]'}`}
            >
              List
            </button>
            <button
              type="button"
              onClick={() => setView('map')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${view === 'map' ? 'bg-white text-[#14264a] shadow-sm' : 'text-[#30343b]'}`}
            >
              Map
            </button>
          </div>
        </div>
      </div>

      {locError && <p className="text-xs text-[#9c3e1b] bg-[#b86b43]/10 rounded-lg px-3 py-2">{locError}</p>}

      <div className="bg-[#fff8e8] border border-[#17283d]/12 rounded-2xl p-4 flex flex-wrap items-center gap-3">
        <input
          type="text"
          value={cityFilter}
          onChange={(e) => setCityFilter(e.target.value)}
          placeholder="Search name, area, or city…"
          aria-label="Search organisations"
          className="flex-1 min-w-[200px] rounded-lg border border-[#17283d]/20 bg-white px-3 py-2 text-sm text-[#30343b]"
        />
        <div className="flex items-center gap-1 bg-[#f7f4ec] p-1 rounded-lg border border-[#17283d]/10">
          {[0, 5, 10, 25, 50].map((km) => (
            <button
              key={km}
              type="button"
              onClick={() => setRadiusKm(km)}
              className={`px-2.5 py-1 rounded-md text-xs font-semibold cursor-pointer whitespace-nowrap ${
                radiusKm === km ? 'bg-[#17283d] text-white' : 'text-[#30343b] hover:bg-white'
              }`}
            >
              {km === 0 ? 'All' : `${km} km`}
            </button>
          ))}
        </div>
        <label className="inline-flex items-center gap-2 text-xs text-[#30343b] cursor-pointer">
          <input type="checkbox" checked={includeTest} onChange={(e) => setIncludeTest(e.target.checked)} />
          Show [TEST] fixtures
        </label>
      </div>

      {dataLoading ? (
        <div className="bg-[#fff8e8] border border-[#17283d]/10 rounded-2xl p-10 text-center text-sm text-[#30343b]">
          Loading verified organisations…
        </div>
      ) : view === 'map' ? (
        <NearbyMap
          center={origin ? [origin.lat, origin.lng] : undefined}
          radiusKm={radiusKm || undefined}
          heightClass="h-[440px]"
          markers={ranked
            .filter((r) => r.item.approxLat !== undefined && r.item.approxLng !== undefined)
            .map((r) => ({
              id: r.item.orgId,
              title: r.item.name,
              subtitle: `${r.item.orgType} · ${r.item.area}, ${r.item.city} · Demand ${r.item.currentDemand}`,
              lat: r.item.approxLat!,
              lng: r.item.approxLng!,
              tone: 'org',
            }))}
        />
      ) : ranked.length === 0 ? (
        <div className="bg-[#fff8e8] border border-[#17283d]/12 rounded-2xl p-10 text-center space-y-2">
          <Building2 className="w-8 h-8 text-[#17283d]/35 mx-auto" />
          <h2 className="text-lg font-bold text-[#14264a]">No matching verified organisations</h2>
          <p className="text-sm text-[#30343b]/80">
            Try widening your distance filter or clearing the search box.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {ranked.map(({ item: org, distanceKm }) => (
            <article key={org.orgId} className="bg-[#fff8e8] border border-[#17283d]/12 rounded-2xl p-6 space-y-3">
              <div className="flex items-center justify-between gap-2 text-xs text-[#1c6b45] font-semibold">
                <span className="inline-flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {org.verificationStatus}
                </span>
                <span>{org.orgType}</span>
              </div>
              <h2 className="text-lg font-bold text-[#14264a]">{org.name}</h2>
              <p className="text-xs text-[#30343b]/80 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#b86b43]" />
                {org.area}, {org.city}
                {distanceKm !== undefined ? ` · ${formatStraightLineKm(distanceKm)}` : ''}
              </p>
              <p className="text-sm text-[#30343b] line-clamp-2">
                {org.description || 'Verified community partner accepting food rescues.'}
              </p>
              <div className="pt-2 border-t border-[#17283d]/10 flex flex-wrap gap-x-3 gap-y-1 text-xs text-[#30343b]/80 tabular-nums">
                <span>Demand: {org.currentDemand}</span>
                <span>·</span>
                <span>Capacity: {org.servingCapacity}</span>
                <span>·</span>
                <span>{org.pickupAvailable ? 'Pickup Ready' : 'Unavailable'}</span>
              </div>
              <p className="text-xs text-[#30343b]/70">
                Dietary: {org.dietaryAccepted === 'both' ? 'Veg & Non-Veg' : org.dietaryAccepted === 'veg' ? 'Vegetarian only' : 'Non-Veg only'}
              </p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
