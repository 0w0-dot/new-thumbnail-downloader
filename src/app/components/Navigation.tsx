'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Navigation = () => {
  const pathname = usePathname();

  return (
    <nav className="matrix-nav">
      <div className="nav-container">
        <div className="nav-content">
          <div className="nav-brand">
            <Link href="/" className="logo-text">
              Thumbnail Downloader
            </Link>
          </div>
          
          <div className="nav-links">
            <Link 
              href="/" 
              className={`nav-link ${pathname === '/' ? 'nav-link-active' : ''}`}
            >
              HOME
            </Link>
            <Link 
              href="/gallery" 
              className={`nav-link ${pathname === '/gallery' ? 'nav-link-active' : ''}`}
            >
              GALLERY
            </Link>
            <Link 
              href="/requests" 
              className={`nav-link ${pathname === '/requests' ? 'nav-link-active' : ''}`}
            >
              REQUESTS
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;