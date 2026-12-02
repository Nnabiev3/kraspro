import type { ServiceLocation } from "../../service-locations";

export default {
  serviceSlug: "bathroom-remodeling",
  locationSlug: "rockville",
  status: "published",
  title: "Rockville Bathrooms With Better Plumbing Access",
  metaTitle: "Rockville Bathrooms With Better Plumbing Access",
  metaDescription: "Compare current plumbing, cabinet openings and building rules before remodeling a Rockville hall bath, suite or condo.",
  introduction: "Rockville owners may be updating a condo bath, a postwar hall bath or a primary suite added later. Each room has a different set of constraints. We look at existing openings and plumbing access first, then figure out where a new shower or cabinet would improve the room. Bring the dimensions of the fixture wall and any information on how the plumbing is reached today.",
  focusTitle: "Why establish the bath scope before choosing fixtures?",
  paragraphs: [
    "We compare the changes that fit the present plumbing and openings with the work needed for a new plan. It helps to know the difference before choosing fixtures that require a particular drain or wall position.",
    "When bathrooms sit close together, we check where the work will be staged and whether other areas need protection. If there are building rules, share them during planning."
  ],
  checklist: [
    "Tub or shower layout and clearances",
    "Vanity, lighting and everyday storage",
    "Wet-area preparation and ventilation",
    "Protection, fixture allowances and work sequence"
  ],
  faqs: [
    {
      question: "Can a new vanity use the same hookups in a Rockville remodel?",
      answer: "Often, but the layout of drawers and the trap need to be checked. Bring the cabinet specifications if you have them."
    },
    {
      question: "How do I know if building approval is needed?",
      answer: "Review your building rules and send any requirements for plumbing, access or work hours with your request."
    },
    {
      question: "Can we coordinate two bathrooms?",
      answer: "Share how both rooms are used. The scope, fixtures and household schedule will guide whether work can be sequenced between them."
    },
    {
      question: "Do locally designated Rockville homes need review for a new outside bath vent?",
      answer: "Describe the proposed vent location and check local designation with Rockville. A federal listing alone does not establish the city's historic review requirement."
    }
  ],
  guide: {
    nearby: [
      "bethesda",
      "silver-spring",
      "frederick",
      "mt-airy",
      "college-park"
    ],
    examples: [
      {
        title: "Condo bath with limited shutoff access",
        description: "Identify which shutoffs serve the room and coordinate any permission needed for work on the connections."
      },
      {
        title: "Small hall bath with a deep vanity",
        description: "Review a narrower cabinet and add mirror storage while leaving enough opening around the toilet and door."
      }
    ],
    sampleReviews: []
  },
  cta: {
    title: "Get a scope for your Rockville bathroom",
    description: "Send your address, type of home and a photo of the vanity and existing shower or tub."
  },
  localGuide: {
    processTitle: "Plan the bathroom work in Rockville",
    steps: [
      {
        title: "Draw accessible surfaces before the fixture plan",
        description: "Locate the plumbing and openings that can be inspected. Note whether the shared stack or a room addition changes the likely work scope."
      },
      {
        title: "Check the address and building contacts",
        description: "Confirm local designation and ask about visible changes if relevant. For a condo, ask about shutoff scheduling separately."
      },
      {
        title: "Use fixture specifications to verify the plan",
        description: "Compare the cabinet depths, shower geometry and service clearances with the real access. Schedule inspections ahead of closure where applicable."
      },
      {
        title: "Confirm how future work will reach the fixtures",
        description: "Check what opens, what moves and what still gives access to the shutoff once the storage is filled."
      }
    ],
    homes: "West Montgomery Avenue's historic district includes older detached houses. In a Rockville condo or a later addition, start with the actual pipe access and service shutoffs before choosing where a new shower belongs.",
    notes: [
      {
        title: "Property and local review",
        description: "Confirm local designation and building review for a visible exterior change. Describe interior work separately.",
        sourceUrl: "https://www.rockvillemd.gov/services/historic-district-designation/"
      },
      {
        title: "Conditions to document",
        description: "Arrange a loading or elevator reservation if large panels will use shared entrances. Take a picture of the supply connections and the end of the vanity where the replacement cabinet would be narrower. That helps confirm where an accessible panel can fit."
      },
      {
        title: "One last measurement or observation",
        description: "Locate an accessible simple route from the building entry to the bath before booking freight."
      }
    ],
    nearby: [
      "bethesda",
      "silver-spring",
      "frederick",
      "mt-airy",
      "college-park"
    ],
    relatedServices: [
      "window-door-renewal",
      "kitchen-remodeling",
      "basement-remodeling",
      "house-restoration"
    ],
    image: {
      src: "/images/geo/bathroom-remodeling-rockville.webp",
      alt: "Rockville condo bath with integrated storage, stacked white tile and warm lighting",
      width: 412,
      height: 412
    },
    indexable: true
  }
} satisfies ServiceLocation;
