import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { NAV_ITEMS } from "@/data/site";
import { useI18n } from "@/i18n/LanguageProvider";

export function Navbar() {
  const { t } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-lightblue/12 bg-midnight/80 backdrop-blur-xl"
            : "border-b border-transparent"
        }`}
      >
        <nav className="shell flex h-[var(--nav-h)] items-center justify-between gap-6">
          <Link to="/" aria-label="Raqmi212 — home" className="shrink-0">
            <Logo markClassName="h-9 w-9" />
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => (
              <li key={item.key} className="relative">
                <NavLink
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) =>
                    `relative inline-flex items-center px-4 py-2 font-display text-sm font-medium transition-colors ${
                      isActive ? "text-cool" : "text-lightblue/75 hover:text-cool"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {t.nav[item.key]}
                      {isActive && !reduce ? (
                        <motion.span
                          layoutId="nav-active"
                          className="absolute inset-x-3 -bottom-0.5 h-px bg-electric"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      ) : null}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <LanguageSwitcher />
            </div>

            <Link
              to="/contact"
              className="btn-primary hidden !py-2.5 !px-5 !text-[13px] md:inline-flex"
            >
              {t.nav.cta}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label={t.nav.menu}
              aria-expanded={open}
              className="grid h-10 w-10 place-items-center rounded-full border border-lightblue/20 bg-white/[0.03] text-cool backdrop-blur transition-colors hover:border-electric/50 lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[70] bg-midnight/97 backdrop-blur-2xl lg:hidden"
          >
            <div className="shell flex h-[var(--nav-h)] items-center justify-between">
              <Logo markClassName="h-9 w-9" />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={t.nav.close}
                className="grid h-10 w-10 place-items-center rounded-full border border-lightblue/20 text-cool"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="shell flex flex-col gap-2 pt-6">
              {NAV_ITEMS.map((item, index) => (
                <motion.div
                  key={item.key}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + index * 0.05, duration: 0.4 }}
                >
                  <NavLink
                    to={item.to}
                    end={item.to === "/"}
                    className={({ isActive }) =>
                      `block border-b border-lightblue/10 py-4 font-display text-2xl font-bold tracking-tight transition-colors ${
                        isActive ? "text-electric" : "text-cool/90 hover:text-electric"
                      }`
                    }
                  >
                    {t.nav[item.key]}
                  </NavLink>
                </motion.div>
              ))}

              <div className="mt-6 flex flex-col gap-4">
                <Link to="/contact" className="btn-primary w-full">
                  {t.nav.cta}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <div className="[&>div]:inline-block">
                  <LanguageSwitcher />
                </div>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
