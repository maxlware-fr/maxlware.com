import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  Cross,
  Folder,
  Home,
  Menu,
  Moon,
  Paper,
  Pen,
  Pie,
  Play,
  Sun,
  Wifi,
} from '@getpapillon/papicons';
import { site } from '../data/site.js';
import { copyText } from '../utils/clipboard.js';
import { useToast } from './Toast.jsx';

const navItems = [
  { to: '/', label: 'Accueil', end: true, Icon: Home },
  { to: '/projects', label: 'Projets', Icon: Folder },
  { to: '/freelance', label: 'Freelance', Icon: Pen },
  { to: '/status', label: 'Statuts', Icon: Wifi },
  { to: '/stats', label: 'Statistiques', Icon: Pie },
  { to: '/playground', label: 'Playground', Icon: Play },
  { to: '/legal', label: 'Légal', Icon: Paper },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState(() =>
    document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light',
  );
  const location = useLocation();
  const buttonRef = useRef(null);
  const dialogRef = useRef(null);
  const navRef = useRef(null);
  const [navOverflow, setNavOverflow] = useState({ left: false, right: false });
  const showToast = useToast();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'dark' ? '#121212' : '#F6F5F2');
    try {
      window.localStorage.setItem('maxlware-theme', theme);
    } catch {
      /* storage can be blocked, the theme still applies */
    }
  }, [theme]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    if (open) {
      if (!dialog.open) dialog.showModal();
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = previousOverflow;
      };
    }

    if (dialog.open) {
      dialog.close();
      buttonRef.current?.focus();
    }
    return undefined;
  }, [open]);

  const updateNavOverflow = useCallback(() => {
    const nav = navRef.current;
    if (!nav) return;
    const maxScroll = nav.scrollWidth - nav.clientWidth;
    const left = nav.scrollLeft > 2;
    const right = maxScroll - nav.scrollLeft > 2;
    setNavOverflow((current) => (current.left === left && current.right === right ? current : { left, right }));
  }, []);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return undefined;

    updateNavOverflow();
    nav.addEventListener('scroll', updateNavOverflow, { passive: true });
    const observer = new ResizeObserver(updateNavOverflow);
    observer.observe(nav);
    window.addEventListener('resize', updateNavOverflow);

    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) updateNavOverflow();
    });

    return () => {
      cancelled = true;
      nav.removeEventListener('scroll', updateNavOverflow);
      observer.disconnect();
      window.removeEventListener('resize', updateNavOverflow);
    };
  }, [updateNavOverflow]);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const active = nav.querySelector('.nav__link.is-active');
    if (!active) return;

    const navRect = nav.getBoundingClientRect();
    const activeRect = active.getBoundingClientRect();
    const maxScroll = Math.max(nav.scrollWidth - nav.clientWidth, 0);
    const target = nav.scrollLeft + (activeRect.left - navRect.left) - (navRect.width - activeRect.width) / 2;
    const clamped = Math.min(Math.max(target, 0), maxScroll);
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    nav.scrollTo({ left: clamped, behavior: reduceMotion ? 'auto' : 'smooth' });
  }, [location.pathname]);

  const scrollNav = (direction) => {
    const nav = navRef.current;
    if (!nav) return;
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    nav.scrollBy({
      left: direction * Math.max(160, nav.clientWidth * 0.6),
      behavior: reduceMotion ? 'auto' : 'smooth',
    });
  };

  const closeMenu = () => {
    setOpen(false);
  };

  const toggleTheme = () => {
    setTheme((value) => (value === 'dark' ? 'light' : 'dark'));
  };

  const copySiteUrl = async () => {
    const ok = await copyText(site.url);
    showToast(
      ok ? `Lien copié : ${site.url}` : `Copie impossible. L’adresse est ${site.url}.`,
      ok ? 'success' : 'error',
    );
  };

  const themeLabel = theme === 'dark' ? 'Passer en mode clair' : 'Passer en mode sombre';
  const ThemeIcon = theme === 'dark' ? Sun : Moon;

  return (
    <>
      <header className="site-header">
        <div className="container site-header__inner">
          <div className="brand">
            <button
              type="button"
              className="brand__copy"
              aria-label="Copier l’adresse du site"
              title="Copier le lien du site"
              onClick={copySiteUrl}
            >
              <img className="brand__logo" src="/images/logo-maxlware.png" alt="" width="25" height="32" />
            </button>
            <span className="brand__rule" aria-hidden="true" />
            <Link className="brand__home" to="/" aria-label="Maxlware, retour à l’accueil">
              <img
                className="brand__wordmark"
                src="/images/wordmark-maxlware.png"
                alt="Maxlware"
                width="201"
                height="19"
              />
            </Link>
          </div>

          <div className="site-header__tools">
            <div
              className={`nav-scroller${navOverflow.left ? ' has-left' : ''}${navOverflow.right ? ' has-right' : ''}`}
            >
              {navOverflow.left && (
                <button
                  type="button"
                  className="nav-arrow nav-arrow--left"
                  aria-label="Faire défiler le menu vers la gauche"
                  title="Liens précédents"
                  onClick={() => scrollNav(-1)}
                >
                  <ChevronLeft size={18} aria-hidden="true" />
                </button>
              )}
              <nav ref={navRef} className="nav" aria-label="Navigation principale">
                {navItems.map(({ to, label, end, Icon }) => (
                  <NavLink
                    key={to}
                    to={to}
                    end={end}
                    className={({ isActive }) => `nav__link${isActive ? ' is-active' : ''}`}
                  >
                    <Icon size={16} aria-hidden="true" />
                    <span>{label}</span>
                  </NavLink>
                ))}
              </nav>
              {navOverflow.right && (
                <button
                  type="button"
                  className="nav-arrow nav-arrow--right"
                  aria-label="Faire défiler le menu vers la droite"
                  title="Liens suivants"
                  onClick={() => scrollNav(1)}
                >
                  <ChevronRight size={18} aria-hidden="true" />
                </button>
              )}
            </div>

            <button type="button" className="theme-toggle" aria-label={themeLabel} title={themeLabel} onClick={toggleTheme}>
              <ThemeIcon size={18} />
            </button>

            <button
              ref={buttonRef}
              type="button"
              className="menu-button"
              aria-expanded={open}
              aria-controls="menu-principal"
              aria-label="Ouvrir le menu"
              onClick={() => setOpen(true)}
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </header>

      <dialog
        ref={dialogRef}
        id="menu-principal"
        className="menu"
        aria-label="Menu principal"
        onCancel={(event) => {
          event.preventDefault();
          closeMenu();
        }}
        onClose={() => setOpen(false)}
      >
        <div className="menu__top">
          <img className="menu__wordmark" src="/images/wordmark-maxlware.png" alt="Maxlware" width="201" height="19" />
          <div className="menu__actions">
            <button type="button" className="theme-toggle" aria-label={themeLabel} title={themeLabel} onClick={toggleTheme}>
              <ThemeIcon size={18} />
            </button>
            <button type="button" className="menu__close" aria-label="Fermer le menu" onClick={closeMenu}>
              <Cross size={22} />
            </button>
          </div>
        </div>
        <nav className="menu__nav" aria-label="Navigation mobile">
          {navItems.map(({ to, label, end, Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) => `menu__link${isActive ? ' is-active' : ''}`}
              onClick={closeMenu}
            >
              <span className="menu__linkInner">
                <Icon size={22} aria-hidden="true" />
                <span>{label}</span>
              </span>
            </NavLink>
          ))}
        </nav>
      </dialog>
    </>
  );
}
