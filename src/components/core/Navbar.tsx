"use client";
import Link from "next/link";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "../ui/input-group";
import { Menu, Search, ShoppingBag, User } from "lucide-react";
import { Button } from "../ui/button";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from "../ui/drawer";
import { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState<boolean>(false);

  return (
    <>
      <div className="fixed left-0 right-0 top-0 z-50 flex items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-12 xl:px-20">
        <div className="flex min-w-0 items-center justify-center gap-6 lg:gap-8">
          <h6 className="shrink-0 text-2xl font-bold sm:text-3xl">LINEAR</h6>
          <nav className="hidden md:block">
            <ul className="flex gap-4 lg:gap-6">
              <li>
                <Link
                  className="hover:border-b-2 border-primary pb-1"
                  href="/#home"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  className="hover:border-b-2 border-primary pb-1"
                  href="/#category"
                >
                  Category
                </Link>
              </li>
              <li>
                <Link
                  className="hover:border-b-2 border-primary pb-1"
                  href="/#new"
                >
                  New Arrival
                </Link>
              </li>
              <li>
                <Link
                  className="hover:border-b-2 border-primary pb-1"
                  href="/#core"
                >
                  Core
                </Link>
              </li>
            </ul>
          </nav>
        </div>
        <div className="flex min-w-0 items-center gap-2 sm:gap-4">
          <InputGroup className="w-24 transition-all duration-300 ease-in-out focus-within:w-36 sm:w-32 sm:focus-within:w-72">
            <InputGroupInput placeholder="Search..." />
            <InputGroupAddon>
              <Search />
            </InputGroupAddon>
          </InputGroup>
          <Button aria-label="Open shopping cart" size={"icon-lg"} variant={"ghost"} className="hidden md:flex">
            <ShoppingBag />
          </Button>
          <Button aria-label="Open user account" size={"icon-lg"} variant={"ghost"} className="hidden md:flex">
            <User />
          </Button>
          <Button
            onClick={() => setOpen(!open)}
            size={"icon-lg"}
            variant={"ghost"}
            className="flex md:hidden"
            aria-label="Open navigation menu"
          >
            <Menu />
          </Button>
        </div>
      </div>

      <Drawer open={open} onOpenChange={setOpen} direction="right">
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle className="font-bold">LINEAR</DrawerTitle>
          </DrawerHeader>
          <nav>
            <ul className="flex flex-col gap-4 lg:gap-6 ml-4 text-xl font-light">
              <li onClick={() => setOpen(false)}>
                <Link
                  className="hover:border-b-2 border-primary pb-1"
                  href="/#home"
                >
                  Home
                </Link>
              </li>
              <li onClick={() => setOpen(false)}>
                <Link
                  className="hover:border-b-2 border-primary pb-1"
                  href="/#category"
                >
                  Category
                </Link>
              </li>
              <li onClick={() => setOpen(false)}>
                <Link
                  className="hover:border-b-2 border-primary pb-1"
                  href="/#new"
                >
                  New Arrival
                </Link>
              </li>
              <li onClick={() => setOpen(false)}>
                <Link
                  className="hover:border-b-2 border-primary pb-1"
                  href="/#core"
                >
                  Core
                </Link>
              </li>
            </ul>
          </nav>
        </DrawerContent>
      </Drawer>
    </>
  );
};

export default Navbar;
