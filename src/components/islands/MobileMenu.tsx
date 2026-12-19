import { useState } from 'react';

interface NavLink {
  href: string;
  label: string;
}

interface Props {
  links: NavLink[];
  langSwitchHref: string;
  langSwitchLabel: string;
}

export default function MobileMenu({ links, langSwitchHref, langSwitchLabel }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        aria-expanded={open}
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpen((v) => !v)}
        className="relative z-50 flex h-11 w-11 flex-col items-center justify-center gap-1.5"
      >
        <span
          className={`block h-[1.5px] w-6 bg-ink transition-transform ${open ? 'translate-y-[3.5px] rotate-45' : ''}`}
        />
        <span
          className={`block h-[1.5px] w-6 bg-ink transition-transform ${open ? '-translate-y-[3.5px] -rotate-45' : ''}`}
        />
      </button>

      {open && (
        <div className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-8 bg-paper">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="font-display text-2xl text-ink"
            >
              {link.label}
            </a>
          ))}
          <a href={langSwitchHref} onClick={() => setOpen(false)} className="mt-4 text-sm text-stone">
            {langSwitchLabel}
          </a>
        </div>
      )}
    </div>
  );
}
