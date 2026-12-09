import type { ReactNode } from 'react';

/**
 * V5 section opener: an index line (chapter number, section name, what the section holds),
 * then the headline, the body copy and one action. `stack` keeps it in a single column.
 */
export function ChapterHead({ id, n, name, meta, lines, body, cta, tone = 'light', stack }: {
  id?: string; n: string; name: string; meta: string; lines: [string, string]; body: string; cta?: ReactNode; tone?: 'light' | 'dark'; stack?: boolean;
}) {
  return (
    <div id={id} className={`ch ch--${tone}${stack ? ' ch--stack' : ''} v5-only`}>
      <div data-rv="1" className="ch__idx">
        <span className="ch__no">{n}</span>
        <span className="ch__name">{name}</span>
        <span className="ch__rule" aria-hidden="true" />
        <span className="ch__meta">{meta}</span>
      </div>
      <div className="ch__grid">
        <h2 data-lines="1" className="ch__title">
          <span className="ln"><span data-ln="1">{lines[0]}</span></span>
          <span className="ln"><span data-ln="1" className="ch__em">{lines[1]}</span></span>
        </h2>
        <div className="ch__side">
          <p data-rv="1" className="ch__p">{body}</p>
          {cta && <span data-rv="1" className="ch__cta">{cta}</span>}
        </div>
      </div>
    </div>
  );
}
