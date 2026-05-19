import { useState } from "react";
import { User } from "lucide-react";

function Navbar() {
  const [open, setOpen] = useState(false);
  const [userMenu, setUserMenu] = useState(false);

  return (
    <nav className="fixed left-0 top-0 z-50 w-full border-b border-[var(--mlb-border)] bg-[var(--mlb-navy)]/95 text-[var(--mlb-cream)] shadow-sm backdrop-blur-md">
      
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        
        {/* BRAND */}
        <div className="text-xl font-semibold tracking-wide text-[var(--mlb-cream)]">
          VenezuelaScout
        </div>

        {/* DESKTOP NAV */}
        <div className="flex items-center gap-6">
          <div className="hidden items-center gap-6 md:flex">
            <a className="cursor-pointer transition hover:text-[var(--mlb-red)]">
              Search
            </a>
            <a className="cursor-pointer transition hover:text-[var(--mlb-red)]">
              Favorites
            </a>
            <a className="cursor-pointer transition hover:text-[var(--mlb-red)]">
              Players
            </a>
            <a className="cursor-pointer transition hover:text-[var(--mlb-red)]">
              Academies
            </a>
          </div>

          {/* USER MENU */}
          <div className="relative">
            <button
              onClick={() => setUserMenu(!userMenu)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--mlb-cream-soft)] bg-[var(--mlb-navy-2)] text-[var(--mlb-cream)] transition hover:border-[var(--mlb-red)] hover:text-[var(--mlb-red)]"
            >
              <User size={18} />
            </button>

            {userMenu && (
              <div className="absolute right-0 mt-2 w-40 overflow-hidden rounded-lg border border-[var(--mlb-silver)] bg-white text-sm shadow-lg">
                <button className="w-full px-4 py-2 text-left text-[var(--mlb-ink)] hover:bg-[var(--mlb-cream)]">
                  Settings
                </button>
                <button className="w-full px-4 py-2 text-left text-[var(--mlb-red)] hover:bg-[var(--mlb-cream)]">
                  Log out
                </button>
              </div>
            )}
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            className="text-2xl text-[var(--mlb-cream)] md:hidden"
            onClick={() => setOpen(!open)}
          >
            ☰
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="space-y-2 border-t border-[var(--mlb-border)] px-4 pb-4 text-[var(--mlb-cream)] md:hidden">
          <a className="block py-1 hover:text-[var(--mlb-red)]">Search</a>
          <a className="block py-1 hover:text-[var(--mlb-red)]">Favorites</a>
          <a className="block py-1 hover:text-[var(--mlb-red)]">Players</a>
          <a className="block py-1 hover:text-[var(--mlb-red)]">Academies</a>
        </div>
      )}
    </nav>
  );
}

export default Navbar;