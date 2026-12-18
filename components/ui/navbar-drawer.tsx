'use client';

import { FC, useState } from 'react';
import Link from 'next/link';
import { Info } from 'lucide-react';
import { Button } from '@/components/ui/primitives/button';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/primitives/sheet';
import { navigation } from '@/data/navigation';

const NavbarDrawer: FC = () => {
    const [isOpen, setIsOpen] = useState<boolean>(false);

    return (
        <Sheet>
            <SheetTrigger asChild>
                <Button variant="outline" size="icon">
                    <Info />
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
    )
};

export default NavbarDrawer;