import type { ServiceLocation } from "../../service-locations";

export default {
  serviceSlug: "basement-remodeling",
  locationSlug: "laurel",
  status: "published",
  title: "Laurel Basements for Laundry and Flexible Rooms",
  metaTitle: "Laurel Basements for Laundry and Flexible Rooms",
  metaDescription: "Plan a Laurel basement around its verified jurisdiction, laundry route and the changes you want at the lower entrance.",
  introduction: "A Laurel mailing address can cover more than one jurisdiction. Give us the project address first, then tell us whether you want an extra room, a better laundry or a different lower entrance. That helps keep decisions about a basement layout tied to the right property and the right review process. Include the street address and a photograph that shows how the laundry equipment sits in relation to the stair.",
  focusTitle: "Why we start a Laurel estimate with the property address",
  paragraphs: [
    "Laurel-area addresses extend beyond the city boundary into several counties. A project that keeps the basement layout may have different questions from one that adds plumbing or changes the use of an enclosed room. We define the work before discussing which approvals need to be verified for your particular address.",
    "If the stairs serve both the new family area and a laundry, plan enough landing space for both. We check how the doors and storage affect that route. Tell us about past dampness around the exterior door or the slab so that issue can be assessed before choosing finishes."
  ],
  checklist: [
    "Project jurisdiction and scope",
    "Space at the stair and laundry door",
    "Dampness or wear near the lower entry"
  ],
  faqs: [
    {
      question: "Is my Laurel ZIP code enough to identify the basement permit office?",
      answer: "Share your street address when discussing the work. The applicable authority depends on the property location, and the necessary review depends on the scope."
    },
    {
      question: "Can I update the laundry without relocating pipes?",
      answer: "Yes, keeping connections in place can simplify the plan. Send photos of the machines, doorway and surrounding wall so we can look at the actual space."
    },
    {
      question: "Could we start with just the exterior landing?",
      answer: "If the area can be treated independently, it can be scoped separately. Show the door, surrounding trim and the ground just outside it."
    },
    {
      question: "Does the City of Laurel treat finishing a basement as home improvement work?",
      answer: "Its published permit guide lists basement finishing. First check that the property is inside the city, then ask which permits apply to the actual work."
    }
  ],
  guide: {
    nearby: [
      "columbia",
      "college-park",
      "hanover",
      "silver-spring"
    ],
    examples: [
      {
        title: "A family room that keeps the laundry route open",
        description: "One plan could fit seating along the wider wall and give the laundry a short, direct passage. The owner could choose separate lighting for both zones, with a continuous floor edge where the new finish meets the stairs."
      },
      {
        title: "A lower landing reset after years of heavy use",
        description: "A walkout entry with chipped trim and a rough floor edge might need a focused update while the rest of the basement stays intact. The scope could look closely at the threshold and leave fixtures where they already work."
      }
    ],
    sampleReviews: []
  },
  cta: {
    title: "Start With Your Laurel Address and the Room You Use Most",
    description: "Tell us whether the stair, laundry or lower entry drives the project. A few photos help us see how those parts connect."
  },
  localGuide: {
    processTitle: "How the basement work goes in Laurel",
    steps: [
      {
        title: "Verify the boundary and room use",
        description: "Send the specific address and describe what you intend to do downstairs. Ask the relevant office about finishing, new trade work and exterior changes."
      },
      {
        title: "Draw the route for a full basket",
        description: "Measure where the stair meets the laundry door. Put a meaningful landing surface near the washer before planning a new partition."
      },
      {
        title: "Select which work can happen together",
        description: "Keep service access and existing utility use in mind. Coordinate door changes, flooring and the laundry fixtures in an order that leaves a workable route."
      },
      {
        title: "Try moving through during laundry",
        description: "Open the appliance and door together. Check the path upstairs and verify access to valves and trays after the finishes are installed."
      }
    ],
    homes: "The City of Laurel's historic districts include properties near Main Street. A Laurel postal address can fall outside city limits, which matters if your plan adds a room or alters an exterior door.",
    notes: [
      {
        title: "City of Laurel residential permits",
        description: "If the address is in the city, its permit guide identifies basement finishing as a typical project requiring review.",
        sourceUrl: "https://www.cityoflaurel.org/285/Residential-Home-Improvement-Permits"
      },
      {
        title: "Avoid relying on a postal town",
        description: "Ask which boundaries apply before pricing the exterior door work."
      },
      {
        title: "Record the laundry humidity",
        description: "Note whether drying the laundry changes condensation at the nearby window or wall."
      }
    ],
    nearby: [
      "columbia",
      "college-park",
      "hanover",
      "silver-spring"
    ],
    relatedServices: [
      "window-door-renewal",
      "bathroom-remodeling",
      "kitchen-remodeling",
      "house-restoration"
    ],
    image: {
      src: "/images/geo/basement-remodeling-laurel.webp",
      alt: "Laurel basement laundry with a utility sink, small window and practical floor finish",
      width: 412,
      height: 412
    },
    indexable: true
  }
} satisfies ServiceLocation;
