import {
  Link,
  NavLink,
} from "react-router-dom";

import Container from "../../../common/Container/Container";

function Navbar() {
  const navLinkClass = ({ isActive }) =>
    `
      relative
      py-5
      text-xs
      transition-colors
      duration-200

      ${
        isActive
          ? "font-semibold text-gray-900 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-gray-900"
          : "text-gray-500 hover:text-gray-900"
      }
    `;

  return (
    <header className="h-16 border-b border-gray-200 bg-white">

      <Container className="h-full">

        <div className="flex h-full items-center">

          {/* Logo */}

          <Link
            to="/"
            className="flex shrink-0 items-center gap-2"
          >

            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-sm text-white">
              ⚡
            </div>

            <div>
              <div className="text-sm font-bold leading-none">
                AutoMart
              </div>

              <div className="mt-1 text-[7px] tracking-[1px] text-gray-400">
                DRIVE YOUR FUTURE
              </div>
            </div>

          </Link>


          {/* Navigation */}

          <nav className="ml-12 hidden items-center gap-7 md:flex">

            <NavLink
              to="/"
              className={navLinkClass}
            >
              Home
            </NavLink>

            <NavLink
              to="/cars"
              className={navLinkClass}
            >
              Cars
            </NavLink>

            <NavLink
              to="/bikes"
              className={navLinkClass}
            >
              Bikes
            </NavLink>

            <NavLink
              to="/ev"
              className={navLinkClass}
            >
              EV
            </NavLink>

            <NavLink
              to="/about"
              className={navLinkClass}
            >
              About Us
            </NavLink>

            <NavLink
              to="/contact"
              className={navLinkClass}
            >
              Contact
            </NavLink>

          </nav>


          {/* Right */}

          <div className="ml-auto hidden items-center gap-3 md:flex">

            {/* Search */}

            <div className="flex h-8 w-40 items-center gap-2 rounded-md border border-gray-200 bg-gray-50 px-2">

              <span className="text-sm text-gray-400">
                ⌕
              </span>

              <input
                type="text"
                placeholder="Search EV cars..."
                className="w-full bg-transparent text-[10px] outline-none placeholder:text-gray-400"
              />

            </div>


            {/* Wishlist */}

            <button
              type="button"
              className="text-base text-gray-500 transition hover:text-gray-900"
              aria-label="Wishlist"
            >
              ♡
            </button>


            {/* Cart */}

            <button
              type="button"
              className="text-sm text-gray-500 transition hover:text-gray-900"
              aria-label="Cart"
            >
              🛒
            </button>


            {/* Account */}

            <Link
              to="/account"
              className="rounded-md border border-gray-200 px-3 py-1.5 text-[10px] text-gray-700 transition hover:bg-gray-50"
            >
              Account
            </Link>

          </div>


          {/* Mobile menu */}

          <button
            type="button"
            className="ml-auto text-xl text-gray-700 md:hidden"
            aria-label="Open menu"
          >
            ☰
          </button>

        </div>

      </Container>

    </header>
  );
}

export default Navbar;