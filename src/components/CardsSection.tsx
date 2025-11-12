import Button from './Button';
import Cards from './Cards';
import Container from './Container';

export default function CardsSection() {
  return (
    <section className='bg-off-white-lightest relative z-20 overflow-visible'>
      <Container>
        <div className='my-12 flex flex-col gap-16'>
          <div className='mx-auto flex max-w-[1000px] flex-col gap-6'>
            <h2 className='font-playfairDisplay text-[5rem] leading-[120%]'>
              Se a Roda da Vida chamou,{' '}
              <span className='italic'>é porque ela é para você.</span>
            </h2>
            <p className='font-raleway text-blue-dark text-lg leading-7'>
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
