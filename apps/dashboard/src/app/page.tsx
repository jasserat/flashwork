"use client";
import { useAuthStore } from "@/zustand/auth";
import Document from "./document/page";
import Home from "./employe/page";

const Page = () => {
    const user = useAuthStore((account) => account.session);
    const token = useAuthStore((token) => token.Token);
    if (!user) return null; // Prevent rendering if no user is logged in

    return user.role === "USER" ? <Document /> : <Home />;
};

export default Page;
