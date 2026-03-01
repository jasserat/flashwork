// apps/server/src/app/api/shifts/services.ts
import { findSnapshotForRange, getLatestSnapshot } from "@repo/db";
import { endOfWeek, startOfWeek } from "date-fns";
import type { RequestHandler } from "express";
import { refreshSevenShiftsSnapshot } from "../../../utils/refreshSevenShifts";

// helper(s) if you added them before
const parseIso = (v?: string | string[] | null) => {
    if (!v || Array.isArray(v)) return undefined;
    const s = v.trim();
    if (!s) return undefined;
    return new Date(/\dT/.test(s) ? s : `${s}T00:00:00Z`);
};

const getToken = (req: Parameters<RequestHandler>[0]) =>
    (typeof req.query.token === "string" && req.query.token.trim()) ||
    process.env.SEVENSHIFTS_TOKEN ||
    "";

/** GET /api/shifts/snapshots/refresh?... */
export const refreshSevenShiftsSnapshotService: RequestHandler = async (req, res) => {
    const { companyId, locationId } = req.query;

    if (typeof companyId !== "string" || !companyId.trim()) {
        res.status(400).json({ error: "companyId is required" });
        return;
    }
    const companyIdNum = Number(companyId);
    if (Number.isNaN(companyIdNum)) {
        res.status(400).json({ error: "companyId must be a number" });
        return;
    }

    let locationIdNum: number | null = null;
    if (typeof locationId === "string" && locationId.trim().length) {
        const n = Number(locationId);
        if (Number.isNaN(n)) {
            res.status(400).json({ error: "locationId must be a number" });
            return;
        }
        locationIdNum = n;
    }

    const now = new Date();
    const periodStart =
        parseIso(req.query.start as string | string[] | null | undefined) ??
        startOfWeek(now, { weekStartsOn: 1 });
    const periodEnd =
        parseIso(req.query.end as string | string[] | null | undefined) ??
        endOfWeek(now, { weekStartsOn: 1 });

    if (Number.isNaN(periodStart.getTime()) || Number.isNaN(periodEnd.getTime())) {
        res.status(400).json({ error: "Invalid start/end date" });
        return;
    }

    try {
        const token = getToken(req);
        if (!token) {
            res.status(400).json({ error: "Missing token (query.token or SEVENSHIFTS_TOKEN)" });
            return;
        }

        const result = await refreshSevenShiftsSnapshot({
            companyId: companyIdNum,
            locationId: locationIdNum,
            periodStart,
            periodEnd,
            token,
            note: "api refresh",
        });

        res.status(200).json({
            ok: true,
            snapshotId: result.snapshotId,
            savedCount: result.count,
            companyId: companyIdNum,
            locationId: locationIdNum,
            periodStart: periodStart.toISOString(),
            periodEnd: periodEnd.toISOString(),
        });
        return;
    } catch (err: any) {
        res.status(500).json({ error: err?.message ?? "Failed to refresh 7shifts snapshot" });
        return;
    }
};

/** GET /api/shifts/snapshots?... */
export const getSevenShiftsSnapshotService: RequestHandler = async (req, res) => {
    const { companyId, locationId } = req.query;

    if (typeof companyId !== "string" || !companyId.trim()) {
        res.status(400).json({ error: "companyId is required" });
        return;
    }
    const companyIdNum = Number(companyId);
    if (Number.isNaN(companyIdNum)) {
        res.status(400).json({ error: "companyId must be a number" });
        return;
    }

    let locationIdNum: number | null = null;
    if (typeof locationId === "string" && locationId.trim().length) {
        const n = Number(locationId);
        if (Number.isNaN(n)) {
            res.status(400).json({ error: "locationId must be a number" });
            return;
        }
        locationIdNum = n;
    }

    try {
        // Prefer explicit range
        if (typeof req.query.start === "string" && typeof req.query.end === "string") {
            const s = parseIso(req.query.start as string | string[] | null | undefined);
            const e = parseIso(req.query.end as string | string[] | null | undefined);
            if (!s || !e || Number.isNaN(s.getTime()) || Number.isNaN(e.getTime())) {
                res.status(400).json({ error: "Invalid start/end" });
                return;
            }
            const snap = await findSnapshotForRange({
                companyId: companyIdNum,
                locationId: locationIdNum,
                start: s,
                end: e,
            });
            if (!snap) {
                res.status(404).json({ data: null });
                return;
            }
            res.status(200).json({ meta: { snapshotId: snap.id }, ...(snap.payload as any) });
            return;
        }

        // Or a date inside the period
        if (typeof req.query.forDate === "string" && req.query.forDate.trim().length) {
            const d = parseIso(req.query.forDate as string | string[] | null | undefined);
            if (!d || Number.isNaN(d.getTime())) {
                res.status(400).json({ error: "Invalid forDate" });
                return;
            }
            const snap = await getLatestSnapshot({
                companyId: companyIdNum,
                locationId: locationIdNum,
                forDate: d,
            });
            if (!snap) {
                res.status(404).json({ data: null });
                return;
            }
            res.status(200).json({ meta: { snapshotId: snap.id }, ...(snap.payload as any) });
            return;
        }

        // Fallback: latest overall
        const snap = await getLatestSnapshot({
            companyId: companyIdNum,
            locationId: locationIdNum,
        });
        if (!snap) {
            res.status(404).json({ data: null });
            return;
        }
        res.status(200).json({ meta: { snapshotId: snap.id }, ...(snap.payload as any) });
        return;
    } catch (err: any) {
        res.status(500).json({ error: err?.message ?? "Failed to get snapshot" });
        return;
    }
};
