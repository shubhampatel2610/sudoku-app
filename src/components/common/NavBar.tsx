"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS } from "@/utils/AppConstant";
import AppLogo from "../../../public/AppLogo";

export default function NavBar() {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-50 h-16 bg-[rgba(10,10,15,0.85)] backdrop-blur-[16px] border-b border-[var(--border-default)] flex items-center justify-between px-8">
      <AppLogo />

      <div className="flex gap-1">
        {NAV_LINKS.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`font-display text-[0.88rem] tracking-[0.04em] rounded-[6px] px-3 py-1 transition-all duration-150 ease-in-out ${
                isActive
                  ? "font-bold text-accent bg-[var(--accent-subtle)] border border-accent"
                  : "font-medium text-secondary border border-transparent"
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
