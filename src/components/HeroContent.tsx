'use client';

import { useEffect, useRef, useState } from 'react';

import Button from './Button';

export default function HeroContent() {
  const [isVisible, setIsVisible] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const currentContent = contentRef.current;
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

    if (currentContent) {
      observer.observe(currentContent);
    }

    return () => {
      if (currentContent) {
        observer.unobserve(currentContent);
      }
    };
  }, []);

  return (
    <>
      <div ref={contentRef} className='relative mt-8 w-full md:mt-14'>
        <h2
          className={`font-playfairDisplay text-blue-dark max-w-full text-6xl leading-tight tracking-tight transition-opacity duration-5000 ease-out sm:text-5xl md:max-w-[600px] md:text-6xl lg:text-[80px] lg:leading-24 ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            transitionDelay: isVisible ? '200ms' : '0ms',
          }}
        >
          Descubra <span className='italic'>agora o que</span> sua vida{' '}
          <span className='italic'>está pedindo</span> de você.{' '}
        </h2>
      </div>
      <div className='mt-8 flex w-full flex-col items-start md:items-end'>
        <div className='flex w-full flex-col gap-6 md:w-auto md:gap-8'>
          <p
            className={`font-raleway text-ds-gray-950 max-w-full text-base leading-6 transition-opacity duration-5000 ease-out sm:text-lg sm:leading-7 md:max-w-md ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              transitionDelay: isVisible ? '600ms' : '0ms',
            }}
          >
            A Roda da Vida é um convite a olhar para si com honestidade e
            leveza. Em poucos minutos, ela revela — por meio de um gráfico e um
            diagnóstico personalizado — quais áreas estão em harmonia e quais
            pedem mais atenção.
            <br />
            <br />
            Um mapa visual do seu momento, para que você possa se escutar com
            clareza e seguir com mais presença.
          </p>
          <div
            className={`flex w-full transition-opacity duration-5000 ease-out ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              transitionDelay: isVisible ? '1000ms' : '0ms',
            }}
          >
            <Button href='#' variant='primary'>
              Fazer meu diagnóstico gratuito
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
