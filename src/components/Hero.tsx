import Container from './Container';
import HeroContent from './HeroContent';
import NavBar from './NavBar';

export default function Hero() {
  return (
    <section className='relative min-h-dvh w-full pb-16 md:pb-30 lg:h-full'>
      <video
        className='absolute h-full min-h-dvh w-full object-cover object-center lg:h-full'
        autoPlay
        muted
        playsInline
        loop
      >
        <source src='/assets/background-video.mp4' />
      </video>
      <Container>
        <NavBar />
        <HeroContent />
      </Container>
    </section>
  );
}
