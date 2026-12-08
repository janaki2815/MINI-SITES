import React, { useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/profile';
import { SKILL_GROUPS, CERTIFICATIONS, EDUCATION_LINES } from '../data/resume';
import { SiteHeader, SiteFooter } from '../components/site/SiteShell';
import { ArrowUpRight } from '../components/site/icons';
import { Kicker, Sticker, RedArrow } from './ui/primitives';
import { CharacterIllustration } from '../character/CharacterIllustration';

/* ------------------------------------------------------------------
   About page
   Character-led, compact skills, three certifications, contact form.
   Content comes from the verified résumé text (cv-boya-janaki-ramu.pdf).
   ------------------------------------------------------------------ */

export function AboutPage() {
  const charWrapRef = useRef<HTMLDivElement | null>(null);
  const [entered, setEntered] = useState(false);
  const [hovered, setHovered] = useState(false);

  /* Entrance: one welcoming wave. */
  useEffect(() => {
    const t = window.setTimeout(() => setEntered(true), 120);
    return () => window.clearTimeout(t);
  }, []);

  /* Cursor tracking for the About character (eyes follow pointer). */
  useEffect(() => {
    const wrap = charWrapRef.current;
    if (!wrap) return;
    let raf = 0;
    let px = 0.5;
    let py = 0.5;
    const flush = () => {
      raf = 0;
      const gx = Math.max(-1, Math.min(1, (px - 0.5) * 2)) * 6;
      const gy = Math.max(-1, Math.min(1, (py - 0.5) * 2)) * 4;
      wrap.style.setProperty('--gaze-x', `${gx.toFixed(2)}px`);
      wrap.style.setProperty('--gaze-y', `${gy.toFixed(2)}px`);
    };
    const onMove = (e: PointerEvent) => {
      const rect = wrap.getBoundingClientRect();
      px = (e.clientX - rect.left) / rect.width;
      py = (e.clientY - rect.top) / rect.height;
      if (!raf) raf = window.requestAnimationFrame(flush);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="about">
      <a href="#main" className="page__skip">
        Skip to content
      </a>

      <SiteHeader expression="happy" />

      <main id="main" className="about__main" tabIndex={-1}>
        {/* Masthead */}
        <header className="about__masthead">
          <div className="about__masthead-row">
            <Kicker>About</Kicker>
            <span className="about__since">B.Tech CSE (Data Science) · 2026</span>
          </div>

          <div className="about__title-row">
            <h1 className="about__wordmark">
              JAX<span aria-hidden="true">*</span>
            </h1>
            <div className="about__id">
              <p className="about__name">Boya Janaki Ramu</p>
              <p className="about__role">Developer — full-stack, data and AI</p>
            </div>
          </div>

          <p className="about__lede">
            I build things people can actually use, with a bit of character and a fair bit of craft. Most of
            my work sits between the front of an app and the data or models behind it.
          </p>

          <div className="about__meta">
            <span>Kurnool, Andhra Pradesh, India</span>
            <span>B.Tech CSE (Data Science), RGMCET — graduated May 2026 · CGPA 8.0/10</span>
            <span>Currently focusing on Java full-stack development</span>
          </div>
        </header>

        {/* Intro + character */}
        <section className="about__intro" aria-label="Introduction">
          <div className="about__intro-copy">
            <h2 className="about__h2">A bit about me</h2>
            <p className="about__p">
              I’m <strong>Boya Janaki Ramu</strong>, and JAX is the handle I use for my work. I’m a
              B.Tech Computer Science and Engineering (Data Science) graduate from RGMCET — graduated in
              May 2026 with a CGPA of 8.0/10.
            </p>
            <p className="about__p">
              I’m currently focusing on Java full-stack development. I like interfaces that give honest
              feedback and stay out of the way. When I’m not coding, I’m usually sketching interface ideas
              or poking at a model to see what it actually does.
            </p>

            <div className="about__edu">
              <h3 className="about__h3">Education</h3>
              <ol className="about__edu-list">
                {EDUCATION_LINES.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ol>
            </div>

            <div className="about__links">
              <a
                className="btn btn--red"
                href="https://github.com/janaki2815"
                target="_blank"
                rel="noreferrer noopener"
              >
                GitHub <ArrowUpRight size={15} />
              </a>
              <a
                className="btn btn--ghost"
                href="https://www.linkedin.com/in/boya-janakiramu-132514280/"
                target="_blank"
                rel="noreferrer noopener"
              >
                LinkedIn
              </a>
              <a className="btn btn--ghost" href={`mailto:${PROFILE.email}`}>
                Email
              </a>
            </div>
          </div>

          <div
            className="about__character"
            ref={charWrapRef}
            onPointerEnter={() => setHovered(true)}
            onPointerLeave={() => setHovered(false)}
          >
            <div className="about__char-accent" aria-hidden="true" />
            <div className={`about__char${hovered ? ' is-hovered' : ''}${entered ? ' is-entered' : ''}`}>
              <CharacterIllustration
                expression={hovered ? 'excited' : 'happy'}
                pose="wave"
              />
            </div>
            <Sticker className="about__char-sticker" rotate={-4}>
              <span>HI</span>
              <span>again.</span>
            </Sticker>
          </div>
        </section>

        {/* Skills */}
        <section className="about__skills" aria-labelledby="skills-title">
          <div className="about__section-head">
            <h2 id="skills-title" className="about__h2">
              Skills
            </h2>
            <p className="about__section-note">
              What I actually use. Listed as I’d describe them in a conversation, not a score.
            </p>
          </div>

          <div className="about__skill-grid">
            {SKILL_GROUPS.map((s) => (
              <div key={s.group} className="about__skill-group">
                <h3 className="about__skill-title">{s.group}</h3>
                <ul className="about__skill-list">
                  {s.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Certifications */}
        <section className="about__certs" aria-labelledby="certs-title">
          <div className="about__section-head">
            <h2 id="certs-title" className="about__h2">
              Certifications
            </h2>
            <p className="about__section-note">Three, all completed.</p>
          </div>

          <ul className="about__cert-grid">
            {CERTIFICATIONS.map((c) => (
              <li key={c.id} className="about__cert">
                <span className="about__cert-name">{c.name}</span>
                <span className="about__cert-issuer">{c.issuer}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Contact */}
        <section className="about__contact" id="contact" aria-labelledby="contact-title">
          <div className="about__contact-copy">
            <Kicker>Say hello</Kicker>
            <h2 id="contact-title" className="about__h2">
              Got a project in mind?
            </h2>
            <p className="about__p">
              Tell me what you’re building. I read every message and usually reply within a few days.
            </p>
            <div className="about__contact-links">
              <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
              <a href="https://github.com/janaki2815" target="_blank" rel="noreferrer noopener">
                github.com/janaki2815
              </a>
            </div>
          </div>

          <form
            className="about__form"
            onSubmit={(e) => {
              e.preventDefault();
              const data = new FormData(e.currentTarget);
              const name = String(data.get('name') ?? '');
              const message = String(data.get('message') ?? '');
              const subject = encodeURIComponent(`Hi ${name} — JAX portfolio`);
              const body = encodeURIComponent(message);
              // Opens the user's mail app with a draft. Nothing is sent by this page.
              window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
            }}
          >
            <label htmlFor="name">Your name</label>
            <input id="name" name="name" type="text" autoComplete="name" required />

            <label htmlFor="email">Your email</label>
            <input id="email" name="email" type="email" autoComplete="email" required />

            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows={4} placeholder="What are you working on?" required />

            <div className="about__form-foot">
              <button type="submit" className="btn btn--red">
                Open email draft <RedArrow size={16} />
              </button>
              <p className="about__form-note">
                Opens your mail app with the message drafted. Nothing is sent until you press send there.
              </p>
            </div>
          </form>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
