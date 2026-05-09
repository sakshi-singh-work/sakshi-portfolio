import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useTheme } from "../../context/ThemeContext";
import { profile, resumeDownload } from "../../data/resume";
import styles from "./Header.module.scss";

type NavItem =
  | { href: string; label: string }
  | { href: string; label: string; download: string };

const nav: NavItem[] = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
  {
    href: resumeDownload.url,
    label: "Resume",
    download: resumeDownload.fileName,
  },
];

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuId = useId();
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  const toggleMenu = useCallback(() => {
    setMenuOpen((open) => !open);
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      document.body.style.removeProperty("overflow");
      return;
    }

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.removeProperty("overflow");
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeMenu();
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    const t = window.setTimeout(() => firstLinkRef.current?.focus(), 0);

    return () => {
      window.clearTimeout(t);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen, closeMenu]);

  useEffect(() => {
    return () => {
      document.body.style.removeProperty("overflow");
    };
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 769px)");
    const onChange = () => {
      if (mq.matches) setMenuOpen(false);
    };
    if (typeof mq.addEventListener === "function") {
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    }
    mq.addListener(onChange);
    return () => mq.removeListener(onChange);
  }, []);

  return (
    <header className={styles.header}>
      <div className={styles.bar}>
        <a
          className={styles.brand}
          href="#top"
          tabIndex={menuOpen ? -1 : undefined}
        >
          {profile.name}
          {/* <span className={styles.brandAccent}>Singh</span> */}
        </a>
        <nav className={styles.navDesktop} aria-label="Primary">
          <ul>
            {nav.map((item) => (
              <li key={item.href + item.label}>
                {"download" in item ? (
                  <a href={item.href} download={item.download}>
                    {item.label}
                  </a>
                ) : (
                  <a href={item.href}>{item.label}</a>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <div className={styles.actions}>
          <button
            ref={menuButtonRef}
            type="button"
            className={styles.menuBtn}
            aria-expanded={menuOpen}
            aria-controls={menuId}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={toggleMenu}
          >
            <span className={styles.menuIcon} aria-hidden>
              <span
                className={`${styles.menuBar} ${menuOpen ? styles.menuBarOpen1 : ""}`}
              />
              <span
                className={`${styles.menuBar} ${menuOpen ? styles.menuBarOpen2 : ""}`}
              />
              <span
                className={`${styles.menuBar} ${menuOpen ? styles.menuBarOpen3 : ""}`}
              />
            </span>
          </button>
          <button
            type="button"
            className={styles.themeBtn}
            tabIndex={menuOpen ? -1 : undefined}
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
          >
            <span className={styles.themeIcon} aria-hidden>
              {theme === "light" ? "☾" : "☀"}
            </span>
          </button>
        </div>
      </div>

      {menuOpen
        ? createPortal(
            <>
              <div
                className={styles.backdrop}
                role="presentation"
                aria-hidden
                onClick={closeMenu}
              />
              <nav id={menuId} className={styles.mobileNav} aria-label="Primary">
                <ul className={styles.mobileList}>
                  {nav.map((item, index) => (
                    <li key={item.href + item.label}>
                      {"download" in item ? (
                        <a
                          ref={index === 0 ? firstLinkRef : undefined}
                          href={item.href}
                          download={item.download}
                          className={styles.mobileLink}
                          onClick={closeMenu}
                        >
                          {item.label}
                        </a>
                      ) : (
                        <a
                          ref={index === 0 ? firstLinkRef : undefined}
                          href={item.href}
                          className={styles.mobileLink}
                          onClick={closeMenu}
                        >
                          {item.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
            </>,
            document.body
          )
        : null}
    </header>
  );
}
