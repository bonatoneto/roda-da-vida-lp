'use client';

import { useEffect, useRef, useState } from 'react';

import Button from './Button';
import Container from './Container';
import Wheel from './Wheel';

export default function GraphicSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const currentSection = sectionRef.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      {
        threshold: 0.2,
      }
    );

    if (currentSection) {
      observer.observe(currentSection);
    }

    return () => {
      if (currentSection) {
        observer.unobserve(currentSection);
      }
    };
  }, []);

  return (
    <section id='reconexao'>
      <Container noPaddingRight>
        <div className='hidden w-full justify-center lg:flex'>
          <Button variant='primary' href='#'>
            Fazer meu diagnóstico gratuito
          </Button>
        </div>
        <div className='py-8 md:py-16 lg:my-25 lg:min-h-[150vh]'>
          <div
            id='graphic-section-text'
            ref={sectionRef}
            className='top-20 z-50 flex flex-col gap-12 lg:sticky'
          >
            <div className='z-100 flex max-w-[540px] flex-col gap-6'>
              <h3
                className={`font-playfairDisplay text-blue-dark max-w-[600px] text-5xl transition-opacity duration-5000 ease-out md:text-[4rem] md:leading-18 ${
                  isVisible ? 'opacity-100' : 'opacity-0'
                }`}
                style={{
                  transitionDelay: isVisible ? '200ms' : '0ms',
                }}
              >
                O <span className='italic'>primeiro</span> passo para se{' '}
                <span className='italic'>reconectar consigo</span> mesmo.
              </h3>
              <p
                className={`font-raleway text-ds-gray-950 text-lg leading-7 transition-opacity duration-5000 ease-out ${
                  isVisible ? 'opacity-100' : 'opacity-0'
                }`}
                style={{
                  transitionDelay: isVisible ? '600ms' : '0ms',
                }}
              >
                A vida se move em ciclos — e nem sempre todos giram no mesmo
                ritmo. A Roda da Vida é uma ferramenta simples e intuitiva que
                ajuda você a enxergar esse movimento: um retrato honesto de como
                anda cada uma das oito áreas essenciais da sua vida.
              </p>
            </div>
            <div
              className={`transition-opacity duration-5000 ease-out ${
                isVisible ? 'opacity-100' : 'opacity-0'
              }`}
              style={{
                transitionDelay: isVisible ? '1000ms' : '0ms',
              }}
            >
              <Button variant='primary' href='#'>
                Fazer meu diagnóstico gratuito
              </Button>
            </div>
          </div>
          <div className='pointer-events-none inset-0 z-40 overflow-hidden lg:absolute'>
            <div className='relative top-6 flex min-h-[650px] w-full min-w-[650px] justify-center py-20 sm:justify-end lg:absolute lg:top-48 lg:-right-96 lg:left-96'>
              <Wheel />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
