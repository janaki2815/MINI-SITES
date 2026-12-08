import React, { useState } from 'react';
import { ROUTE, useRoute } from '../../lib/router';
import type { CharacterExpression } from '../../character/CharacterIllustration';
import { GitHubIcon, LinkedInIcon, InstagramIcon, MenuIcon, CloseIcon } from './icons';

export const SITE_LINKS = [
  { label: 'Home', href: ROUTE.HOME },
  { label: 'Work', href: ROUTE.WORK },
  { label: 'About', href: ROUTE.ABOUT },
] as const;

interface SiteHeaderProps {
  expression: CharacterExpression;
}

export function SiteHeader({ expression }: SiteHeaderProps) {
  const route = useRoute();
  const [menuOpen, setMenuOpen] = useState(false);

  const go = (hash: string) => {
    window.location.hash = hash;
    setMenuOpen(false);
  };

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a
          href={ROUTE.HOME}
          className="site-header__brand"
          aria-label="JAX — home"
          onClick={(e) => {
            e.preventDefault();
            go(ROUTE.HOME);
          }}
        >
          <span className="site-header__star" aria-hidden="true">
            JAX
          </span>
          <span className="site-header__asterisk" aria-hidden="true">
            *
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="site-header__nav" aria-label="Primary">
          {SITE_LINKS.map((link) => {
            const active = link.href === route.href;
            return (
              <a
                key={link.label}
                href={link.href}
                className={`nav-sticker${active ? ' is-active' : ''}`}
                aria-current={active ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  go(link.href);
                }}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="site-header__right">
          <button
            type="button"
            className="icon-btn site-header__menu-btn"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {/* Mobile menu panel */}
      {menuOpen && (
        <nav className="site-header__mobile" aria-label="Mobile">
          {SITE_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="site-header__mobile-link"
              onClick={(e) => {
                e.preventDefault();
                go(link.href);
              }}
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}

    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__socials">
          <a className="social-btn" href="https://github.com/janaki2815" target="_blank" rel="noreferrer noopener">
            <GitHubIcon />
            GitHub
          </a>
          <a
            className="social-btn"
            href="https://www.linkedin.com/in/boya-janakiramu-132514280/"
            target="_blank"
            rel="noreferrer noopener"
          >
            <LinkedInIcon />
            LinkedIn
          </a>
          <a
            className="social-btn"
            href="https://www.instagram.com/jay__._28/"
            target="_blank"
            rel="noreferrer noopener"
          >
            <InstagramIcon />
            Instagram
          </a>
        </div>
        <p className="site-footer__meta">JAX* · Boya Janaki Ramu · B.Tech CSE (Data Science), 2026</p>
      </div>
    </footer>
  );
}
