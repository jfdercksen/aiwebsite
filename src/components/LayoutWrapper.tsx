"use client";

import { usePathname } from "next/navigation";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const isFunnel = pathname.startsWith("/audit");

    return (
        <>
            {!isFunnel && <Navbar />}
            <main>{children}</main>
            {!isFunnel && <Footer />}
        </>
    );
}
