import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import {
  MenuIcon,
  ShoppingBag,
  User2Icon,
  PlusSquare,
  FileBarChart,
  UserPlus,
  PackagePlus,
  Users,
  FileBox,
  Briefcase,
  Boxes,
  Package,
  Percent,
  PackageSearch,
} from "lucide-react";
import { useSidebar } from "./use-sidebar";
import { cn } from "@/app/libs/utlis";
import LinkItem from "./LinkItem";
import ExpandMenu from "./ExpandMenu";
import constants from "@/constants/constants";

interface SidebarProps {}

const Sidebar = ({}: SidebarProps) => {
  const pathname = usePathname();
  const { isSidebarOpen, toggleSidebar } = useSidebar((state) => state);

  return (
    <aside
      className={cn(
        `absolute left-0 top-0 z-9999 flex h-screen w-20 flex-col overflow-y-hidden bg-black duration-300 ease-linear  dark:bg-boxdark lg:static lg:translate-x-0 `,
        {
          "w-70": isSidebarOpen,
        },
      )}
    >
      {/* <!-- SIDEBAR HEADER --> */}
      <div className="relative flex w-full items-center justify-between gap-2 px-6 py-5.5 lg:py-6.5">
        <Link className="flex items-center" href="/">
          <Image
            className="h-6 w-6 rounded-md"
            width={400}
            height={400}
            src={"/images/logo/logo-icon.png"}
            alt={constants.nameProject}
          />
          {isSidebarOpen && (
            <h1 className=" ml-2 text-xl font-semibold text-white">
              {constants.nameProject}
            </h1>
          )}
        </Link>
        {isSidebarOpen && (
          <MenuIcon onClick={toggleSidebar} className="h-6 w-6 text-white" />
        )}
      </div>
      {/* <!-- SIDEBAR HEADER --> */}

      <div className="no-scrollbar flex flex-col overflow-y-auto duration-300 ease-linear">
        {/* <!-- Sidebar Menu --> */}
        <nav className="px-4 py-4  lg:px-6">
          {/* <!-- Menu Group --> */}
          <div>
            <ul
              className={cn("mb-6 flex flex-col  gap-1.5", {
                "items-center justify-center": !isSidebarOpen,
              })}
            >
              {/* <!-- Menu Item Dashboard --> */}
              <li>
                <LinkItem
                  icon={<ShoppingBag />}
                  title="Dashboard"
                  href="/"
                />
              </li>
              {/* <!-- Menu Item Dashboard --> */}

              {/* <!-- Menu Item Users --> */}

              <li>
                <ExpandMenu icon={<Users className="h-6 w-6" />} name="Usuarios">
                  <LinkItem
                    title="Usuarios"
                    href="/users/list"
                    icon={<User2Icon className="h-5 w-5" />}
                  />
                  <LinkItem
                    title="Registrar Usuario"
                    href="/users/register"
                    icon={<UserPlus className="h-5 w-5" />}
                  ></LinkItem>
                </ExpandMenu>
              </li>
 
              {/* <!-- Menu Item Users --> */}

              {/* <!-- Menu Item Inventory --> */}
              
              <li>
                <ExpandMenu icon={<FileBox className="h-6 w-6" />} name="Inventario">
                  <LinkItem
                    title="Productos"
                    href="/inventory/products"
                    icon={<PlusSquare className="h-5 w-5" />}
                  ></LinkItem>
                  <LinkItem
                    title="Categorias"
                    href="/inventory/categories"
                    icon={<Boxes className="h-5 w-5" />}
                  />
                  <LinkItem
                    title="Compras"
                    href="/inventory/purchases"
                    icon={<Briefcase className="h-5 w-5" />}
                  />
                </ExpandMenu>
              </li>
              {/* <!-- Menu Item Inventory --> */}

              {/* <!-- Menu Item Sales --> */}
              
              <li>
                <ExpandMenu icon={<Package className="h-6 w-6" />} name="Ventas">
                  <LinkItem
                    title="Ventas"
                    href="/sales"
                    icon={<PackageSearch className="h-5 w-5" />}
                  ></LinkItem>
                  <LinkItem
                    title="Descuentos"
                    href="/sales/discounts"
                    icon={<Percent className="h-5 w-5" />}
                  />
                </ExpandMenu>
              </li>
              {/* <!-- Menu Item Sales --> */}

              {/* <!-- Menu Item Settings --> */}
              <li>
                <LinkItem
                  title="Reportes"
                  href="/reports"
                  icon={<FileBarChart className="h-6 w-6" />}
                ></LinkItem>
              </li>
            </ul>
          </div>
        </nav>
        {/* <!-- Sidebar Menu --> */}
      </div>
    </aside>
  );
};

export default Sidebar;
