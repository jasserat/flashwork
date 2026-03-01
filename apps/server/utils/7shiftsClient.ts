// apps/server/src/lib/7shiftsClient.ts
type Shift = {
    id: number | string;
    user_id: number | string;
    start: string; // ISO
    end: string; // ISO
    // ... other shift fields
};

type UserLite = {
    id: number | string;
    first_name?: string;
    last_name?: string;
    email?: string;
    mobile_number?: string;
    type?: string;
    active?: boolean;
    // ... add what you need
};

const API_HOST = "https://api.7shifts.com/v2";

async function fetchJson(url: string, token: string) {
    const res = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
    if (!res.ok) {
        const body = await res.text();
        throw new Error(`7shifts ${res.status}: ${body}`);
    }
    return res.json();
}
export async function fetchAllShifts(params: {
    companyId: number;
    token: string;
    start: Date;
    end: Date;
    locationId?: number | null;
}) {
    const { companyId, token, start, end, locationId } = params;

    const base = new URL(`${API_HOST}/company/${companyId}/shifts`);
    base.searchParams.set("limit", "100");
    base.searchParams.set("deleted", "false");
    base.searchParams.set("include_deleted", "false");
    base.searchParams.set("draft", "false");
    base.searchParams.set("include_draft", "false");
    base.searchParams.set("start[gte]", start.toISOString());
    base.searchParams.set("start[lte]", end.toISOString());
    if (locationId != null) base.searchParams.set("location_id", String(locationId));

    const out: Shift[] = [];
    let nextUrl: string | null = base.toString();

    while (nextUrl) {
        const page = await fetchJson(nextUrl, token);
        const data = Array.isArray(page?.data) ? page.data : [];
        out.push(...data);
        const cursor = page?.meta?.next_cursor;
        nextUrl = cursor
            ? `${API_HOST}/company/${companyId}/shifts?cursor=${encodeURIComponent(
                  cursor
              )}&limit=100`
            : null;
    }

    return out;
}

export async function fetchAllUsers(params: { companyId: number; token: string }) {
    const { companyId, token } = params;

    let nextUrl: string | null =
        `${API_HOST}/company/${companyId}/users?include_deleted=true&limit=100`;
    const users: UserLite[] = [];

    while (nextUrl) {
        const page = await fetchJson(nextUrl, token);
        const data = Array.isArray(page?.data) ? page.data : [];
        users.push(...data);
        const cursor = page?.meta?.next_cursor;
        nextUrl = cursor
            ? `${API_HOST}/company/${companyId}/users?include_deleted=true&limit=100&cursor=${encodeURIComponent(
                  cursor
              )}`
            : null;
    }

    return users;
}

export function enrichShiftsWithUsers(shifts: Shift[], users: UserLite[]) {
    const uMap = new Map<string, UserLite>();
    for (const u of users) uMap.set(String(u.id), u);

    return shifts.map((s) => {
        const uid = String(s.user_id);
        const u = uMap.get(uid);
        const user_name =
            u && (u.first_name || u.last_name)
                ? `${u.first_name ?? ""} ${u.last_name ?? ""}`.trim()
                : undefined;

        return {
            ...s,
            user: u ?? null, // <— embed user object
            ...(user_name ? { user_name } : {}), // <— embed computed name
        };
    });
}

export async function hydrateMissingUsers(params: {
    companyId: number;
    token: string;
    shifts: Shift[];
    users: UserLite[];
    concurrency?: number; // default 5
}) {
    const { companyId, token, shifts, users, concurrency = 5 } = params;

    const have = new Set(users.map((u) => String(u.id)));
    const idsInShifts = new Set(shifts.map((s) => String(s.user_id)));
    const missing = Array.from(idsInShifts).filter((id) => id && !have.has(id));

    if (!missing.length) return users;

    const fetched: UserLite[] = [];
    // simple throttled batches
    for (let i = 0; i < missing.length; i += concurrency) {
        const batch = missing.slice(i, i + concurrency);
        const results = await Promise.all(
            batch.map((id) =>
                fetchUserById({ companyId, token, userId: id }).catch(() => undefined)
            )
        );
        for (const r of results) if (r) fetched.push(r);
    }

    return [...users, ...fetched];
}
export async function fetchUserById(params: {
    companyId: number;
    token: string;
    userId: string | number;
}) {
    const { companyId, token, userId } = params;
    const url = `${API_HOST}/company/${companyId}/users/${userId}`;
    const j = await fetchJson(url, token);
    return j?.data as UserLite | undefined;
}
