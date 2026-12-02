import type { ServiceLocation } from "../../service-locations";

export default {
  serviceSlug: "kitchen-remodeling",
  locationSlug: "frederick",
  status: "published",
  title: "Kitchen Remodeling for Frederick's Older Homes",
  metaTitle: "Kitchen Remodeling for Frederick's Older Homes",
  metaDescription: "Work around low windows, older floor transitions and the delivery route before selecting cabinets for a downtown Frederick kitchen.",
  introduction: "An older Frederick kitchen may have windows that sit lower than today's counter height and an opening placed for furniture from a different era. Those are things you can plan around. Show us the room from the doorway before asking how many new cabinets will fit. Mark where the sash opens and whether a previous remodel raised the floor under the cabinets.",
  focusTitle: "Why KrasPro checks older openings before ordering in Frederick",
  paragraphs: [
    "We note the sill height, door casings and places where the wall changes depth. Sometimes the best cabinet run is shorter than expected because it leaves the window usable and the new drawers clear the trim. We compare that option with a fuller layout before deciding what should happen to the old woodwork.",
    "In established neighborhoods and newer parts of Frederick, material access can look very different. If your kitchen is reached through a porch, a tight front hall or a longer path around the house, include that in your photos. The route can influence whether the plan calls for shorter cabinet sections and where the counter seams can sit."
  ],
  checklist: [
    "Old window sills and existing casings",
    "Changes in wall depth along the base",
    "Door and hall widths for appliance delivery"
  ],
  faqs: [
    {
      question: "Does remodeling an older downtown Frederick home always mean new wiring?",
      answer: "Often the layout can stop short or use a lower surface in that bay. We compare the usable prep space and how the proposed finish meets the trim."
    },
    {
      question: "Does an older home always need wiring work?",
      answer: "Scope depends on the existing installation and proposed appliance loads. Share appliance model numbers and show where you use outlets now so the trade review has a starting point."
    },
    {
      question: "Should I order a wider refrigerator before the visit?",
      answer: "Measure the opening and the full access route first. Account for handle projection, service clearances and drawers that need room to open."
    },
    {
      question: "Can I keep a low sash in a downtown Frederick kitchen?",
      answer: "Measure the sash and trim before deciding whether a work surface can fit below it. An independent table can preserve access at a lower height than a fixed counter."
    }
  ],
  guide: {
    nearby: [
      "mt-airy",
      "westminster",
      "rockville",
      "bethesda",
      "ellicott-city"
    ],
    examples: [
      {
        title: "A window-side ledge below counter height",
        description: "A low window could keep its original sill while a separate shallow perch holds herbs and a mug. The taller prep counter would start past the casing."
      },
      {
        title: "A long countertop joined away from the sink",
        description: "A straight run could divide into sections to fit a narrow delivery route. A fabricator would assess a joint away from the main wash area and match the cut to cabinet support."
      }
    ],
    sampleReviews: []
  },
  cta: {
    title: "Send the Windows and Doorways in Your Frederick Kitchen",
    description: "Photograph the full wall and the route from the entry. Mark the piece of older trim or flooring you want the new work to meet."
  },
  localGuide: {
    processTitle: "Plan the work in Frederick",
    steps: [
      {
        title: "Measure the sill and its sweep",
        description: "Check the height of the sash relative to the finished floor. Try placing a freestanding worktable below it before drawing a permanent cabinet."
      },
      {
        title: "Trace the room through earlier alterations",
        description: "Compare the finishes at both doors and the edge under the range. Mark where you can inspect what remains under the newer floor."
      },
      {
        title: "Plan sections that fit through the door",
        description: "Keep the low-window feature separate from the main counter run so the two can be delivered and fitted independently."
      },
      {
        title: "Show where the kitchen meets the original room",
        description: "Check movement across each threshold and confirm which window parts remain operable and accessible."
      }
    ],
    homes: "The Frederick Historic District includes buildings from the late eighteenth century through 1941, with many nineteenth-century brick and stone exteriors. In an older attached house downtown, a low sash or an interior turn can establish the cabinet layout before the width of the room does.",
    notes: [
      {
        title: "Frederick Historic District inventory",
        description: "Historic downtown and newer city developments can differ in access. Give the supplier the turn and sash dimensions from your property.",
        sourceUrl: "https://apps.mht.maryland.gov/nr/NRDetail.aspx?NRID=202"
      },
      {
        title: "Confirm historic review before changing a window",
        description: "If an original opening or an exterior wall will change, ask the city to check the property and scope first."
      },
      {
        title: "Avoid measuring a new cabinet on unfinished flooring",
        description: "Record the height of the planned finished floor relative to retained sills. This is especially important when the kitchen and adjoining room were finished at different times."
      }
    ],
    nearby: [
      "mt-airy",
      "westminster",
      "rockville",
      "bethesda",
      "ellicott-city"
    ],
    relatedServices: [
      "historic-window-restoration",
      "house-restoration",
      "window-door-renewal"
    ],
    image: {
      src: "/images/geo/kitchen-remodeling-frederick.webp",
      alt: "Frederick brick-house kitchen with a low sash and terracotta floor by a prep table",
      width: 412,
      height: 412
    },
    indexable: true
  }
} satisfies ServiceLocation;
