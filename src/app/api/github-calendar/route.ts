import { NextResponse } from "next/server";

export interface CalendarDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const username = searchParams.get("username") || "AMpanda07";

  try {
    const res = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`,
      { next: { revalidate: 3600 } },
    );

    if (!res.ok) {
      return NextResponse.json(
        { total: 0, contributions: [], error: `GitHub API returned ${res.status}` },
        { status: 200 },
      );
    }

    const data = (await res.json()) as {
      total?: { lastYear?: number };
      contributions?: CalendarDay[];
    };

    return NextResponse.json({
      total: data.total?.lastYear ?? 0,
      contributions: data.contributions ?? [],
    });
  } catch {
    return NextResponse.json(
      { total: 0, contributions: [], error: "Unable to reach GitHub contributions API" },
      { status: 200 },
    );
  }
}
