import Button from './Button';
import Container from './Container';

const STEP = [
  {
    id: 1,
    text: 'Um gráfico visual que mostra, com clareza, onde sua vida está em equilíbrio — e onde precisa de atenção.',
  },
  {
    id: 2,
    text: 'Um diagnóstico personalizado, feito sob medida para o seu momento atual.',
  },
  {
    id: 3,
    text: 'Um acesso exclusivo a um dos programas da Camila Capel, para te acompanhar com acolhimento nos próximos passos da sua jornada.',
  },
];

export default function StepsSection() {
  return (
    <section className="mb-16 w-full bg-[url('/assets/lines.svg')] bg-cover bg-center bg-no-repeat px-4 md:mb-32 md:px-8 lg:bg-contain">
      <Container>
        <div className='flex w-full flex-col items-center gap-8 md:gap-12'>
          <h3 className='font-playfairDisplay max-w-full text-start text-5xl sm:text-center md:max-w-[810px] lg:text-[4rem]'>
            O que <span className='italic'>você</span> recebe ao preencher sua{' '}
            <span className='italic'>Roda da Vida</span>
          </h3>

          {/* Mobile/Tablet Layout */}
          <ul className='flex w-full flex-col gap-8 lg:hidden'>
            {STEP.map(step => (
              <li key={step.id} className='h-fill flex items-start gap-4'>
                <div className='font-playfairDisplay text-orange-light relative bottom-4 shrink-0 text-8xl'>
                  <span className='leading-none'>{step.id}</span>
                </div>
                <p className='h-fill flex items-center text-base leading-6'>
                  {step.text}
                </p>
              </li>
            ))}
          </ul>

          {/* Desktop Layout */}
          <ul className='hidden h-32 items-center justify-between gap-8 lg:flex'>
            {STEP.map(step => (
              <li
                key={step.id}
                className='flex items-center justify-center gap-4'
              >
                <div className='font-playfairDisplay text-orange-light flex h-32 items-center justify-center text-center text-[12rem]'>
                  <span className='mb-14 leading-0'>{step.id}</span>
                </div>
                <p className='max-w-3xs'>{step.text}</p>
              </li>
            ))}
          </ul>

          <Button variant='primary' href='x'>
            Quero meu diagnóstico agora
          </Button>
        </div>
      </Container>
    </section>
  );
}
