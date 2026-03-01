"use client";
import { useAuthStore } from "@/zustand/auth";
import { ReactNode } from "react";
import image from "../../assets/images/dashboard.png";
import LoginPage from "../ui/components/layout/tanstack/LoginPage";

const LoginLayout = ({ children }: { children: ReactNode }) => {
    const session = useAuthStore((session) => session.session);

    return session ? children : <LoginPage src={image} />;
};

export default LoginLayout;
