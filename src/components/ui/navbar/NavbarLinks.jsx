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
        <li key={path} className="w-full md:w-auto">
          <NavLink
            onClick={onNavigate}
            to={path}
            className={({ isActive }) =>
              `flex h-12 w-full items-center justify-between rounded-lg px-5 text-base font-semibold ${
                isActive
                  ? "bg-zinc-400/20 text-primary"
                  : "hover:bg-zinc-400/20 hover:text-primary/60"
              } md:h-10 md:min-w-20 md:w-auto md:justify-center md:px-3 md:text-center`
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
