import Image from 'next/image';
import Link from 'next/link';

import Button from './Button';
import MobileMenu from './MobileMenu';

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
      href: '#video',
    },
    {
      id: 2,
      title: 'Reconexão',
      href: '#reconexao',
    },
    {
      id: 3,
      title: 'Benefícios',
      href: '#beneficios',
    },
    {
      id: 4,
      title: 'Depoimentos',
      href: '#depoimentos',
    },
    {
      id: 5,
      title: 'FAQ',
      href: '#faq',
    },
  ];

  return (
    <nav className='flex w-full items-center justify-between'>
      <div className='flex items-center gap-2 sm:gap-4'>
        <Image
          className='h-10 min-h-10 w-8 min-w-8 sm:h-14 sm:min-h-14 sm:w-12 sm:min-w-12'
          src='/assets/autoconhecer.svg'
          alt='autoconhecer'
          width={48}
          height={56}
        />
        <div className='bg-ds-gray-300 my-1 h-8 min-w-px sm:h-10' />
        <Image
          className='h-10 min-h-10 w-10 min-w-10 sm:h-14 sm:min-h-14 sm:w-14 sm:min-w-14'
          src='/assets/camilacapel.svg'
          alt='camilacapel'
          width={56}
          height={56}
        />
      </div>

      {/* Desktop Menu */}
      <ul className='font-raleway hidden gap-6 px-4 text-lg xl:flex xl:gap-10 xl:text-xl'>
        {navLinks.map(link => (
          <li key={link.id}>
            <Link
              className='transition-all duration-200 hover:cursor-pointer hover:font-medium'
              href={link.href}
            >
              {link.title}
            </Link>
          </li>
        ))}
      </ul>

      {/* Desktop Button */}
      <div className='hidden xl:block'>
        <Button href='#' variant='primary'>
          Fazer meu diagnóstico gratuito
        </Button>
      </div>

      {/* Mobile Menu */}
      <MobileMenu navLinks={navLinks} />
    </nav>
  );
}
