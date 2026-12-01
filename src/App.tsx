import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Building2,
  Check,
  CheckCircle2,
  Clipboard,
  Clock,
  Compass,
  FileCheck2,
  HardHat,
  LandPlot,
  Layers,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Quote,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import {
  branches,
  company,
  processStages,
  projects,
  services,
  testimonials,
  trustSignals,
  type Project,
} from './data/aurellaData';

const wa = (message: string) =>
  `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(message)}`;
const baseMessage = (subject: string) =>
  `Hello Aurella Estates, I'm interested in ${subject}. Please connect me with your advisory team.\n\nName: `;

const NAV_ITEMS = ['About', 'Process', 'Verticals', 'Projects', 'Branches', 'Reviews'];

function Brand() {
  return (
    <a className="brand" href="#home" aria-label="Aurella Estates home">
      <span className="brand-mark">AE</span>
      <span className="brand-copy">
        <b>Aurella Estates</b>
        <small>{company.tagline}</small>
      </span>
    </a>
  );
}

function AnimatedMetric({
  value,
  suffix = '',
  decimals = 0,
  pad = 0,
}: {
  value: number;
  suffix?: string;
  decimals?: number;
  pad?: number;
}) {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1200;
          const start = performance.now();
          const step = (now: number) => {
            const t = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - t, 3);
            setDisplay(value * eased);
            if (t < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  const formatted =
    decimals > 0
      ? display.toFixed(decimals)
      : pad > 0
        ? String(Math.round(display)).padStart(pad, '0')
        : Math.round(display).toLocaleString('en-IN');

  return (
    <div className="metric-value" ref={ref}>
      {formatted}
      {suffix && <span>{suffix}</span>}
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [status, setStatus] = useState('All Projects');
  const [city, setCity] = useState('All Cities');
  const [selected, setSelected] = useState<Project | null>(null);
  const [modalTab, setModalTab] = useState<'overview' | 'specs' | 'legal'>('overview');
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeStage, setActiveStage] = useState(0);
  const [navIndicator, setNavIndicator] = useState({ left: 0, width: 0, opacity: 0 });
  const [intent, setIntent] = useState('Buy Plot / Property');
  const [formShake, setFormShake] = useState(false);
  const [form, setForm] = useState({
    name: '',
    city: 'Mumbai',
    property: 'Residential plot',
    budget: '',
    area: '',
    landCategory: 'Agricultural',
    scope: 'Turnkey construction',
  });
  const [copied, setCopied] = useState(false);

  const bgRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const stageRefs = useRef<(HTMLDivElement | null)[]>([]);

  const featuredProject = projects[0];

  const visibleProjects = useMemo(
    () =>
      projects.filter(
        (p) =>
          (status === 'All Projects' ||
            p.status === status.replace(' Projects', '')) &&
          (city === 'All Cities' || p.city === city)
      ),
    [status, city]
  );

  const openProject = (p: Project) => {
    setModalTab('overview');
    setActiveSlide(0);
    setSelected(p);
  };

  const handleNavHover = (el: HTMLElement | null) => {
    if (!el || !navRef.current) return;
    setNavIndicator({
      left: el.offsetLeft,
      width: el.offsetWidth,
      opacity: 1,
    });
  };

  const submitEnquiry = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setFormShake(true);
      window.setTimeout(() => setFormShake(false), 480);
      return;
    }
    const details = [
      `Name: ${form.name.trim()}`,
      `Intent: ${intent}`,
      `City: ${form.city}`,
    ];
    if (intent === 'Buy Plot / Property') {
      details.push(
        `Property type: ${form.property}`,
        `Budget: ${form.budget || 'To be discussed'}`
      );
    }
    if (intent === 'Sell My Land') {
      details.push(
        `Approx. land area: ${form.area || 'To be discussed'}`,
        `Land category: ${form.landCategory}`
      );
    }
    if (intent === 'Construction / JV Partnership') {
      details.push(
        `Land size: ${form.area || 'To be discussed'}`,
        `Scope: ${form.scope}`
      );
    }
    window.open(
      wa(`Hello Aurella Estates, I'd like to discuss a requirement.\n\n${details.join('\n')}`),
      '_blank',
      'noopener,noreferrer'
    );
  };

  const copyPhone = async () => {
    try {
      await navigator.clipboard.writeText(company.phoneDisplay);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `tel:${company.phoneRaw}`;
    }
  };

  // Scroll tracking for sticky header shrink (#262), progress bar, & hero parallax (#86)
  useEffect(() => {
    const onScroll = () => {
      const top = window.scrollY;
      setScrolled(top > 36);
      setScrollY(Math.min(top, 900));
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min((top / docHeight) * 100, 100) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Desktop-only subtle cursor spotlight (#216)
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    let raf = 0;
    const onMove = (e: MouseEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (bgRef.current) {
          bgRef.current.style.setProperty('--mx', `${e.clientX}px`);
          bgRef.current.style.setProperty('--my', `${e.clientY}px`);
        }
      });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  // Scroll reveal (#26)
  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>('.reveal');
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.1 }
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  // Pinned Architectural Showcase scroll-sync (#28)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.stage);
            if (!Number.isNaN(idx)) setActiveStage(idx);
          }
        });
      },
      { rootMargin: '-32% 0px -42% 0px', threshold: 0.15 }
    );
    stageRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const close = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelected(null);
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, []);

  const currentStage = processStages[activeStage];

  return (
    <>
      {/* Restrained Quiet-Luxury Atmospheric Background (#197, #200, #215, #216) */}
      <div className="site-bg" ref={bgRef} aria-hidden="true">
        <div className="bg-mesh" />
        <div className="bg-spotlight" />
        <div className="bg-grid-layer" />
        <div className="bg-noise" />
      </div>

      <div
        className="scroll-progress"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      {/* Sticky Shrinking Header (#262) + Sliding Underline Nav (#259) */}
      <header className={`nav-wrap ${scrolled ? 'scrolled' : ''}`}>
        <nav className="nav container">
          <Brand />
          <div
            className="nav-links"
            ref={navRef}
            onMouseLeave={() =>
              setNavIndicator((prev) => ({ ...prev, opacity: 0 }))
            }
          >
            {NAV_ITEMS.map((x) => (
              <a
                key={x}
                href={`#${x.toLowerCase()}`}
                onMouseEnter={(e) => handleNavHover(e.currentTarget)}
              >
                {x}
              </a>
            ))}
            <span
              className="nav-underline"
              style={{
                transform: `translateX(${navIndicator.left}px)`,
                width: `${navIndicator.width}px`,
                opacity: navIndicator.opacity,
              }}
              aria-hidden="true"
            />
          </div>
          <div className="nav-actions">
            <a className="nav-phone" href={`tel:${company.phoneRaw}`}>
              <Phone size={15} />
              {company.phoneDisplay}
            </a>
            <a className="button button-gold nav-cta" href="#consult">
              Book Site Visit <ArrowUpRight size={15} />
            </a>
          </div>
          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </nav>
      </header>

      {/* Mobile Drawer Slide (#255) & Staggered Reveal (#252) */}
      <div
        className={`mobile-drawer-backdrop ${menuOpen ? 'open' : ''}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden={!menuOpen}
      >
        <div
          className="mobile-drawer"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="mobile-drawer-head">
            <span>NAVIGATION</span>
            <button onClick={() => setMenuOpen(false)} aria-label="Close menu">
              <X size={20} />
            </button>
          </div>
          <div className="mobile-drawer-links">
            {NAV_ITEMS.map((x, idx) => (
              <a
                key={x}
                href={`#${x.toLowerCase()}`}
                style={{ transitionDelay: `${idx * 55}ms` }}
                onClick={() => setMenuOpen(false)}
              >
                <span>0{idx + 1}</span>
                {x}
              </a>
            ))}
          </div>
          <div className="mobile-drawer-footer">
            <a className="mobile-drawer-phone" href={`tel:${company.phoneRaw}`}>
              <Phone size={16} /> {company.phoneDisplay}
            </a>
            <a
              className="button button-gold mobile-drawer-cta"
              href="#consult"
              onClick={() => setMenuOpen(false)}
            >
              Book Site Visit <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </div>

      <main className="site-main">
        {/* Hero with Curtain Reveal (#77), Line-by-Line Mask (#53/#56), Parallax (#86) & Light Beam (#215) */}
        <section className="hero" id="home">
          <div className="hero-beam" aria-hidden="true" />
          <div
            className="hero-image-wrap"
            style={{ transform: `translate3d(0, ${scrollY * 0.14}px, 0)` }}
          >
            <div className="hero-image" />
          </div>

          <div className="container hero-content">
            <div className="hero-split">
              <div className="hero-left">
                <div className="eyebrow hero-eyebrow hero-anim-1">
                  <span className="eyebrow-line draw-line" /> REAL ESTATE · BUY &amp; SELL LAND · BUILD
                  <span className="eyebrow-city">MUMBAI · BANGALORE · PUNE</span>
                </div>
                <div className="hero-copy">
                  <h1>
                    <span className="line-mask">
                      <span className="line-inner line-1">Buy Clear-Title Land.</span>
                    </span>
                    <span className="line-mask">
                      <span className="line-inner line-2">
                        <em>Sell Fast. Build Right.</em>
                      </span>
                    </span>
                  </h1>
                  <p className="hero-lead hero-anim-3">
                    Buy verified plots, sell your land directly, or build homes
                    and offices—with 30-year title checks and RERA approvals.
                  </p>
                  <div className="hero-buttons hero-anim-4">
                    <a className="button button-gold" href="#projects">
                      Browse Plots &amp; Properties <span className="button-count">08</span>
                      <ArrowUpRight size={17} />
                    </a>
                    <a
                      className="button button-outline"
                      href={wa(
                        'Hello Aurella Estates, I would like to sell my land or get free property advice.'
                      )}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <MessageCircle size={17} /> Sell Your Land / Free Advice
                    </a>
                  </div>
                  <div className="hero-note hero-anim-4">
                    <ShieldCheck size={16} /> 100% Verified Papers · Zero Middlemen
                  </div>
                </div>
              </div>

              <div className="hero-spotlight hero-anim-4">
                <div className="spotlight-header">
                  <span className="status-pill ongoing">
                    <i /> Featured Property
                  </span>
                  <span className="spotlight-city">{featuredProject.city}</span>
                </div>
                <div className="spotlight-img-wrap">
                  <img
                    src={featuredProject.image}
                    alt={featuredProject.name}
                  />
                  <span className="spotlight-price">
                    {featuredProject.price}
                  </span>
                </div>
                <div className="spotlight-body">
                  <div className="spotlight-loc">
                    <MapPin size={13} /> {featuredProject.locality}
                  </div>
                  <h3>{featuredProject.name}</h3>
                  <p>
                    {featuredProject.type} · {featuredProject.area}
                  </p>
                  <div className="spotlight-meta">
                    <span>{featuredProject.inventory}</span>
                    <span>{featuredProject.milestone}</span>
                  </div>
                  <button
                    type="button"
                    className="spotlight-btn"
                    onClick={() => openProject(featuredProject)}
                  >
                    View Property &amp; Pricing <ArrowUpRight size={15} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="container metric-strip">
            {company.metrics.map((m) => (
              <div className="metric" key={m.label}>
                <AnimatedMetric
                  value={m.value}
                  suffix={m.suffix}
                  decimals={m.decimals}
                  pad={m.pad}
                />
                <div className="metric-label">{m.label}</div>
              </div>
            ))}
          </div>
        </section>

        <div className="trust-marquee" aria-label="Compliance and approvals">
          <div className="marquee-track">
            {[...trustSignals, ...trustSignals].map((item, idx) => (
              <span className="marquee-item" key={`${item}-${idx}`}>
                <ShieldCheck size={14} /> {item}
              </span>
            ))}
          </div>
        </div>

        <section className="intro section-pad" id="about">
          <div className="container intro-grid">
            <div className="intro-visual reveal curtain-reveal">
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85"
                alt="Modern architecture and landscaped property by Aurella Estates"
              />
              <div className="visual-caption">
                <span className="caption-index">AE / 01</span>
                <span>Thoughtful land. Enduring value.</span>
              </div>
              <div className="visual-stamp">
                <span>ESTATE</span>
                <b>AE</b>
                <span>DEVELOPMENT</span>
              </div>
            </div>
            <div className="intro-copy reveal">
              <div className="eyebrow">
                <span className="eyebrow-line draw-line" /> WHY CHOOSE AURELLA
              </div>
              <h2 className="word-reveal">
                Simple, safe real estate
                <br />
                <em>for buyers &amp; landowners.</em>
              </h2>
              <p className="section-lead">
                We verify every document, offer an honest price, and guide you
                from your first site visit to registration.
              </p>
              <div className="pillar-list">
                <div className="pillar">
                  <span className="pillar-icon">
                    <FileCheck2 />
                  </span>
                  <div>
                    <h3>Verified Land Papers</h3>
                    <p>
                      30 years of ownership records, 7/12 extracts, and
                      boundaries checked before every deal.
                    </p>
                  </div>
                </div>
                <div className="pillar">
                  <span className="pillar-icon">
                    <HardHat />
                  </span>
                  <div>
                    <h3>Direct Land Buying</h3>
                    <p>
                      Fair valuation and direct purchase or partnership for
                      agricultural, NA, and city land.
                    </p>
                  </div>
                </div>
                <div className="pillar">
                  <span className="pillar-icon">
                    <Compass />
                  </span>
                  <div>
                    <h3>Ready Plots &amp; Builds</h3>
                    <p>
                      Gated plots with roads, water, and power, plus complete
                      home and office construction.
                    </p>
                  </div>
                </div>
              </div>
              <a className="text-link draw-underline" href="#consult">
                Talk to a property advisor <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </section>

        {/* Pinned Architectural Showcase (#28 + #81 Crossfade) */}
        <section className="process section-pad" id="process">
          <div className="container">
            <div className="section-heading reveal">
              <div>
                <div className="eyebrow">
                  <span className="eyebrow-line draw-line" /> HOW IT WORKS
                </div>
                <h2>
                  4 simple steps from
                  <br />
                  <em>first call to registration.</em>
                </h2>
              </div>
              <p>
                Four clear steps from your first enquiry to Sub-Registrar
                handover.
              </p>
            </div>

            <div className="pinned-showcase">
              <div className="pinned-media">
                <div className="pinned-frame">
                  {processStages.map((st, idx) => (
                    <img
                      key={st.step}
                      src={st.image}
                      alt={st.title}
                      className={`crossfade-img ${activeStage === idx ? 'active' : ''}`}
                    />
                  ))}
                  <div className="pinned-overlay">
                    <span className="pinned-badge">
                      <Layers size={14} /> STAGE {currentStage.step} ·{' '}
                      {currentStage.duration}
                    </span>
                    <div className="pinned-meta">
                      <small>{currentStage.locationTag}</small>
                      <h4>{currentStage.title}</h4>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pinned-narrative">
                {processStages.map((st, idx) => (
                  <div
                    key={st.step}
                    ref={(el) => {
                      stageRefs.current[idx] = el;
                    }}
                    data-stage={idx}
                    className={`stage-card ${activeStage === idx ? 'active' : ''}`}
                    onClick={() => setActiveStage(idx)}
                  >
                    <div className="stage-card-head">
                      <span className="process-num">{st.step}</span>
                      <div>
                        <small>{st.duration}</small>
                        <h3>{st.title}</h3>
                      </div>
                    </div>
                    <p>{st.description}</p>
                    <ul className="stage-deliverables">
                      {st.deliverables.map((d) => (
                        <li key={d}>
                          <CheckCircle2 size={15} />
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="services section-pad" id="verticals">
          <div className="container">
            <div className="section-heading reveal">
              <div>
                <div className="eyebrow">
                  <span className="eyebrow-line draw-line" /> HOW WE CAN HELP YOU
                </div>
                <h2>
                  Buy, sell, or build
                  <br />
                  <em>all in one place.</em>
                </h2>
              </div>
              <p>
                Buying, selling, or building—one team handles every step.
              </p>
            </div>
            <div className="service-grid">
              {services.map((s, i) => (
                <article
                  className="service-card reveal"
                  key={s.number}
                  style={{ transitionDelay: `${i * 90}ms` }}
                >
                  <div className="service-top">
                    <span>{s.number} / 03</span>
                    {i === 0 ? (
                      <LandPlot />
                    ) : i === 1 ? (
                      <Building2 />
                    ) : (
                      <ShieldCheck />
                    )}
                  </div>
                  <div className="service-audience">{s.audience}</div>
                  <h3>{s.title}</h3>
                  <p>{s.description}</p>
                  <ul>
                    {s.items.map((item) => (
                      <li key={item}>
                        <Check size={15} />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={wa(baseMessage(s.title))}
                    target="_blank"
                    rel="noreferrer"
                    className="service-link"
                  >
                    Inquire via WhatsApp <ArrowUpRight size={16} />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="portfolio section-pad" id="projects">
          <div className="container">
            <div className="section-heading reveal">
              <div>
                <div className="eyebrow">
                  <span className="eyebrow-line draw-line" /> PLOTS, HOMES &amp; OFFICES
                </div>
                <h2>
                  Verified properties
                  <br />
                  <em>ready for you.</em>
                </h2>
              </div>
              <p>
                Click any property for plot sizes, prices, and RERA details.
              </p>
            </div>
            <div className="filters reveal">
              <div className="filter-tabs">
                {['All Projects', 'Active Projects', 'Completed Projects'].map(
                  (t) => (
                    <button
                      key={t}
                      className={status === t ? 'active' : ''}
                      onClick={() => setStatus(t)}
                    >
                      {t}
                      <span>
                        {t === 'All Projects'
                          ? '08'
                          : t === 'Active Projects'
                            ? '02'
                            : '06'}
                      </span>
                    </button>
                  )
                )}
              </div>
              <div className="city-filters">
                <MapPin size={15} />
                {['All Cities', 'Mumbai', 'Bangalore', 'Pune'].map((c) => (
                  <button
                    key={c}
                    className={city === c ? 'active' : ''}
                    onClick={() => setCity(c)}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
            <div className="project-grid">
              {visibleProjects.map((p, i) => (
                <button
                  className="project-card"
                  key={`${status}-${city}-${p.id}`}
                  onClick={() => openProject(p)}
                  style={{ animationDelay: `${i * 65}ms` }}
                >
                  <div className="project-photo">
                    <img
                      src={p.image}
                      alt={`${p.name} development in ${p.city}`}
                      loading="lazy"
                    />
                    <span
                      className={`status-pill ${p.status === 'Active' ? 'ongoing' : 'complete'}`}
                    >
                      <i />{' '}
                      {p.status === 'Active' ? 'Ongoing' : 'Completed'}
                    </span>
                    <span className="city-badge">{p.city}</span>
                    <span className="price-pill">{p.price}</span>
                    <span className="project-open" aria-hidden="true">
                      <ArrowUpRight size={18} />
                    </span>
                  </div>
                  <div className="project-info">
                    <div className="project-location">
                      <MapPin size={14} />
                      <span>{p.locality}</span>
                      <span className="loc-dot">•</span>
                      <span className="project-type-inline">{p.type}</span>
                    </div>
                    <h3>{p.name}</h3>
                    <p className="project-summary">{p.summary}</p>
                    <ul className="project-card-highlights">
                      {p.highlights.slice(0, 2).map((h) => (
                        <li key={h}>
                          <CheckCircle2 size={14} />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="project-meta">
                      <div>
                        <small>AREA</small>
                        <b>{p.area}</b>
                      </div>
                      <div>
                        <small>STATUS</small>
                        <b>{p.inventory}</b>
                      </div>
                      <div className="project-cta-label">
                        View Details <ArrowUpRight size={14} />
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
            <div className="portfolio-foot">
              <span>
                SHOWING {String(visibleProjects.length).padStart(2, '0')} OF 08
                DEVELOPMENTS
              </span>
              <a href="#consult" className="text-link draw-underline">
                Request project brochure &amp; site visit{' '}
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </section>

        <section className="presence section-pad" id="branches">
          <div className="container">
            <div className="section-heading reveal">
              <div>
                <div className="eyebrow">
                  <span className="eyebrow-line draw-line" /> VISIT OUR OFFICES
                </div>
                <h2>
                  Meet our local teams
                  <br />
                  <em>in person.</em>
                </h2>
              </div>
              <p>
                Visit our city desks to check papers, discuss pricing, or book a
                site visit.
              </p>
            </div>
            <div className="branch-grid">
              {branches.map((b, i) => (
                <article
                  className="branch-card reveal"
                  key={b.city}
                  style={{ transitionDelay: `${i * 90}ms` }}
                >
                  <div className="branch-number">0{i + 1} — REGIONAL OFFICE</div>
                  <div className="branch-icon">
                    <MapPin />
                  </div>
                  <h3>{b.city}</h3>
                  <p>{b.focus}</p>
                  <div className="branch-address">
                    <span>OFFICE ADDRESS</span>
                    <b>{b.address}</b>
                    <small className="branch-hours">
                      <Clock size={12} /> {b.hours}
                    </small>
                  </div>
                  <a
                    href={wa(
                      `Hello Aurella Estates, please connect me with your ${b.city} office.`
                    )}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Connect with {b.city} Desk <ArrowUpRight size={15} />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="reviews section-pad" id="reviews">
          <div className="container reviews-layout">
            <div className="reviews-heading reveal">
              <div className="eyebrow">
                <span className="eyebrow-line draw-line" /> REAL CLIENT STORIES
              </div>
              <h2>
                Why families &amp; landowners
                <br />
                <em>trust us.</em>
              </h2>
              <div className="rating-lockup">
                <div className="rating-number">
                  4.9 <span>★</span>
                </div>
                <div>
                  <div className="stars">★★★★★</div>
                  <small>
                    Rated by 350+ plot buyers, landowners &amp; partners
                  </small>
                </div>
              </div>
            </div>
            <div className="review-list">
              {testimonials.map((t, i) => (
                <article
                  className="review-card reveal"
                  key={t.name}
                  style={{ transitionDelay: `${i * 90}ms` }}
                >
                  <Quote className="quote-mark" />
                  <div className="review-role">{t.role}</div>
                  <p>“{t.quote}”</p>
                  <div className="review-author">
                    <span className="author-dot">0{i + 1}</span>
                    <div>
                      <b>{t.name}</b>
                      <small>{t.project}</small>
                    </div>
                    <span className="review-verified">
                      <CheckCircle2 size={13} /> Verified Client
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="consult section-pad" id="consult">
          <div className="container consult-wrap">
            <div className="consult-copy reveal">
              <div className="eyebrow">
                <span className="eyebrow-line draw-line" /> TALK TO US TODAY
              </div>
              <h2>
                Looking to buy, sell,
                <br />
                <em>or build on land?</em>
              </h2>
              <p>
                Share what you need—our local advisor will reply with matching
                plots or a free land valuation.
              </p>
              <div className="consult-contact">
                <a href={`tel:${company.phoneRaw}`}>
                  <Phone size={18} />
                  <span>
                    <small>CALL OUR DIRECT ADVISORY DESK</small>
                    <b>{company.phoneDisplay}</b>
                  </span>
                </a>
                <button type="button" onClick={copyPhone}>
                  <Clipboard size={15} />
                  {copied ? 'Copied!' : 'Copy number'}
                </button>
              </div>
            </div>
            <form
              className={`enquiry-form reveal ${formShake ? 'form-shake' : ''}`}
              onSubmit={submitEnquiry}
              noValidate
            >
              <div className="form-heading">
                <div>
                  <span>DIRECT CONSULTATION</span>
                  <h3>How can we help?</h3>
                </div>
                <span className="form-step">
                  <Sparkles size={14} /> Instant Connect
                </span>
              </div>
              <label>Your requirement</label>
              <div className="intent-options">
                {[
                  'Buy Plot / Property',
                  'Sell My Land',
                  'Construction / JV Partnership',
                ].map((x) => (
                  <button
                    type="button"
                    key={x}
                    onClick={() => setIntent(x)}
                    className={intent === x ? 'selected' : ''}
                  >
                    {x}
                    {intent === x && <CheckCircle2 size={15} />}
                  </button>
                ))}
              </div>
              <div className="form-row">
                <div className="field">
                  <label htmlFor="visitor-name">Your name *</label>
                  <input
                    id="visitor-name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Enter your full name"
                    className={formShake && !form.name.trim() ? 'input-error' : ''}
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="visitor-city">Preferred city</label>
                  <select
                    id="visitor-city"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                  >
                    {['Mumbai', 'Bangalore', 'Pune'].map((x) => (
                      <option key={x}>{x}</option>
                    ))}
                  </select>
                </div>
              </div>
              {intent === 'Buy Plot / Property' && (
                <div className="form-row">
                  <div className="field">
                    <label htmlFor="property-type">Property type</label>
                    <select
                      id="property-type"
                      value={form.property}
                      onChange={(e) =>
                        setForm({ ...form, property: e.target.value })
                      }
                    >
                      {[
                        'Residential plot',
                        'NA plot',
                        'Commercial property',
                        'Residential apartment',
                      ].map((x) => (
                        <option key={x}>{x}</option>
                      ))}
                    </select>
                  </div>
                  <div className="field">
                    <label htmlFor="budget">Budget range</label>
                    <input
                      id="budget"
                      value={form.budget}
                      onChange={(e) =>
                        setForm({ ...form, budget: e.target.value })
                      }
                      placeholder="e.g. ₹75L – ₹1.5 Cr"
                    />
                  </div>
                </div>
              )}
              {intent === 'Sell My Land' && (
                <div className="form-row">
                  <div className="field">
                    <label htmlFor="land-area">Approx. land area</label>
                    <input
                      id="land-area"
                      value={form.area}
                      onChange={(e) =>
                        setForm({ ...form, area: e.target.value })
                      }
                      placeholder="e.g. 2.5 acres"
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="land-category">Land category</label>
                    <select
                      id="land-category"
                      value={form.landCategory}
                      onChange={(e) =>
                        setForm({ ...form, landCategory: e.target.value })
                      }
                    >
                      {[
                        'Agricultural',
                        'NA / Converted',
                        'Commercial / Industrial',
                      ].map((x) => (
                        <option key={x}>{x}</option>
                      ))}
                    </select>
                  </div>
                </div>
              )}
              {intent === 'Construction / JV Partnership' && (
                <div className="form-row">
                  <div className="field">
                    <label htmlFor="jv-area">Land size</label>
                    <input
                      id="jv-area"
                      value={form.area}
                      onChange={(e) =>
                        setForm({ ...form, area: e.target.value })
                      }
                      placeholder="e.g. 5 acres"
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="scope">Construction scope</label>
                    <select
                      id="scope"
                      value={form.scope}
                      onChange={(e) =>
                        setForm({ ...form, scope: e.target.value })
                      }
                    >
                      {[
                        'Turnkey construction',
                        'Plotted development',
                        'Joint Venture (JV)',
                        'Residential / commercial build',
                      ].map((x) => (
                        <option key={x}>{x}</option>
                      ))}
                    </select>
                  </div>
                </div>
              )}
              <button className="button button-gold submit-button" type="submit">
                Send details on WhatsApp <ArrowUpRight size={17} />
              </button>
              <p className="form-privacy">
                <ShieldCheck size={14} /> Connects directly to our regional
                advisory desk on WhatsApp.
              </p>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-main">
            <div>
              <Brand />
              <p className="footer-tagline">
                Land • Construction • Realty
                <br />
                Building institutional-grade clarity into every property
                decision across Mumbai, Bangalore &amp; Pune.
              </p>
            </div>
            <div className="footer-links">
              <div>
                <span>EXPLORE</span>
                <a href="#about">About us</a>
                <a href="#process">Delivery process</a>
                <a href="#verticals">Our verticals</a>
                <a href="#projects">Developments</a>
              </div>
              <div>
                <span>CONNECT</span>
                <a href="#branches">Regional offices</a>
                <a href="#reviews">Client reviews</a>
                <a href="#consult">Book a site visit</a>
              </div>
              <div>
                <span>DIRECT DESK</span>
                <a href={`tel:${company.phoneRaw}`}>{company.phoneDisplay}</a>
                <a href={`mailto:${company.email}`}>{company.email}</a>
                <a
                  href={wa('Hello Aurella Estates, I would like to know more.')}
                  target="_blank"
                  rel="noreferrer"
                >
                  WhatsApp Advisory <ArrowUpRight size={13} />
                </a>
                <button type="button" onClick={copyPhone}>
                  {copied ? 'Number Copied!' : 'Copy phone number'}
                </button>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} Aurella Estates Pvt. Ltd. All rights
              reserved.
            </span>
            <span>Mumbai &nbsp;·&nbsp; Bangalore &nbsp;·&nbsp; Pune</span>
            <a href="#home">BACK TO TOP ↑</a>
          </div>
          <p className="disclaimer">
            RERA &amp; Compliance Notice: Project specifications, plot
            dimensions, pricing, and possession timelines are subject to
            sanctioned plans and statutory approvals under MahaRERA / Karnataka
            RERA. Please verify individual project fact sheets with our
            advisory desk before allotment.
          </p>
        </div>
      </footer>

      <a
        className="floating-wa"
        href={wa('Hello Aurella Estates, I would like to make an enquiry.')}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Aurella Estates on WhatsApp"
      >
        <MessageCircle size={20} />
        <span>Let's talk</span>
      </a>

      {/* Detail Modal with Crossfade Gallery (#81) & Entrance Animation (#242) */}
      {selected && (
        <div
          className="modal-backdrop"
          role="presentation"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setSelected(null);
          }}
        >
          <div
            className="project-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            <button
              className="modal-close"
              onClick={() => setSelected(null)}
              aria-label="Close project details"
            >
              <X />
            </button>
            <div className="modal-image">
              {selected.gallery.map((imgUrl, idx) => (
                <img
                  key={imgUrl}
                  src={imgUrl}
                  alt={`${selected.name} view ${idx + 1}`}
                  className={`crossfade-img ${activeSlide === idx ? 'active' : ''}`}
                />
              ))}
              <span
                className={`status-pill ${selected.status === 'Active' ? 'ongoing' : 'complete'}`}
              >
                <i />
                {selected.status === 'Active'
                  ? 'Ongoing Development'
                  : 'Completed Project'}
              </span>
              <div className="modal-gallery-dots" aria-label="Gallery slides">
                {selected.gallery.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className={activeSlide === idx ? 'active' : ''}
                    onClick={() => setActiveSlide(idx)}
                    aria-label={`View image ${idx + 1}`}
                  />
                ))}
              </div>
            </div>
            <div className="modal-body">
              <div className="project-location">
                <MapPin size={14} />
                <span>
                  {selected.locality} • {selected.type}
                </span>
              </div>
              <h2 id="modal-title">{selected.name}</h2>

              <div className="modal-tabs" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={modalTab === 'overview'}
                  className={modalTab === 'overview' ? 'active' : ''}
                  onClick={() => setModalTab('overview')}
                >
                  Overview &amp; Pricing
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={modalTab === 'specs'}
                  className={modalTab === 'specs' ? 'active' : ''}
                  onClick={() => setModalTab('specs')}
                >
                  Specs &amp; Highlights
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={modalTab === 'legal'}
                  className={modalTab === 'legal' ? 'active' : ''}
                  onClick={() => setModalTab('legal')}
                >
                  Location &amp; RERA
                </button>
              </div>

              {modalTab === 'overview' && (
                <div className="modal-tab-pane">
                  <p>{selected.summary}</p>
                  <div className="modal-spec">
                    <div>
                      <small>PROJECT AREA</small>
                      <b>{selected.area}</b>
                    </div>
                    <div>
                      <small>INDICATIVE PRICING</small>
                      <b>{selected.price}</b>
                    </div>
                    <div>
                      <small>INVENTORY &amp; STATUS</small>
                      <b>{selected.inventory}</b>
                    </div>
                    <div>
                      <small>TIMELINE</small>
                      <b>{selected.milestone}</b>
                    </div>
                  </div>
                </div>
              )}

              {modalTab === 'specs' && (
                <div className="modal-tab-pane">
                  <h4>Key Project Highlights</h4>
                  <ul className="modal-highlights">
                    {selected.highlights.map((x) => (
                      <li key={x}>
                        <CheckCircle2 size={16} />
                        {x}
                      </li>
                    ))}
                  </ul>
                  <div className="modal-detail">
                    <b>Development brief</b>
                    <p>{selected.specification}</p>
                  </div>
                </div>
              )}

              {modalTab === 'legal' && (
                <div className="modal-tab-pane">
                  <div className="modal-rera-box">
                    <small>RERA / STATUTORY REGISTRATION</small>
                    <b>{selected.reraId}</b>
                  </div>
                  <div className="modal-detail">
                    <b>Location &amp; Access</b>
                    <p>{selected.locationNote}</p>
                    <b>Approvals &amp; Title</b>
                    <p>{selected.verification}</p>
                  </div>
                </div>
              )}

              <a
                className="button button-gold modal-cta"
                href={wa(
                  `Hello Aurella Estates, I would like the RERA fact sheet and a site visit for ${selected.name} in ${selected.city}.`
                )}
                target="_blank"
                rel="noreferrer"
              >
                Request Fact Sheet &amp; Site Visit <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
