import type { ReactNode } from 'react';

/**
 * V5 section opener. Reading order: the section's name, large (what this section is);
 * the copy's headline as a subheading; then the body copy and one action. A thin index
 * line above carries the chapter number and what the section holds.
 * `stack` keeps it in a single column.
 */
export function ChapterHead({ id, n, name, meta, lines, body, cta, tone = 'light', stack }: {
  id?: string; n: string; name: string; meta: string; lines: [string, string]; body: string; cta?: ReactNode; tone?: 'light' | 'dark'; stack?: boolean;
}) {
  return (
    <div id={id} className={`ch ch--${tone}${stack ? ' ch--stack' : ''} v5-only`}>
      <div data-rv="1" className="ch__idx">
        <span className="ch__no">{n}</span>
        <span className="ch__rule" aria-hidden="true" />
        <span className="ch__meta">{meta}</span>
      </div>
      <div className="ch__grid">
        <div data-lines="1" className="ch__titles">
          <h2 className="ch__name"><span className="ln ln--loose"><span data-ln="1">{name}</span></span></h2>
          <p className="ch__sub"><span className="ln ln--loose"><span data-ln="1">{lines[0]} <span className="ch__em">{lines[1]}</span></span></span></p>
        </div>
        <div className="ch__side">
          <p data-rv="1" className="ch__p">{body}</p>
          {cta && <span data-rv="1" className="ch__cta">{cta}</span>}
        </div>
      </div>
    </div>
  );
}
