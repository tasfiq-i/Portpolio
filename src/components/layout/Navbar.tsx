import { ArrowUpRight, Menu } from 'lucide-react';
import { m } from 'motion/react';
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { NAVIGATION_ITEMS } from '../../data/navigation';
import { PROFILE } from '../../data/profile';
import { Container } from '../common/Container';
import { MobileMenu } from './MobileMenu';
import { ThemeToggle } from './ThemeToggle';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const brandName = PROFILE.isPlaceholder ? 'Portfolio' : PROFILE.name;

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[var(--bg)]/85 backdrop-blur-md">
        <Container>
          <div className="flex h-16 items-center justify-between gap-4">
            <Link
              to="/"
              aria-label={`${brandName} — Home`}
              className="group inline-flex min-h-11 shrink-0 items-center gap-2.5 text-[var(--ink)] transition-opacity duration-200 hover:opacity-85"
            >
              <img
                src="/images/favicon.png.ico"
                alt=""
                aria-hidden="true"
                className="h-7 w-7 shrink-0 rounded-[var(--r-sm)] object-contain"
              />
              <span className="font-display text-sm font-bold tracking-[-0.01em] whitespace-nowrap sm:text-base">
                {brandName}
              </span>
            </Link>

            <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
              {NAVIGATION_ITEMS.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    `relative rounded-[var(--r-sm)] px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
                      isActive
                        ? 'text-[var(--ink)]'
                        : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <m.span
                          layoutId="nav-pill"
                          aria-hidden="true"
                          className="absolute inset-0 -z-10 rounded-[var(--r-sm)] border border-[var(--line-strong)] bg-[var(--surface-2)]"
                          transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        />
                      )}
                      {item.label}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <ThemeToggle />

              <Link
                to="/contact"
                className="nudge hidden h-10 shrink-0 items-center gap-1.5 rounded-[var(--r-sm)] bg-[var(--ink)] px-4 font-display text-xs font-semibold whitespace-nowrap text-[var(--bg)] transition-[transform,background-color,color] duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent)] hover:text-white lg:inline-flex"
              >
                <span>Let&apos;s talk</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>

              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
                aria-controls="mobile-navigation"
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[var(--r-sm)] border border-[var(--line-strong)] bg-[var(--surface)] text-[var(--ink-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--ink)] md:hidden"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </Container>
      </header>

      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
