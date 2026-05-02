'use client';
import { useState, useEffect, useRef, useCallback } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import GitHubIcon from '@/components/ui/GitHubIcon';
import Image from 'next/image';

const MENU_ITEMS = [
  {
    label: 'Inicio',
    href: '/',
  },
  {
    label: 'Playground',
    href: '/playground',
  },
  {
    label: 'Lecciones',
    href: '/lecciones',
  },
  {
    label: 'Documentación',
    href: '/documentacion',
  },
  {
    label: 'GitHub',
    icon: <GitHubIcon />,
    targetBlank: true,
    href: 'https://github.com/nicvazquezdev/hispano-lang',
  },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const firstMenuItemRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isMenuOpen &&
        menuRef.current &&
        buttonRef.current &&
        !menuRef.current.contains(event.target as Node) &&
        !buttonRef.current.contains(event.target as Node)
      ) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isMenuOpen]);

  // Close on Escape key
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isMenuOpen) {
        setIsMenuOpen(false);
        buttonRef.current?.focus();
      }
    },
    [isMenuOpen]
  );

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  // Focus first menu item when menu opens
  useEffect(() => {
    if (isMenuOpen) {
      // Small delay for DOM update
      requestAnimationFrame(() => {
        firstMenuItemRef.current?.focus();
      });
    }
  }, [isMenuOpen]);

  // Helper function to check if a menu item is active
  const isActive = (href: string) => {
    if (href === '/') {
      return pathname === '/';
    }
    return pathname?.startsWith(href);
  };

  return (
    <header
      className={`fixed top-2 sm:top-5 left-1/2 transform -translate-x-1/2 w-[95%] sm:w-[90%] md:w-3/4 px-3 sm:px-4 z-50  backdrop-blur-lg rounded-xl sm:rounded-2xl transition-shadow duration-100 ${
        isScrolled
          ? 'border border-slate-700/50 shadow-[0_3px_20px_rgba(0,0,0,0.5)]'
          : ''
      }`}
    >
      <nav aria-label="Navegación principal">
        <div className="max-w-7xl mx-auto px-3 sm:px-6">
          <div className="flex justify-between items-center h-12 sm:h-16">
            <div className="flex items-center">
              <Link
                href="/"
                className="flex items-center"
                aria-label="Ir a la página principal de HispanoLang"
              >
                <Image
                  src="/hl-main-logo.png"
                  alt="HispanoLang - Lenguaje de Programación en Español"
                  width={200}
                  height={40}
                  className="h-8 sm:h-10 w-auto"
                  priority
                />
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-6">
              {MENU_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  target={item.targetBlank ? '_blank' : '_self'}
                  rel={item.targetBlank ? 'noopener noreferrer' : undefined}
                  aria-current={isActive(item.href) ? 'page' : undefined}
                  className={`font-medium transition-colors ${
                    isActive(item.href)
                      ? 'text-purple-400'
                      : 'text-slate-300 hover:text-purple-400'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {item.icon}
                    {item.label}
                  </div>
                </Link>
              ))}
            </div>

            {/* Mobile Hamburger Button */}
            <button
              ref={buttonRef}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-slate-300 p-1 relative w-6 h-6"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
            >
              <span className="sr-only">
                {isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              </span>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <span
                  className={`block w-5 h-0.5 bg-slate-300 transition-all duration-300 ${
                    isMenuOpen ? 'rotate-45 translate-y-0' : '-translate-y-1'
                  }`}
                ></span>
                <span
                  className={`block w-5 h-0.5 bg-slate-300 transition-all duration-300 ${
                    isMenuOpen ? 'opacity-0' : 'opacity-100'
                  }`}
                ></span>
                <span
                  className={`block w-5 h-0.5 bg-slate-300 transition-all duration-300 ${
                    isMenuOpen ? '-rotate-45 -translate-y-0.5' : 'translate-y-1'
                  }`}
                ></span>
              </div>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        id="mobile-menu"
        ref={menuRef}
        role="menu"
        aria-hidden={!isMenuOpen}
        className={`md:hidden absolute top-full left-0 right-0 mt-2 mx-3 bg-slate-900/95 backdrop-blur-lg border border-slate-700/50 rounded-xl shadow-xl transition-opacity duration-300 ${
          isMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        <nav aria-label="Menú móvil" className="flex flex-col">
          {MENU_ITEMS.map((item, index) => (
            <Link
              key={item.href}
              ref={index === 0 ? firstMenuItemRef : undefined}
              href={item.href}
              target={item.targetBlank ? '_blank' : '_self'}
              rel={item.targetBlank ? 'noopener noreferrer' : undefined}
              role="menuitem"
              tabIndex={isMenuOpen ? 0 : -1}
              aria-current={isActive(item.href) ? 'page' : undefined}
              onClick={() => setIsMenuOpen(false)}
              className={`px-6 py-4 font-medium transition-all border-b border-slate-800 ${
                isActive(item.href)
                  ? 'bg-gradient-to-r from-purple-900/50 to-pink-900/50 text-purple-300 border-l-4 border-purple-500'
                  : 'text-slate-300 hover:bg-slate-800/50'
              }`}
            >
              <div className="flex items-center gap-3">
                {isActive(item.href) && (
                  <span
                    className="w-2 h-2 rounded-full bg-purple-500 animate-pulse"
                    aria-hidden="true"
                  />
                )}
                {item.icon}
                {item.label}
              </div>
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
