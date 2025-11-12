'use client';
import Button from './Button';
import Container from './Container';
import Wheel from './Wheel';

export default function GraphicSection() {
  return (
    <section>
      <Container noPaddingRight>
        <div className='flex w-full justify-center'>
          <Button variant='primary' href='#'>
            Fazer meu diagnóstico gratuito
          </Button>
        </div>
        <div className='relative my-25 min-h-[150vh] w-full py-16'>
          <div className='sticky top-20 z-50 flex flex-col gap-12'>
            <div className='flex max-w-[540px] flex-col gap-6'>
              <h3 className='font-playfairDisplay text-blue-dark max-w-[600px] text-[4rem] leading-18'>
                O <span className='italic'>primeiro</span> passo para se{' '}
                <span className='italic'>reconectar consigo</span> mesmo.
              </h3>
              <p className='font-raleway text-ds-gray-950 text-lg leading-7'>
                A vida se move em ciclos — e nem sempre todos giram no mesmo
                ritmo. A Roda da Vida é uma ferramenta simples e intuitiva que
                ajuda você a enxergar esse movimento: um retrato honesto de como
                anda cada uma das oito áreas essenciais da sua vida.
              </p>
            </div>
            <Button variant='primary' href='#'>
              Fazer meu diagnóstico gratuito
            </Button>
          </div>
          <div className='pointer-events-none absolute inset-0 z-40 overflow-hidden'>
            <div className='absolute top-48 -right-96'>
              <Wheel />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
