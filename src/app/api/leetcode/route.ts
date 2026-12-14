import { NextResponse } from "next/server";
import { socials } from "@/data/site";

export const revalidate = 86400; // 24 hours

const QUERY = `
query userProfile($username: String!) {
  allQuestionsCount { difficulty count }
  matchedUser(username: $username) {
    submitStatsGlobal { acSubmissionNum { difficulty count } }
    badges { id }
    userCalendar { streak submissionCalendar }
  }
}`;

function usernameFromUrl(url: string) {
  try {
    const parts = new URL(url).pathname.split("/").filter(Boolean);
    return parts[0] === "u" ? parts[1] : parts[0];
  } catch {
    return url.replace(/^@/, "");
  }
}

export async function GET() {
  const username = usernameFromUrl(String(socials.leetcode));
  try {
    const res = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Referer: "https://leetcode.com",
        "User-Agent": "Mozilla/5.0",
      },
      body: JSON.stringify({ query: QUERY, variables: { username } }),
      next: { revalidate: 86400 },
    });
    if (!res.ok) throw new Error(`LeetCode ${res.status}`);

    const { data } = await res.json();
    const user = data?.matchedUser;
    if (!user) throw new Error("User not found");

    const count = (list: { difficulty: string; count: number }[], d: string) =>
      list.find((x) => x.difficulty === d)?.count ?? 0;

    const solvedList = user.submitStatsGlobal.acSubmissionNum;
    const totalList = data.allQuestionsCount;

    // { "unixTimestamp": count } → { "dayIndex": count }
    const raw: Record<string, number> = JSON.parse(
      user.userCalendar.submissionCalendar || "{}",
    );
    const calendar: Record<string, number> = {};
    for (const [ts, n] of Object.entries(raw)) {
      calendar[String(Math.floor(Number(ts) / 86400))] = n;
    }
    const days = Object.keys(calendar).map(Number).sort((a, b) => a - b);

    let maxStreak = 0;
    let run = 0;
    days.forEach((d, i) => {
      run = i > 0 && d === days[i - 1] + 1 ? run + 1 : 1;
      maxStreak = Math.max(maxStreak, run);
    });

    return NextResponse.json(
      {
        solved: count(solvedList, "All"),
        total: count(totalList, "All"),
        easy: { solved: count(solvedList, "Easy"), total: count(totalList, "Easy") },
        medium: { solved: count(solvedList, "Medium"), total: count(totalList, "Medium") },
        hard: { solved: count(solvedList, "Hard"), total: count(totalList, "Hard") },
        submissionsPastYear: Object.values(calendar).reduce((a, b) => a + b, 0),
        activeDays: days.length,
        maxStreak,
        currentStreak: user.userCalendar.streak ?? 0,
        badges: user.badges?.length ?? 0,
        calendar,
        updatedAt: new Date().toISOString(),
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=43200",
        },
      },
    );
  } catch {
    return NextResponse.json({ error: "unavailable" }, { status: 502 });
  }
}