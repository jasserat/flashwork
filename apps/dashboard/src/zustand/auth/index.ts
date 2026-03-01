import { TAccount } from "@repo/db";
import { TSession } from "@repo/types";
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface IUseAuthStore {
    session: TSession | null;
    account: TAccount | null;
    Token: string | null;
    setSession: (session: TSession | null) => void;
    setToken: (Token: string | null) => void;
    setAccount: (account: TAccount | null) => void;
}

export const useAuthStore = create(
    persist<IUseAuthStore>(
        (set) => ({
            session: null,
            account: null,
            Token: null,
            setToken: (Token) => set({ Token }),
            setSession: (session) => set({ session }),
            setAccount: (account) => set({ account }),
        }),
        {
            name: "lawit-token",
        }
    )
);
