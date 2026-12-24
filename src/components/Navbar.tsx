"use client";

import { UserButton, useUser } from "@clerk/nextjs";
import { useQuery } from "@tanstack/react-query";
import {
  CalendarIcon,
  CrownIcon,
  HomeIcon,
  MicIcon,
  ShieldCheckIcon,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/src/lib/utils";
import { getIsAdmin } from "@/src/lib/actions/admin";

type NavLink = { href: string; label: string; icon: LucideIcon; tabLabel?: string };

const USER_LINKS: NavLink[] = [
  { href: "/dashboard", label: "Dashboard", icon: HomeIcon },
  { href: "/appointments", label: "Appointments", icon: CalendarIcon, tabLabel: "Bookings" },
  { href: "/voice", label: "Voice", icon: MicIcon },
  { href: "/pro", label: "Pro", icon: CrownIcon },
];

const ADMIN_LINK: NavLink = { href: "/admin", label: "Admin", icon: ShieldCheckIcon };

function Navbar() {
  const { user } = useUser();
  const pathname = usePathname();

  const { data: isAdmin = false } = useQuery({
    queryKey: ["isAdmin", user?.id],
    queryFn: () => getIsAdmin(),
    enabled: !!user,
    staleTime: Infinity, // admin status doesn't change during a session
  });

  const links = isAdmin ? [ADMIN_LINK, ...USER_LINKS] : USER_LINKS;
  const isActive = (href: string) => pathname === href;

  return (
    <>
      {/* TOP BAR — full navigation from tablet up; logo + account on phones */}
      <nav className="fixed inset-x-0 top-0 z-50 h-16 border-b border-border/50 bg-background/80 px-4 backdrop-blur-md sm:px-6">
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-4">
          <div className="flex items-center gap-6 lg:gap-8">
            <Link
              href={isAdmin ? "/admin" : "/dashboard"}
              className="flex shrink-0 items-center gap-2"
            >
              <Image src="/logo.png" alt="Dentosi" width={36} height={36} className="size-9" />
              <span className="text-lg font-semibold md:hidden lg:inline">Dentosi</span>
            </Link>

            <div className="hidden items-center gap-1 md:flex">
              {links.map((link) => {
                const Icon = link.icon;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    className={cn(
                      "flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors",
                      isActive(link.href)
                        ? "bg-primary/10 font-medium text-primary"
                        : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                    )}
                  >
                    <Icon className="size-4" />
                    {link.label}
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden min-w-0 flex-col items-end xl:flex">
              <span className="text-sm font-medium text-foreground">
                {user?.firstName} {user?.lastName}
              </span>
              <span className="max-w-56 truncate text-xs text-muted-foreground">
                {user?.emailAddresses?.[0]?.emailAddress}
              </span>
            </div>
            <UserButton />
          </div>
        </div>
      </nav>

      {/* BOTTOM TAB BAR — phones only. globals.css pads <body> so content isn't hidden behind it. */}
      <nav
        data-bottom-tabs
        aria-label="Main"
        className="fixed inset-x-0 bottom-0 z-50 border-t border-border/50 bg-background/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
      >
        <div className="mx-auto flex h-16 max-w-md items-stretch">
          {links.map((link) => {
            const Icon = link.icon;
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative flex flex-1 flex-col items-center justify-center gap-1 text-[11px] transition-colors",
                  active ? "font-medium text-primary" : "text-muted-foreground active:text-foreground"
                )}
              >
                {/* active indicator */}
                <span
                  className={cn(
                    "absolute top-0 h-0.5 w-8 rounded-full bg-primary transition-opacity",
                    active ? "opacity-100" : "opacity-0"
                  )}
                />
                <span
                  className={cn(
                    "flex h-7 w-12 items-center justify-center rounded-full transition-colors",
                    active && "bg-primary/10"
                  )}
                >
                  <Icon className="size-5" />
                </span>
                {link.tabLabel ?? link.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}

export default Navbar;
