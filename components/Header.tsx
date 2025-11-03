import React from "react";
import Container from "./Container";
import Logo from "./Logo";
import HeaderMenu from "./HeaderMenu";
import SearchBar from "./SearchBar";
import CartIcon from "./CartIcon";
import FavoriteButton from "./FavoriteButton";
import SignIn from "./SignIn";
import MobileMenu from "./MobileMenu";
import { auth, currentUser } from "@clerk/nextjs/server";
import { ClerkLoaded, SignedIn, UserButton } from "@clerk/nextjs";
import Link from "next/link";
import { Logs, Search, ShoppingCart } from "lucide-react";
import { getMyOrders } from "@/sanity/queries";

const Header = async () => {
  return (
    <header className="sticky top-0 z-50 bg-white/70 backdrop-blur-md">
      <Container className="flex items-center justify-between text-lightColor">
        <nav className="w-full relative bg-white">
          <div className="flex items-center justify-between py-4 w-full transition-all">
            <Link
              href="/"
              className="relative text-4xl font-semibold text-slate-700"
            >
              <span className="text-green-600">go</span>cart
              <span className="text-green-600 text-5xl leading-0">.</span>
              <p className="absolute text-xs font-semibold -top-1 -right-8 px-3 p-0.5 rounded-full flex items-center gap-2 text-white bg-green-500">
                plus
              </p>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden sm:flex items-center gap-4 lg:gap-8 text-slate-600">
              <Link
                href="/"
                className="hover:text-shop_light_green hoverEffect text-sm"
              >
                Home
              </Link>
              <Link
                href="/shop"
                className="hover:text-shop_light_green hoverEffect text-sm"
              >
                Shop
              </Link>
              <Link
                href="/"
                className="hover:text-shop_light_green hoverEffect text-sm"
              >
                About
              </Link>
              <Link
                href="/"
                className="hover:text-shop_light_green hoverEffect text-sm"
              >
                Contact
              </Link>

              <form
                // onSubmit={handleSearch}
                className="hidden xl:flex items-center w-xs text-sm gap-2 bg-slate-100 px-4 py-3 rounded-full"
              >
                <Search size={18} className="text-slate-600" />
                <input
                  className="w-full bg-transparent outline-none placeholder-slate-600 text-sm"
                  type="text"
                  placeholder="Search products"
                  // value={search}
                  // onChange={(e) => setSearch(e.target.value)}
                  required
                />
              </form>

              <Link
                href="/cart"
                className="relative flex items-center gap-2 text-slate-600"
              >
                <ShoppingCart size={18} />
                Cart
                <button className="absolute -top-1 left-3 text-[8px] text-white bg-slate-600 size-3.5 rounded-full">
                  0
                </button>
              </Link>
            </div>
          </div>
        </nav>
      </Container>
    </header>
  );
};

export default Header;
