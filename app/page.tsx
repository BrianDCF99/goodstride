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

function HeartPaw() {
  return (
    <svg className="heart-paw" viewBox="0 0 120 120" role="img" aria-label="Made with care for big dogs">
      <path d="M60 100C50 91 20 71 20 43C20 28 31 20 43 20C51 20 57 24 60 30C63 24 69 20 77 20C89 20 100 28 100 43C100 71 70 91 60 100Z" fill="#EF745F"/>
      <ellipse cx="60" cy="63" rx="15" ry="12" fill="#F7F3EA"/>
      <circle cx="43" cy="48" r="6" fill="#F7F3EA"/>
      <circle cx="54" cy="41" r="6" fill="#F7F3EA"/>
      <circle cx="67" cy="41" r="6" fill="#F7F3EA"/>
      <circle cx="78" cy="48" r="6" fill="#F7F3EA"/>
    </svg>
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
          <span className="eyebrow light"><span /> A mobile movement club for big dogs</span>
          <h1 id="hero-title">Big dogs.<br /><em>Better days.</em></h1>
          <p>The gentle, roomy dog treadmill that rolls right to your neighborhood.</p>
          <a className="hero-button" href="#join">Save my spot <span aria-hidden="true">↗</span></a>
        </div>
        <div className="hero-stamp" aria-hidden="true">
          <span>BUILT FOR</span>
          <strong>BIG</strong>
          <span>GOOD DOGS</span>
        </div>
      </section>

      <section className="manifesto section-pad">
        <div className="manifesto-kicker">
          <span className="eyebrow"><span /> Why Goodstride</span>
          <HeartPaw />
        </div>
        <div className="manifesto-copy">
          <h2>Because a big heart needs <em>room to move.</em></h2>
          <p>Rainy week. Busy day. Sore human knees. City life gets in the way. We bring a safe, positive walk to the dogs who need more of it — with patience in every step.</p>
        </div>
      </section>

      <section className="benefits section-pad" aria-labelledby="benefits-title">
        <div className="section-heading">
          <span className="eyebrow"><span /> Made for the gentle giants</span>
          <h2 id="benefits-title">More wag.<br /><em>Less worry.</em></h2>
        </div>
        <div className="benefit-grid">
          {benefits.map((benefit) => (
            <article className={`benefit-card ${benefit.tone}`} key={benefit.number}>
              <span className="benefit-number">{benefit.number}</span>
              <div className="benefit-icon" aria-hidden="true">
                {benefit.number === "01" && (
                  <svg viewBox="0 0 90 90"><path d="M17 59h56M22 52h46l-5-22H27l-5 22Z"/><path d="M29 65h32"/><circle cx="32" cy="39" r="4"/><path d="M39 42c6-7 13-7 19 0"/></svg>
                )}
                {benefit.number === "02" && (
                  <svg viewBox="0 0 90 90"><path d="M45 70S20 56 20 36c0-11 14-18 25-5 11-13 25-6 25 5 0 20-25 34-25 34Z"/><path d="M36 39c5-5 13-5 18 0"/></svg>
                )}
                {benefit.number === "03" && (
                  <svg viewBox="0 0 90 90"><path d="M16 57h58V33H26l-10 12v12Z"/><circle cx="30" cy="60" r="8"/><circle cx="62" cy="60" r="8"/><path d="M26 33v24M46 33v24"/></svg>
                )}
              </div>
              <div>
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
            <div><span>01</span><strong>Slow first visits</strong></div>
            <div><span>02</span><strong>One dog at a time</strong></div>
            <div><span>03</span><strong>Human within reach</strong></div>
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
          {steps.map(([title, body], index) => (
            <li key={title}>
              <span>0{index + 1}</span>
              <div><h3>{title}</h3><p>{body}</p></div>
            </li>
          ))}
        </ol>
      </section>

      <section className="join section-pad" id="join" aria-labelledby="join-title">
        <div className="join-copy">
          <span className="eyebrow"><span /> Coming to big cities first</span>
          <h2 id="join-title">Call dibs for<br /><em>your big bestie.</em></h2>
          <p>Tell us where the van should roll first. Founding pack members get first booking access and an early-paw rate.</p>
          <div className="join-dog-note" aria-hidden="true">
            <span>BIG DOG</span>
            <span>ENERGY ↓</span>
          </div>
        </div>
        <div className="join-card">
          <div className="join-card-top">
            <span>FOUNDING PACK</span>
            <strong>01</strong>
          </div>
          <WaitlistForm />
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-top">
          <Logo />
          <p>Big dogs. Better days.<br />Rolling toward your city.</p>
          <a href="#join">Join the pack <span aria-hidden="true">↗</span></a>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Goodstride</span>
          <span>Made for big dogs, with a very big heart.</span>
          <a href="mailto:hello@goodstride.city">hello@goodstride.city</a>
        </div>
      </footer>
    </main>
  );
}
