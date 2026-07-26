import Image from "next/image";
import { benefits, steps } from "./content";
import { WaitlistForm } from "./WaitlistForm";

function Logo() {
  return (
    <a className="logo" href="#top" aria-label="Goodstride home">
      <Image src="/brand/goodstride-logo.svg" width={272} height={64} alt="Goodstride" priority />
    </a>
  );
}

export default function Home() {
  return (
    <main id="top">
      <header className="site-header">
        <Logo />
        <a className="nav-cta" href="#join">
          Find your city <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <Image
          className="hero-image"
          src="/images/goodstride-hero.webp"
          fill
          sizes="100vw"
          priority
          alt="A relaxed Bernese mountain dog walking on a spacious treadmill while a caring handler stays close"
        />
        <div className="hero-shade" />
        <div className="hero-copy">
          <h1 id="hero-title">More movement.<br /><em>Better days.</em></h1>
          <p>The gentle, roomy dog treadmill that rolls right to your neighborhood.</p>
          <a className="hero-button" href="#join">Save my spot <span aria-hidden="true">↗</span></a>
        </div>
        <div className="hero-stamp" aria-hidden="true">
          <span>MADE FOR</span>
          <strong>EVERY</strong>
          <span>GOOD DOGS</span>
        </div>
      </section>

      <section className="benefits section-pad" aria-labelledby="benefits-title">
        <div className="benefits-intro">
          <h2 id="benefits-title">Because every dog needs <em>room to move.</em></h2>
          <p>Rainy week. Busy day. Sore human knees. City life gets in the way. We bring a safe, positive walk to the dogs who need more of it — with patience in every step.</p>
        </div>
        <div className="benefit-grid">
          {benefits.map((benefit) => (
            <article className={`benefit-card ${benefit.tone}`} key={benefit.title}>
              <div className="benefit-media">
                <Image
                  className="benefit-image"
                  src={benefit.image}
                  fill
                  sizes="(max-width: 980px) 100vw, 33vw"
                  alt={benefit.alt}
                />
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
        <div className="trust-image-wrap">
          <Image
            className="trust-image"
            src="/images/goodstride-trust.webp"
            fill
            sizes="(max-width: 800px) 100vw, 45vw"
            alt="A Great Dane leaning calmly into a caring Goodstride handler after moving"
          />
          <div className="trust-note">
            <strong>Their pace.</strong>
            <span>Always.</span>
          </div>
        </div>
        <div className="trust-copy">
          <span className="eyebrow"><span /> Trust is the workout</span>
          <h2 id="trust-title">We earn every <em>single step.</em></h2>
          <p>No rushing. No forcing. No one-size-fits-all. Goodstride is built around calm introductions, positive reinforcement, and trained human attention.</p>
          <div className="trust-signals" aria-label="Goodstride care commitments">
            <div><strong>Slow first visits</strong></div>
            <div><strong>One dog at a time</strong></div>
            <div><strong>Human within reach</strong></div>
          </div>
          <p className="health-note"><strong>Movement, not medicine.</strong> Goodstride supports everyday activity and enrichment. We’ll always encourage you to follow your veterinarian’s guidance for your dog.</p>
        </div>
      </section>

      <section className="how section-pad" aria-labelledby="how-title">
        <div className="how-title">
          <span className="eyebrow light"><span /> A very good visit</span>
          <h2 id="how-title">Doorstep to<br /><em>dog-tired happy.</em></h2>
        </div>
        <ol className="steps">
          {steps.map(([title, body]) => (
            <li key={title}>
              <div><h3>{title}</h3><p>{body}</p></div>
            </li>
          ))}
        </ol>
      </section>

      <section className="join section-pad" id="join" aria-labelledby="join-title">
        <div className="join-copy">
          <span className="eyebrow"><span /> Coming to your city</span>
          <h2 id="join-title">Call dibs for<br /><em>your best friend.</em></h2>
          <p>Tell us where the van should roll first. Founding pack members get first booking access and an early-paw rate.</p>
          <div className="join-dog-note" aria-hidden="true">
            <span>FRESH LEGS</span>
            <span>HAPPY HEART ↓</span>
          </div>
        </div>
        <div className="join-card">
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
          <p>More movement. Better days.<br />Rolling toward your city.</p>
          <a href="#join">Join the pack <span aria-hidden="true">↗</span></a>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Goodstride</span>
          <span>Made for city dogs, with a whole lot of heart.</span>
          <a href="mailto:hello@goodstride.city">hello@goodstride.city</a>
        </div>
      </footer>
    </main>
  );
}
