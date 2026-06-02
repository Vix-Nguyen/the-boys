"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { STYLES, type StyleKey } from "../data";

function currentKey(pathname: string): StyleKey {
  const match = STYLES.find((s) => s.href !== "/" && pathname.startsWith(s.href));
  return match ? match.key : "neo-brutalism";
}

export default function StyleNav() {
  const pathname = usePathname() ?? "/";
  const active = currentKey(pathname);
  const [open, setOpen] = useState(false);
  const activeStyle = STYLES.find((s) => s.key === active) ?? STYLES[0];

  return (
    <nav className="style-nav" data-page={active} aria-label="Visual style picker">
      <button
        type="button"
        className="style-nav__trigger"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((o) => !o)}
      >
        <span className="style-nav__icon" aria-hidden>{activeStyle.icon}</span>
        <span className="style-nav__label">{activeStyle.label}</span>
        <span className={`style-nav__chevron${open ? " is-open" : ""}`} aria-hidden>▾</span>
      </button>

      {open && (
        <ul className="style-nav__menu">
          {STYLES.map((s) => (
            <li key={s.key}>
              <Link
                href={s.href}
                className={`style-nav__item${s.key === active ? " is-active" : ""}`}
                onClick={() => setOpen(false)}
                aria-current={s.key === active ? "page" : undefined}
              >
                <span className="style-nav__icon" aria-hidden>{s.icon}</span>
                <span>{s.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
