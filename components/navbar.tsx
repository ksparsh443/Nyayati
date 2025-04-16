"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Scale } from "lucide-react";

import { ModeToggle } from "@/components/mode-toggle";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useAuth } from "@/lib/use-auth";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const { user, signOut } = useAuth();

  // Models and Components dropdown items
  const modelComponents = [
    {
      href: "https://colab.research.google.com/drive/1oPGt7k5x3WUZfdq-v6X-cfu9ex7m6y1s",
      label: "Legal Analysis Model DeepSeek-R1 Fine tuned",
    },
    {
      href: "https://colab.research.google.com/drive/15W19xVrrTW2IY3epjqvQREJYsKpUirpS",
      label: "Legal Analysis Model Gemini Fine tuned",
    },
    {
      href: "https://colab.research.google.com/drive/1tPVcEQP9yN10hu5q2Kf8Tbd0_vSWsTUq",
      label: "Case Scraper",
    },
    {
      href: "https://colab.research.google.com/drive/1dkxmBQih51-wv62kVwz5W-NuH3e5yWb8",
      label: "Legal Analysis Model Llama3-8b Fine tuned",
    },
    {
      href: "https://colab.research.google.com/drive/1IMWokh5CmJ-gNGnNMh6b7uM51HURVj3i",
      label: "Crew AI RAG Pipeline",
    },
  ];

  const routes = [
    {
      href: "/services",
      label: "Services",
      active: pathname === "/services",
    },
    {
      href: "/professionals",
      label: "Legal Professionals",
      active: pathname === "/professionals",
    },

    {
      href: "https://legal-connect-omega.vercel.app",
      label: "Find your lawyer",
      active: pathname === "/Find your lawyer",
    },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background dark:bg-gray-950">
      <div className="container flex h-16 items-center px-4 md:px-6">
        {/* Left section - Logo only */}
        <div className="mr-4">
          <Link href="/" className="flex items-center gap-2 font-bold">
            <Scale className="h-5 w-5" />
            <span>NYAYATI</span>
          </Link>
        </div>

        {/* Mobile menu trigger */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild className="lg:hidden">
            <Button variant="ghost" size="icon" className="mr-2">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle Menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-[300px] sm:w-[400px]">
            <nav className="flex flex-col gap-4">
              <Link
                href="/"
                className="flex items-center gap-2 font-bold"
                onClick={() => setIsOpen(false)}
              >
                <Scale className="h-5 w-5" />
                <span>NYAYATI</span>
              </Link>
              <div className="flex flex-col gap-4">
                {routes.map((route) => (
                  <Link
                    key={route.href}
                    href={route.href}
                    className={`text-lg font-medium ${
                      route.active ? "text-primary" : "text-muted-foreground"
                    }`}
                    onClick={() => setIsOpen(false)}
                  >
                    {route.label}
                  </Link>
                ))}

                {/* Models & Components dropdown for mobile */}
                <div className="flex flex-col gap-2">
                  <div className="text-lg font-medium">Models & Components</div>
                  {modelComponents.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="text-sm pl-4 text-muted-foreground"
                      onClick={() => setIsOpen(false)}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </nav>
          </SheetContent>
        </Sheet>

        {/* Center section - Navigation links */}
        <div className="flex-1 flex justify-center">
          <nav className="hidden lg:flex items-center gap-6">
            {routes.map((route) => (
              <Link
                key={route.href}
                href={route.href}
                className={`text-sm font-medium ${
                  route.active ? "text-primary" : "text-muted-foreground"
                } transition-colors hover:text-primary`}
              >
                {route.label}
              </Link>
            ))}

            {/* Models & Components dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="flex items-center gap-1 h-9 px-4 py-2"
                >
                  <span className="text-sm font-medium text-muted-foreground">
                    Models & Components
                  </span>
                  <ChevronDown className="h-4 w-4 text-muted-foreground" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="center" className="w-56">
                {modelComponents.map((item) => (
                  <DropdownMenuItem key={item.href} asChild>
                    <Link href={item.href}>{item.label}</Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </nav>
        </div>

        {/* Right section - Theme toggle and user menu */}
        <div className="flex items-center gap-2">
          <ModeToggle />
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="relative h-8 w-8 rounded-full"
                >
                  <Avatar className="h-8 w-8">
                    <AvatarImage
                      src={user.photoURL || ""}
                      alt={user.displayName || "User"}
                    />
                    <AvatarFallback>
                      {user.displayName?.charAt(0) || "U"}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <div className="flex flex-col space-y-1 p-2">
                  <p className="text-sm font-medium">
                    {user.displayName || "User"}
                  </p>
                  <p className="text-xs text-muted-foreground">{user.email}</p>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/dashboard">Dashboard</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/profile">Profile</Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => signOut()}>
                  Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" asChild>
                <Link href="/login">Log in</Link>
              </Button>
              <Button size="sm" asChild>
                <Link href="/register">Sign up</Link>
              </Button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
