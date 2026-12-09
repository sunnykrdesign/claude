'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { LandingMotion, type HeaderState } from '@/lib/landingMotion';
import { ABROAD_POSTS, CHAPTERS, NAV, POST_COUNT } from '@/lib/landing';
import { Hero, Manifesto } from './Hero';
import { Convocation } from './Convocation';
import { StudyAbroad } from './StudyAbroad';
import { Immersion } from './Immersion';
import { Close, Words } from './Words';
import { Copy } from '@/components/Copy';

export function Landing() {
  const [hdr, setHdr] = useState<HeaderState>({ solid: false, hide: false, sec: '' });
  const [sa, setSa] = useState(0);
  const saRef = useRef(0);
  const motion = useRef<LandingMotion | null>(null);

  const saGo = useCallback((i: number) => {
    const n = ABROAD_POSTS.length;
    saRef.current = ((i % n) + n) % n;
    motion.current?.resetSaTimer();
    setSa(saRef.current);
  }, []);

  useEffect(() => {
    const m = new LandingMotion({
      onHeader: setHdr,
      getSa: () => saRef.current,
      saGo,
      saCount: ABROAD_POSTS.length,
      // No loading screen when arriving on a #hash, or inside the phone preview.
      skipPreload: location.hash.length > 1 || 'embed' in document.documentElement.dataset,
    });
    motion.current = m;
    m.start();
    return () => m.stop();
  }, [saGo]);

  const goTo = (id: string) => (e: React.MouseEvent) => {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    scrollTo({ top: el.getBoundingClientRect().top + scrollY, behavior: smooth ? 'smooth' : 'auto' });
    history.replaceState(null, '', '#' + id);
  };

  return (
    <div id="root" className="root">
      <div id="pre" className="pre" aria-hidden="true">
        <div className="pre__top">
          <span className="logo">upGrad</span>
          <span className="pre__tag">In their own words</span>
        </div>
        <div className="pre__bottom">
          <div className="pre__row">
            <span id="pre-pct" className="pre__pct">000</span>
            <span className="pre__note">Collecting {POST_COUNT.toLocaleString('en-IN')} posts written by upGrad learners on their own LinkedIn.</span>
          </div>
          <div className="pre__track"><div id="pre-bar" className="pre__bar" /></div>
        </div>
      </div>

      <div className="grain" aria-hidden="true" />

      <header className={`hdr${hdr.solid ? ' hdr--solid' : ''}${hdr.hide ? ' hdr--hidden' : ''}`}>
        <a href="#p5-hero" className="logo" onClick={e => { e.preventDefault(); scrollTo({ top: 0, behavior: 'smooth' }); }}>upGrad</a>
        <nav className="hdr__nav" aria-label="Sections">
          {NAV.map(([id, label]) => (
            <a key={id} href={'#' + id} className="hdr__link" aria-current={hdr.sec === id ? 'true' : undefined} onClick={goTo(id)}>{label}</a>
          ))}
        </nav>
        <a href="#" className="hdr__cta">Explore programmes</a>
        {/* V5, phones and tablets: the section links move into a full-screen index. */}
        <button type="button" className="hdr__menu v5-only" popoverTarget="p5-index" aria-label="Open the page index"><span aria-hidden="true" /></button>
        <span id="hdr-prog" className="hdr__prog" />
      </header>

      <div id="p5-index" popover="auto" className="idx" aria-label="Page index">
        <div className="idx__top">
          <span className="logo">upGrad</span>
          <button type="button" className="idx__close" popoverTarget="p5-index" popoverTargetAction="hide">Close</button>
        </div>
        <nav className="idx__list" aria-label="Sections">
          {CHAPTERS.map(([id, label], i) => (
            <a key={id} href={'#' + id} className="idx__row" onClick={e => { document.getElementById('p5-index')?.hidePopover(); goTo(id)(e); }}>
              <span className="idx__no">{'0' + (i + 1)}</span>
              <span className="idx__name">{label}</span>
              <span className="idx__arr" aria-hidden="true">→</span>
            </a>
          ))}
        </nav>
        <a href="#" className="pill idx__cta">Explore programmes<span className="arr arr--x">→</span></a>
      </div>

      <main>
        <Hero onRead={goTo('p5-man')} />
        <Manifesto />
        <Convocation />
        <StudyAbroad active={sa} go={saGo} onPause={p => motion.current?.setSaPaused(p)} />
        <Immersion goStep={i => motion.current?.goStep(i)} />
        <Words />
        <Close />
      </main>

      <footer className="foot5 v5-only">
        <div className="foot5__top">
          <p>Explore posts shared by upGrad learners. Each post links to the original on its author’s profile.</p>
          <nav className="foot5__nav" aria-label="Sections">
            {CHAPTERS.map(([id, label], i) => (
              <a key={id} href={'#' + id} onClick={goTo(id)}><span>{'0' + (i + 1)}</span>{label}</a>
            ))}
          </nav>
        </div>
        <span className="foot5__mark" aria-hidden="true">upGrad</span>
      </footer>
      <footer className="foot pre-v5">
        <span className="logo">upGrad</span>
        <p><Copy old="Every post on this page links to the live original on its author’s profile. We didn’t edit a word." v4="Explore posts shared by upGrad learners. Each post links to the original on its author’s profile." /></p>
      </footer>
    </div>
  );
}
