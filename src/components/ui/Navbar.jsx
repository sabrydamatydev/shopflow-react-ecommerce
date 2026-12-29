import React, { useState } from "react";
import { MenuIcon, ShoppingCart, X } from "lucide-react";
import { Link } from "react-router-dom";
import NavbarActions from "./navbar/NavbarActions";
import NavbarLinks from "./navbar/NavbarLinks";
import SearchBar from "./SearchBar";
import CartBadge from "./navbar/CartBadge";

function Navbar() {
  const [isActiveMenu, setActiveMenu] = useState(false);

  const closeMenu = () => setActiveMenu(false);

  return (
    <div>
      <nav className="w-full bg-surface px-4 py-3 flex items-center justify-between lg:flex-row shadow-md">
        <div className="w-full flex items-center lg:justify-center">
          <Link to="/" className="flex min-w-42">
            <img src="/logo.svg" alt="logo" className="w-42 md:w-42 lg:w-48" />
          </Link>
          <NavbarLinks
            className="hidden md:flex items-center justify-center gap-1 lg:gap-2 ml-5"
          />
        </div>

        <div className="w-full hidden md:flex items-center justify-center gap-6 ml-4">
          <SearchBar />
          <NavbarActions />
        </div>

        <div className="flex md:hidden items-baseline gap-4 justify-around">
          <>
            <CartBadge path={"/cart"} />
          <Link to={"/cart"}>
            <ShoppingCart size={28} />
          </Link>
          </>
          <button
            type="button"
            aria-label={isActiveMenu ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isActiveMenu}
            onClick={() => setActiveMenu((isOpen) => !isOpen)}
          >
            {isActiveMenu ? <X size={28} /> : <MenuIcon size={28} />}
          </button>
        </div>
      </nav>

      {isActiveMenu && (
        <div className="px-3 py-5 shadow-md flex items-center flex-col w-full md:hidden bg-surface gap-6">
          <SearchBar />
          <NavbarLinks
            onNavigate={closeMenu}
            className="flex items-center flex-col w-full gap-6"
          />
        </div>
      )}
    </div>
  );
}

export default Navbar;
