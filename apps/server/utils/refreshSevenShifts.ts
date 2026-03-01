import { saveSnapshot } from "@repo/db";
import {
    enrichShiftsWithUsers,
    fetchAllShifts,
    fetchAllUsers,
    hydrateMissingUsers,
} from "./7shiftsClient";
// (optional) only if you want to prune older snapshots for same period
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export async function refreshSevenShiftsSnapshot(params: {
    companyId: number;
    periodStart: Date;
    periodEnd: Date;
    token?: string;
    locationId?: number | null;
    note?: string;
    pruneOlderForSamePeriod?: boolean; // optional behavior toggle
}) {
    const {
        companyId,
        periodStart,
        periodEnd,
        token = process.env.SEVENSHIFTS_TOKEN,
        locationId = null,
        note = "manual refresh",
        pruneOlderForSamePeriod = false,
    } = params;

    if (!token) throw new Error("Missing 7shifts token: set SEVENSHIFTS_TOKEN env or pass token");

    // 1) fetch raw shifts and (paginated) users
    const [shifts, usersList] = await Promise.all([
        fetchAllShifts({ companyId, token, start: periodStart, end: periodEnd, locationId }),
        fetchAllUsers({ companyId, token }),
    ]);

    // 2) backfill any users that appear in shifts but weren't in the users list
    const fullUsers = await hydrateMissingUsers({
        companyId,
        token,
        shifts,
        users: usersList,
    });

    // 3) enrich shifts with user info + user_name
    const enriched = enrichShiftsWithUsers(shifts, fullUsers);

    // 4) Store both shifts and users in the snapshot payload
    const payload = {
        data: enriched,
        users: fullUsers.map((u) => ({
            id: u.id,
            first_name: u.first_name ?? "",
            last_name: u.last_name ?? "",
            email: u.email ?? null,
            mobile_number: u.mobile_number ?? null,
            type: u.type ?? null,
            active: u.active ?? null,
        })),
    };

    const snapshotId = await saveSnapshot({
        payload,
        companyId,
        locationId,
        periodStart,
        periodEnd,
        fetchedAt: new Date(),
        note,
    });

    // 5) (optional) make it behave like "replace the last one" for same period
    if (pruneOlderForSamePeriod) {
        await prisma.sevenShiftsSnapshot.deleteMany({
            where: {
                companyId,
                locationId,
                periodStart,
                periodEnd,
                NOT: { id: snapshotId },
            },
        });
    }

    return { snapshotId, count: enriched.length };
}
