import { useState } from "react";
import { User } from 'lucide-react';

 function Navbar() {
  const [open, setOpen] = useState(false);
  const [userMenu, setUserMenu] = useState(false);

  return (
    <nav className="w-full bg-white border-b shadow-sm">
      
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">

        {/* LEFT - LOGO */}
        <div className="text-xl text-blue-600">
          SportScout
        </div>

        {/* CENTER - NAV LINKS (DESKTOP) */}
        <div className="flex gap-2">
        <div className="hidden md:flex items-center gap-6 text-gray-700">
          <a className="hover:text-blue-600 cursor-pointer">Search</a>
          <a className="hover:text-blue-600 cursor-pointer">Favorites</a>
          <a className="hover:text-blue-600 cursor-pointer">Players</a>
          <a className="hover:text-blue-600 cursor-pointer">Academies</a>
        </div>

        {/* RIGHT - USER + MOBILE BUTTON */}
        <div className="flex items-center gap-4">

          {/* USER AVATAR */}
          <div className="relative">
            <button
              onClick={() => setUserMenu(!userMenu)}
              className="w-9 h-9 rounded-full bg-gray-300 flex items-center justify-center overflow-hidden"
            >
              <User />
            </button>

            {/* DROPDOWN */}
            {userMenu && (
              <div className="absolute right-0 mt-2 w-40 bg-white border rounded-md shadow-md text-sm">
                <button className="w-full text-left px-4 py-2 hover:bg-gray-100">
                  Settings
                </button>
                <button className="w-full text-left px-4 py-2 hover:bg-gray-100 text-red-500">
                  Log out
                </button>
              </div>
            )}
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            className="md:hidden text-gray-700 text-2xl"
            onClick={() => setOpen(!open)}
          >
            ☰
          </button>
        </div>
        </div>

      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="md:hidden px-4 pb-4 space-y-2 text-gray-700 border-t">
          <a className="block py-1">Search</a>
          <a className="block py-1">Favorites</a>
          <a className="block py-1">Players</a>
          <a className="block py-1">Academies</a>
        </div>
      )}
    </nav>
  );
}

export default Navbar;