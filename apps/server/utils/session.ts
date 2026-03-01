import { TSession } from "@repo/types";
import { Response } from "express";
import jwt from "jsonwebtoken";

/**
 * Sets the session by creating a cookie with the provided token and additional options.
 *
 * @param {Response} res - The response object to set the cookie and header.
 * @param {string} token - The token used to set the session.
 */
export const setSession = (res: Response, token: string) => {
    const cookieName = process.env.COOKIE_NAME_ADMIN as string;
    res.cookie(cookieName, token, {
        maxAge: 7 * 24 * 60 * 60 * 1000,
        path: "/",
        // signed: process.env.NODE_ENV === "production",
        domain: process.env.DOMAIN ?? "localhost",
        httpOnly: false,
        sameSite: "lax",
        secure: true,
        expires: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7),
    });
    res.setHeader("Authorization", token);
};

/**
 * Deletes the session by clearing the cookie and setting the Authorization header to null.
 *
 * @param {Response} res - The response object used to clear the cookie and set the Authorization header.
 * @return {void} This function does not return anything.
 */
export const deleteSession = (res: Response) => {
    const cookieName = process.env.COOKIE_NAME_ADMIN as string;
    res.clearCookie(cookieName);
    res.setHeader("Authorization", "");
    res.cookie(cookieName, "", {
        maxAge: 5,
        path: "/",
        // signed: process.env.NODE_ENV === "production",
        domain: process.env.DOMAIN ?? "localhost",
        httpOnly: false,
        sameSite: "lax",
        secure: true,
        expires: new Date(),
    });
};

/**
 * Generates a JSON Web Token (JWT) with the given data and a 7-day expiration.
 *
 * @param {unknown} data - The data to be encoded in the token.
 * @return {Promise<string>} - A Promise that resolves to the generated JWT.
 */
export const createToken = (data: TSession) => {
    return jwt.sign(data, process.env.JWT_SECRET as string, {
        expiresIn: "7d",
    });
};

/**
 * Decodes a JSON Web Token (JWT) and returns the decoded session data.
 *
 * @param {string} token - The JWT to decode.
 * @return {Promise<TSession>} - A Promise that resolves to the decoded session data.
 */
export const decodeToken = (token: string) => {
    return jwt.verify(token, process.env.JWT_SECRET as string) as TSession;
};
