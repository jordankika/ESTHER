import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { UIStrings } from '../i18n/translations';

interface HeaderProps {
  t: UIStrings;
  cartCount: number;
  onOpenCart: () => void;
}

export function Header({ t, cartCount, onOpenCart }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { href: '#catalog', label: t.nav.catalog },
    { href: '#library', label: t.nav.library },
    { href: '#studio', label: t.nav.studio },
    { href: '#imprint', label: t.nav.imprint },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-4 py-3 sm:gap-8 sm:px-8 sm:py-3.5 lg:px-16">
        <div className="flex min-w-0 items-center gap-2">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded border border-[var(--border-hairline)] text-[var(--text-primary)] transition-colors hover:border-[#f39c12] md:hidden cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <a
            href="#top"
            onClick={() => setMobileMenuOpen(false)}
            className="min-w-0 truncate font-serif text-base font-semibold tracking-tight text-[var(--text-primary)] sm:text-xl whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-amber)] rounded-sm"
          >
            {t.brandName}
          </a>
        </div>

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[var(--text-secondary)]">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[var(--accent-amber-bright)] hover:underline underline-offset-4"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded bg-[#f39c12] px-3 py-2 text-xs font-semibold text-[#121316] whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-[#ffbe70] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffbe70] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-canvas)] sm:gap-2 sm:px-4 sm:text-sm cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t.bagButton}</span>
            <span className="font-mono text-xs tabular-nums">({cartCount})</span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Navegación móvil"
          className="border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-2 md:hidden"
        >
          <div className="flex flex-col divide-y divide-[var(--border-hairline)]">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center text-sm font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent-amber-bright)]"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
