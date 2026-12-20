export type Review = { name: string; date: string; service: string; rating: number; text: string; photoUrl?: string };

export const reviews: Review[] = [
  {
    name: "Rojina Kc",
    date: "2026-12-01",
    service: "bathroom-remodeling",
    rating: 5,
    text: "Honestly, these guys killed it! We hired them for a full master suite remodel—shower overhaul, new tiling, vanity, freestanding tub, and a fresh paint job from top to bottom. The attention to detail is unmatched. The tile lines are super clean, the paint looks flawless, and everything was installed right the first time. They showed up on time, kept the work area clean, and got it all done without any unnecessary delays or headaches. If you’re looking for a solid contractor who actually delivers quality work, look no further.",
  },
  {
    name: "Igor Sergeyev",
    date: "2026-11-01",
    service: "",
    rating: 5,
    text: "Second time working with Kraspro LLC and they continue to impress! They just finished our garage remodeling, and the quality of work is exceptional. Professional, efficient, and great communication throughout. We wouldn't use anyone else for our home projects!",
  },
  {
    name: "Maryia Hrytsyshyna",
    date: "2026-11-01",
    service: "basement-remodeling",
    rating: 5,
    text: "So glad I went with Kraspro for my basement remodel. They replaced all the flooring, put in new doors, and repainted the whole space. Honestly, the results blew me away…",
  },
  {
    name: "Gary Snow",
    date: "2026-10-01",
    service: "window-door-renewal",
    rating: 5,
    text: "The Kraspro team installed the windows and doors in my first home, and I was really happy with how everything turned out. So when I needed my kitchen remodeled in my current home, I called them again…",
  },
  {
    name: "Andy S",
    date: "2026-09-01",
    service: "",
    rating: 5,
    text: "Excellent construction crew! Very professional, reliable, and hardworking. They showed up on time, worked efficiently, and paid great attention to detail…",
  },
  {
    name: "Kiril Motorin",
    date: "2026-03-01",
    service: "",
    rating: 5,
    text: "I have been using this company for my property projects for the last 10 years. For every project I’ve done, I have always hired them…",
  },
];

/** Older CMS snapshots can contain an empty list that predates the curated reviews. */
export function reviewsForDisplay(saved: Review[] | null | undefined, blockEnabled: boolean): Review[] {
  if (Array.isArray(saved) && saved.length > 0) return saved;
  return blockEnabled === true ? reviews : [];
}
