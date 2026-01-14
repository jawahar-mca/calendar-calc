"use client";

/**
 * TECHNICAL LEARNING FOR USER:
 *
 * 1. 'use client':
 *    - Next.js 13+ App Router uses Server Components by default.
 *    - To use client-side hooks like `usePathname` (which tracks the URL), we MUST mark the component with 'use client'.
 *
 * 2. Tailwind CSS Classes used here:
 *    - `backdrop-blur-md`: This creates the glass-like frosted effect (Glassmorphism) by blurring what's behind the element.
 *    - `sticky top-0 z-50`: Keeps the navbar pinned to the top of the viewport. `z-50` ensures it stays above other content.
 *    - `transition-all duration-200`: Ensures smooth animations when hovering over links.
 *
 * 3. Component Structure:
 *    - We use a sub-component `NavLink` to encapsulate the logic for active states, keeping the main `Navbar` clean.
 */

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className='border-b border-border bg-card/80 sticky top-0 z-50 backdrop-blur-md'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex items-center justify-between h-16'>
          <div className='flex items-center'>
            <Link
              href='/'
              className='text-xl font-bold text-primary tracking-wider hover:text-primary-hover transition-colors'>
              CALENDAR<span className='text-foreground'>CALC</span>
            </Link>
          </div>
          <div className='hidden md:block'>
            <div className='ml-10 flex items-baseline space-x-4'>
              <NavLink href='/' active={pathname === "/"}>
                Experience
              </NavLink>
              <NavLink
                href='/academic'
                active={pathname.startsWith("/academic")}>
                Academic/Work
              </NavLink>
              <NavLink href='/age' active={pathname === "/age"}>
                Age Calc
              </NavLink>
            </div>
          </div>
          {/* Mobile menu place holder */}
        </div>
      </div>
    </nav>
  );
}

function NavLink({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
}) {
  // We conditionally apply the 'bg-primary' class if the link is active.
  const activeClasses = active
    ? "bg-primary text-white"
    : "text-foreground hover:bg-white/10 hover:text-white";

  return (
    <Link
      href={href}
      className={`${activeClasses} px-3 py-2 rounded-md text-sm font-medium transition-all duration-200`}>
      {children}
    </Link>
  );
}
