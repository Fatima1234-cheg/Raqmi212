"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Mail, Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { navigation, site } from "@/lib/site";
import { EASE } from "@/lib/motion";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[80] transition-all duration-500 ${
          scrolled
            ? "border-b border-light/10 bg-night/80 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <nav
          aria-label="Main navigation"
          className={`container-x flex items-center justify-between transition-all duration-500 ${
            scrolled ? "h-[68px]" : "h-[84px]"
          }`}
        >
          <Link href="/" aria-label="Raqmi212 — home" className="shrink-0">
            <Logo markClassName={`transition-all duration-500 ${scrolled ? "h-9 w-9" : "h-11 w-11"}`} />
          </Link>

          <ul className="hidden items-center gap-8 lg:flex">
            {navigation.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href} className="relative">
                  <Link
                    href={item.href}
                    className={`relative font-montserrat text-[11.5px] font-semibold uppercase tracking-[0.2em] transition-colors duration-300 ${
                      active ? "text-cold" : "text-light/65 hover:text-cold"
                    }`}
                  >
                    {item.label}
                    {active ? (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute -bottom-2 left-0 h-[2px] w-full rounded-full bg-[#5FE0FF]"
                        transition={{ duration: 0.45, ease: EASE }}
                      />
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="btn-primary hidden !px-6 !py-3 !text-[11px] lg:inline-flex"
            >
              Let&apos;s Start a Project
            </Link>

            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-light/20 text-cold transition-colors hover:border-cyan/50 hover:text-[#5FE0FF] lg:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="fixed inset-0 z-[75] flex flex-col bg-night/97 backdrop-blur-2xl lg:hidden"
          >
            <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_80%_10%,rgba(56,198,242,0.18),transparent_70%)]" />

            <div className="relative flex flex-1 flex-col justify-center px-6 pt-24">
              <ul className="flex flex-col gap-1">
                {navigation.map((item, index) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 26 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.06 * index + 0.08, duration: 0.5, ease: EASE }}
                  >
                    <Link
                      href={item.href}
                      className={`group flex items-baseline justify-between border-b border-light/10 py-4 font-montserrat text-[30px] font-extrabold tracking-[-0.02em] transition-colors ${
                        isActive(item.href) ? "text-[#5FE0FF]" : "text-cold"
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="font-inter text-[11px] font-medium tracking-[0.2em] text-light/40">
                        0{index + 1}
                      </span>
                    </Link>
                  </motion.li>
                ))}
              </ul>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5, ease: EASE }}
                className="mt-9 flex flex-col gap-5"
              >
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex items-center gap-2 text-sm text-light/80"
                >
                  <Mail className="h-4 w-4 text-[#5FE0FF]" />
                  {site.email}
                </a>
                <Link href="/contact" className="btn-primary w-full">
                  Let&apos;s Start a Project
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <p className="font-montserrat text-[10px] font-semibold uppercase tracking-[0.36em] text-light/40">
                  {site.tagline}
                </p>
              </motion.div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
