import { useEffect, useMemo, useRef, useState, type CSSProperties, type FormEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clipboard,
  Clock,
  Layers,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Search,
  X,
} from 'lucide-react';
import {
  branches,
  company,
  processStages,
  projects,
  services,
  testimonials,
  type Project,
} from './data/aurellaData';

const wa = (message: string) =>
  `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(message)}`;

const NAV_ITEMS = [
  { label: 'Properties', href: '#properties' },
  { label: 'Services', href: '#services' },
  { label: 'How It Works', href: '#process' },
  { label: 'Offices', href: '#about' },
];

function Brand() {
  return (
    <a className="brand" href="#top" aria-label="Aurella Estates home">
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 38 36" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M4 30L14 6L24 30"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
          <path
            d="M8.5 20H32"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="square"
          />
          <path
            d="M33 12H24V28H33"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
        </svg>
      </span>
      <span className="brand-copy">
        <b>AURELLA</b>
        <small>ESTATES</small>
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
          const duration = 1100;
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
    <div className="proof-val" ref={ref}>
      {formatted}
      {suffix}
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Finder bar state
  const [finderTab, setFinderTab] = useState<'buy' | 'sell' | 'build'>('buy');
  const [finderCity, setFinderCity] = useState('All Cities');
  const [finderType, setFinderType] = useState('All Types');
  const [finderExtra, setFinderExtra] = useState('');

  // Portfolio filters
  const [status, setStatus] = useState('All Projects');
  const [city, setCity] = useState('All Cities');
  const [typeFilter, setTypeFilter] = useState('All Types');

  // Modal & carousel states
  const [selected, setSelected] = useState<Project | null>(null);
  const [modalTab, setModalTab] = useState<'overview' | 'specs' | 'legal'>('overview');
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeStage, setActiveStage] = useState(0);
  const [reviewIdx, setReviewIdx] = useState(0);

  // Nav underline
  const [navIndicator, setNavIndicator] = useState({ left: 0, width: 0, opacity: 0 });
  const navRef = useRef<HTMLDivElement>(null);

  // Contact form
  const [intent, setIntent] = useState('Buying a plot or home');
  const [formShake, setFormShake] = useState(false);
  const [callbackSent, setCallbackSent] = useState(false);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    city: 'Mumbai',
    details: '',
  });
  const [copied, setCopied] = useState(false);

  const visibleProjects = useMemo(
    () =>
      projects.filter((p) => {
        const matchStatus =
          status === 'All Projects' ||
          p.status === status.replace(' Projects', '');
        const matchCity = city === 'All Cities' || p.city === city;
        const matchType =
          typeFilter === 'All Types' ||
          (typeFilter === 'Plots' && p.type.toLowerCase().includes('plot')) ||
          (typeFilter === 'Homes' &&
            (p.type.toLowerCase().includes('apartment') ||
              p.type.toLowerCase().includes('bhk'))) ||
          (typeFilter === 'Commercial' &&
            (p.type.toLowerCase().includes('office') ||
              p.type.toLowerCase().includes('commercial') ||
              p.type.toLowerCase().includes('warehouse')));
        return matchStatus && matchCity && matchType;
      }),
    [status, city, typeFilter]
  );

  const openProject = (p: Project) => {
    setModalTab('overview');
    setActiveSlide(0);
    setSelected(p);
  };

  const handleFinderSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (finderTab === 'buy') {
      setCity(finderCity);
      setTypeFilter(finderType);
      setStatus('All Projects');
      document.getElementById('properties')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      setIntent(
        finderTab === 'sell'
          ? 'Selling my land'
          : 'Building on my land (JV / Turnkey)'
      );
      setForm((prev) => ({
        ...prev,
        city: finderCity === 'All Cities' ? 'Mumbai' : finderCity,
        details: finderExtra || prev.details,
      }));
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNavHover = (el: HTMLElement | null) => {
    if (!el || !navRef.current) return;
    setNavIndicator({
      left: el.offsetLeft,
      width: el.offsetWidth,
      opacity: 1,
    });
  };

  const submitCallback = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setFormShake(true);
      window.setTimeout(() => setFormShake(false), 450);
      return;
    }
    setCallbackSent(true);
  };

  const sendWhatsApp = () => {
    if (!form.name.trim()) {
      setFormShake(true);
      window.setTimeout(() => setFormShake(false), 450);
      return;
    }
    const msg = [
      `Hello Aurella Estates, I'd like to discuss a requirement.`,
      `Name: ${form.name.trim()}`,
      form.phone ? `Phone: ${form.phone}` : '',
      `Requirement: ${intent}`,
      `City: ${form.city}`,
      form.details ? `Details: ${form.details}` : '',
    ]
      .filter(Boolean)
      .join('\n');
    window.open(wa(msg), '_blank', 'noopener,noreferrer');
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
  const currentReview = testimonials[reviewIdx];

  return (
    <div
      className="page-shell"
      id="top"
      style={{ '--sp': scrollProgress } as CSSProperties}
    >
      <div className="ambient-scroll-bg" aria-hidden="true">
        <div className="ambient-grid" />
        <div className="ambient-glow" />
      </div>
      <div
        className="scroll-progress"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      {/* Overlaid Editorial Header */}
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
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onMouseEnter={(e) => handleNavHover(e.currentTarget)}
              >
                {item.label}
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
            <a className="nav-cta" href="#contact">
              BOOK A CONSULTATION <ArrowUpRight size={14} />
            </a>
          </div>
          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </header>

      {/* Mobile Drawer */}
      <div
        className={`mobile-drawer-backdrop ${menuOpen ? 'open' : ''}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden={!menuOpen}
      >
        <div className="mobile-drawer" onClick={(e) => e.stopPropagation()}>
          <div className="mobile-drawer-head">
            <span>MENU</span>
            <button onClick={() => setMenuOpen(false)} aria-label="Close menu">
              <X size={20} />
            </button>
          </div>
          <div className="mobile-drawer-links">
            {NAV_ITEMS.map((item, idx) => (
              <a
                key={item.label}
                href={item.href}
                style={{ transitionDelay: `${idx * 50}ms` }}
                onClick={() => setMenuOpen(false)}
              >
                <span>0{idx + 1}</span>
                {item.label}
              </a>
            ))}
          </div>
          <div className="mobile-drawer-footer">
            <a className="mobile-drawer-phone" href={`tel:${company.phoneRaw}`}>
              <Phone size={15} /> {company.phoneDisplay}
            </a>
            <a
              className="btn-solid mobile-drawer-cta"
              href="#contact"
              onClick={() => setMenuOpen(false)}
            >
              BOOK A CONSULTATION <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </div>

      <main>
        {/* Sticky Scroll-Zoom Hero Stage */}
        <div className="hero-stage">
          <section className="hero">
            <div className="hero-bg-wrap">
              <div
                className="hero-bg"
                style={{
                  transform: `scale(${1 + Math.min(scrollY / 420, 1) * 0.28})`,
                }}
              />
            </div>
            <div className="hero-scrim" />

          <div className="container hero-inner">
            <div className="hero-copy">
              <div className="eyebrow eyebrow-light hero-anim-1">
                <span className="eyebrow-line" />
                INDEPENDENT LAND &amp; REAL ESTATE ADVISORY
              </div>
              <h1>
                <span className="line-mask">
                  <span className="line-inner line-1">Buy clear-title land.</span>
                </span>
                <span className="line-mask">
                  <span className="line-inner line-2">
                    <em>Sell fast. Build right.</em>
                  </span>
                </span>
              </h1>
              <p className="hero-sub hero-anim-3">
                Verified residential plots, direct land buying, and turnkey
                construction across Mumbai, Bangalore &amp; Pune — backed by
                30-year title checks and RERA approvals.
              </p>
              <div className="hero-actions hero-anim-4">
                <a className="btn-light" href="#properties">
                  EXPLORE PROPERTIES <ArrowUpRight size={15} />
                </a>
                <a
                  className="text-cta-light"
                  href="#contact"
                  onClick={() => setIntent('Selling my land')}
                >
                  SELL YOUR LAND <ArrowRight size={15} />
                </a>
              </div>
            </div>

            <div className="hero-bottom-bar hero-anim-4">
              <a href="#services" className="scroll-cue">
                <span>SCROLL</span>
                <i />
              </a>
              <div className="proof-strip">
                <div className="proof-item">
                  <AnimatedMetric value={1420} suffix="+" />
                  <div className="proof-label">Acres developed</div>
                </div>
                <div className="proof-item">
                  <AnimatedMetric value={350} suffix="+" />
                  <div className="proof-label">Successful deals</div>
                </div>
                <div className="proof-item">
                  <AnimatedMetric value={4.9} suffix="★" decimals={1} />
                  <div className="proof-label">Client rating</div>
                </div>
              </div>
            </div>
          </div>
        </section>
        </div>

        {/* Floating Finder Bar Overlapping Hero */}
        <section className="finder-wrap" aria-label="Property and land finder">
          <div className="container">
            <form className="finder-card" onSubmit={handleFinderSubmit}>
              <div className="finder-tabs" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={finderTab === 'buy'}
                  className={finderTab === 'buy' ? 'active' : ''}
                  onClick={() => setFinderTab('buy')}
                >
                  BUY PLOT / HOME
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={finderTab === 'sell'}
                  className={finderTab === 'sell' ? 'active' : ''}
                  onClick={() => setFinderTab('sell')}
                >
                  SELL YOUR LAND
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={finderTab === 'build'}
                  className={finderTab === 'build' ? 'active' : ''}
                  onClick={() => setFinderTab('build')}
                >
                  BUILD / JV
                </button>
              </div>

              <div className="finder-fields">
                <div className="finder-field">
                  <label htmlFor="f-city">LOCATION</label>
                  <select
                    id="f-city"
                    value={finderCity}
                    onChange={(e) => setFinderCity(e.target.value)}
                  >
                    <option value="All Cities">All cities (MUM · BLR · PUN)</option>
                    <option value="Mumbai">Mumbai &amp; Navi Mumbai</option>
                    <option value="Bangalore">Bangalore</option>
                    <option value="Pune">Pune</option>
                  </select>
                </div>

                {finderTab === 'buy' ? (
                  <div className="finder-field">
                    <label htmlFor="f-type">PROPERTY TYPE</label>
                    <select
                      id="f-type"
                      value={finderType}
                      onChange={(e) => setFinderType(e.target.value)}
                    >
                      <option value="All Types">All property types</option>
                      <option value="Plots">Residential &amp; NA Plots</option>
                      <option value="Homes">1 &amp; 2 BHK Apartments</option>
                      <option value="Commercial">Offices &amp; Industrial</option>
                    </select>
                  </div>
                ) : (
                  <div className="finder-field">
                    <label htmlFor="f-extra">
                      {finderTab === 'sell' ? 'LAND TYPE' : 'PROJECT SCOPE'}
                    </label>
                    <select
                      id="f-extra"
                      value={finderExtra}
                      onChange={(e) => setFinderExtra(e.target.value)}
                    >
                      {finderTab === 'sell' ? (
                        <>
                          <option value="Agricultural Land">Agricultural Land</option>
                          <option value="NA / Converted Plot">NA / Converted Land</option>
                          <option value="City / Commercial Parcel">City / Commercial Land</option>
                        </>
                      ) : (
                        <>
                          <option value="Gated Plotted Layout">Gated Plotted Layout</option>
                          <option value="Residential / Commercial Build">Residential / Commercial Build</option>
                          <option value="Joint Venture Partnership">Joint Venture (JV)</option>
                        </>
                      )}
                    </select>
                  </div>
                )}

                <div className="finder-field">
                  <label htmlFor="f-budget">
                    {finderTab === 'buy' ? 'BUDGET' : 'APPROX. AREA'}
                  </label>
                  {finderTab === 'buy' ? (
                    <select id="f-budget">
                      <option>Any budget</option>
                      <option>₹60L – ₹1 Cr</option>
                      <option>₹1 Cr – ₹2 Cr</option>
                      <option>₹2 Cr+</option>
                    </select>
                  ) : (
                    <input
                      id="f-budget"
                      placeholder="e.g. 2.5 acres / 10,000 sq ft"
                      value={finderExtra}
                      onChange={(e) => setFinderExtra(e.target.value)}
                    />
                  )}
                </div>
              </div>

              <button type="submit" className="finder-submit">
                <Search size={15} />
                {finderTab === 'buy'
                  ? 'SEARCH PROPERTIES'
                  : 'GET FREE VALUATION & ADVICE'}
              </button>
            </form>
          </div>
        </section>

        {/* Services Band (Warm Paper) */}
        <section className="band-paper section-pad" id="services">
          <div className="container">
            <div className="section-head reveal">
              <div>
                <div className="eyebrow">
                  <span className="eyebrow-line" /> OUR EXPERTISE
                </div>
                <h2>
                  One team. <em>Every move.</em>
                </h2>
              </div>
              <p className="section-sub">
                Whether you are buying your first plot, selling family land, or
                constructing a building—every deal gets the same legal clarity
                and personal care.
              </p>
            </div>

            <div className="services-grid">
              {services.map((s, i) => (
                <article
                  key={s.number}
                  className={`service-card reveal ${i === 1 ? 'inverted' : ''}`}
                  style={{ transitionDelay: `${i * 80}ms` }}
                >
                  <div className="service-num">{s.number}</div>
                  <h3>{s.title}</h3>
                  <p>{s.description}</p>
                  <ul className="service-bullets">
                    {s.items.map((item) => (
                      <li key={item}>
                        <CheckCircle2 size={14} /> {item}
                      </li>
                    ))}
                  </ul>
                  <a
                    className="service-action"
                    href={
                      i === 0
                        ? '#properties'
                        : '#contact'
                    }
                    onClick={() => {
                      if (i === 1) setIntent('Selling my land');
                      if (i === 2) setIntent('Building on my land (JV / Turnkey)');
                    }}
                  >
                    {i === 0
                      ? 'EXPLORE PLOTS & HOMES'
                      : i === 1
                        ? 'SELL YOUR LAND'
                        : 'DISCUSS A PROJECT'}{' '}
                    <ArrowRight size={14} />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Properties Band (Soft Cream) */}
        <section className="band-cream section-pad" id="properties">
          <div className="container">
            <div className="section-head reveal">
              <div>
                <div className="eyebrow">
                  <span className="eyebrow-line" /> HANDPICKED OPPORTUNITIES
                </div>
                <h2>
                  Verified <em>properties</em>
                </h2>
              </div>
              <div className="filter-bar">
                <div className="filter-group">
                  {['All Projects', 'Active Projects', 'Completed Projects'].map(
                    (t) => (
                      <button
                        key={t}
                        type="button"
                        className={status === t ? 'active' : ''}
                        onClick={() => setStatus(t)}
                      >
                        {t === 'All Projects'
                          ? 'All'
                          : t === 'Active Projects'
                            ? 'Ongoing'
                            : 'Completed'}
                      </button>
                    )
                  )}
                </div>
                <div className="filter-group">
                  {['All Cities', 'Mumbai', 'Bangalore', 'Pune'].map((c) => (
                    <button
                      key={c}
                      type="button"
                      className={city === c ? 'active' : ''}
                      onClick={() => setCity(c)}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="project-grid">
              {visibleProjects.map((p, i) => (
                <button
                  type="button"
                  key={`${status}-${city}-${typeFilter}-${p.id}`}
                  className="project-card"
                  style={{ animationDelay: `${i * 55}ms` }}
                  onClick={() => openProject(p)}
                >
                  <div className="project-photo">
                    <img
                      src={p.image}
                      alt={`${p.name} in ${p.city}`}
                      loading="lazy"
                    />
                    <span
                      className={`tag-pill ${p.status === 'Active' ? 'live' : ''}`}
                    >
                      {p.status === 'Active' ? 'Ongoing' : 'Completed'}
                    </span>
                    <span className="city-tag">{p.city}</span>
                  </div>
                  <div className="project-body">
                    <div className="project-loc">
                      <MapPin size={13} /> {p.locality} · <span>{p.type}</span>
                    </div>
                    <div className="project-title-row">
                      <h3>{p.name}</h3>
                      <strong className="project-price">{p.price}</strong>
                    </div>
                    <p className="project-summary">{p.summary}</p>
                    <ul className="project-highlights">
                      {p.highlights.slice(0, 2).map((h) => (
                        <li key={h}>
                          <CheckCircle2 size={14} /> {h}
                        </li>
                      ))}
                    </ul>
                    <div className="project-foot">
                      <span>{p.area}</span>
                      <span>{p.inventory}</span>
                      <span className="view-link">
                        VIEW DETAILS <ArrowUpRight size={14} />
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works — Split Editorial Showcase */}
        <section className="split-feature" id="process">
          <div className="split-media">
            {processStages.map((st, idx) => (
              <img
                key={st.step}
                src={st.image}
                alt={st.title}
                style={{
                  transform: `translate3d(0, ${(scrollProgress - 50) * 0.18}px, 0) scale(${activeStage === idx ? 1.04 : 1.08})`,
                }}
                className={`crossfade-img ${activeStage === idx ? 'active' : ''}`}
              />
            ))}
            <div className="split-media-badge">
              <Layers size={14} /> STEP {currentStage.step} · {currentStage.duration}
            </div>
          </div>
          <div className="split-content">
            <div className="eyebrow eyebrow-light">
              <span className="eyebrow-line" /> HOW IT WORKS
            </div>
            <h2>
              Four simple steps. <em>Zero guesswork.</em>
            </h2>
            <p className="split-lead">
              Click any step below to see how we take a property from initial
              site check to Sub-Registrar handover.
            </p>
            <div className="step-selector">
              {processStages.map((st, idx) => (
                <button
                  key={st.step}
                  type="button"
                  className={`step-btn ${activeStage === idx ? 'active' : ''}`}
                  onClick={() => setActiveStage(idx)}
                >
                  <span>{st.step}</span>
                  <b>{st.title}</b>
                </button>
              ))}
            </div>
            <div className="step-detail" key={currentStage.step}>
              <p>{currentStage.description}</p>
              <ul>
                {currentStage.deliverables.map((d) => (
                  <li key={d}>
                    <CheckCircle2 size={15} /> {d}
                  </li>
                ))}
              </ul>
            </div>
            <a className="btn-light" href="#contact">
              BOOK A FREE SITE VISIT <ArrowUpRight size={15} />
            </a>
          </div>
        </section>

        {/* Offices & Advisory (Warm Paper) */}
        <section className="band-paper section-pad" id="about">
          <div className="container">
            <div className="section-head reveal">
              <div>
                <div className="eyebrow">
                  <span className="eyebrow-line" /> REGIONAL OFFICES
                </div>
                <h2>
                  Local insight. <em>Personal service.</em>
                </h2>
              </div>
              <p className="section-sub">
                Meet our acquisition, legal, and property advisory teams in
                Mumbai, Bangalore, or Pune.
              </p>
            </div>

            <div className="branches-grid">
              {branches.map((b, i) => (
                <article
                  key={b.city}
                  className="branch-card reveal"
                  style={{ transitionDelay: `${i * 80}ms` }}
                >
                  <div className="branch-top">
                    <span>0{i + 1}</span>
                    <MapPin size={18} />
                  </div>
                  <h3>{b.city}</h3>
                  <p>{b.focus}</p>
                  <div className="branch-addr">
                    <small>OFFICE ADDRESS</small>
                    <b>{b.address}</b>
                    <span>
                      <Clock size={12} /> {b.hours}
                    </span>
                  </div>
                  <a
                    href={wa(
                      `Hello Aurella Estates, please connect me with your ${b.city} office.`
                    )}
                    target="_blank"
                    rel="noreferrer"
                  >
                    CONNECT WITH {b.city.toUpperCase()} <ArrowUpRight size={14} />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Client Stories Carousel (Soft Cream) */}
        <section className="band-cream testimonial-section">
          <div className="container testimonial-inner reveal">
            <div className="eyebrow center-eyebrow">
              <span className="eyebrow-line" /> CLIENT STORIES
            </div>
            <h2>
              Trusted for the moves <em>that matter most.</em>
            </h2>
            <div className="quote-box" key={currentReview.name}>
              <p className="quote-text">“{currentReview.quote}”</p>
              <div className="quote-author">
                <span className="author-initials">
                  {currentReview.name
                    .split(' ')
                    .filter((w) => /^[A-Z]/.test(w))
                    .slice(0, 2)
                    .map((w) => w[0])
                    .join('')}
                </span>
                <div>
                  <b>{currentReview.name}</b>
                  <small>
                    {currentReview.role} · {currentReview.project}
                  </small>
                </div>
              </div>
            </div>
            <div className="carousel-controls">
              <button
                type="button"
                aria-label="Previous review"
                onClick={() =>
                  setReviewIdx(
                    (reviewIdx - 1 + testimonials.length) % testimonials.length
                  )
                }
              >
                <ArrowLeft size={16} />
              </button>
              <span>
                0{reviewIdx + 1} / 0{testimonials.length}
              </span>
              <button
                type="button"
                aria-label="Next review"
                onClick={() =>
                  setReviewIdx((reviewIdx + 1) % testimonials.length)
                }
              >
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </section>

        {/* Contact / Consultation Band (Deep Forest) */}
        <section className="contact-band section-pad" id="contact">
          <div className="container contact-grid">
            <div className="contact-copy reveal">
              <div className="eyebrow eyebrow-light">
                <span className="eyebrow-line" /> START A CONVERSATION
              </div>
              <h2>
                Your next move starts <em>here.</em>
              </h2>
              <p>
                Tell us whether you want to buy a plot, sell your land, or
                discuss a construction partnership. You’ll hear back from our
                local advisor within one business day.
              </p>
              <div className="contact-direct">
                <a href={`tel:${company.phoneRaw}`}>
                  <Phone size={17} /> {company.phoneDisplay}
                </a>
                <button type="button" onClick={copyPhone}>
                  <Clipboard size={14} /> {copied ? 'Copied!' : 'Copy number'}
                </button>
              </div>
            </div>

            <form
              className={`contact-form reveal ${formShake ? 'form-shake' : ''}`}
              onSubmit={submitCallback}
              noValidate
            >
              {callbackSent ? (
                <div className="callback-success">
                  <CheckCircle2 size={32} />
                  <h3>Request received</h3>
                  <p>
                    Thank you, <b>{form.name}</b>. Our {form.city} property
                    advisor will reach out shortly regarding{' '}
                    <b>{intent.toLowerCase()}</b>.
                  </p>
                  <button
                    type="button"
                    className="btn-light"
                    onClick={() => setCallbackSent(false)}
                  >
                    SEND ANOTHER ENQUIRY
                  </button>
                </div>
              ) : (
                <>
                  <div className="form-grid-2">
                    <div className="c-field">
                      <label htmlFor="c-name">YOUR NAME *</label>
                      <input
                        id="c-name"
                        placeholder="Your full name"
                        value={form.name}
                        onChange={(e) =>
                          setForm({ ...form, name: e.target.value })
                        }
                        className={
                          formShake && !form.name.trim() ? 'input-error' : ''
                        }
                        required
                      />
                    </div>
                    <div className="c-field">
                      <label htmlFor="c-phone">PHONE OR WHATSAPP</label>
                      <input
                        id="c-phone"
                        placeholder="+91 98XXX XXXXX"
                        value={form.phone}
                        onChange={(e) =>
                          setForm({ ...form, phone: e.target.value })
                        }
                      />
                    </div>
                    <div className="c-field">
                      <label htmlFor="c-intent">I AM INTERESTED IN</label>
                      <select
                        id="c-intent"
                        value={intent}
                        onChange={(e) => setIntent(e.target.value)}
                      >
                        <option>Buying a plot or home</option>
                        <option>Selling my land</option>
                        <option>Building on my land (JV / Turnkey)</option>
                        <option>Commercial office or shop</option>
                      </select>
                    </div>
                    <div className="c-field">
                      <label htmlFor="c-city">PREFERRED CITY</label>
                      <select
                        id="c-city"
                        value={form.city}
                        onChange={(e) =>
                          setForm({ ...form, city: e.target.value })
                        }
                      >
                        <option>Mumbai</option>
                        <option>Bangalore</option>
                        <option>Pune</option>
                      </select>
                    </div>
                  </div>
                  <div className="c-field" style={{ marginTop: 14 }}>
                    <label htmlFor="c-details">
                      BUDGET, LAND SIZE OR LOCATION (OPTIONAL)
                    </label>
                    <input
                      id="c-details"
                      placeholder="e.g. 2.5 acres in Chakan, or ₹80L plot in North Bengaluru"
                      value={form.details}
                      onChange={(e) =>
                        setForm({ ...form, details: e.target.value })
                      }
                    />
                  </div>
                  <div className="contact-actions">
                    <button type="submit" className="btn-light">
                      REQUEST A CALLBACK <ArrowUpRight size={15} />
                    </button>
                    <button
                      type="button"
                      className="btn-outline-light"
                      onClick={sendWhatsApp}
                    >
                      <MessageCircle size={15} /> SEND ON WHATSAPP
                    </button>
                  </div>
                </>
              )}
            </form>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-top">
            <Brand />
            <div className="footer-nav">
              {NAV_ITEMS.map((item) => (
                <a key={item.label} href={item.href}>
                  {item.label}
                </a>
              ))}
              <a href={`tel:${company.phoneRaw}`}>{company.phoneDisplay}</a>
              <a href={`mailto:${company.email}`}>{company.email}</a>
            </div>
          </div>
          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} Aurella Estates Pvt. Ltd. · Mumbai ·
              Bangalore · Pune
            </span>
            <span>
              RERA registered developments · 30-year title verification
            </span>
          </div>
        </div>
      </footer>

      <a
        className="floating-wa"
        href={wa('Hello Aurella Estates, I would like to make an enquiry.')}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={20} />
        <span>WhatsApp</span>
      </a>

      {/* Property Detail Modal */}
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
              <X size={18} />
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
                className={`tag-pill ${selected.status === 'Active' ? 'live' : ''}`}
              >
                {selected.status === 'Active' ? 'Ongoing' : 'Completed'}
              </span>
              <div className="modal-gallery-dots">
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
              <div className="project-loc">
                <MapPin size={14} /> {selected.locality} ·{' '}
                <span>{selected.type}</span>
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
                <div className="modal-pane">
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
                      <small>AVAILABILITY</small>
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
                <div className="modal-pane">
                  <ul className="modal-highlights">
                    {selected.highlights.map((x) => (
                      <li key={x}>
                        <CheckCircle2 size={15} /> {x}
                      </li>
                    ))}
                  </ul>
                  <div className="modal-detail">
                    <b>Project specs</b>
                    <p>{selected.specification}</p>
                  </div>
                </div>
              )}

              {modalTab === 'legal' && (
                <div className="modal-pane">
                  <div className="modal-rera-box">
                    <small>RERA / STATUTORY ID</small>
                    <b>{selected.reraId}</b>
                  </div>
                  <div className="modal-detail">
                    <b>Location</b>
                    <p>{selected.locationNote}</p>
                    <b>Approvals</b>
                    <p>{selected.verification}</p>
                  </div>
                </div>
              )}

              <a
                className="btn-forest modal-cta"
                href={wa(
                  `Hello Aurella Estates, please share the price sheet and site visit details for ${selected.name} in ${selected.city}.`
                )}
                target="_blank"
                rel="noreferrer"
              >
                REQUEST PRICE SHEET &amp; SITE VISIT <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
