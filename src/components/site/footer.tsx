import { BrainCircuit } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div>
            <Link href="/" className="flex items-center gap-2 text-xl font-bold">
              <BrainCircuit className="h-7 w-7 text-primary" />
              <span className="font-headline">FrontalMinds</span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground">
              Unlocking Potential, Engineering the Future with AI.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 lg:col-span-2 lg:grid-cols-3">
            <div>
              <p className="font-medium">Company</p>
              <nav className="mt-4 flex flex-col space-y-2 text-sm">
                <Link
                  href="/about"
                  className="text-muted-foreground transition hover:text-primary"
                >
                  About
                </Link>
                <Link
                  href="/services"
                  className="text-muted-foreground transition hover:text-primary"
                >
                  Services
                </Link>
              </nav>
            </div>
            <div>
              <p className="font-medium">Contact</p>
              <nav className="mt-4 flex flex-col space-y-2 text-sm">
                <Link
                  href="/contact"
                  className="text-muted-foreground transition hover:text-primary"
                >
                  Contact Us
                </Link>
              </nav>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t pt-8">
          <p className="text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} FrontalMinds Solutions. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
