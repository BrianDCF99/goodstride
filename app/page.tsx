import Image from "next/image";
import { benefits, immediateBenefits, strideWords } from "./content";
import { ResearchCarousel } from "./ResearchCarousel";
import { SiteMotion } from "./SiteMotion";
import { WaitlistForm } from "./WaitlistForm";

function Logo() {
  return (
    <a className="logo" href="#top" aria-label="Goodstride home">
      <Image src="/brand/goodstride-logo.svg" width={320} height={72} alt="Goodstride — mobile dog movement" priority />
    </a>
  );
}

export default function Home() {
  return (
    <main id="top">
      <SiteMotion />
      <header className="site-header">
        <Logo />
        <a className="nav-cta" href="#join" data-magnetic>
          Join the pack <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <Image
          className="hero-image-backdrop"
          src="/images/goodstride-hero.webp"
          data-parallax="0.012"
          fill
          sizes="100vw"
          priority
          alt=""
          aria-hidden="true"
        />
        <Image
          className="hero-image"
          src="/images/goodstride-hero.webp"
          data-parallax="0.022"
          fill
          sizes="100vw"
          priority
          alt="A relaxed Bernese mountain dog walking on a spacious treadmill while a caring handler stays close"
        />
        <div className="hero-shade" />
        <div className="hero-motion-orbit" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="hero-copy" data-reveal="hero">
          <h1 id="hero-title">
            <span className="hero-line">More movement.</span>{" "}
            <span className="hero-line hero-line-accent"><em>Better days.</em></span>
          </h1>
          <p>The gentle, roomy dog treadmill that rolls right to your neighborhood.</p>
          <a className="hero-button" href="#join" data-magnetic>Save my spot <span aria-hidden="true">↗</span></a>
        </div>
        <div className="hero-scroll-cue" aria-hidden="true">
          <span />
          <small>Keep moving</small>
        </div>
      </section>

      <div className="stride-ribbon" aria-hidden="true">
        <div className="stride-ribbon-track">
          {[0, 1].map((set) => (
            <div className="stride-ribbon-set" key={set}>
              {strideWords.map((word) => (
                <span key={word}>{word}<i>✦</i></span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section className="benefits section-pad" aria-labelledby="benefits-title">
        <div className="benefits-intro" data-reveal>
          <span className="eyebrow"><span /> Movement, delivered</span>
          <h2 id="benefits-title">Because every dog needs<br /><em>room to move.</em></h2>
          <ul className="immediate-benefits">
            {immediateBenefits.map((benefit) => <li key={benefit}>{benefit}</li>)}
          </ul>
        </div>
        <div className="benefit-grid">
          {benefits.map((benefit, index) => (
            <article className={`benefit-card ${benefit.tone}`} key={benefit.title} data-reveal data-tilt>
              <div className="benefit-media" data-parallax="0.035">
                <Image
                  className="benefit-image"
                  src={benefit.image}
                  fill
                  sizes="(max-width: 980px) 100vw, 33vw"
                  alt={benefit.alt}
                />
                <span className="benefit-index" aria-hidden="true">0{index + 1}</span>
              </div>
              <div className="benefit-card-copy">
                <h3>{benefit.title}</h3>
                <p>{benefit.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="trust section-pad" aria-labelledby="trust-title">
        <div className="trust-image-wrap" data-reveal data-tilt>
          <Image
            className="trust-image"
            data-parallax="0.025"
            src="/images/goodstride-trust.webp"
            fill
            sizes="(max-width: 800px) 100vw, 45vw"
            alt="A Great Dane leaning calmly into a caring Goodstride handler after moving"
          />
          <div className="trust-note">
            <strong>Their pace.</strong>
            <span>Always.</span>
          </div>
          <div className="trust-pulse" aria-hidden="true"><span /><span /><i /></div>
        </div>
        <div className="trust-copy" data-reveal>
          <span className="eyebrow"><span /> Trust is the workout</span>
          <h2 id="trust-title">We earn every <em>single step.</em></h2>
          <p>No rushing. No forcing. No one-size-fits-all. Goodstride is built around calm introductions, positive reinforcement, and trained human attention.</p>
          <div className="trust-signals" aria-label="Goodstride care commitments">
            <div><strong>Slow first visits</strong></div>
            <div><strong>One dog at a time</strong></div>
            <div><strong>Human within reach</strong></div>
          </div>
        </div>
      </section>

      <section className="research section-pad" aria-labelledby="research-title">
        <div className="research-orbit" aria-hidden="true"><span /><span /></div>
        <div className="research-intro" data-reveal>
          <h2 id="research-title">Movement is part of <em>good care.</em></h2>
        </div>
        <div data-reveal>
          <ResearchCarousel />
        </div>
      </section>

      <section className="join section-pad" id="join" aria-labelledby="join-title">
        <div className="join-shape join-shape-one" aria-hidden="true" />
        <div className="join-shape join-shape-two" aria-hidden="true" />
        <div className="join-copy" data-reveal>
          <span className="eyebrow"><span /> Lower Mainland early access</span>
          <h2 id="join-title">Call dibs for<br /><em>your best friend.</em></h2>
          <p>Tell us about your dog. Founding pack members get first booking access and an early-paw rate.</p>
          <div className="join-dog-note" aria-hidden="true">
            <span>FRESH LEGS</span>
            <span>HAPPY HEART ↓</span>
          </div>
        </div>
        <div className="join-card" data-reveal data-tilt>
          <div className="join-card-top">
            <span>FOUNDING PACK</span>
            <span>EARLY ACCESS</span>
          </div>
          <WaitlistForm />
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-top">
          <Logo />
          <p>More movement. Better days.<br />Rolling right to you.</p>
          <a href="#join" data-magnetic>Join the pack <span aria-hidden="true">↗</span></a>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Goodstride</span>
          <span>Made for dogs, with a whole lot of heart.</span>
          <a href="mailto:hello@goodstride.city">hello@goodstride.city</a>
        </div>
      </footer>
    </main>
  );
}
