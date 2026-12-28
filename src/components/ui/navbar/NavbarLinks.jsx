import React from "react";
import { MoveRight } from "lucide-react";
import { NavLink } from "react-router-dom";

export const navLinks = [
  { path: "/", title: "Home" },
  { path: "/products", title: "Shop" },
  { path: "/products/deals", title: "Deals" },
  { path: "/orders", title: "Orders" },
];

function NavbarLinks({ onNavigate, className }) {
  return (
    <ul className={className}>
      {navLinks.map(({ path, title }) => (
        <li key={path} className="w-full">
          <NavLink
            onClick={onNavigate}
            to={path}
            className={({ isActive }) =>
              `text-md font-semibold py-3 md:py-2.5 px-5 md:px-3 ${
                isActive
                  ? "text-primary md:bg-zinc-400/20 bg-emerald-400/25"
                  : "hover:text-primary/60 hover:bg-zinc-400/20"
              } w-full rounded-lg md:min-w-18 md:text-center flex items-center justify-between md:justify-center`
            }
          >
            {title}
            <MoveRight className="md:hidden" />
          </NavLink>
        </li>
      ))}
    </ul>
  );
}

export default NavbarLinks;
