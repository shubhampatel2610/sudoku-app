"use client";

import { PrimeReactProvider } from "primereact/api";
import NavBar from "@/components/common/NavBar";

export default function ClientProvider({ children }: { children: React.ReactNode }) {
    return (
        <PrimeReactProvider>
            <NavBar />
            <main className="relative z-10">{children}</main>
        </PrimeReactProvider>
    );
}