"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, BrainCircuit } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About Us" },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="bg-card shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex-shrink-0">
            <Link
              href="/"
              className="flex items-center gap-2 text-xl font-bold"
            >
              <BrainCircuit className="h-7 w-7 text-primary" />
              <span className="font-headline">FrontalMinds</span>
            </Link>
          </div>
          <nav className="hidden md:flex md:items-center md:space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "font-medium transition-colors",
                  pathname === link.href
                    ? "text-primary"
                    : "text-foreground/80 hover:text-primary"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center">
            <div className="hidden md:block">
              <Button asChild>
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
            <div className="md:hidden">
              <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <Menu className="h-6 w-6" />
                    <span className="sr-only">Open menu</span>
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-full max-w-xs p-0">
                  <div className="flex h-full flex-col">
                    <div className="flex items-center justify-between p-4 border-b">
                      <Link
                        href="/"
                        className="flex items-center gap-2 text-lg font-bold"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        <BrainCircuit className="h-6 w-6 text-primary" />
                        <span className="font-headline">FrontalMinds</span>
                      </Link>
                      <SheetTrigger asChild>
                         <Button variant="ghost" size="icon">
                           <X className="h-6 w-6" />
                           <span className="sr-only">Close menu</span>
                         </Button>
                      </SheetTrigger>
                    </div>
                    <nav className="flex-grow space-y-2 p-4">
                      {navLinks.map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          className={cn(
                            "block rounded-md px-3 py-2 text-lg font-medium transition-colors",
                             pathname === link.href ? "bg-primary/10 text-primary" : "text-foreground hover:bg-muted"
                          )}
                          onClick={() => setIsMenuOpen(false)}
                        >
                          {link.label}
                        </Link>
                      ))}
                    </nav>
                    <div className="border-t p-4">
                      <Button asChild className="w-full">
                        <Link
                          href="/contact"
                          onClick={() => setIsMenuOpen(false)}
                        >
                          Contact Us
                        </Link>
                      </Button>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
