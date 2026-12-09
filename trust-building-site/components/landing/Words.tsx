import Link from 'next/link';
import { ChapterHead } from '@/components/ChapterHead';
import { Copy } from '@/components/Copy';
import { FeedPost } from '@/components/PostCard';
import { POST_COUNT } from '@/lib/landing';
import { MARQUEE_A, MARQUEE_B, POSTS_HREF, type Post } from '@/lib/posts';

const count = POST_COUNT.toLocaleString('en-IN');

export function Words() {
  return (
    <section id="p5-words" className="words" aria-labelledby="words-h">
      <ChapterHead
        n="05" name="Learner voices" meta={`${count} posts`}
        lines={['“I’ve been meaning to do this”', 'looks good in the past tense.']}
        body="What would make going back to studying worth it for you? As you weigh your options, hear what our learners have to say about their programmes and where the experience has taken them."
        cta={<Link href={POSTS_HREF} className="viewall">Read learner posts →</Link>}
      />
      <div className="shead pre-v5">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <span className="eyebrow">04 · In their own words</span>
          <h2 id="words-h" data-lines="1" className="words__h2">
            <span className="ln"><span data-ln="1"><Copy old={`${count} learners wrote about us.`} v4="“I’ve been meaning to do this”" /></span></span>
            <span className="ln"><span data-ln="1" className="soft"><Copy old="We didn’t edit a word." v4="looks good in the past tense." /></span></span>
          </h2>
          <p data-rv="1" className="shead__p words__p v4-only">What would make going back to studying worth it for you? As you weigh your options, hear what our learners have to say about their programmes and where the experience has taken them.</p>
        </div>
        <span data-rv="1"><Link href={POSTS_HREF} className="words__all"><Copy old={`Read all ${count} posts`} v4="Read learner posts" /> →</Link></span>
      </div>
      <div className="words__rows">
        <MarqueeRow dir={-1} items={MARQUEE_A} />
        <MarqueeRow dir={1} items={MARQUEE_B} />
      </div>
    </section>
  );
}

/** Items are rendered twice so the loop can wrap seamlessly; the copy is hidden from assistive tech. */
function MarqueeRow({ dir, items }: { dir: number; items: Post[] }) {
  return (
    <div data-mq={dir} className="mq">
      {[...items, ...items].map((p, i) => <FeedPost key={i} p={p} variant="marquee" hidden={i >= items.length} />)}
    </div>
  );
}

export function Close() {
  return (
    <section id="p5-close" className="close" aria-labelledby="close-h">
      <div className="close__inner">
        <span data-rv="1" className="close__eyebrow">Your turn</span>
        <h2 id="close-h" data-lines="1" className="close__h2">
          <span className="ln"><span data-ln="1"><Copy old="The next post" v4="What have you been" /></span></span>
          <span className="ln"><span data-ln="1" className="it"><Copy old="could be yours." v4="meaning to do?" /></span></span>
        </h2>
        <p data-rv="1" className="close__p"><Copy old="Tell us where you’re starting from and we’ll show you the programmes the people in these posts took." v4="Find a programme that brings you closer." /></p>
        <div data-rv="1" className="close__ctas">
          <a href="#" className="pill close__primary">Explore programmes<span className="arr arr--x">→</span></a>
          <Link href={POSTS_HREF} className="pill close__ghost"><Copy old={`Read all ${count} posts`} v4="Read more learner stories" /></Link>
        </div>
      </div>
    </section>
  );
}
