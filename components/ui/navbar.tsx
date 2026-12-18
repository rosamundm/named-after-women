import { FC } from 'react';
import Link from 'next/link';

import NavbarDrawer from './navbar-drawer';
import ModeToggle from './theme/mode-toggle';
import { ThemeProvider } from './theme/theme-provider';

const Navbar: FC = () => {

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">

          <Link className="text-xl font-semibold" href="/">
            Named After Women
          </Link>

          <div className="flex items-center gap-2">
            <NavbarDrawer />
            <ThemeProvider>
              <ModeToggle />
            </ThemeProvider>
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;
