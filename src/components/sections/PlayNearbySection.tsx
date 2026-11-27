'use client';

import { useEffect, useRef } from 'react';
import { Bluetooth, WifiOff } from 'lucide-react';
import { ensureGsapRegistered, MOTION_QUERIES } from '../../motion';
import { Reveal } from '../../motion/primitives';
import styles from './PlayNearbySection.module.css';

const PEER_NODES = [
  { id: 'P1', cx: 74, cy: 66, fill: '#7654E8', label: 'Aarav' },
  { id: 'P2', cx: 286, cy: 70, fill: '#FF704B', label: 'Diya' },
  { id: 'P3', cx: 80, cy: 214, fill: '#DFFF47', label: 'Kabir' },
  { id: 'P4', cx: 280, cy: 210, fill: '#F4F0E6', label: 'Meera' },
] as const;

export function PlayNearbySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const lobbyCardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const svg = svgRef.current;
    if (!section || !svg) return;
    const gsap = ensureGsapRegistered();

    const mm = gsap.matchMedia();
    mm.add(
      {
        desktop: MOTION_QUERIES.desktop,
        tablet: MOTION_QUERIES.tablet,
        mobile: MOTION_QUERIES.mobile,
        reduced: MOTION_QUERIES.reduced,
      },
      (context) => {
        const cond = context.conditions;
        if (!cond || cond.reduced) return;

        const nodes = svg.querySelectorAll<SVGGElement>('[data-peer-node]');
        const links = svg.querySelectorAll<SVGLineElement>('[data-peer-link]');
        const ring = svg.querySelector<SVGCircleElement>('[data-pulse-ring]');

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top 72%',
            end: 'bottom 40%',
            scrub: 0.6,
          },
        });

        tl.from(nodes, { scale: 0.5, opacity: 0, stagger: 0.12, transformOrigin: 'center center' })
          .from(links, { opacity: 0, stagger: 0.1 }, '<0.15')
          .fromTo(
            lobbyCardRef.current,
            { y: 20, opacity: 0.45 },
            { y: 0, opacity: 1, duration: 0.7 },
            '<0.2',
          );

        if (ring) {
          gsap.fromTo(
            ring,
            { scale: 0.85, opacity: 0.65, transformOrigin: '180px 140px' },
            {
              scale: 1.25,
              opacity: 0,
              duration: 2.2,
              repeat: -1,
              ease: 'power1.out',
              scrollTrigger: {
                trigger: section,
                start: 'top bottom',
                end: 'bottom top',
                toggleActions: 'play pause resume pause',
              },
            },
          );
        }
      },
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="play-nearby"
      className={styles.section}
      aria-labelledby="nearby-title"
    >
      <div className={`ga-container ${styles.grid}`}>
        <div className={styles.visualCol} aria-hidden="true">
          <div className={styles.stageCard}>
            <svg ref={svgRef} viewBox="0 0 360 280" fill="none" className={styles.meshSvg}>
              <circle
                data-pulse-ring
                cx="180"
                cy="140"
                r="82"
                stroke="#DFFF47"
                strokeWidth="1.5"
              />
              <circle
                cx="180"
                cy="140"
                r="112"
                stroke="rgba(244,240,230,0.16)"
                strokeWidth="1.5"
                strokeDasharray="6 6"
              />

              {PEER_NODES.map((peer) => (
                <line
                  key={`link-${peer.id}`}
                  data-peer-link
                  x1="180"
                  y1="140"
                  x2={peer.cx}
                  y2={peer.cy}
                  stroke="#DFFF47"
                  strokeOpacity="0.65"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                />
              ))}

              {/* Center host device */}
              <rect
                x="148"
                y="96"
                width="64"
                height="88"
                rx="16"
                fill="#17171D"
                stroke="#DFFF47"
                strokeWidth="2.5"
              />
              <text
                x="180"
                y="144"
                textAnchor="middle"
                fill="#F4F0E6"
                fontSize="11"
                fontWeight="700"
                fontFamily="monospace"
              >
                HOST
              </text>

              {PEER_NODES.map((peer) => (
                <g key={peer.id} data-peer-node>
                  <circle cx={peer.cx} cy={peer.cy} r="22" fill={peer.fill} />
                  <text
                    x={peer.cx}
                    y={peer.cy + 4}
                    textAnchor="middle"
                    fill={peer.fill === '#7654E8' ? '#F4F0E6' : '#17171D'}
                    fontSize="11"
                    fontWeight="700"
                    fontFamily="monospace"
                  >
                    {peer.id}
                  </text>
                </g>
              ))}
            </svg>

            <div ref={lobbyCardRef} className={styles.lobbyBar}>
              <span className={styles.lobbyCode}>NEARBY #GA24 · 4/4 READY</span>
              <span className={styles.lobbyStatus}>P2P CONNECTED</span>
            </div>
          </div>
        </div>

        <Reveal className={styles.copyCol}>
          <span className={styles.eyebrowPill}>
            <WifiOff size={14} aria-hidden="true" />
            <span>ANDROID PLAY NEARBY · BLUETOOTH + WI-FI P2P</span>
          </span>
          <h2 id="nearby-title" className="ga-section-title">
            SAME ROOM. NO SIGNAL NEEDED.
          </h2>
          <p className={styles.body}>
            On flights, trains, or dead zones, an Android host opens a nearby lobby and nearby
            Android players connect device-to-device over Google Nearby Connections—zero router,
            zero mobile data required for Word Imposter and Housie 90.
          </p>

          <div className={styles.platformNote}>
            <Bluetooth size={16} aria-hidden="true" />
            <span>
              Available in the Android app. On iPhone &amp; Web browsers, everyone joins together via
              Online Rooms.
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
