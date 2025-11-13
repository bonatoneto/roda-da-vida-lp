import Image from 'next/image';

import HorizontalScrollCarousel from './HorizontalScroll';

const CARD_DATA = [
  {
    id: 1,
    imageSrc: '/assets/card-image-1.png',
    altText: 'Card Image 1',
    description:
      'Ela é para quem sente que conquistou muito, mas ainda falta algo.',
  },
  {
    id: 2,
    imageSrc: '/assets/card-image-2.png',
    altText: 'Card Image 2',
    description:
      'Para quem vive sobrecarregado, no piloto automático, e quer reencontrar o equilíbrio.',
  },
  {
    id: 3,
    imageSrc: '/assets/card-image-3.png',
    altText: 'Card Image 3',
    description:
      'E também para quem já trilha o autoconhecimento e busca uma ferramenta prática para transformar percepção em ação.',
  },
  {
    id: 4,
    imageSrc: '/assets/card-image-1.png',
    altText: 'Card Image 1',
    description:
      'Ela é para quem sente que conquistou muito, mas ainda falta algo.',
  },
  {
    id: 5,
    imageSrc: '/assets/card-image-2.png',
    altText: 'Card Image 2',
    description:
      'Para quem vive sobrecarregado, no piloto automático, e quer reencontrar o equilíbrio.',
  },
  {
    id: 6,
    imageSrc: '/assets/card-image-3.png',
    altText: 'Card Image 3',
    description:
      'E também para quem já trilha o autoconhecimento e busca uma ferramenta prática para transformar percepção em ação.',
  },
];

export default function Cards() {
  return (
    <HorizontalScrollCarousel className='scrollbar-hide relative left-0 flex h-fit gap-2 overflow-y-hidden'>
      {CARD_DATA.map((card, _) => (
        <li
          className='first:pl-6 last:pr-6 lg:first:pl-20 lg:last:pr-20'
          key={card.id}
        >
          <div className='relative z-30 h-[360px] min-w-[360px] overflow-hidden rounded-3xl bg-black md:min-h-[535px] md:min-w-[535px]'>
            <Image
              className='no-grab-images pointer-events-none h-[535px] w-[535px] object-cover object-center opacity-50 select-none'
              src={card.imageSrc}
              alt={card.altText}
              width={535}
              height={535}
            />
            <p className='text-off-white-lightest font-playfairDisplay pointer-events-none absolute right-0 bottom-0 left-0 p-6 pr-10 text-lg leading-[120%] select-none md:text-[2rem]'>
              {card.description}
            </p>
          </div>
        </li>
      ))}
    </HorizontalScrollCarousel>
  );
}
