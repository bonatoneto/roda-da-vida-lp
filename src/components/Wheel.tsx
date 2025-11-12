'use client';

import { useEffect, useRef, useState } from 'react';

const CATEGORY_IMAGES = [
  '/assets/saude-aquarela.png',
  '/assets/lazer-aquarela.png',
  '/assets/desenv-pessoal-aquarela.png',
  '/assets/romance-aquarela.png',
  '/assets/dinheiro-aquarela.png',
  '/assets/desenv-interpessoal-aquarela.png',
  '/assets/carreira-aquarela.png',
  '/assets/ambiente-aquarela.png',
];

const CATEGORY_ICONS = [
  '/assets/icon-saude.svg',
  '/assets/icon-lazer.svg',
  '/assets/icon-desenv-pessoal.svg',
  '/assets/icon-romance.svg',
  '/assets/icon-dinheiro.svg',
  '/assets/icon-desenv-interpessoal.svg',
  '/assets/icon-carreira.svg',
  '/assets/icon-ambiente.svg',
];

const FILL_RATIOS = [0.8, 0.6, 0.9, 0.5, 0.7, 0.85, 0.4, 0.95];

const NUM_CATEGORIES = CATEGORY_IMAGES.length;
const NUM_ITEMS_PER_CATEGORY = 8;
const WHEEL_SIZE = 700;
const TOTAL_SIZE = 1100;

function getPieSegments(num: number) {
  const angle = 360 / num;
  return Array.from({ length: num }, (_, i) => ({
    startAngle: i * angle,
    endAngle: (i + 1) * angle,
  }));
}

function polarToCartesian(
  centerX: number,
  centerY: number,
  radius: number,
  angleInDegrees: number
) {
  const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180.0;
  return {
    x: centerX + radius * Math.cos(angleInRadians),
    y: centerY + radius * Math.sin(angleInRadians),
  };
}

function describeArc(
  x: number,
  y: number,
  radius: number,
  startAngle: number,
  endAngle: number
) {
  const start = polarToCartesian(x, y, radius, endAngle);
  const end = polarToCartesian(x, y, radius, startAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1';
  return [
    'M',
    start.x,
    start.y,
    'A',
    radius,
    radius,
    0,
    largeArcFlag,
    0,
    end.x,
    end.y,
    'L',
    x,
    y,
    'Z',
  ].join(' ');
}

export default function Wheel() {
  const wheelRadius = WHEEL_SIZE / 2 - 10;
  const wheelCenter = WHEEL_SIZE / 2;
  const totalCenter = TOTAL_SIZE / 2;
  const segments = getPieSegments(NUM_CATEGORIES);
  const levelWidth = wheelRadius / NUM_ITEMS_PER_CATEGORY;
  const iconRadius = wheelRadius + 120;
  const iconSize = 120;

  const wheelRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);
  const [visibleRings, setVisibleRings] = useState(0);
  const [filledVisible, setFilledVisible] = useState(
    Array.from({ length: NUM_CATEGORIES }, () =>
      Array.from({ length: NUM_ITEMS_PER_CATEGORY }, () => false)
    )
  );
  const [visibleIcons, setVisibleIcons] = useState<boolean[]>(
    Array(NUM_CATEGORIES).fill(false)
  );
  const [allIconsVisible, setAllIconsVisible] = useState(false);
  const [rotationAngle, setRotationAngle] = useState(0);

  useEffect(() => {
    const currentRef = wheelRef.current;
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting && !isInView) {
            setIsInView(true);
          }
        });
      },
      { threshold: 0.3 }
    );

    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [isInView]);

  // Montagem dos anéis - só inicia quando estiver visível
  useEffect(() => {
    if (!isInView) return;

    const assembleInterval = 100;
    for (let i = 0; i < NUM_ITEMS_PER_CATEGORY; i++) {
      setTimeout(
        () => setVisibleRings(v => Math.max(v, i + 1)),
        i * assembleInterval
      );
    }
  }, [isInView]);

  // Animação sequencial dos ícones e preenchimento - só inicia quando estiver visível
  useEffect(() => {
    if (!isInView) return;
    const initialDelay = NUM_ITEMS_PER_CATEGORY * 100 + 300;

    for (let catIdx = 0; catIdx < NUM_CATEGORIES; catIdx++) {
      setTimeout(
        () => {
          setVisibleIcons(prev => {
            const next = [...prev];
            next[catIdx] = true;
            return next;
          });

          const ratio = FILL_RATIOS[catIdx];
          const levels = Math.round(
            Math.max(0, Math.min(1, ratio)) * NUM_ITEMS_PER_CATEGORY
          );

          for (let level = 0; level < levels; level++) {
            setTimeout(() => {
              setFilledVisible(prev => {
                const next = prev.map(cat => [...cat]);
                const itemIdx = NUM_ITEMS_PER_CATEGORY - 1 - level;
                next[catIdx][itemIdx] = true;
                return next;
              });
            }, level * 60);
          }
        },
        initialDelay + catIdx * 600
      );
    }

    const totalAnimationTime =
      initialDelay + NUM_CATEGORIES * 600 + NUM_ITEMS_PER_CATEGORY * 60;
    setTimeout(() => {
      setAllIconsVisible(true);
    }, totalAnimationTime);
  }, [isInView]);

  // Rotação contínua
  useEffect(() => {
    if (!allIconsVisible) return;

    const rotationInterval = setInterval(() => {
      setRotationAngle(prev => (prev + 0.2) % 360);
    }, 50);

    return () => clearInterval(rotationInterval);
  }, [allIconsVisible]);

  return (
    <div
      ref={wheelRef}
      style={{
        width: TOTAL_SIZE,
        height: TOTAL_SIZE,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -50%)',
          width: WHEEL_SIZE,
          height: WHEEL_SIZE,
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(255, 255, 255, 0.9) 0%, rgba(255, 255, 255, 0.6) 40%, rgba(255, 255, 255, 0.2) 70%, transparent 100%)',
          filter: 'blur(40px)',
          zIndex: 0,
        }}
      />

      {/* SVG da roda */}
      <svg
        width='100%'
        height='100%'
        viewBox={`0 0 ${WHEEL_SIZE} ${WHEEL_SIZE}`}
        style={{
          position: 'absolute',
          left: `${((TOTAL_SIZE - WHEEL_SIZE) / TOTAL_SIZE) * 50}%`,
          top: `${((TOTAL_SIZE - WHEEL_SIZE) / TOTAL_SIZE) * 50}%`,
          width: `${(WHEEL_SIZE / TOTAL_SIZE) * 100}%`,
          height: `${(WHEEL_SIZE / TOTAL_SIZE) * 100}%`,
          zIndex: 1,
        }}
      >
        <defs>
          {CATEGORY_IMAGES.map((img, idx) => (
            <pattern
              key={idx}
              id={`cat-img-${idx}`}
              patternUnits='objectBoundingBox'
              width={1}
              height={1}
            >
              <image
                href={img}
                x='0'
                y='0'
                width={WHEEL_SIZE}
                height={WHEEL_SIZE}
                preserveAspectRatio='xMidYMid slice'
              />
            </pattern>
          ))}
        </defs>

        {Array.from({ length: NUM_ITEMS_PER_CATEGORY }, (_, itemIdx) => {
          const ringVisible =
            visibleRings > NUM_ITEMS_PER_CATEGORY - 1 - itemIdx;
          return (
            <g
              key={`ring-${itemIdx}`}
              style={{
                transition: 'opacity 300ms ease, transform 350ms ease',
                opacity: ringVisible ? 1 : 0,
                transformOrigin: `${wheelCenter}px ${wheelCenter}px`,
                transform: ringVisible ? 'scale(1)' : 'scale(0.98)',
              }}
            >
              {segments.map((seg, catIdx) => {
                const outerR = wheelRadius - levelWidth * itemIdx;
                const pathD = describeArc(
                  wheelCenter,
                  wheelCenter,
                  outerR,
                  seg.startAngle,
                  seg.endAngle
                );

                const isFilled = filledVisible[catIdx][itemIdx];

                return (
                  <g key={`${catIdx}-${itemIdx}`}>
                    <path
                      d={pathD}
                      fill='transparent'
                      stroke='#EBE4D4'
                      strokeWidth={2}
                    />
                    <path
                      d={pathD}
                      fill={`url(#cat-img-${catIdx})`}
                      style={{
                        transition: 'opacity 2s ease',
                        opacity: isFilled ? 1 : 0,
                      }}
                    />
                  </g>
                );
              })}
            </g>
          );
        })}
      </svg>

      {/* SVG dos ícones */}
      <svg
        width='100%'
        height='100%'
        viewBox={`0 0 ${TOTAL_SIZE} ${TOTAL_SIZE}`}
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          zIndex: 2,
          pointerEvents: 'none',
        }}
      >
        <g
          style={{
            transformOrigin: `${totalCenter}px ${totalCenter}px`,
            transform: allIconsVisible
              ? `rotate(${rotationAngle}deg)`
              : 'rotate(0deg)',
            transition: allIconsVisible ? 'none' : 'transform 0.3s ease',
          }}
        >
          {segments.map((seg, catIdx) => {
            const angle = seg.startAngle;
            const rad = ((angle - 90) * Math.PI) / 180;
            const cx = totalCenter + iconRadius * Math.cos(rad);
            const cy = totalCenter + iconRadius * Math.sin(rad);
            const isVisible = visibleIcons[catIdx];
            return (
              <g
                key={`icon-${catIdx}`}
                style={{
                  transformOrigin: `${cx}px ${cy}px`,
                  transform: allIconsVisible
                    ? `rotate(${-rotationAngle}deg)`
                    : 'rotate(0deg)',
                  transition: allIconsVisible ? 'none' : 'transform 0.3s ease',
                }}
              >
                <image
                  href={CATEGORY_ICONS[catIdx]}
                  x={cx - iconSize / 2}
                  y={cy - iconSize / 2}
                  width={iconSize}
                  height={iconSize}
                  preserveAspectRatio='xMidYMid meet'
                  style={{
                    opacity: isVisible ? 1 : 0,
                    transition: 'opacity 2s ease',
                  }}
                />
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
}
