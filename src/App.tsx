import React, { Suspense, lazy } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { HomeSections } from './components/HomeSections';
import { LanguageSelector } from './components/LanguageSelector';
import { LiveChatWidget } from './components/LiveChatWidget';
import { DocumentModal } from './components/DocumentModal';
import { LeaderModal } from './components/LeaderModal';
import { PaymentModal } from './components/PaymentModal';
import { Footer } from './components/Footer';

const LoginPage = lazy(() => import('./pages/LoginPage').then((m) => ({ default: m.LoginPage })));
const RegisterPage = lazy(() => import('./pages/RegisterPage').then((m) => ({ default: m.RegisterPage })));
const ForgotPasswordPage = lazy(() => import('./pages/ForgotPasswordPage').then((m) => ({ default: m.ForgotPasswordPage })));
const ResetPasswordPage = lazy(() => import('./pages/ResetPasswordPage').then((m) => ({ default: m.ResetPasswordPage })));
const VerifyEmailPage = lazy(() => import('./pages/VerifyEmailPage').then((m) => ({ default: m.VerifyEmailPage })));
const UserDashboardPage = lazy(() => import('./pages/UserDashboardPage').then((m) => ({ default: m.UserDashboardPage })));

const AboutExpandedPage = lazy(() => import('./pages/AboutExpandedPage').then((m) => ({ default: m.AboutExpandedPage })));
const AgriculturePage = lazy(() => import('./pages/AgriculturePage').then((m) => ({ default: m.AgriculturePage })));
const FertilizerPage = lazy(() => import('./pages/FertilizerPage').then((m) => ({ default: m.FertilizerPage })));
const ProductsServicesPage = lazy(() => import('./pages/ProductsServicesPage').then((m) => ({ default: m.ProductsServicesPage })));
const InvestmentExpandedPage = lazy(() => import('./pages/InvestmentExpandedPage').then((m) => ({ default: m.InvestmentExpandedPage })));
const FarmersPage = lazy(() => import('./pages/FarmersPage').then((m) => ({ default: m.FarmersPage })));
const ProjectsProgrammesPage = lazy(() => import('./pages/ProjectsProgrammesPage').then((m) => ({ default: m.ProjectsProgrammesPage })));
const ResearchPage = lazy(() => import('./pages/ResearchPage').then((m) => ({ default: m.ResearchPage })));
const NewsMediaPage = lazy(() => import('./pages/NewsMediaPage').then((m) => ({ default: m.NewsMediaPage })));
const CareersPage = lazy(() => import('./pages/CareersPage').then((m) => ({ default: m.CareersPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })));
const AdminPage = lazy(() => import('./pages/AdminPage').then((m) => ({ default: m.AdminPage })));

const PageLoader: React.FC = () => (
  <div className="min-h-[60vh] flex items-center justify-center bg-slate-50 pt-24">
    <div className="flex flex-col items-center gap-3 text-slate-500 text-xs font-semibold">
      <div className="w-8 h-8 border-2 border-[#005930] border-t-transparent rounded-full animate-spin" />
      <span>Loading page...</span>
    </div>
  </div>
);

function MainLayout() {
  const {
    currentPage,
    setCurrentPage,
    activeSiteContent,
    isPreviewingDraft,
    setIsPreviewingDraft,
    publishState
  } = useApp();

  // Listen for /#admin hash navigation
  React.useEffect(() => {
    const checkHash = () => {
      const hash = window.location.hash.toLowerCase();
      if (hash === '#admin') {
        setCurrentPage('admin');
      }
    };
    checkHash();
    window.addEventListener('hashchange', checkHash);
    return () => window.removeEventListener('hashchange', checkHash);
  }, [setCurrentPage]);

  // Admin Console has its own dedicated enterprise layout (sidebar, top bar, dashboard)
  if (currentPage === 'admin') {
    return (
      <div className="min-h-screen w-full bg-[#f4f6f5] text-slate-900 antialiased">
        <Suspense fallback={<PageLoader />}>
          <AdminPage />
        </Suspense>
      </div>
    );
  }

  const activeAnnouncement = activeSiteContent.announcements?.find((a) => a.active);

  return (
    <div className="relative min-h-screen w-full bg-slate-50 text-slate-900 flex flex-col antialiased">
      {/* Live Draft Preview Banner (visible only when Admin launches Preview Draft) */}
      {isPreviewingDraft && (
        <div className="sticky top-0 z-50 bg-amber-500 text-slate-950 px-4 py-2 text-xs font-semibold flex flex-wrap items-center justify-between gap-2 shadow-md">
          <span>
            Draft Preview Mode — viewing unpublished CMS changes before going live.
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setIsPreviewingDraft(false);
                setCurrentPage('admin');
              }}
              className="px-3 py-1 rounded-lg bg-slate-950 text-white font-semibold cursor-pointer"
            >
              Return to Admin Console
            </button>
            <button
              type="button"
              onClick={() => setIsPreviewingDraft(false)}
              className="px-2.5 py-1 rounded-lg bg-white/70 hover:bg-white text-slate-900 font-semibold cursor-pointer"
            >
              Exit Preview
            </button>
          </div>
        </div>
      )}

      {/* Optional Announcement Bar managed via Admin CMS */}
      {activeAnnouncement && (
        <div
          className={`relative z-40 px-4 py-2 text-center typo-caption font-medium flex flex-wrap items-center justify-center gap-2 ${
            activeAnnouncement.variant === 'gold'
              ? 'bg-[#cca159] text-slate-950'
              : activeAnnouncement.variant === 'alert'
              ? 'bg-red-700 text-white'
              : 'bg-[#005930] text-white'
          }`}
        >
          <span className="font-bold">{activeAnnouncement.title}:</span>
          <span>{activeAnnouncement.message}</span>
          {activeAnnouncement.ctaLabel && activeAnnouncement.ctaPage && (
            <button
              type="button"
              onClick={() => setCurrentPage(activeAnnouncement.ctaPage!)}
              className="underline font-bold cursor-pointer ml-1"
            >
              {activeAnnouncement.ctaLabel} →
            </button>
          )}
        </div>
      )}

      {publishState.status === 'unpublished' && !isPreviewingDraft && (
        <div className="relative z-40 bg-slate-900 text-amber-200 px-4 py-2 text-center typo-caption">
          Scheduled Content Update Underway — Some sections are temporarily paused in maintenance mode.
        </div>
      )}

      {/* Top Transparent or Sticky Header */}
      <Header />

      {/* Primary Page Router */}
      <main className="flex-1 w-full">
        {currentPage === 'home' && (
          <>
            {/* Section 1: Hero */}
            <Hero onOpenLearnMore={() => setCurrentPage('about')} />
            {/* Institutional Sections */}
            <HomeSections />
          </>
        )}

        <Suspense fallback={<PageLoader />}>
          {/* Auth Pages */}
          {currentPage === 'login' && <LoginPage />}
          {currentPage === 'register' && <RegisterPage />}
          {currentPage === 'forgot-password' && <ForgotPasswordPage />}
          {currentPage === 'reset-password' && <ResetPasswordPage />}
          {currentPage === 'verify-email' && <VerifyEmailPage />}
          {currentPage === 'dashboard' && <UserDashboardPage />}

          {/* Institutional Expanded Pages */}
          {(currentPage === 'about' || currentPage.startsWith('about/')) && <AboutExpandedPage />}
          {currentPage === 'agriculture' && <AgriculturePage />}
          {currentPage === 'fertilizer' && <FertilizerPage />}
          {(currentPage === 'products' || currentPage === 'services') && <ProductsServicesPage />}
          {currentPage === 'investment' && <InvestmentExpandedPage />}
          {currentPage === 'farmers' && <FarmersPage />}
          {(currentPage === 'projects' || currentPage === 'programmes') && <ProjectsProgrammesPage />}
          {currentPage === 'research' && <ResearchPage />}
          {(currentPage === 'news' || currentPage === 'media' || currentPage === 'publications' || currentPage === 'resources') && <NewsMediaPage />}
          {(currentPage === 'careers' || currentPage.startsWith('careers/')) && <CareersPage />}
          {currentPage === 'contact' && <ContactPage />}
        </Suspense>
      </main>

      {/* Institutional Footer (rendered across all pages) */}
      <Footer />

      {/* Fixed Bottom-Left Floating Language Selector */}
      <LanguageSelector />

      {/* Fixed Bottom-Right Floating Live Chat & WhatsApp Widget */}
      <LiveChatWidget />

      {/* Interactive Global Modals */}
      <DocumentModal />
      <LeaderModal />
      <PaymentModal />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MainLayout />
    </AppProvider>
  );
}
