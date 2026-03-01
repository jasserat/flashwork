import { TSession } from "@repo/types";
import { io, Socket } from "socket.io-client";
import { create } from "zustand";

export const getCookie = (name: string): string | undefined => {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop()?.split(";").shift();
    else return undefined;
};

interface IUseStore {
    session: TSession | null;
    socket: Socket | null;
    setSession: (session: TSession | null) => void;
    setSocket: () => void;
}

export const useSocket = create<IUseStore>((set, get) => ({
    session: null,
    socket: null,
    setSession: (session) => set({ session }),

    setSocket: () => {
        const cookie = getCookie("lawyer-token");
        const socket = io(process.env["NEXT_PUBLIC_SERVER"] as string, {
            extraHeaders: {
                Authorization: `${cookie}`,
            },
        });

        set({ socket });

        return () => {
            socket.close();
            set({ socket: null });
        };
    },
}));
