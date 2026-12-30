import { NextResponse } from "next/server";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const username = searchParams.get("username") || "AMpanda07";

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 8000);

  try {
    const res = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`,
      {
        signal: controller.signal,
        next: { revalidate: 1800 },
      },
    );

    if (!res.ok) {
      return NextResponse.json(
        { error: `GitHub API returned ${res.status}`, contributions: [] },
        { status: res.status === 429 ? 429 : 502 },
      );
    }

    const data = await res.json();
    if (!Array.isArray(data?.contributions)) {
      return NextResponse.json(
        { error: "Invalid GitHub response shape", contributions: [] },
        { status: 502 },
      );
    }

    return NextResponse.json({
      total: data.total?.lastYear ?? 0,
      contributions: data.contributions,
    });
  } catch (err) {
    const isTimeout = err?.name === "AbortError";
    return NextResponse.json(
      {
        error: isTimeout ? "GitHub request timed out" : "Unable to reach GitHub contributions API",
        contributions: [],
      },
      { status: isTimeout ? 504 : 502 },
    );
  } finally {
    clearTimeout(timeoutId);
  }
}
