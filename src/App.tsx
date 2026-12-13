import React, { Suspense, lazy, useEffect } from 'react';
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

const loadLoginPage = () => import('./pages/LoginPage').then((m) => ({ default: m.LoginPage }));
const loadRegisterPage = () => import('./pages/RegisterPage').then((m) => ({ default: m.RegisterPage }));
const loadForgotPasswordPage = () => import('./pages/ForgotPasswordPage').then((m) => ({ default: m.ForgotPasswordPage }));
const loadResetPasswordPage = () => import('./pages/ResetPasswordPage').then((m) => ({ default: m.ResetPasswordPage }));
const loadVerifyEmailPage = () => import('./pages/VerifyEmailPage').then((m) => ({ default: m.VerifyEmailPage }));
const loadUserDashboardPage = () => import('./pages/UserDashboardPage').then((m) => ({ default: m.UserDashboardPage }));
const loadAboutExpandedPage = () => import('./pages/AboutExpandedPage').then((m) => ({ default: m.AboutExpandedPage }));
const loadAgriculturePage = () => import('./pages/AgriculturePage').then((m) => ({ default: m.AgriculturePage }));
const loadFertilizerPage = () => import('./pages/FertilizerPage').then((m) => ({ default: m.FertilizerPage }));
const loadProductsServicesPage = () => import('./pages/ProductsServicesPage').then((m) => ({ default: m.ProductsServicesPage }));
const loadInvestmentExpandedPage = () => import('./pages/InvestmentExpandedPage').then((m) => ({ default: m.InvestmentExpandedPage }));
const loadFarmersPage = () => import('./pages/FarmersPage').then((m) => ({ default: m.FarmersPage }));
const loadProjectsProgrammesPage = () => import('./pages/ProjectsProgrammesPage').then((m) => ({ default: m.ProjectsProgrammesPage }));
const loadResearchPage = () => import('./pages/ResearchPage').then((m) => ({ default: m.ResearchPage }));
const loadNewsMediaPage = () => import('./pages/NewsMediaPage').then((m) => ({ default: m.NewsMediaPage }));
const loadCareersPage = () => import('./pages/CareersPage').then((m) => ({ default: m.CareersPage }));
const loadContactPage = () => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }));
const loadAdminPage = () => import('./pages/AdminPage').then((m) => ({ default: m.AdminPage }));

const LoginPage = lazy(loadLoginPage);
const RegisterPage = lazy(loadRegisterPage);
const ForgotPasswordPage = lazy(loadForgotPasswordPage);
const ResetPasswordPage = lazy(loadResetPasswordPage);
const VerifyEmailPage = lazy(loadVerifyEmailPage);
const UserDashboardPage = lazy(loadUserDashboardPage);
const AboutExpandedPage = lazy(loadAboutExpandedPage);
const AgriculturePage = lazy(loadAgriculturePage);
const FertilizerPage = lazy(loadFertilizerPage);
const ProductsServicesPage = lazy(loadProductsServicesPage);
const InvestmentExpandedPage = lazy(loadInvestmentExpandedPage);
const FarmersPage = lazy(loadFarmersPage);
const ProjectsProgrammesPage = lazy(loadProjectsProgrammesPage);
const ResearchPage = lazy(loadResearchPage);
const NewsMediaPage = lazy(loadNewsMediaPage);
const CareersPage = lazy(loadCareersPage);
const ContactPage = lazy(loadContactPage);
const AdminPage = lazy(loadAdminPage);

class PageErrorBoundary extends React.Component<
  { children: React.ReactNode; onResetHome: () => void },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; onResetHome: () => void }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[60vh] flex items-center justify-center bg-slate-50 px-4 py-16">
          <div className="bg-white rounded-2xl border border-slate-200 p-8 max-w-md text-center space-y-4 shadow-sm">
            <h2 className="typo-h4 text-slate-900">Unable to load this section</h2>
            <p className="typo-secondary text-slate-600">
              Please refresh or return to the homepage to continue browsing.
            </p>
            <button
              type="button"
              onClick={() => {
                this.setState({ hasError: false });
                this.props.onResetHome();
              }}
              className="px-5 py-2.5 bg-[#005930] text-white typo-btn rounded-xl cursor-pointer"
            >
              Return to Homepage
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

const PageLoader: React.FC = () => (
  <div className="min-h-[55vh] flex items-center justify-center bg-slate-50 pt-16">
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
    setIsPreviewingDraft
  } = useApp();

  // Warm popular route chunks after initial homepage paint for instant navigation
  useEffect(() => {
    const timer = window.setTimeout(() => {
      loadFertilizerPage().catch(() => {});
      loadAboutExpandedPage().catch(() => {});
      loadAgriculturePage().catch(() => {});
      loadProductsServicesPage().catch(() => {});
      loadContactPage().catch(() => {});
    }, 900);
    return () => window.clearTimeout(timer);
  }, []);

  // Listen for /#admin hash navigation
  useEffect(() => {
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
        <PageErrorBoundary onResetHome={() => setCurrentPage('home')}>
          <Suspense fallback={<PageLoader />}>
            <AdminPage />
          </Suspense>
        </PageErrorBoundary>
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

        <PageErrorBoundary onResetHome={() => setCurrentPage('home')}>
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
        </PageErrorBoundary>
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
