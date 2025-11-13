import Image from 'next/image';

import Container from './Container';

export default function BannersSection() {
  return (
    <section id='depoimentos'>
      <Container>
        <h2 className='font-playfairDisplay text-blue-dark mt-10 max-w-full text-5xl leading-[120%] md:max-w-4xl lg:text-[4rem]'>
          Guiado pela experiência e sensibilidade de{' '}
          <span className='italic'>Camila Capel.</span>
        </h2>

        {/* Mobile Layout */}
        <div className='my-8 flex flex-col gap-6 py-6 md:hidden'>
          <Image
            className='h-auto w-full rounded-3xl object-cover object-center'
            src='/assets/camila-capel.png'
            alt='Foto de Camila Capel, escritora e facilitadora de processos de excelência pessoal, meditação e Mindfulness e também mediadora de relações humanas, sejam elas entre pessoas adultas ou entre o adulto e a criança.'
            width={310}
            height={310}
          />
          <div className='relative rounded-3xl bg-[linear-gradient(97deg,#FDF8EA_0%,#FFF3D9_100%)] p-6 pb-32 md:overflow-hidden'>
            <Image
              className='float-animate-primary absolute -right-12 -bottom-23 scale-55 sm:scale-100 md:-bottom-2'
              src='/assets/ipad.png'
              alt='Imagem de um iPad mostrando a Roda da Vida preenchida.'
              width={343}
              height={280}
              quality={100}
            />
            <div className='flex flex-col gap-2'>
              <h3 className='font-playfairDisplay text-blue-dark text-xl leading-[120%]'>
                <span className='italic'>Camila Capel</span> é especialista em
                bem-estar integral, Parentalidade Essencial® e desenvolvimento
                humano.
              </h3>
              <p className='font-raleway text-ds-gray-700 text-sm leading-[150%]'>
                Criadora de programas e métodos reconhecidos, Camila une
                sensibilidade e metodologia para ajudar você a viver com mais
                consciência e leveza — começando por um simples passo: olhar
                para si.
              </p>
            </div>
          </div>
          <div className='relative h-64 overflow-hidden rounded-3xl'>
            <Image
              className='rounded-3xl object-cover object-center'
              src='/assets/banner-familia.png'
              alt='familia almocando com uma mesa farta'
              fill
            />
          </div>
          <div className='relative h-64 rounded-3xl bg-[rgba(51,72,51,0.08)] p-6'>
            <Image
              className='float-animate-primary absolute -top-2 right-8'
              src='/assets/banner-icon-camila-capel.png'
              alt='Ícone de Camila Capel'
              width={80}
              height={80}
            />
            <Image
              className='float-animate-secondary absolute top-1/3 -left-4'
              src='/assets/banner-icon-autoconhecer.png'
              alt='Ícone 2'
              width={80}
              height={80}
            />
            <Image
              className='float-animate-secondary absolute right-5 -bottom-5 sm:-bottom-4'
              src='/assets/banner-icon.png'
              alt='Ícone 1'
              width={80}
              height={80}
            />
          </div>
        </div>

        {/* Desktop Layout */}
        <div
          className='my-14 hidden grid-cols-12 gap-6 py-10 md:grid'
          style={{ gridTemplateRows: 'repeat(2, 308px)' }}
        >
          <Image
            className='col-span-3 col-start-1 row-start-1 h-full w-full rounded-3xl object-cover object-center'
            src='/assets/camila-capel.png'
            alt='Foto de Camila Capel, escritora e facilitadora de processos de excelência pessoal, meditação e Mindfulness e também mediadora de relações humanas, sejam elas entre pessoas adultas ou entre o adulto e a criança.'
            width={310}
            height={310}
          />
          <div className='relative col-start-4 col-end-13 row-start-1 rounded-3xl bg-[linear-gradient(97deg,#FDF8EA_0%,#FFF3D9_100%)]'>
            <Image
              className='float-animate-primary absolute -top-20 -right-12'
              src='/assets/ipad.png'
              alt='Imagem de um iPad mostrando a Roda da Vida preenchida.'
              width={343}
              height={280}
              quality={100}
            />
            <div className='flex h-full flex-col justify-end gap-2 px-16 py-8 pr-56'>
              <h3 className='font-playfairDisplay text-blue-dark text-2xl leading-[120%]'>
                <span className='italic'>Camila Capel</span> é especialista em
                bem-estar integral, Parentalidade Essencial® e desenvolvimento
                humano.
              </h3>
              <p className='font-raleway text-ds-gray-700 text-base leading-[150%]'>
                Criadora de programas e métodos reconhecidos, Camila une
                sensibilidade e metodologia para ajudar você a viver com mais
                consciência e leveza — começando por um simples passo: olhar
                para si.
              </p>
            </div>
          </div>
          <div className='relative col-span-7 col-start-1 col-end-10 row-start-2 row-end-2 max-h-[308px] overflow-hidden rounded-3xl bg-red-500'>
            <Image
              className='max-h-[308px] rounded-3xl object-cover object-center'
              src='/assets/banner-familia.png'
              alt='familia almocando com uma mesa farta'
              fill
            />
          </div>
          <div className='relative col-start-10 col-end-13 row-start-2 max-h-[308px] rounded-3xl bg-[rgba(51,72,51,0.08)] p-6'>
            <Image
              className='float-animate-primary absolute -top-2 right-12'
              src='/assets/banner-icon-camila-capel.png'
              alt='Ícone de Camila Capel'
              width={105}
              height={105}
            />
            <Image
              className='float-animate-secondary absolute top-1/3 -left-4'
              src='/assets/banner-icon-autoconhecer.png'
              alt='Ícone 2'
              width={105}
              height={105}
            />
            <Image
              className='float-animate-secondary absolute right-5 -bottom-6'
              src='/assets/banner-icon.png'
              alt='Ícone 1'
              width={105}
              height={105}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
