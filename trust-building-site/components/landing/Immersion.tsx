import Link from 'next/link';
import { ChapterHead } from '@/components/ChapterHead';
import { Copy } from '@/components/Copy';
import { PostTile } from '@/components/PostCard';
import { IMMERSIONS, immersionHref } from '@/lib/immersions';
import { IMM_CARDS, IMM_STEPS } from '@/lib/landing';

const cityName = (slug: string) => IMMERSIONS.find(u => u.slug === slug)?.city ?? slug;

export function Immersion({ goStep }: { goStep: (i: number) => void }) {
  const n = IMM_STEPS.length;
  return (
    <section id="p5-imm" className="imm" aria-labelledby="imm-h">
      <div id="im-stage" className="imm__stage" data-n={n}>
        <div className="imm__sticky">
          <img id="im-bg" className="imm__bg" src="/assets/cafe.webp" alt="" />
          <div className="imm__shade" />
          <Link href="/immersion/" className="viewall viewall--dark imm__all"><Copy old="View all" v4="Explore immersion experiences" /> →</Link>
          <div className="imm__grid">
            <div className="imm__left">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
                <ChapterHead
                  stack tone="dark" n="03" name="Immersion"
                  meta={`From the Ground Up · ${IMMERSIONS.length} cities`}
                  lines={['There’s a lot to look forward to', 'between classes.']}
                  body="You could meet someone working in a field you want to enter, or get a fresh perspective on a challenge from your own workplace. See what learners took away from meeting in person."
                  cta={<Link href="/immersion/" className="viewall imm__cta5">Explore <span className="wide-only">immersion </span>experiences →</Link>}
                />
                <div data-lines="1" className="shead__titles pre-v5">
                  <span className="eyebrow eyebrow--lg">03</span>
                  <h2 id="imm-h" className="shead__h2"><span className="ln ln--loose"><span data-ln="1">Immersion</span></span></h2>
                  <p className="shead__sub"><span className="ln ln--loose"><span data-ln="1"><Copy old={<>When the course <span className="soft">stepped off the screen.</span></>} v4={<>There’s a lot to look forward to <span className="soft">between classes.</span></>} /></span></span></p>
                </div>
                <p className="imm__p v4-only pre-v5">You could meet someone working in a field you want to enter, or get a fresh perspective on a challenge from your own workplace. See what learners took away from meeting in person.</p>
                <ol className="imm__steps" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                  {IMM_STEPS.map((s, i) => (
                    <li key={s.label} id={'im-s' + i} className={'imm-step' + (i === 0 ? ' is-active' : '')}>
                      <span data-fill="1" className="imm-step__fill" style={{ transform: `scaleX(${i === 0 ? 1 : 0})` }} />
                      <button type="button" className="imm-step__go" onClick={() => goStep(i)}>
                        <span>{'0' + (i + 1)}</span><span>{s.label4 ? <Copy old={s.label} v4={s.label4} /> : s.label}</span>
                      </button>
                      <Link
                        href={immersionHref(s.city)}
                        className="imm-step__pill"
                        aria-label={`View the ${cityName(s.city)} event`}
                        title="View event details"
                      >
                        <span className="imm-step__pilltxt" aria-hidden="true">View event</span><span aria-hidden="true">→</span>
                      </Link>
                    </li>
                  ))}
                </ol>
                {/* V5, phones and tablets: the steps become a swipe carousel; this is its counter and progress. */}
                <div className="imm5 v5-only">
                  <div className="imm5__row">
                    <span className="imm5__n"><b data-im-n="1">01</b> / {'0' + n}</span>
                    <span className="imm5__label" data-im-label="1">{IMM_STEPS[0].label4 ?? IMM_STEPS[0].label}</span>
                  </div>
                  <div className="imm5__segs" role="group" aria-label="Immersion steps">
                    {IMM_STEPS.map((s, i) => (
                      <button key={s.label} type="button" className="imm5__seg" data-im-go={i} data-label={s.label4 ?? s.label} aria-label={`Show step ${i + 1}: ${s.label4 ?? s.label}`}>
                        <span data-im-fill="1" style={{ transform: `scaleX(${i === 0 ? 1 : 0})` }} />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="imm__counter">
                <div className="imm__num" aria-hidden="true">
                  <span className="imm__numwin">
                    <span id="im-roll" className="imm__roll">{IMM_STEPS.map((_, i) => <span key={i}>{'0' + (i + 1)}</span>)}</span>
                  </span>
                  <span className="imm__total">/ {'0' + n}</span>
                </div>
                <div className="imm__texts">
                  {IMM_STEPS.map((s, i) => (
                    <div key={s.label} id={'im-t' + i} className="imm__text" style={{ opacity: i === 0 ? 1 : 0 }}>
                      <span>{s.tag}</span>
                      <p>{s.line}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div id="im-media" className="imm__media">
              {IMM_STEPS.map((s, i) => (
                <div key={s.label} id={'im-c' + i} className="imm__card" style={{ zIndex: i + 1, transform: i === 0 ? 'none' : 'translate3d(0,110%,0)' }}>
                  <img id={'im-i' + i} src={s.src} alt={s.alt} draggable={false} />
                  {/* V5, phones and tablets: one card per step, with the picture cut for a narrow card and its own caption. */}
                  <div className={`imm__frame imm__frame--${s.shots.length} v5-only`} role="img" aria-label={s.alt}>
                    {s.shots.map(src => <img key={src} src={src} alt="" draggable={false} loading="lazy" />)}
                  </div>
                  <div className="imm__cap v5-only">
                    <span>{s.tag}</span>
                    <p>{s.line}</p>
                    <Link href={immersionHref(s.city)} className="imm__capgo" aria-label={`View the ${cityName(s.city)} event`}>View event <span aria-hidden="true">→</span></Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <ChapterHead
        id="p5-campus" tone="dark" n="04" name="Campus experiences"
        meta={`${IMM_CARDS.length} posts · ${[...new Set(IMM_CARDS.map(c => c.place))].join(' · ')}`}
        lines={['Save yourself', 'a seat on campus.']}
        body="Meet the classmates you’ll study with and the faculty you’ll learn from. Get a glimpse of campus life from learners who’ve experienced it."
        cta={<Link href="/immersion/" className="viewall">See campus moments →</Link>}
      />
      <div className="subhead pre-v5">
        <h3 data-lines="1" className="subhead__h3">
          <span className="ln"><span data-ln="1"><Copy old="One week on campus," v4="Save yourself" /></span></span>
          <span className="ln"><span data-ln="1" className="accent"><Copy old="frame by frame." v4="a seat on campus." /></span></span>
        </h3>
        <div className="subhead__side">
          <p data-rv="1" className="subhead__p"><Copy old="Faculty, mentors and founders in the same room as the learners they teach." v4="Meet the classmates you’ll study with and the faculty you’ll learn from. Get a glimpse of campus life from learners who’ve experienced it." /></p>
          <span data-rv="1" className="v4-only"><Link href="/immersion/" className="viewall">See campus moments →</Link></span>
        </div>
      </div>
      <div data-drag="1" className="irail">
        {IMM_CARDS.map(c => (
          <Link key={c.name} href={immersionHref(c.city)} draggable={false} className="tile tile--dark" aria-label={`LinkedIn post by ${c.name}`}>
            <PostTile p={c} alt={c.alt} size="sm" />
            <span className="tile__cap"><span>{c.name}, on LinkedIn</span><span>{c.place}</span></span>
          </Link>
        ))}
      </div>
    </section>
  );
}
