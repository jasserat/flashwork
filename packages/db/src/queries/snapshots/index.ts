// packages/db/src/sevenShifts.ts
import { PrismaClient } from "@prisma/client";
import crypto from "node:crypto";

export type SevenShiftsApiPayload = unknown; // keep raw shape
const prisma = new PrismaClient();

const sha1 = (v: unknown) => crypto.createHash("sha1").update(JSON.stringify(v)).digest("hex");

export async function saveSnapshot(params: {
    payload: SevenShiftsApiPayload;
    companyId: number;
    locationId?: number | null;
    periodStart: Date;
    periodEnd: Date;
    fetchedAt?: Date; // if 7shifts returns a server time, pass it
    note?: string;
}) {
    const payloadSha1 = sha1(params.payload);

    // idempotent: skip if same content already stored for same period/scope
    const exists = await prisma.sevenShiftsSnapshot.findUnique({
        where: {
            companyId_locationId_periodStart_periodEnd_payloadSha1: {
                companyId: params.companyId,
                locationId: params.locationId ?? 0,
                periodStart: params.periodStart,
                periodEnd: params.periodEnd,
                payloadSha1,
            },
        },
        select: { id: true },
    });
    if (exists) return exists.id;

    const created = await prisma.sevenShiftsSnapshot.create({
        data: {
            companyId: params.companyId,
            locationId: params.locationId ?? null,
            periodStart: params.periodStart,
            periodEnd: params.periodEnd,
            payload: params.payload as any,
            payloadSha1,
            fetchedAt: params.fetchedAt ?? new Date(),
            note: params.note,
        },
        select: { id: true },
    });
    return created.id;
}

export function isStale(d: Date, days = 7) {
    return Date.now() - d.getTime() > days * 24 * 60 * 60 * 1000;
}

/** Latest snapshot for given company/location, optionally constrained by a date inside the period */
export async function getLatestSnapshot(params: {
    companyId: number;
    locationId?: number | null;
    forDate?: Date;
}) {
    const { companyId, locationId, forDate } = params;
    return prisma.sevenShiftsSnapshot.findFirst({
        where: {
            companyId,
            locationId: locationId ?? null,
            ...(forDate
                ? { AND: [{ periodStart: { lte: forDate } }, { periodEnd: { gte: forDate } }] }
                : {}),
        },
        orderBy: { createdAt: "desc" },
        select: {
            id: true,
            createdAt: true,
            fetchedAt: true,
            periodStart: true,
            periodEnd: true,
            payload: true,
        },
    });
}

export async function findSnapshotForRange(params: {
    companyId: number;
    start: Date;
    end: Date;
    locationId?: number | null;
}) {
    const { companyId, start, end, locationId = null } = params;

    // First try: any snapshot whose period overlaps [start,end]
    const overlapping = await prisma.sevenShiftsSnapshot.findFirst({
        where: {
            companyId,
            locationId,
            AND: [{ periodStart: { lte: end } }, { periodEnd: { gte: start } }],
        },
        orderBy: [{ fetchedAt: "desc" }, { createdAt: "desc" }],
        select: {
            id: true,
            fetchedAt: true,
            createdAt: true,
            periodStart: true,
            periodEnd: true,
            payload: true,
        },
    });
    if (overlapping) return overlapping;

    // Fallback: latest snapshot for this scope (better than nothing)
    return prisma.sevenShiftsSnapshot.findFirst({
        where: { companyId, locationId },
        orderBy: [{ fetchedAt: "desc" }, { createdAt: "desc" }],
        select: {
            id: true,
            fetchedAt: true,
            createdAt: true,
            periodStart: true,
            periodEnd: true,
            payload: true,
        },
    });
}

/** Extract the array of shifts from the snapshot.payload regardless of exact shape. */
export function extractShiftsArray(payload: unknown): any[] {
    if (!payload) return [];
    if (Array.isArray(payload)) return payload as any[];
    if (typeof payload === "object" && payload !== null) {
        const maybe = (payload as any).data;
        if (Array.isArray(maybe)) return maybe;
    }
    return [];
}

/** Normalize a shift's user name from `user_name` or embedded `user` object. */
export function userNameFromShift(shift: any): string | undefined {
    if (typeof shift?.user_name === "string" && shift.user_name.trim()) {
        return shift.user_name.trim();
    }
    const u = shift?.user;
    if (u && (u.first_name || u.last_name)) {
        const full = `${u.first_name ?? ""} ${u.last_name ?? ""}`.trim();
        if (full) return full;
    }
    return undefined;
}
