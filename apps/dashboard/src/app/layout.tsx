"use client";
import cn from "classnames";
import LoginLayout from "../components/layout/LoginLayout";
import "./global.css";

import { ADMIN_SIDEBAR } from "@/components/ui/components/constants/admin";
import { LayoutDashboard } from "@/components/ui/components/layout/dashboardLayout";
import { Hydration } from "@/components/ui/components/layout/tanstack/Hydration";
import { Provider } from "@/components/ui/components/layout/tanstack/Provider";
import { useAuthStore } from "@/zustand/auth";
import Link from "next/link";
import { Toaster } from "react-hot-toast";

export default function RootLayout({ children }: { children: React.ReactNode }) {
    const list = ADMIN_SIDEBAR();
    const { session, setSession, setToken, setAccount } = useAuthStore();
    return (
        <html lang="en">
            <body className={cn("font-Nunito")}>
                <Hydration>
                    <Provider>
                        <LoginLayout>
                            <LayoutDashboard
                                heading={{
                                    email: session?.email || "",
                                    name: session?.name || "",

                                    profile_items: (close) => {
                                        return (
                                            <>
                                                <Link
                                                    href="/parametres"
                                                    className={cn(
                                                        "py-2 px-3",
                                                        "hover:bg-grey-scale-100",
                                                        "rounded-md"
                                                    )}
                                                    role="button"
                                                >
                                                    Paramètres
                                                </Link>
                                            </>
                                        );
                                    },
                                    search_callback: (e) => console.log(e),
                                    display_notification: false,
                                }}
                                sidebar={list}
                            >
                                {children}
                            </LayoutDashboard>
                        </LoginLayout>
                        <Toaster position="top-right" reverseOrder={false} />
                    </Provider>
                </Hydration>
            </body>
        </html>
    );
}
