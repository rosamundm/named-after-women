'use client';

import Link from 'next/link';
import { FC, useState } from 'react';
import { Button } from '@/components/ui/primitives/button';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/primitives/sheet';
import { Menu } from 'lucide-react';
import ModeToggle from './theme/mode-toggle';
import { ThemeProvider } from './theme/theme-provider';

const Navbar: FC = () => {

  const [isOpen, setIsOpen] = useState<boolean>(false);

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'FAQ', href: '/faq' },
    { name: 'Colophon', href: '/colophon' },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">

            {/* open drawer with navlinks from the right when the menu button is clicked */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <div className="flex flex-col space-y-4 mt-4">
                  <div className="flex flex-col space-y-3">
                    {navigation.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="text-m font-medium text-muted-foreground hover:text-foreground transition-colors"
                        onClick={() => setIsOpen(false)}
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>

                  <span className="text-xl font-bold">
                    Named After Women
                  </span>

                  <p className="text-sm text-muted-foreground max-w-xs">
                    Mapping out where women's history is represented in Berlin's streets.
                  </p>
                </div>
              </SheetContent>
            </Sheet>

          {/* main title */}
          <Link
            href="/"
            className="text-4xl font-semibold"
          >
            Named After Women
          </Link>

          <ThemeProvider>
            <ModeToggle />
          </ThemeProvider>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;
