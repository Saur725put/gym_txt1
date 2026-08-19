"use client";

import { useEffect, useRef, useState } from "react";
import StatCounter from "./StatCounter";

const NAV_LINKS = [
  { href: "#philosophy", label: "Philosophy" },
  { href: "#programs", label: "Programs" },
  { href: "#gallery", label: "Gallery" },
  { href: "#membership", label: "Membership" },
  { href: "#contact", label: "Contact" },
];

const PROGRAMS = [
  {
    num: "01 / STRENGTH",
    title: "The Strength Forge",
    desc: "Barbell fundamentals and powerlifting mechanics, coached in small groups. Squat, press, pull — done properly.",
    duration: "60 MIN",
  },
  {
    num: "02 / BOXING",
    title: "Furnace Boxing",
    desc: "Bag work, pad rounds, and footwork drills that double as the best conditioning you'll do all week.",
    duration: "45 MIN",
  },
  {
    num: "03 / CONDITIONING",
    title: "Anvil Conditioning",
    desc: "Sleds, rowers, and metabolic circuits designed to build an engine that doesn't quit under load.",
    duration: "40 MIN",
  },
  {
    num: "04 / RECOVERY",
    title: "Temper & Recovery",
    desc: "Mobility work, breathwork, and guided cooldowns — the unglamorous part that keeps you training for years.",
    duration: "30 MIN",
  },
];

const GALLERY = [
  {
    className: "g1",
    src: "https://images.unsplash.com/photo-1541600383005-565c949cf777?w=900&q=80&auto=format&fit=crop",
    alt: "Athlete mid-lift in the gym",
  },
  {
    className: "g2",
    src: "https://images.unsplash.com/photo-1545507268-27d6d8354f41?w=900&q=80&auto=format&fit=crop",
    alt: "Boxing ring inside the gym",
  },
  {
    className: "g3",
    src: "https://images.unsplash.com/photo-1584827386894-fc939dad6078?w=600&q=80&auto=format&fit=crop",
    alt: "Barbell and weight plates",
  },
  {
    className: "g4",
    src: "https://images.unsplash.com/photo-1672344048213-76b6e77304bd?w=600&q=80&auto=format&fit=crop",
    alt: "Dumbbell in dark lighting",
  },
  {
    className: "g5",
    src: "https://images.unsplash.com/photo-1545507268-27d6d8354f41?w=900&q=80&auto=format&fit=crop",
    alt: "Boxing training space",
  },
];

const PLANS = [
  {
    name: "Drop-In",
    desc: "For visitors and the commitment-shy.",
    price: "$28",
    period: "/class",
    features: ["Any single class", "Gear rental included", "No commitment"],
    cta: "Book a class",
    featured: false,
  },
  {
    name: "Ironclad",
    desc: "Unlimited access, for people who show up.",
    price: "$149",
    period: "/month",
    features: [
      "Unlimited classes, all programs",
      "Monthly progress check-in",
      "Priority booking",
      "Guest pass, twice a month",
    ],
    cta: "Start membership",
    featured: true,
    badge: "Most Popular",
  },
  {
    name: "Foundry",
    desc: "Unlimited training plus 1:1 coaching.",
    price: "$249",
    period: "/month",
    features: [
      "Everything in Ironclad",
      "Two private coaching sessions",
      "Custom programming",
      "Nutrition check-ins",
    ],
    cta: "Apply now",
    featured: false,
  },
];

export default function GymLanding() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [heatPct, setHeatPct] = useState(0);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const formMsgTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Sticky header + heat gauge fill based on scroll progress
  useEffect(() => {
    function onScroll() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      setScrolled(scrollTop > 40);

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setHeatPct(pct);
    }
    document.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => document.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll reveal for elements with the .reveal class
  useEffect(() => {
    const revealEls = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  function handleNavClick() {
    setMenuOpen(false);
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormSubmitted(true);
    e.currentTarget.reset();
    if (formMsgTimeout.current) clearTimeout(formMsgTimeout.current);
    formMsgTimeout.current = setTimeout(() => setFormSubmitted(false), 4500);
  }

  return (
    <>
      {/* HEAT GAUGE */}
      <div className="heat-gauge" aria-hidden="true">
        <span className="label">Intensity</span>
        <div className="track">
          <div className="fill" style={{ height: `${heatPct}%` }} />
        </div>
        <span className="pct mono">{Math.round(heatPct)}%</span>
      </div>

      <header className={scrolled ? "scrolled" : ""}>
        <nav className="wrap">
          <a href="#top" className="logo">
            <span className="mark"></span>FORGE<span>ATHLETIC</span>
          </a>
          <ul className="nav-links">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
          <a href="#membership" className="nav-cta">
            Join Now
          </a>
          <button
            className="burger"
            aria-label="Open menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </nav>
      </header>

      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        {NAV_LINKS.map((link) => (
          <a key={link.href} href={link.href} onClick={handleNavClick}>
            {link.label}
          </a>
        ))}
      </div>

      <div id="top"></div>
      <section className="hero">
        <div className="hero-bg"></div>
        <div className="wrap hero-content">
          <p className="eyebrow">Strength &amp; Conditioning Gym</p>
          <h1>
            Strength is <em>built.</em>
            <br />
            Not born.
          </h1>
          <p className="lead">
            Barbells, bags, and a coaching staff that pays attention. No mirrors for
            selfies — just people getting stronger, one honest rep at a time.
          </p>
          <div className="hero-actions">
            <a href="#membership" className="btn btn-primary">
              Claim your first session
            </a>
            <a href="#programs" className="btn btn-ghost">
              See the programs
            </a>
          </div>
        </div>
        <div className="hero-scroll">
          <span>Scroll</span>
          <span className="line"></span>
        </div>
      </section>

      <div className="marquee-band">
        <div className="marquee-track">
          {Array.from({ length: 2 }).map((_, i) => (
            <span key={i}>No excuses</span>
          ))}
          {Array.from({ length: 2 }).map((_, i) => (
            <span key={`heat-${i}`}>Heat, pressure, shape</span>
          ))}
          {Array.from({ length: 2 }).map((_, i) => (
            <span key={`show-${i}`}>Show up daily</span>
          ))}
          {Array.from({ length: 2 }).map((_, i) => (
            <span key={`coached-${i}`}>Coached, not just counted</span>
          ))}
        </div>
      </div>

      <section className="philosophy" id="philosophy">
        <div className="wrap phil-grid">
          <div className="phil-image reveal">
            <img
              onError={(e) => (e.currentTarget.style.opacity = "0")}
              referrerPolicy="no-referrer"
              loading="lazy"
              src="https://images.unsplash.com/photo-1672344048213-76b6e77304bd?w=900&q=80&auto=format&fit=crop"
              alt="Close-up of a dumbbell in dark, moody gym lighting"
            />
            <span className="tag mono">EST. 2013</span>
          </div>
          <div className="phil-copy reveal">
            <p className="eyebrow">The Forge Principle</p>
            <h2 style={{ fontSize: "clamp(28px, 3.6vw, 42px)", marginBottom: 22 }}>
              Iron doesn&apos;t become steel
              <br />
              on its own.
            </h2>
            <p>
              It takes heat to soften it, pressure to shape it, and time to temper it
              into something that holds an edge. We built this gym around the same idea
              — for people, not metal.
            </p>
            <div className="phil-points">
              <div className="phil-point">
                <span className="num mono">01</span>
                <div>
                  <h3>Heat</h3>
                  <p>
                    Sessions are short and genuinely hard. Intensity is the variable
                    that actually changes you — so we don&apos;t dilute it.
                  </p>
                </div>
              </div>
              <div className="phil-point">
                <span className="num mono">02</span>
                <div>
                  <h3>Pressure</h3>
                  <p>
                    Consistency beats motivation. Our programming is built to keep you
                    showing up on the weeks you don&apos;t feel like it.
                  </p>
                </div>
              </div>
              <div className="phil-point">
                <span className="num mono">03</span>
                <div>
                  <h3>Shape</h3>
                  <p>
                    Coaches cap every class at 12 people so form gets corrected in real
                    time, not after the injury.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="programs">
        <div className="wrap">
          <div className="section-head reveal">
            <p className="eyebrow">Programs</p>
            <h2>Four ways to get uncomfortable.</h2>
          </div>
        </div>
        <div className="wrap">
          <div className="programs-grid reveal">
            {PROGRAMS.map((p) => (
              <div className="program-card" key={p.title}>
                <span className="pnum mono">{p.num}</span>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <div className="program-meta">
                  <span className="mono">{p.duration}</span>
                  <span className="program-arrow">↗</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="stats">
        <div className="wrap">
          <div className="stats-grid">
            <StatCounter target={12} label="Years forging athletes" />
            <StatCounter target={3400} suffix="+" label="Members trained" />
            <StatCounter target={68} label="Classes run each week" />
            <StatCounter target={1} label="Rule: show up" />
          </div>
        </div>
      </section>

      <section id="gallery">
        <div className="wrap">
          <div className="section-head reveal">
            <p className="eyebrow">Inside The Gym</p>
            <h2>Where the work happens.</h2>
          </div>
        </div>
        <div className="wrap">
          <div className="gallery-grid reveal">
            {GALLERY.map((img, i) => (
              <a className={img.className} href="#gallery" key={i}>
                <img
                  onError={(e) => (e.currentTarget.style.opacity = "0")}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  src={img.src}
                  alt={img.alt}
                />
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="membership" id="membership">
        <div className="wrap">
          <div className="section-head reveal">
            <p className="eyebrow">Membership</p>
            <h2>Pick your level of commitment.</h2>
          </div>
          <div className="plans reveal">
            {PLANS.map((plan) => (
              <div
                className={`plan ${plan.featured ? "featured" : ""}`}
                key={plan.name}
              >
                {plan.badge && <span className="plan-badge">{plan.badge}</span>}
                <h3>{plan.name}</h3>
                <p className="desc">{plan.desc}</p>
                <div className="price">
                  {plan.price}
                  <span>{plan.period}</span>
                </div>
                <ul>
                  {plan.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className={`btn ${plan.featured ? "btn-primary" : "btn-ghost"}`}
                >
                  {plan.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="testimonial">
        <div className="wrap">
          <div className="reveal">
            <blockquote>
              &quot;I&apos;ve joined three gyms in ten years. This is the first one
              where the coaches actually know my name — and my squat number.&quot;
            </blockquote>
            <cite className="mono">— D. OKAFOR, MEMBER SINCE 2021</cite>
          </div>
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="wrap contact-grid">
          <div className="contact-info reveal">
            <p className="eyebrow">Get In Touch</p>
            <h2 style={{ fontSize: "clamp(28px, 3.6vw, 42px)" }}>
              Come see the floor
              <br />
              for yourself.
            </h2>
            <dl>
              <div>
                <dt>Address</dt>
                <dd>412 Foundry Street, Unit 3, your city</dd>
              </div>
              <div>
                <dt>Hours</dt>
                <dd>Mon–Fri 5:30am–9:30pm · Sat–Sun 7am–3pm</dd>
              </div>
              <div>
                <dt>Contact</dt>
                <dd>hello@forgeathletic.gym · (555) 019-2245</dd>
              </div>
            </dl>
          </div>
          <div className="reveal">
            <form onSubmit={handleSubmit}>
              <div className="field">
                <label htmlFor="name">Name</label>
                <input id="name" type="text" required placeholder="Your name" />
              </div>
              <div className="field">
                <label htmlFor="email">Email</label>
                <input id="email" type="email" required placeholder="you@email.com" />
              </div>
              <div className="field">
                <label htmlFor="message">What are you looking for?</label>
                <textarea
                  id="message"
                  required
                  placeholder="Tell us a bit about your goals..."
                ></textarea>
              </div>
              <button type="submit" className="btn btn-primary">
                Send message
              </button>
              <p className={`form-msg mono ${formSubmitted ? "show" : ""}`}>
                Message received — we&apos;ll be in touch within a day.
              </p>
            </form>
          </div>
        </div>
      </section>

      <footer>
        <div className="wrap footer-grid">
          <a href="#top" className="logo">
            <span className="mark"></span>FORGE<span>ATHLETIC</span>
          </a>
          <ul className="footer-links">
            {NAV_LINKS.filter((l) => l.href !== "#gallery").map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
          <span className="footer-note">© 2026 Forge Athletic. All rights reserved.</span>
        </div>
      </footer>
    </>
  );
}
