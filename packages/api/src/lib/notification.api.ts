import { TNotification } from "@repo/db";
import { TCreateNotification, TRes } from "@repo/types";
import { Api, onFailed } from "./settup.api";

export const axiosGetNotifications = async () => {
    try {
        return await Api.get<Omit<TRes, "result"> & { result: TNotification[] }>("/notification");
    } catch (error) {
        return onFailed(error);
    }
};

export const axiosUpdateNotification = async (id: string) => {
    try {
        return await Api.patch<Omit<TRes, "result"> & { result: TNotification }>(
            `/notification/${id}`
        );
    } catch (error) {
        return onFailed(error);
    }
};

export const axiosCreateNotification = async ({
    payload,
    user_to_send_notification,
}: {
    payload: TCreateNotification;
    user_to_send_notification: string;
}) => {
    try {
        return await Api.post<Omit<TRes, "result"> & { result: TNotification }>(
            `/notification/${user_to_send_notification}`,
            payload
        );
    } catch (error) {
        return onFailed(error);
    }
};
