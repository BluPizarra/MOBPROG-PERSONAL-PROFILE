import { useContext, useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ThemeContext } from '../context/themeContextValue';
import { PROFILE } from '../data/profile';
import navStyles from './SidebarNav.module.css';

const NAV_GROUPS = [
  {
    groupLabel: 'Profile',
    items: [
      { id: 'hero', label: 'Overview', route: '/' },
      { id: 'stack', label: 'Stack', route: '/' },
      { id: 'skills', label: 'Skills', route: '/' },
    ],
  },
  {
    groupLabel: 'Work & Proof',
    items: [
      { id: 'projects', label: 'Projects', route: '/' },
      { id: 'research', label: 'Research', route: '/' },
      { id: 'certifications', label: 'Certifications', route: '/' },
      { id: 'gear', label: 'Gear', route: '/' },
      { id: 'gallery', label: 'Gallery', route: '/' },
    ],
  },
  {
    groupLabel: 'Connect',
    items: [
      { id: 'guestbook', label: 'Guestbook', route: '/' },
      { id: 'contact', label: 'Contact', route: '/' },
      { id: 'resources', label: 'Credits', route: '/' },
    ],
  },
];

const SunIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
  </svg>
);

const MoonIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
  </svg>
);

const MenuIcon = ({ open }) => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {open ? (
      <path d="M18 6 6 18M6 6l12 12" />
    ) : (
      <path d="M4 7h16M4 12h16M4 17h16" />
    )}
  </svg>
);

const SidebarNav = ({ activeSection, onNavigateSection }) => {
  const { state, dispatch } = useContext(ThemeContext);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const menuTriggerRef = useRef(null);
  const closeDrawerButtonRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  const avatarSrc = `${import.meta.env.BASE_URL}profile-portrait.jpg`;
  const themeText = state.darkMode ? 'Dark Mode' : 'Light Mode';
  const themeActionLabel = state.darkMode
    ? 'Switch to light mode'
    : 'Switch to dark mode';

  useEffect(() => {
    if (!drawerOpen) return undefined;

    const frame = window.requestAnimationFrame(() => {
      closeDrawerButtonRef.current?.focus();
    });

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
        menuTriggerRef.current?.focus();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.cancelAnimationFrame(frame);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [drawerOpen]);

  const handleNavClick = (event, item) => {
    event.preventDefault();
    setDrawerOpen(false);

    if (location.pathname !== '/') {
      navigate('/');
      window.setTimeout(() => {
        onNavigateSection(item.id);
      }, 60);
      return;
    }

    onNavigateSection(item.id);
  };

  const renderGroups = () => (
    <div className="flex-1 space-y-5 overflow-y-auto px-3.5 py-4">
      {NAV_GROUPS.map((group) => (
        <div key={group.groupLabel} className="space-y-1">
          <p className="px-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--rail-muted)]">
            {group.groupLabel}
          </p>
          <ul className="space-y-1">
            {group.items.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={(event) => handleNavClick(event, item)}
                    className={`${navStyles.navLink} ${
                      isActive ? navStyles.navLinkActive : ''
                    }`}
                  >
                    <span>{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Side Navigation */}
      <aside className={navStyles.desktopRail} aria-label="Sidebar navigation">
        <div className="border-b border-[var(--rail-border)] px-4 py-4">
          <a
            href="#hero"
            onClick={(event) => handleNavClick(event, { id: 'hero' })}
            className={navStyles.brandButton}
          >
            <img
              src={avatarSrc}
              alt="Portrait of Bludylan Cyrus Pizarra"
              width="36"
              height="36"
              className={navStyles.brandAvatar}
            />
            <span className="min-w-0 leading-tight">
              <span className="block truncate text-sm font-bold text-[#ecf0f1]">
                {PROFILE.displayName}
              </span>
              <span className="block font-mono text-[11px] font-medium text-[#bdc3c7]">
                {PROFILE.handle} · APC
              </span>
            </span>
          </a>
        </div>

        <nav className="flex min-h-0 flex-1 flex-col" aria-label="Primary sections">
          {renderGroups()}

          <div className="border-t border-[var(--rail-border)] p-3.5">
            <button
              type="button"
              role="switch"
              aria-checked={state.darkMode}
              aria-label={themeActionLabel}
              onClick={() => dispatch({ type: 'TOGGLE_THEME' })}
              className={navStyles.themeSwitch}
            >
              <span className="inline-flex items-center gap-2">
                {state.darkMode ? <MoonIcon /> : <SunIcon />}
                <span>{themeText}</span>
              </span>
              <span className="font-mono text-xs text-[var(--rail-muted)]">
                {state.darkMode ? 'ON' : 'OFF'}
              </span>
            </button>
          </div>
        </nav>
      </aside>

      {/* Mobile & Tablet Compact Top Bar */}
      <header className={navStyles.mobileBar}>
        <a
          href="#hero"
          onClick={(event) => handleNavClick(event, { id: 'hero' })}
          className={navStyles.brandButton}
        >
          <img
            src={avatarSrc}
            alt="Portrait of Bludylan Cyrus Pizarra"
            width="36"
            height="36"
            className={navStyles.brandAvatar}
          />
          <span className="truncate text-sm font-bold text-[#ecf0f1]">
            {PROFILE.displayName}
          </span>
        </a>

        <div className="flex items-center gap-2">
          <button
            type="button"
            role="switch"
            aria-checked={state.darkMode}
            aria-label={themeActionLabel}
            onClick={() => dispatch({ type: 'TOGGLE_THEME' })}
            className={navStyles.compactSwitch}
          >
            {state.darkMode ? <MoonIcon /> : <SunIcon />}
          </button>

          <button
            ref={menuTriggerRef}
            type="button"
            aria-expanded={drawerOpen}
            aria-controls="mobile-side-drawer"
            aria-label="Open navigation menu"
            onClick={() => setDrawerOpen(true)}
            className={navStyles.menuTrigger}
          >
            <MenuIcon open={false} />
            <span>Menu</span>
          </button>
        </div>
      </header>

      {/* Mobile Drawer Sheet */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-[90] flex bg-[#16202a]/70 lg:hidden"
          role="presentation"
          onClick={() => {
            setDrawerOpen(false);
            menuTriggerRef.current?.focus();
          }}
        >
          <nav
            id="mobile-side-drawer"
            aria-label="Mobile navigation drawer"
            className="flex h-full w-72 max-w-[85vw] flex-col border-r border-[var(--rail-border)] bg-[var(--rail-bg)] text-[var(--rail-text)] shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[var(--rail-border)] px-4 py-3.5">
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-[#ecf0f1]">
                  {PROFILE.displayName}
                </p>
                <p className="font-mono text-xs text-[#bdc3c7]">
                  {PROFILE.role}
                </p>
              </div>
              <button
                ref={closeDrawerButtonRef}
                type="button"
                aria-label="Close navigation menu"
                onClick={() => {
                  setDrawerOpen(false);
                  menuTriggerRef.current?.focus();
                }}
                className={navStyles.compactSwitch}
              >
                <MenuIcon open />
              </button>
            </div>

            {renderGroups()}

            <div className="border-t border-[var(--rail-border)] p-3.5">
              <button
                type="button"
                role="switch"
                aria-checked={state.darkMode}
                aria-label={themeActionLabel}
                onClick={() => dispatch({ type: 'TOGGLE_THEME' })}
                className={navStyles.themeSwitch}
              >
                <span className="inline-flex items-center gap-2">
                  {state.darkMode ? <MoonIcon /> : <SunIcon />}
                  <span>{themeText}</span>
                </span>
                <span className="font-mono text-xs text-[var(--rail-muted)]">
                  {state.darkMode ? 'ON' : 'OFF'}
                </span>
              </button>
            </div>
          </nav>
        </div>
      )}
    </>
  );
};

export default SidebarNav;
