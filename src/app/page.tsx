import Image from "next/image";
import Link from "next/link";
import { getAllPosts, getPostsByCategorySlug } from "@/lib/posts";
import { websiteJsonLd } from "@/lib/ld";
import { SITE_CONFIG } from "@/lib/site-config";
import { CountUp, HeroSlideshow, type SlideItem } from "@/components/MotionPrimitives";

const COLLAGE_SLUGS = [
  "apartment-balcony-vegetable-garden-layout",
  "indoor-herb-garden-on-a-sunny-windowsill",
  "container-tomato-growing-guide-for-beginners",
  "winter-sowing-in-milk-jugs-step-by-step-guide",
];

const METHOD = [
  {
    title: "Measure your light first",
    text: "Count real direct-sun hours for one week. Fruiting crops want 6–8 hours; leafy greens and herbs can work with 3–5. Light decides the crop list, not wishful thinking.",
  },
  {
    title: "Size the pot to the roots",
    text: "Herbs in 6–8 inch pots, peppers and patio tomatoes in 5 gallons or more, salads in wide shallow boxes. Bigger soil volume means steadier moisture and fewer emergencies.",
  },
  {
    title: "Water by finger, not by calendar",
    text: "Push a finger 1–2 inches into the mix. Dry there means water slowly until it drains; damp means wait. Small pots in summer sun may need checking daily.",
  },
  {
    title: "Feed little and often",
    text: "Containers wash nutrients out with every watering. A half-strength balanced feed every 2 weeks in active growth beats one heavy dose that burns roots.",
  },
];

export default function HomePage() {
  const posts = getAllPosts();
  const heroPost = posts[0];
  const collage = COLLAGE_SLUGS.map((s) => posts.find((p) => p.slug === s)).filter(
    (p): p is NonNullable<typeof p> => Boolean(p)
  );
  const moreGuides = posts.slice(1, 10);
  const checklistCount = posts.filter((p) => p.checklist && p.checklist.length > 0).length;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd()) }}
      />

      <section className="hero hero-lively">
        <div className="wrap">
          <div className="hero-grid">
            <div>
              <p className="kicker fade-up" style={{ animationDelay: "0.05s" }}>
                From the balcony · <CountUp target={posts.length} /> small-space guides
              </p>
              <h1 className="fade-up" style={{ animationDelay: "0.12s" }}>
                Grow food in <em>tiny spaces,</em> beautifully.
              </h1>
              <p className="lede hero-lede fade-up" style={{ animationDelay: "0.2s" }}>
                Balcony layouts, windowsill herbs, milk-jug winter sowing and seed calendars by
                zone — with real pot sizes, soil mixes, light hours and watering amounts in every
                guide.
              </p>
              <form action={`/${SITE_CONFIG.postRoute}`} method="get" className="search-row fade-up" style={{ animationDelay: "0.28s" }}>
                <input
                  type="search"
                  name="q"
                  placeholder="Search tomatoes, herbs, seed starting..."
                  aria-label="Search guides"
                />
                <button type="submit" className="btn-primary">Search</button>
              </form>
              <dl className="hero-stats fade-up" style={{ animationDelay: "0.34s" }} aria-label="Sprout Space at a glance">
                <div>
                  <dt>Guides</dt>
                  <dd><CountUp target={posts.length} /></dd>
                </div>
                <div>
                  <dt>Categories</dt>
                  <dd><CountUp target={SITE_CONFIG.categories.length} /></dd>
                </div>
                <div>
                  <dt>Checklists</dt>
                  <dd><CountUp target={checklistCount} /></dd>
                </div>
                <div>
                  <dt>Zones covered</dt>
                  <dd>4–9</dd>
                </div>
              </dl>
            </div>

            <HeroSlideshow
              slides={(collage.length ? collage : posts.slice(0, 4)).map((post) => ({
                src: post.image,
                alt: post.imageAlt,
                caption: `${post.title} · ${post.readTime}`,
                href: `/${SITE_CONFIG.postRoute}/${post.slug}`,
              }))}
              ariaLabel="Garden guide covers"
            />
          </div>

          {heroPost && (
            <article className="cover-feature">
              <Link href={`/${SITE_CONFIG.postRoute}/${heroPost.slug}`} className="cover-media">
                <Image
                  src={heroPost.image}
                  alt={heroPost.imageAlt}
                  width={1600}
                  height={900}
                  priority
                  className="zoom-img"
                />
              </Link>
              <div className="cover-body">
                <p className="kicker">Cover guide · {heroPost.category}</p>
                <h2>
                  <Link href={`/${SITE_CONFIG.postRoute}/${heroPost.slug}`}>{heroPost.title}</Link>
                </h2>
                <p>{heroPost.excerpt}</p>
                <ul className="cover-facts">
                  {heroPost.keyFacts.map((f) => (
                    <li key={f.label}>
                      <span>{f.label}</span>
                      <strong>{f.value}</strong>
                    </li>
                  ))}
                </ul>
                <Link href={`/${SITE_CONFIG.postRoute}/${heroPost.slug}`} className="btn-primary">
                  Read the cover guide →
                </Link>
              </div>
            </article>
          )}
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          <span>{posts.map((p) => p.title.toUpperCase()).join("  ·  ") + "  ·  "}</span>
          <span>{posts.map((p) => p.title.toUpperCase()).join("  ·  ") + "  ·  "}</span>
        </div>
      </div>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>Browse by Category</h2>
            <Link href={`/${SITE_CONFIG.postRoute}`}>View all {posts.length} guides →</Link>
          </div>
          <div className="grid-cats">
            {SITE_CONFIG.categories.map((cat) => {
              const catPosts = getPostsByCategorySlug(cat.slug);
              const cover = catPosts[0];
              return (
                <Link key={cat.slug} href={`/category/${cat.slug}`} className="cat-tile cat-tile-img">
                  {cover && (
                    <span className="cat-media">
                      <Image
                        src={cover.image}
                        alt={cover.imageAlt}
                        width={800}
                        height={500}
                        className="zoom-img"
                      />
                    </span>
                  )}
                  <strong>{cat.name}</strong>
                  <span>
                    {catPosts.length} {catPosts.length === 1 ? "guide" : "guides"} · explore
                    checklists &amp; layouts
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section method-band">
        <div className="wrap">
          <p className="kicker">The Sprout Space method</p>
          <div className="section-head">
            <h2>Small-space growing, made simple</h2>
          </div>
          <p className="method-lede">
            Every guide is research-based for Northern Hemisphere zones, written in plain English
            with exact sizes and timings — and never a guaranteed-harvest promise.
          </p>
          <ol className="method-grid">
            {METHOD.map((step, i) => (
              <li key={step.title} className="method-card">
                <span className="method-num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>More Guides to Grow With</h2>
            <Link href={`/${SITE_CONFIG.postRoute}`}>See full archive →</Link>
          </div>
          <div className="grid-3">
            {moreGuides.map((post) => (
              <article key={post.slug} className="card">
                <Link href={`/${SITE_CONFIG.postRoute}/${post.slug}`} className="card-media">
                  <Image
                    src={post.image}
                    alt={post.imageAlt}
                    width={1200}
                    height={800}
                    className="zoom-img"
                  />
                </Link>
                <div className="card-body">
                  <span className="card-cat">{post.category}</span>
                  <h3>
                    <Link href={`/${SITE_CONFIG.postRoute}/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p>{post.excerpt}</p>
                  <div className="card-meta">{post.readTime}</div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="pinterest-cta">
            <div>
              <p className="kicker">Save it for planting day</p>
              <h2>Follow Sprout Space on Pinterest</h2>
              <p>
                Seed calendars, balcony layouts and container checklists as saveable Pins —
                @thesproutspace, two fresh ideas a day.
              </p>
            </div>
            <a
              href="https://www.pinterest.com/thesproutspace/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pinterest"
            >
              Follow @thesproutspace
            </a>
          </div>
          <div className="tool-box">
            <h2>About {SITE_CONFIG.brand}</h2>
            <p style={{ color: "var(--muted)", marginBottom: "14px" }}>
              {SITE_CONFIG.aboutSummary} {SITE_CONFIG.honestyNote}
            </p>
            <Link href="/about" className="btn-secondary">Read Editorial Standards</Link>
          </div>
        </div>
      </section>
    </>
  );
}
