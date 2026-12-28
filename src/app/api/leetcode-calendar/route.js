import { NextResponse } from "next/server";
function toLevel(count) {
    if (count <= 0)
        return 0;
    if (count === 1)
        return 1;
    if (count <= 3)
        return 2;
    if (count <= 6)
        return 3;
    return 4;
}
export async function GET(request) {
    const { searchParams } = new URL(request.url);
    const username = searchParams.get("username") || "curiostatics";
    const query = `
    query userProfileCalendar($username: String!, $year: Int) {
      matchedUser(username: $username) {
        userCalendar(year: $year) {
          streak
          totalActiveDays
          submissionCalendar
        }
      }
    }
  `;
    try {
        const res = await fetch("https://leetcode.com/graphql", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Referer: "https://leetcode.com",
            },
            body: JSON.stringify({
                query,
                variables: { username },
            }),
            next: { revalidate: 3600 },
        });
        if (!res.ok) {
            return NextResponse.json({ total: 0, streak: 0, totalActiveDays: 0, contributions: [], error: `LeetCode returned ${res.status}` }, { status: 200 });
        }
        const json = (await res.json());
        const cal = json.data?.matchedUser?.userCalendar;
        if (!cal) {
            return NextResponse.json({ total: 0, streak: 0, totalActiveDays: 0, contributions: [], error: "User not found" }, { status: 200 });
        }
        const rawMap = JSON.parse(cal.submissionCalendar || "{}");
        const dayCounts = new Map();
        for (const [ts, count] of Object.entries(rawMap)) {
            const dateStr = new Date(Number(ts) * 1000).toISOString().slice(0, 10);
            dayCounts.set(dateStr, (dayCounts.get(dateStr) ?? 0) + count);
        }
        // Build last 365 days ending today
        const contributions = [];
        const today = new Date();
        let total = 0;
        for (let i = 364; i >= 0; i--) {
            const d = new Date(today);
            d.setUTCDate(today.getUTCDate() - i);
            const dateStr = d.toISOString().slice(0, 10);
            const count = dayCounts.get(dateStr) ?? 0;
            total += count;
            contributions.push({
                date: dateStr,
                count,
                level: toLevel(count),
            });
        }
        return NextResponse.json({
            total,
            streak: cal.streak ?? 0,
            totalActiveDays: cal.totalActiveDays ?? 0,
            contributions,
        });
    }
    catch {
        return NextResponse.json({ total: 0, streak: 0, totalActiveDays: 0, contributions: [], error: "Unable to reach LeetCode API" }, { status: 200 });
    }
}
