import "server-only";
import { readFile } from "node:fs/promises";
import { parseEnv } from "node:util";
import { latestGoogleReviews } from "./google-review-preview";

type GooglePage = {
  reviews?: Parameters<typeof latestGoogleReviews>[0];
  nextPageToken?: string;
  averageRating?: number;
  totalReviewCount?: number;
};

export async function readLocalGoogleReviews() {
  if (process.env.NODE_ENV !== "development") return { state: "disabled" as const };
  try {
    const env = parseEnv(await readFile(".env.google-reviews.local", "utf8"));
    const { GBP_CLIENT_ID, GBP_CLIENT_SECRET, GBP_REFRESH_TOKEN, GBP_ACCOUNT_ID, GBP_LOCATION_ID } = env;
    if (!GBP_CLIENT_ID || !GBP_CLIENT_SECRET || !GBP_REFRESH_TOKEN ||
      !/^\d+$/.test(GBP_ACCOUNT_ID ?? "") || !/^\d+$/.test(GBP_LOCATION_ID ?? "")) {
      return { state: "setup" as const };
    }
    const token = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      body: new URLSearchParams({
        client_id: GBP_CLIENT_ID, client_secret: GBP_CLIENT_SECRET, refresh_token: GBP_REFRESH_TOKEN,
        grant_type: "refresh_token",
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(7000),
    });
    if (!token.ok) return { state: "oauth-error" as const };
    const { access_token } = await token.json() as { access_token?: string };
    if (!access_token) return { state: "oauth-error" as const };

    const url = new URL("https://mybusiness.googleapis.com/v4/accounts/" + GBP_ACCOUNT_ID + "/locations/" + GBP_LOCATION_ID + "/reviews");
    url.searchParams.set("pageSize", "50");
    url.searchParams.set("orderBy", "updateTime desc");
    const records: Parameters<typeof latestGoogleReviews>[0] = [];
    let rating = "", total: number | undefined;
    for (let page = 0; page < 20; page++) {
      const result = await fetch(url, {
        headers: { Authorization: "Bearer " + access_token },
        cache: "no-store",
        signal: AbortSignal.timeout(7000),
      });
      if (!result.ok) return { state: "api-error" as const, httpStatus: result.status };
      const data = await result.json() as GooglePage;
      if (page === 0) {
        if (typeof data.averageRating === "number") rating = data.averageRating.toFixed(1);
        if (Number.isSafeInteger(data.totalReviewCount) && (data.totalReviewCount ?? -1) >= 0) total = data.totalReviewCount;
      }
      records.push(...(data.reviews ?? []));
      if (!data.nextPageToken || (total !== undefined && records.length >= total)) {
        return { state: "live" as const, rating, total, reviews: latestGoogleReviews(records) };
      }
      url.searchParams.set("pageToken", data.nextPageToken);
    }
    return { state: "api-error" as const };
  } catch (error) {
    return { state: (error as NodeJS.ErrnoException).code === "ENOENT" ? "setup" as const : "api-error" as const };
  }
}
