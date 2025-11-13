import Image from 'next/image';
import Link from 'next/link';

import Container from './Container';

export default function Footer() {
  return (
    <footer className='my-12 md:my-25'>
      <Container>
        <div className='border-ds-gray-300 flex w-full flex-col items-center justify-between gap-6 border-b py-6 md:flex-row md:gap-0'>
          <Image
            src='/assets/camila-capel-logo.svg'
            alt='Camila Capel Logo'
            width={288}
            height={52}
            className='h-auto w-48 md:w-72'
          />
          <div className='flex items-center gap-3 md:gap-2'>
            <Link
              href='https://www.instagram.com/camila_capel/'
              target='_blank'
              rel='noopener noreferrer'
            >
              <Image
                className='transition-transform duration-200 hover:scale-110'
                src='/assets/InstagramLogo.svg'
                alt='Instagram Logo'
                width={32}
                height={32}
              />
            </Link>
            <Link
              href='https://www.linkedin.com/in/camila-capel-76797b222/'
              target='_blank'
              rel='noopener noreferrer'
            >
              <Image
                className='transition-transform duration-200 hover:scale-110'
                src='/assets/LinkedinLogo.svg'
                alt='Linkedin Logo'
                width={32}
                height={32}
              />
            </Link>
            <Link
              href='https://www.youtube.com/@AutoconhecerporCamilaCapel'
              target='_blank'
              rel='noopener noreferrer'
            >
              <Image
                className='transition-transform duration-200 hover:scale-110'
                src='/assets/YoutubeLogo.svg'
                alt='Youtube Logo'
                width={32}
                height={32}
              />
            </Link>
            <Link
              href='https://www.pinterest.com/capelcamila/'
              target='_blank'
              rel='noopener noreferrer'
            >
              <Image
                className='transition-transform duration-200 hover:scale-110'
                src='/assets/PinterestLogo.svg'
                alt='Pinterest Logo'
                width={32}
                height={32}
              />
            </Link>
            <Link
              href='https://open.spotify.com/show/79GdLLjFQMOlxlKXwKF3ea'
              target='_blank'
              rel='noopener noreferrer'
            >
              <Image
                className='transition-transform duration-200 hover:scale-110'
                src='/assets/SpotifyLogo.svg'
                alt='Spotify Logo'
                width={32}
                height={32}
              />
            </Link>
          </div>
        </div>
        <small className='font-raleway text-ds-gray-500 flex w-full justify-center py-6 text-center text-xs font-medium md:justify-end md:text-end'>
          Roda da Vida | All rights reserved.| Copyright © 2025
        </small>
      </Container>
    </footer>
  );
}
