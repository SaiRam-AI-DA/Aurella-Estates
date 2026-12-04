import {
  useEffect,
  useRef,
  useState,
  type AnimationEvent,
  type CSSProperties,
  type PointerEvent,
} from 'react';
import { ArrowUpRight, CheckCircle2, MapPin } from 'lucide-react';
import type { Project } from '../data/aurellaData';

type ProjectCardProps = {
  project: Project;
  index: number;
  onSelect: (project: Project, initialSlide?: number) => void;
};

type MotionState = {
  rx: number;
  ry: number;
  px: number;
  py: number;
  mx: number;
  my: number;
  hover: number;
};

const MAX_TILT = 5.5;
const IMG_ZOOM = 0.12;
const IMG_PAN = 3;
const CARD_LIFT = 5;

const REST_STATE: MotionState = {
  rx: 0,
  ry: 0,
  px: 0,
  py: 0,
  mx: 50,
  my: 35,
  hover: 0,
};

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function canUseInteractiveTilt(): boolean {
  if (typeof window === 'undefined') return false;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  return finePointer && !prefersReducedMotion();
}

export function ProjectCard({ project, index, onSelect }: ProjectCardProps) {
  const slotRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLElement>(null);
  const frameRef = useRef<number | null>(null);
  const activeRef = useRef(false);
  const hasPointerPosRef = useRef(false);
  const currentRef = useRef<MotionState>({ ...REST_STATE });
  const targetRef = useRef<MotionState>({ ...REST_STATE });

  const [entered, setEntered] = useState(() => prefersReducedMotion());
  const [settled, setSettled] = useState(() => prefersReducedMotion());
  const [photoSettled, setPhotoSettled] = useState(() => prefersReducedMotion());
  const [cubeFace, setCubeFace] = useState(0);

  const gallery = project.gallery.slice(0, 3);

  const applyStyles = (state: MotionState) => {
    const el = cardRef.current;
    if (!el) return;

    const { rx, ry, px, py, mx, my, hover } = state;
    const imgScale = 1 + hover * IMG_ZOOM;
    const imgX = -px * hover * IMG_PAN;
    const imgY = -py * hover * IMG_PAN;
    const lift = -CARD_LIFT * hover;

    el.style.setProperty('--tilt-x', `${rx.toFixed(3)}deg`);
    el.style.setProperty('--tilt-y', `${ry.toFixed(3)}deg`);
    el.style.setProperty('--tilt-x-num', rx.toFixed(3));
    el.style.setProperty('--tilt-y-num', ry.toFixed(3));
    el.style.setProperty('--card-lift', `${lift.toFixed(2)}px`);
    el.style.setProperty('--spot', hover.toFixed(3));
    el.style.setProperty('--depth', hover.toFixed(3));
    el.style.setProperty('--img-scale', imgScale.toFixed(4));
    el.style.setProperty('--img-x', `${imgX.toFixed(3)}%`);
    el.style.setProperty('--img-y', `${imgY.toFixed(3)}%`);

    if (hasPointerPosRef.current) {
      el.style.setProperty('--mx', `${mx.toFixed(1)}px`);
      el.style.setProperty('--my', `${my.toFixed(1)}px`);
    }
  };

  const stopLoop = () => {
    if (frameRef.current !== null) {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }
  };

  const tick = () => {
    const cur = currentRef.current;
    const tgt = targetRef.current;
    const ease = activeRef.current ? 0.14 : 0.1;

    cur.rx += (tgt.rx - cur.rx) * ease;
    cur.ry += (tgt.ry - cur.ry) * ease;
    cur.px += (tgt.px - cur.px) * ease;
    cur.py += (tgt.py - cur.py) * ease;
    cur.mx += (tgt.mx - cur.mx) * 0.22;
    cur.my += (tgt.my - cur.my) * 0.22;
    cur.hover += (tgt.hover - cur.hover) * ease;

    applyStyles(cur);

    const isSettled =
      !activeRef.current &&
      Math.abs(cur.rx) < 0.01 &&
      Math.abs(cur.ry) < 0.01 &&
      Math.abs(cur.px) < 0.005 &&
      Math.abs(cur.py) < 0.005 &&
      cur.hover < 0.005;

    if (isSettled) {
      cur.rx = 0;
      cur.ry = 0;
      cur.px = 0;
      cur.py = 0;
      cur.hover = 0;
      applyStyles(cur);
      cardRef.current?.classList.remove('is-tilting');
      frameRef.current = null;
      return;
    }

    frameRef.current = requestAnimationFrame(tick);
  };

  const startLoop = () => {
    if (frameRef.current === null) {
      frameRef.current = requestAnimationFrame(tick);
    }
  };

  const getPointerCoords = (e: PointerEvent<HTMLElement>) => {
    const el = cardRef.current;
    if (!el) return null;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;
    const nx = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
    const ny = Math.min(Math.max((e.clientY - rect.top) / rect.height, 0), 1);
    return {
      nx,
      ny,
      mx: nx * rect.width,
      my: ny * rect.height,
    };
  };

  const resetToRest = (e?: PointerEvent<HTMLElement>) => {
    if (e && cardRef.current) {
      const coords = getPointerCoords(e);
      if (coords) {
        cardRef.current.style.setProperty('--enter-x', `${coords.mx.toFixed(1)}px`);
        cardRef.current.style.setProperty('--enter-y', `${coords.my.toFixed(1)}px`);
      }
    }

    activeRef.current = false;
    targetRef.current = {
      ...targetRef.current,
      rx: 0,
      ry: 0,
      px: 0,
      py: 0,
      hover: 0,
    };

    if (canUseInteractiveTilt()) {
      startLoop();
    } else {
      stopLoop();
      currentRef.current = { ...REST_STATE };
      applyStyles(currentRef.current);
      cardRef.current?.classList.remove('is-tilting');
    }
  };

  const updatePointerTarget = (e: PointerEvent<HTMLElement>) => {
    const coords = getPointerCoords(e);
    if (!coords) return;

    const { nx, ny, mx, my } = coords;
    const px = (nx - 0.5) * 2;
    const py = (ny - 0.5) * 2;

    if (!hasPointerPosRef.current) {
      currentRef.current.mx = mx;
      currentRef.current.my = my;
      cardRef.current?.style.setProperty('--enter-x', `${mx.toFixed(1)}px`);
      cardRef.current?.style.setProperty('--enter-y', `${my.toFixed(1)}px`);
      hasPointerPosRef.current = true;
    }

    targetRef.current = {
      rx: -py * MAX_TILT,
      ry: px * MAX_TILT,
      px,
      py,
      mx,
      my,
      hover: 1,
    };
  };

  const handlePointerEnter = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType === 'touch' || !canUseInteractiveTilt()) return;
    if (currentRef.current.hover < 0.05) {
      hasPointerPosRef.current = false;
    }
    activeRef.current = true;
    cardRef.current?.classList.add('is-tilting');
    updatePointerTarget(e);
    startLoop();
  };

  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType === 'touch' || !canUseInteractiveTilt()) return;
    if (!activeRef.current) {
      if (currentRef.current.hover < 0.05) {
        hasPointerPosRef.current = false;
      }
      activeRef.current = true;
      cardRef.current?.classList.add('is-tilting');
    }
    updatePointerTarget(e);
    startLoop();
  };

  const handleOpenProject = () => {
    resetToRest();
    onSelect(project, cubeFace);
  };

  const handleSlotAnimationEnd = (e: AnimationEvent<HTMLDivElement>) => {
    if (e.target === slotRef.current && e.animationName === 'cardCubeEnter') {
      setSettled(true);
    }
  };

  useEffect(() => {
    const node = slotRef.current;
    if (!node || entered) return;

    if (typeof IntersectionObserver === 'undefined') {
      setEntered(true);
      setSettled(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [entered]);

  useEffect(() => {
    return () => stopLoop();
  }, []);

  return (
    <div
      ref={slotRef}
      className={`project-card-slot ${entered ? 'is-revealed' : ''} ${settled ? 'is-settled' : ''}`}
      style={{ animationDelay: `${index * 55}ms` }}
      onAnimationEnd={handleSlotAnimationEnd}
    >
      <article
        ref={cardRef}
        className="project-card"
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={(e) => resetToRest(e)}
        onPointerCancel={(e) => resetToRest(e)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            resetToRest();
          }
        }}
      >
        {/* Depth Extrusion Slab & Side Walls */}
        <span className="project-extrude-back" aria-hidden="true" />
        <span className="project-extrude-top" aria-hidden="true" />
        <span className="project-extrude-right" aria-hidden="true" />
        <span className="project-extrude-bottom" aria-hidden="true" />
        <span className="project-extrude-left" aria-hidden="true" />

        {/* Circular Reveal & Cursor Spotlight Layers */}
        <span className="project-circular-reveal" aria-hidden="true" />
        <span className="project-spotlight" aria-hidden="true" />
        <span className="project-spotlight-border" aria-hidden="true" />

        {/* Primary Card Button Overlay */}
        <button
          type="button"
          className="project-card-hitbox"
          aria-label={`View details for ${project.name} in ${project.city}`}
          onClick={handleOpenProject}
        />

        {/* Extruded 3D Photo Stage with Circular Reveal + Photo Cube */}
        <div className="project-photo-stage">
          <div
            className={`project-photo-clip ${photoSettled ? 'is-photo-settled' : ''}`}
            style={{ animationDelay: `${index * 55 + 80}ms` }}
            onAnimationEnd={(e) => {
              if (e.animationName === 'photoCircularReveal') {
                setPhotoSettled(true);
              }
            }}
          >
            <div className="project-photo-perspective">
              <div
                className="project-photo-cube"
                style={{ '--cube-angle': `${cubeFace * -90}deg` } as CSSProperties}
              >
                {gallery.map((imgUrl, faceIdx) => (
                  <figure
                    key={imgUrl}
                    className={`cube-face cube-face-${faceIdx}`}
                  >
                    <img
                      src={imgUrl}
                      alt={`${project.name} in ${project.city} — view ${faceIdx + 1}`}
                      loading={entered ? 'eager' : 'lazy'}
                    />
                  </figure>
                ))}
                <figure className="cube-face cube-face-3" aria-hidden="true">
                  <img
                    src={gallery[0]}
                    alt=""
                    loading={entered ? 'eager' : 'lazy'}
                  />
                </figure>
              </div>
            </div>
            <span className="project-photo-glare" aria-hidden="true" />
          </div>

          <span
            className={`tag-pill ${project.status === 'Active' ? 'live' : ''}`}
          >
            {project.status === 'Active' ? 'Ongoing' : 'Completed'}
          </span>
          <span className="city-tag">{project.city}</span>

          {gallery.length > 1 && (
            <div
              className="project-cube-nav"
              role="group"
              aria-label={`Rotate gallery view for ${project.name}`}
            >
              {gallery.map((_, faceIdx) => (
                <button
                  key={faceIdx}
                  type="button"
                  className={cubeFace === faceIdx ? 'active' : ''}
                  aria-label={`Show view ${faceIdx + 1} of ${gallery.length}`}
                  aria-pressed={cubeFace === faceIdx}
                  onClick={() => setCubeFace(faceIdx)}
                >
                  0{faceIdx + 1}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Extruded Typography & Metadata */}
        <div className="project-body">
          <div className="project-loc">
            <MapPin size={13} /> {project.locality} · <span>{project.type}</span>
          </div>
          <div className="project-title-row">
            <h3>{project.name}</h3>
            <strong className="project-price">{project.price}</strong>
          </div>
          <p className="project-summary">{project.summary}</p>
          <ul className="project-highlights">
            {project.highlights.slice(0, 2).map((h) => (
              <li key={h}>
                <CheckCircle2 size={14} /> {h}
              </li>
            ))}
          </ul>
          <div className="project-foot">
            <span>{project.area}</span>
            <span>{project.inventory}</span>
            <span className="view-cube" aria-hidden="true">
              <span className="view-cube-inner">
                <span className="view-cube-face view-cube-front">
                  VIEW DETAILS <ArrowUpRight size={14} />
                </span>
                <span className="view-cube-face view-cube-bottom">
                  VIEW PROJECT <ArrowUpRight size={14} />
                </span>
              </span>
            </span>
          </div>
        </div>
      </article>
    </div>
  );
}
