import Image from 'next/image';

import Button from './Button';

type NavLink = {
  id?: number;
  title: string;
  href: string;
};

export default function NavBar() {
  const navLinks: NavLink[] = [
    {
      id: 1,
      title: 'Video',
      href: '#',
    },
    {
      id: 2,
      title: 'Reconexão',
      href: '#',
    },
    {
      id: 3,
      title: 'Benefícios',
      href: '#',
    },
    {
      id: 4,
      title: 'Depoimentos',
      href: '#',
    },
    {
      id: 5,
      title: 'FAQ',
      href: '#',
    },
  ];

  return (
    <nav className='flex w-full items-center justify-between'>
      <div className='flex items-center gap-4'>
        <Image
          className='min-h-14 min-w-12'
          src='/assets/autoconhecer.svg'
          alt='autoconhecer'
          width={48}
          height={56}
        />
        <div className='bg-ds-gray-300 my-1 h-10 min-w-px' />
        <Image
          className='min-h-14 min-w-14'
          src='/assets/camilacapel.svg'
          alt='camilacapel'
          width={56}
          height={56}
        />
      </div>
      <ul className='font-raleway flex gap-10 px-6 text-xl'>
        {navLinks.map(link => (
          <li key={link.id}>
            <a
              className='transition-all duration-200 hover:cursor-pointer hover:font-medium'
              href={link.href}
            >
              {link.title}
            </a>
          </li>
        ))}
      </ul>
      <Button href='#' variant='primary'>
        Agendar
      </Button>
    </nav>
  );
}
