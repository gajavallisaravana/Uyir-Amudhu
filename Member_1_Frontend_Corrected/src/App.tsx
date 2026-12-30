/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useState } from 'react';
import { Bell, LogIn, Menu, RotateCcw, ShieldCheck, User, X } from 'lucide-react';
import { AppProvider, useApp } from './components/AppContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { BrandEmblem, BrandTitle, IntroPreloader } from './components/Brand';
import { HomePage } from './pages/HomePage';
import { AboutPage, AuthPage, ContactPage, HowItWorksPage } from './pages/StaticPages';
import { OrganisationsPage } from './pages/OrganisationsPage';
import { ImpactPage } from './pages/ImpactPage';
import { NotificationsPage, ProfilePage } from './pages/NotificationsAndProfile';
import { DonatePage } from './pages/DonatePage';
import { FindFoodPage } from './pages/FindFoodPage';
import { AdminPage } from './pages/AdminPage';
import type { PageId } from './lib/types';

const INTRO_SESSION_KEY = 'ua_intro_seen';

const PRIMARY_NAV: Array<{ id: PageId; label: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'donate', label: 'Donate' },
  { id: 'find-food', label: 'Find Food' },
  { id: 'organisations', label: 'Organisations' },
  { id: 'impact', label: 'Impact' },
  { id: 'how-it-works', label: 'How It Works' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

function AppShell() {
  const {
    firebaseUser,
    profile,
    isAdmin,
    page,
    navigate,
    unreadCount,
    toast,
    clearToast,
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [introOpen, setIntroOpen] = useState(false);
  const [introRunKey, setIntroRunKey] = useState(0);

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') {
        return;
      }
      if (!window.sessionStorage.getItem(INTRO_SESSION_KEY)) {
        window.sessionStorage.setItem(INTRO_SESSION_KEY, '1');
        setIntroRunKey(1);
        setIntroOpen(true);
      }
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, []);

  const handleCloseIntro = useCallback(() => {
    setIntroOpen(false);
  }, []);

  const handleReplayIntro = useCallback(() => {
    setMobileMenuOpen(false);
    setIntroRunKey((k) => k + 1);
    setIntroOpen(true);
  }, []);

  const handleNavClick = (id: PageId) => {
    setMobileMenuOpen(false);
    navigate(id);
  };

  const renderPage = () => {
    switch (page) {
      case 'home':
        return <HomePage />;
      case 'donate':
        return <DonatePage />;
      case 'find-food':
        return <FindFoodPage />;
      case 'organisations':
        return <OrganisationsPage />;
      case 'impact':
        return <ImpactPage />;
      case 'how-it-works':
        return <HowItWorksPage />;
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      case 'auth':
        return <AuthPage />;
      case 'profile':
        return <ProfilePage />;
      case 'notifications':
        return <NotificationsPage />;
      case 'admin':
        return <AdminPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f7f4ec] text-[#30343b]">
      <IntroPreloader open={introOpen} runKey={introRunKey} onClose={handleCloseIntro} />

      {/* Sticky Header */}
      <header className="sticky top-0 z-40 bg-[#f7f4ec]/95 backdrop-blur-md border-b border-[#17283d]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          {/* Brand */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2 shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#17283d] rounded-lg"
            aria-label="உயிர் அமுது Home"
          >
            <BrandEmblem className="w-9 sm:w-10" />
            <BrandTitle className="text-[1.12rem] sm:text-[1.28rem] whitespace-nowrap" />
          </button>

          {/* Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-1">
            {PRIMARY_NAV.map((item) => {
              const active = page === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`px-2.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#17283d] text-[#fff8e8]'
                      : 'text-[#14264a] hover:bg-[#ede5d5]/70'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={handleReplayIntro}
              title="Replay Intro"
              aria-label="Replay intro animation"
              className="hidden sm:inline-flex items-center gap-1 px-2.5 py-2 rounded-lg border border-[#17283d]/15 bg-[#fff8e8] text-[11px] font-semibold text-[#14264a] hover:bg-[#ede5d5] whitespace-nowrap cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Replay</span>
            </button>

            {firebaseUser && (
              <button
                type="button"
                onClick={() => handleNavClick('notifications')}
                aria-label={`Notifications (${unreadCount} unread)`}
                className="relative p-2 rounded-lg border border-[#17283d]/15 bg-[#fff8e8] text-[#14264a] hover:bg-[#ede5d5] cursor-pointer"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#b86b43] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </span>
                )}
              </button>
            )}

            {isAdmin && (
              <button
                type="button"
                onClick={() => handleNavClick('admin')}
                className={`hidden sm:inline-flex items-center gap-1 px-2.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer ${
                  page === 'admin'
                    ? 'bg-[#ffc83d] text-[#14264a]'
                    : 'border border-[#17283d]/15 bg-[#fff8e8] text-[#14264a] hover:bg-[#ffc83d]/40'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                Admin
              </button>
            )}

            {firebaseUser ? (
              <button
                type="button"
                onClick={() => handleNavClick('profile')}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#17283d] text-[#fff8e8] text-xs font-semibold hover:bg-[#14264a] whitespace-nowrap cursor-pointer"
              >
                <User className="w-3.5 h-3.5" />
                <span className="max-w-[96px] truncate">{profile?.displayName || 'Profile'}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => handleNavClick('auth')}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#17283d] text-[#fff8e8] text-xs font-semibold hover:bg-[#14264a] whitespace-nowrap cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5" />
                Sign In
              </button>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="xl:hidden p-2 rounded-lg border border-[#17283d]/15 bg-[#fff8e8] text-[#14264a] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden border-t border-[#17283d]/12 bg-[#fff8e8] px-4 py-4 space-y-2">
            <div className="grid grid-cols-2 gap-2">
              {PRIMARY_NAV.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`px-3 py-2.5 rounded-lg text-left text-sm font-semibold cursor-pointer ${
                    page === item.id ? 'bg-[#17283d] text-[#fff8e8]' : 'bg-[#f7f4ec] text-[#14264a]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap gap-2 pt-2 border-t border-[#17283d]/10">
              <button
                type="button"
                onClick={handleReplayIntro}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#17283d]/20 text-xs font-semibold text-[#14264a] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Replay Intro
              </button>
              {isAdmin && (
                <button
                  type="button"
                  onClick={() => handleNavClick('admin')}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#ffc83d] text-xs font-semibold text-[#14264a] cursor-pointer"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Admin Dashboard
                </button>
              )}
              <button
                type="button"
                onClick={() => handleNavClick(firebaseUser ? 'profile' : 'auth')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#17283d] text-xs font-semibold text-[#fff8e8] cursor-pointer"
              >
                {firebaseUser ? <User className="w-3.5 h-3.5" /> : <LogIn className="w-3.5 h-3.5" />}
                {firebaseUser ? profile?.displayName || 'Profile' : 'Sign In'}
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">{renderPage()}</main>

      {/* Footer */}
      <footer className="bg-[#17283d] text-[#f7f4ec] mt-16 border-t border-[#ffc83d]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="bg-[#f7f4ec] rounded-xl p-1.5 shrink-0 shadow-sm">
                <BrandEmblem className="w-9" />
              </div>
              <div>
                <p className="font-bold text-lg text-[#ffc83d]">UYIRAMUDHU</p>
                <p className="text-xs text-[#f7f4ec]/80">உணவை காப்போம், உயிர்களை காப்போம்.</p>
              </div>
            </div>
            <p className="text-xs text-[#f7f4ec]/75 leading-relaxed">
              Save Food. Save Lives. Connecting surplus food donors with verified NGOs, orphanages, shelters, and community kitchens.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-bold text-[#ffc83d]">Quick Links</h3>
            <div className="grid grid-cols-2 gap-1.5 text-xs">
              {PRIMARY_NAV.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className="text-left text-[#f7f4ec]/80 hover:text-[#ffc83d] cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
              <a
                href="/uyiramudhu-phase0.html"
                className="text-left text-[#f7f4ec]/80 hover:text-[#ffc83d]"
              >
                Standalone Intro
              </a>
            </div>
          </div>

          <div className="space-y-2 text-xs text-[#f7f4ec]/75">
            <h3 className="text-sm font-bold text-[#ffc83d]">Food Safety & Privacy</h3>
            <p>
              Exact pickup street addresses are kept private and unlocked only after an allocation is accepted. Public listings display locality and rounded straight-line distances only.
            </p>
            <p>
              AI features are advisory only and never certify food safety. Donors and receivers should follow FSSAI surplus food handling regulations.
            </p>
          </div>
        </div>
        <div className="border-t border-[#f7f4ec]/12 py-4 text-center text-[11px] text-[#f7f4ec]/65 px-4">
          © {new Date().getFullYear()} UYIRAMUDHU (உயிர் அமுது) — Food Rescue & Donation. All timestamps in IST (Asia/Kolkata).
        </div>
      </footer>

      {/* Accessible Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed bottom-4 right-4 z-50 max-w-sm rounded-xl px-4 py-3 shadow-lg border text-xs font-semibold flex items-start gap-3 ${
            toast.tone === 'success'
              ? 'bg-[#1c6b45] text-white border-[#299b65]'
              : toast.tone === 'error'
                ? 'bg-[#8a3a1e] text-white border-[#b86b43]'
                : 'bg-[#17283d] text-[#fff8e8] border-[#ffc83d]/40'
          }`}
        >
          <span className="leading-relaxed">{toast.message}</span>
          <button
            type="button"
            onClick={clearToast}
            aria-label="Dismiss notification"
            className="opacity-80 hover:opacity-100 shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <AppShell />
      </AppProvider>
    </ErrorBoundary>
  );
}
