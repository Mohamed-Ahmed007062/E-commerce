"use client";
import Link from "next/link";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { API_URL } from '@/lib/constants';
import { Menu, ShoppingCartIcon, UserIcon } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useSession, signOut } from "next-auth/react";
import { useEffect, useState } from "react";
import { CartRes } from "@/Interfaces/CartInterface";

import { usePathname } from "next/navigation";

export default function Navbar() {
  const { data: session } = useSession();
  const [cartCount, setCartCount] = useState(0);
  const pathname = usePathname();

  useEffect(() => {
    const fetchCartCount = async () => {
      if (!session) return;

      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const token = (session as any).accessToken;
        const response = await fetch(`${API_URL}/cart`, {
          headers: {
            token: token,
          },
        });
        const data: CartRes = await response.json();
        setCartCount(data.numOfCartItems || 0);
      } catch (error) {
        console.error("Failed to fetch cart count", error);
      }
    };

    if (session) {
      fetchCartCount();
    }
  }, [session]);

  const linkStyles =
    "data-[active=true]:bg-black data-[active=true]:text-white hover:bg-black hover:text-white focus:bg-black focus:text-white flex flex-col gap-1 rounded-md p-2 text-sm transition-all outline-none";

  return (
    <nav className="border-b border-muted text-xl font-semibold fixed z-50 top-0 inset-x-0 bg-accent/90 shadow backdrop-blur-md">
      <div className="container mx-auto p-3 flex justify-between items-center gap-3">
        {/* Mobile Menu Trigger */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <button
                type="button"
                className="outline-none cursor-pointer"
                aria-label="Open Menu"
              >
                <Menu className="size-6" />
              </button>
            </SheetTrigger>
            <SheetContent side="left">
              <SheetHeader>
                <SheetTitle>Menu</SheetTitle>
              </SheetHeader>
              <div className="flex flex-col gap-4 mt-6">
                <Link
                  href="/products"
                  className={`text-lg font-medium ${
                    pathname === "/products" ? "text-primary font-bold" : ""
                  }`}
                >
                  Products
                </Link>
                <Link
                  href="/brands"
                  className={`text-lg font-medium ${
                    pathname === "/brands" ? "text-primary font-bold" : ""
                  }`}
                >
                  Brands
                </Link>
                <Link
                  href="/categories"
                  className={`text-lg font-medium ${
                    pathname === "/categories" ? "text-primary font-bold" : ""
                  }`}
                >
                  Categories
                </Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>

        {/* Logo */}
        <Link href={"/"} className="font-bold flex items-center gap-1 text-2xl">
          <span className="px-3 py-0.5 rounded-lg text-white bg-black">
            S
          </span>
          ShopMart
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:block">
          <NavigationMenu>
            <NavigationMenuList className="group flex flex-1 list-none justify-center gap-1">
              <NavigationMenuItem>
                <NavigationMenuLink
                  asChild
                  active={pathname === "/products"}
                  className={linkStyles}
                >
                  <Link href="/products">Products</Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink
                  asChild
                  active={pathname === "/brands"}
                  className={linkStyles}
                >
                  <Link href="/brands">Brands</Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink
                  asChild
                  active={pathname === "/categories"}
                  className={linkStyles}
                >
                  <Link href="/categories">Categories</Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        {/* User Actions */}
        <div className="flex gap-4 items-center">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                className="flex gap-1 outline-0"
                aria-label="User Account"
              >
                <UserIcon className="size-6 cursor-pointer hover:text-primary transition-colors" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuGroup>
                {session ? (
                  <>
                    <DropdownMenuLabel>
                      {session.user?.name || "My Account"}
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <Link href={"/profile"}>
                      <DropdownMenuItem>Profile</DropdownMenuItem>
                    </Link>
                    <Link href={"/wishlist"}>
                      <DropdownMenuItem>Wishlist</DropdownMenuItem>
                    </Link>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => signOut()}>
                      Logout
                    </DropdownMenuItem>
                  </>
                ) : (
                  <>
                    <DropdownMenuLabel>My Account</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <Link href={"/login"}>
                      <DropdownMenuItem>Login</DropdownMenuItem>
                    </Link>
                    <Link href={"/register"}>
                      <DropdownMenuItem>Register</DropdownMenuItem>
                    </Link>
                  </>
                )}
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>

          <Link href="/cart" className="relative flex gap-1 outline-0" aria-label="Cart">
             <ShoppingCartIcon className="size-6 cursor-pointer hover:text-primary transition-colors"/>
             {cartCount > 0 && (
               <span className="absolute -top-2 -right-2 bg-black text-white text-[10px] font-bold rounded-full h-5 w-5 flex items-center justify-center">
                 {cartCount}
               </span>
             )}
          </Link>
        </div>
      </div>
    </nav>
  );
}
