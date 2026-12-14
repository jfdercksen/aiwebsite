"use client";

import { usePathname } from "next/navigation";
import Navbar from "./Navbar";
import Footer from "./Footer";

export type MenuLink = { name: string; href: string };
export type Menu = { services: MenuLink[]; industries: MenuLink[]; products: MenuLink[] };

export default function LayoutWrapper({ children, menu }: { children: React.ReactNode; menu: Menu }) {
    const pathname = usePathname();
    // Ad landing pages carry their own minimal header and footer.
    const isFunnel = pathname.startsWith("/audit") || pathname === "/keytap";

    return (
        <>
            {!isFunnel && <Navbar menu={menu} />}
            <main>{children}</main>
            {!isFunnel && <Footer menu={menu} />}
        </>
    );
}
