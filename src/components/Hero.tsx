import Button from './Button';
import Container from './Container';
import NavBar from './NavBar';

export default function Hero() {
  return (
    <section className='relative h-dvh w-full'>
      <video
        className='absolute h-full min-h-dvh w-full object-cover object-center'
        autoPlay
        muted
        playsInline
        loop
      >
        <source src='/assets/background-video.mp4' />
      </video>
      <Container>
        <NavBar />
        <div className='relative mt-14 w-full'>
          <h2 className='font-playfairDisplay text-blue-dark max-w-[600px] text-[80px] leading-24 tracking-tight'>
            Descubra <span className='italic'>agora o que</span> sua vida{' '}
            <span className='italic'>está pedindo</span> de você.{' '}
          </h2>
        </div>
        <div className='flex w-full flex-col items-end'>
          <div className='flex flex-col gap-8'>
            <p className='font-raleway text-ds-gray-950 mt-6 max-w-md text-lg leading-7'>
              A Roda da Vida é um convite a olhar para si com honestidade e
              leveza. Em poucos minutos, ela revela — por meio de um gráfico e
              um diagnóstico personalizado — quais áreas estão em harmonia e
              quais pedem mais atenção.
              <br />
              <br />
              Um mapa visual do seu momento, para que você possa se escutar com
              clareza e seguir com mais presença.
            </p>
            <Button href='#' variant='primary'>
              Fazer meu diagnóstico gratuito
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
