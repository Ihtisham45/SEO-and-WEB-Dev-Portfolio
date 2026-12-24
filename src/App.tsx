/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import {
  BRAND,
  RouteId,
  SampleDoc,
  ServiceItem,
  WritingMode,
} from './data/siteData';
import {
  applyThemeCssVars,
  getNextThemeId,
  getThemeById,
  loadAutoCyclePreference,
  loadSavedThemeId,
  saveAutoCyclePreference,
  saveThemeId,
  THEME_ROTATE_INTERVAL_MS,
  ThemeId,
} from './data/themes';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { IntroGate } from './components/IntroGate';
import { CustomCursor } from './components/CustomCursor';
import { ServiceModal } from './components/ServiceModal';
import { SampleModal } from './components/SampleModal';
import { Toast } from './components/Toast';
import { ThemeSwitcher } from './components/ThemeSwitcher';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { WorkPage } from './pages/WorkPage';
import { ToolsPage } from './pages/ToolsPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

const ROUTE_SEO: Record<RouteId, { title: string; description: string }> = {
  home: {
    title: `${BRAND.name} | SEO Strategist, Content Writer & Web Developer`,
    description:
      'Grow organic traffic and site speed with Muhammad Ihtisham. Proven SEO content strategy, DA 8→32 authority building, Core Web Vitals tuning (7s→1.56s), and SEO-first web development.',
  },
  services: {
    title: `SEO & Web Development Services | ${BRAND.name}`,
    description:
      'Transparent SEO writing, conversion web copy, on-page and technical SEO audits, white-hat link building, and fast responsive web development built to rank.',
  },
  work: {
    title: `Case Studies, Audits & PDF Reports | ${BRAND.name}`,
    description:
      'Explore audited SEO and speed results including CarnivalCruiseHub (7s→1.56s, 100 Desktop PSI), EMRChains (DA 8→32), ChooseMaid Local SEO, and published writing samples.',
  },
  tools: {
    title: `Free SEO & Website Audit Tools | ${BRAND.name}`,
    description:
      'Run free third-party website audits in one click: Google PageSpeed, backlink checker, plagiarism check, schema validator, SSL test, security headers, plus live SERP and copy analyzers.',
  },
  about: {
    title: `About Muhammad Ihtisham | SEO & Web Engineering Framework`,
    description:
      'Five years of direct senior execution bridging intent-led SEO content, technical Core Web Vitals optimization, Local SEO, and clean frontend web development.',
  },
  contact: {
    title: `Start an SEO or Web Dev Project | ${BRAND.name}`,
    description:
      'Estimate scope for SEO content, technical speed audits, or custom web development. Receive a fixed quote and execution roadmap within 24 hours.',
  },
};

function parseRouteFromHash(): RouteId {
  const raw = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (
    raw === 'services' ||
    raw === 'work' ||
    raw === 'tools' ||
    raw === 'about' ||
    raw === 'contact'
  ) {
    return raw;
  }
  return 'home';
}

export default function App() {
  const [route, setRoute] = useState<RouteId>(() => parseRouteFromHash());
  const [introOpen, setIntroOpen] = useState<boolean>(true);
  const [themeId, setThemeId] = useState<ThemeId>(() => loadSavedThemeId());
  const [autoCycle, setAutoCycle] = useState<boolean>(() => loadAutoCyclePreference());
  const [cycleProgress, setCycleProgress] = useState<number>(0);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [selectedSample, setSelectedSample] = useState<SampleDoc | null>(null);
  const [orderPref, setOrderPref] = useState<{
    serviceId?: string;
    mode?: WritingMode;
  }>({});
  const [toast, setToast] = useState<string | null>(null);

  const currentTheme = getThemeById(themeId);

  useEffect(() => {
    applyThemeCssVars(currentTheme);
  }, [currentTheme]);

  useEffect(() => {
    if (!autoCycle || introOpen) {
      setCycleProgress(0);
      return;
    }
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReduced) {
      setCycleProgress(0);
      return;
    }

    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const ratio = Math.min(1, (now - start) / THEME_ROTATE_INTERVAL_MS);
      setCycleProgress(ratio);
      if (ratio >= 1) {
        setThemeId((prev) => {
          const next = getNextThemeId(prev);
          saveThemeId(next);
          return next;
        });
        return;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [autoCycle, introOpen, themeId]);

  const handleSelectTheme = useCallback((id: ThemeId) => {
    setThemeId(id);
    saveThemeId(id);
    setCycleProgress(0);
  }, []);

  const handleToggleAutoCycle = useCallback(() => {
    setAutoCycle((prev) => {
      const next = !prev;
      saveAutoCyclePreference(next);
      return next;
    });
  }, []);

  const notify = useCallback((message: string) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    const seo = ROUTE_SEO[route];
    document.title = seo.title;
    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute('content', content);
    };
    setMeta('meta[name="description"]', seo.description);
    setMeta('meta[property="og:title"]', seo.title);
    setMeta('meta[property="og:description"]', seo.description);
    setMeta('meta[name="twitter:title"]', seo.title);
    setMeta('meta[name="twitter:description"]', seo.description);
  }, [route]);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseRouteFromHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((target: RouteId) => {
    setRoute(target);
    const nextHash = target === 'home' ? '#home' : `#${target}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleEnterIntro = useCallback(
    (target?: RouteId) => {
      setIntroOpen(false);
      if (target) {
        navigate(target);
      }
    },
    [navigate],
  );

  const startOrder = useCallback(
    (serviceId = 'seo-blog', mode: WritingMode = 'human') => {
      setSelectedService(null);
      setOrderPref({ serviceId, mode });
      navigate('contact');
    },
    [navigate],
  );

  const replayIntro = useCallback(() => {
    setIntroOpen(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return (
    <div className="flex min-h-screen flex-col text-[var(--t-text)]">
      <CustomCursor theme={currentTheme} />

      <IntroGate visible={introOpen} theme={currentTheme} onEnter={handleEnterIntro} />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:rounded-lg focus:bg-[var(--t-accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--t-on-accent)]"
      >
        Skip to main content
      </a>

      <div
        className={`flex min-h-screen flex-col transition-all duration-700 ease-out ${
          introOpen
            ? 'scale-[1.03] opacity-40 blur-[6px]'
            : 'scale-100 opacity-100 blur-0'
        }`}
      >
        <Navbar currentRoute={route} onNavigate={navigate} />

        <main id="main-content" className="flex-1">
          {route === 'home' && (
            <HomePage
              theme={currentTheme}
              onNavigate={navigate}
              onStartOrder={startOrder}
              onNotify={notify}
            />
          )}
          {route === 'services' && (
            <ServicesPage
              onNavigate={navigate}
              onSelectServiceModal={setSelectedService}
              onStartOrder={startOrder}
            />
          )}
          {route === 'work' && (
            <WorkPage
              onOpenSample={setSelectedSample}
              onStartOrder={startOrder}
            />
          )}
          {route === 'tools' && (
            <ToolsPage
              onNavigate={navigate}
              onStartOrder={startOrder}
              onNotify={notify}
            />
          )}
          {route === 'about' && <AboutPage onNavigate={navigate} onNotify={notify} />}
          {route === 'contact' && (
            <ContactPage
              initialServiceId={orderPref.serviceId}
              initialMode={orderPref.mode}
              onNotify={notify}
            />
          )}
        </main>

        <Footer
          currentRoute={route}
          onNavigate={navigate}
          onOpenSample={setSelectedSample}
          onReplayIntro={replayIntro}
        />
      </div>

      <ServiceModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onOrder={(serviceId) => startOrder(serviceId, 'human')}
      />

      <SampleModal
        sample={selectedSample}
        onClose={() => setSelectedSample(null)}
        onNotify={notify}
      />

      <Toast message={toast} onDismiss={() => setToast(null)} />

      <ThemeSwitcher
        currentTheme={currentTheme}
        autoCycle={autoCycle}
        cycleProgress={cycleProgress}
        onSelectTheme={handleSelectTheme}
        onToggleAutoCycle={handleToggleAutoCycle}
      />
    </div>
  );
}
