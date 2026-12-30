import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger
} from '@/components/ui/sheet';
import { Menu } from 'lucide-react';
import Image from 'next/image';
import { useRef, useState } from 'react';
import ThemeToggler from '../ThemeToggler';
import { navigationItems } from './constants';

function MobileNavigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const firstLink = useRef<HTMLAnchorElement>(null);
  const chosenSection = useRef<string | null>(null);

  return (
    <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          aria-label="Toggle menu"
        >
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <div className="md:hidden">
        <ThemeToggler />
      </div>
      <SheetContent
        side="right"
        className="w-[300px] sm:w-[400px]"
        onOpenAutoFocus={(event) => {
          // By default it skips links and lands on the close button.
          event.preventDefault();
          chosenSection.current = null;
          firstLink.current?.focus();
        }}
        onCloseAutoFocus={(event) => {
          if (!chosenSection.current) return;
          // Continue from the chosen section instead of the menu button.
          event.preventDefault();
          const section = document.querySelector<HTMLElement>(
            chosenSection.current
          );
          section?.setAttribute('tabindex', '-1');
          section?.classList.add('outline-none');
          section?.focus({ preventScroll: true });
        }}
      >
        <div className="flex flex-col space-y-4 mt-8">
          <div className="flex items-center space-x-3 px-4 pb-6 border-b">
            <div className="relative h-10 w-10 overflow-hidden rounded-full border-2 border-primary/20">
              <Image
                src="/assets/images/me.webp"
                alt="Logo"
                fill
                className="object-cover"
              />
            </div>
            <div className="flex flex-col">
              <SheetTitle className="text-lg font-bold leading-none">
                Jorge García
              </SheetTitle>
              <SheetDescription className="text-xs text-muted-foreground mt-1">
                Software Engineer
              </SheetDescription>
            </div>
          </div>

          <nav className="flex flex-col px-2 py-4 space-y-1">
            {navigationItems.map((item, index) => (
              <a
                key={item.name}
                ref={index === 0 ? firstLink : undefined}
                href={item.section}
                onClick={() => {
                  chosenSection.current = item.section;
                  setMobileMenuOpen(false);
                }}
                className="flex items-center justify-between px-4 py-3 rounded-xl text-lg font-medium transition-all duration-200 hover:bg-secondary/80 hover:text-primary active:scale-[0.98] cursor-pointer group text-left"
              >
                <span className="relative">
                  {item.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
                </span>
              </a>
            ))}
          </nav>
        </div>
      </SheetContent>
    </Sheet>
  );
}

export default MobileNavigation;
