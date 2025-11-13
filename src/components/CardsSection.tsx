import Button from './Button';
import Cards from './Cards';
import Container from './Container';

export default function CardsSection() {
  return (
    <section
      id='beneficios'
      className='bg-off-white-lightest relative z-20 overflow-visible'
    >
      <Container>
        <div className='my-8 flex flex-col gap-8 md:my-12 md:gap-16'>
          <div className='mx-auto flex max-w-full flex-col gap-4 md:max-w-[1000px] md:gap-6'>
            <h2 className='font-playfairDisplay text-5xl leading-[120%] lg:text-[5rem]'>
              Se a Roda da Vida chamou,{' '}
              <span className='italic'>é porque ela é para você.</span>
            </h2>
            <p className='font-raleway text-blue-dark text-base leading-6 sm:text-lg sm:leading-7'>
              A Roda da Vida é um espelho gentil — ela não julga, apenas ilumina
              o que você precisa ver.
            </p>
          </div>
        </div>
      </Container>
      <Cards />
      <Container>
        <div className='flex w-full justify-center'>
          <Button className='mx-auto' variant='primary' href='#'>
            Fazer meu diagnóstico gratuito
          </Button>
        </div>
      </Container>
    </section>
  );
}
