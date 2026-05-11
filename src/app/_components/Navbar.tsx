"use client";

import * as React from "react";
import Link from "next/link";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import logo from "@images/freshcart-logo.49f1b44d.svg fill.png";

import { CiHeart } from "react-icons/ci";
import { FaShoppingCart, FaUserCircle } from "react-icons/fa";
import { signOut, useSession } from "next-auth/react";

export default function Navbar() {
  const session = useSession();
  console.log("session", session);
function handleLogout() {
  signOut({redirect:true , callbackUrl:"/login" })
}
  return (
    <NavigationMenu className="bg-grey-300 max-w-none justify-between">
      <div>
        <Link className="bg-transparent hover:bg-transparent " href="/">
          <img src={logo.src} alt="logo" />
        </Link>
      </div>

      <div className="w-1/2">
        <input
          type="text"
          placeholder="Search for products, brands and more..."
          className="w-full py-3 px-5 rounded-2xl border-2 mt-1"
        />
      </div>

      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
            <Link className="bg-transparent hover:bg-transparent " href="/">
              Home
            </Link>
          </NavigationMenuLink>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
            <Link className="bg-transparent hover:bg-transparent " href="/Shop">
              Shop
            </Link>
          </NavigationMenuLink>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuTrigger>Categories</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="w-96">
              <ListItem href="/docs" title="Introduction">
                Re-usable components built with Tailwind CSS.
              </ListItem>
              <ListItem href="/docs/installation" title="Installation">
                How to install dependencies and structure your app.
              </ListItem>
              <ListItem href="/docs/primitives/typography" title="Typography">
                Styles for headings, paragraphs, lists...etc
              </ListItem>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
            <Link
              className="bg-transparent hover:bg-transparent "
              href="/brands"
            >
              Brands
            </Link>
          </NavigationMenuLink>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
            <Link
              className="bg-transparent hover:bg-transparent "
              href="/brands"
            >
              <CiHeart />
            </Link>
          </NavigationMenuLink>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
            <Link
              className="bg-transparent hover:bg-transparent "
              href="/brands"
            >
              <FaShoppingCart />
            </Link>
          </NavigationMenuLink>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
            <Link
              className="bg-transparent hover:bg-transparent "
              href="/brands"
            >
              <FaUserCircle />
            </Link>
          </NavigationMenuLink>
        </NavigationMenuItem>

        {session.data ? 
          <NavigationMenuItem>
            <NavigationMenuLink
              asChild
              className={navigationMenuTriggerStyle()}
            >
              <button className="bg-black hover:!bg-black cursor-pointer me-3 text-white"onClick={handleLogout}> Logout </button>
            </NavigationMenuLink>
          </NavigationMenuItem>
         : <>
            <NavigationMenuItem>
              <NavigationMenuLink
                asChild
                className={navigationMenuTriggerStyle()}
              >
                <Link
                  className="bg-transparent hover:bg-transparent "
                  href="/login"
                >
                  login
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuLink
                asChild
                className={navigationMenuTriggerStyle()}
              >
                <Link
                  className="bg-transparent hover:bg-transparent "
                  href="/signup"
                >
                  Signup
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
          </>
        }
      </NavigationMenuList>
    </NavigationMenu>
  );
}

function ListItem({
  title,
  children,
  href,
  ...props
}: React.ComponentPropsWithoutRef<"li"> & { href: string }) {
  return (
    <li {...props}>
      <NavigationMenuLink asChild>
        <Link href={href}>
          <div className="flex flex-col gap-1 text-sm">
            <div className="leading-none font-medium">{title}</div>
            <div className="line-clamp-2 text-muted-foreground">{children}</div>
          </div>
        </Link>
      </NavigationMenuLink>
    </li>
  );
}
