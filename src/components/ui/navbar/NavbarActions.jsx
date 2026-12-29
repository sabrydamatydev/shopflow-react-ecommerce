import React from "react";
import { Heart, ShoppingCart, User } from "lucide-react";
import { NavLink } from "react-router-dom";
import CartBadge from "./CartBadge";

const actions = [
  {
    path: "/products/wishlist",
    label: "Wishlist",
    Icon: Heart,
    activeClassName: "bg-zinc-400/25 text-primary",
  },
  {
    path: "/cart",
    label: "Cart",
    Icon: ShoppingCart,
    activeClassName: "bg-zinc-400/25 text-primary",
  },
  {
    path: "/profile",
    label: "Profile",
    Icon: User,
    activeClassName: "bg-zinc-400/25 text-primary",
  },
];

function NavbarActions() {
  return (
    <ul className="md:fixed md:w-48 md:py-3 rounded-xl md:bottom-5 md:right-4 lg:bottom-0 lg:right-0 md:bg-surface md:gap-4 lg:relative flex items-center justify-center gap-3 lg:gap-6 md:shadow-md lg:shadow-none">
      {actions.map(({ path, label, Icon, activeClassName, }) => (
<>
<span className=" absolute left-8 ">
<CartBadge path={path} />
</span>
          <NavLink
           key={path}
           to={path}
           aria-label={label}
           className={({ isActive }) =>
            `p-2.5 rounded-lg  ${isActive ? activeClassName : ""}`
            }
          >
            {({ isActive }) =>
              isActive ? <Icon fill="#0f766e" size={28} /> : <Icon size={28} />
              
          }
          </NavLink>
           </>
      ))}
    </ul>
  );
}

export default NavbarActions;
