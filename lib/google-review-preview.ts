import type { Review } from "@/data/reviews";

const stars: Record<string, number> = { ONE: 1, TWO: 2, THREE: 3, FOUR: 4, FIVE: 5 };
type GoogleReview = {
  reviewId?: string;
  reviewer?: { displayName?: string; profilePhotoUrl?: string; isAnonymous?: boolean };
  starRating?: string;
  comment?: string;
  createTime?: string;
};

function googleAvatar(value?: string) {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    if (url.protocol === "https:" && !url.port && !url.username && !url.password &&
      /^(?:[a-z0-9-]+\.)*googleusercontent\.com$/i.test(url.hostname)) return url.href;
  } catch { /* No avatar for malformed URLs. */ }
}

export function latestGoogleReviews(records: GoogleReview[]): Review[] {
  const seen = new Set<string>();
  return records.flatMap(record => {
    if (!record.reviewId || seen.has(record.reviewId)) return [];
    const timestamp = Date.parse(record.createTime ?? "");
    const rating = stars[record.starRating ?? ""];
    if (!Number.isFinite(timestamp) || !(rating >= 1 && rating <= 5)) return [];
    seen.add(record.reviewId);
    return [{
      timestamp, rating, service: "",
      name: !record.reviewer?.isAnonymous && record.reviewer?.displayName?.trim() || "Google user",
      photoUrl: record.reviewer?.isAnonymous ? undefined : googleAvatar(record.reviewer?.profilePhotoUrl),
      date: new Date(timestamp).toISOString().slice(0, 10),
      text: record.comment ?? "",
    }];
  }).sort((a, b) => b.timestamp - a.timestamp).slice(0, 6)
    .map(({ timestamp: _timestamp, ...review }) => review);
}
