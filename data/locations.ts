import { baltimoreRemodelingFacts } from "./cities/baltimore";
import { belAirRemodelingFacts } from "./cities/bel-air";
import { bethesdaRemodelingFacts } from "./cities/bethesda";
import { catonsville } from "./cities/catonsville";
import { collegeParkRemodelingFacts } from "./cities/college-park";
import { columbiaRemodelingFacts } from "./cities/columbia";
import { dundalkRemodelingFacts } from "./cities/dundalk";
import { ellicottCityRemodelingFacts } from "./cities/ellicott-city";
import { essexRemodelingFacts } from "./cities/essex";
import { finksburgRemodelingFacts } from "./cities/finksburg";
import { frederickRemodelingFacts } from "./cities/frederick";
import { glenBurnieRemodelingFacts } from "./cities/glen-burnie";
import { hanoverRemodelingFacts } from "./cities/hanover";
import { laurelRemodelingFacts } from "./cities/laurel";
import { luthervilleRemodelingFacts } from "./cities/lutherville-timonium";
import { mountAiryRemodelingFacts } from "./cities/mt-airy";
import { parktonRemodelingFacts } from "./cities/parkton";
import { phoenixRemodelingFacts } from "./cities/phoenix";
import { rockvilleRemodelingFacts } from "./cities/rockville";
import { severnRemodelingFacts } from "./cities/severn";
import { silverSpringRemodelingFacts } from "./cities/silver-spring";
import { sparksRemodelingFacts } from "./cities/sparks";
import { towson } from "./cities/towson";
import type { SourcedText } from "./cities/types";
import { westminsterRemodelingFacts } from "./cities/westminster";

/** Geographic detail supplements site.serviceAreas, which remains the coverage source. */
export type PublicationStatus = "draft" | "review" | "published";
export type Location = {
  slug: string;
  name: string;
  county: string;
  status: PublicationStatus;
  introduction: string;
  planningTitle: string;
  planningText: string;
  source: { label: string; url: string };
};

const source = {
  label: "Baltimore County small area plans",
  url: "https://small-area-plans-bc-gis.hub.arcgis.com/",
};

function community(
  slug: string, name: string, county: string, introduction: string,
  planningTitle: string, localFact: SourcedText, planningAdvice: string,
): Location {
  return {
    slug, name, county, status: "review", introduction, planningTitle,
    planningText: `${localFact.text} ${planningAdvice}`,
    source: { label: "Local planning or housing source", url: localFact.sourceUrl },
  };
}

export const locations: Location[] = [
  {
    slug: "reisterstown", name: "Reisterstown", county: "Baltimore County", status: "review",
    introduction: "Start with the part of your home you want to change. From a deck that needs attention to new windows or a bathroom renovation, KrasPro helps you define the work before comparing options.",
    planningTitle: "One project, a clear starting point",
    planningText: "For your Reisterstown project, share what you want to keep, what needs replacing and how you use the space. Photos of the existing conditions help us discuss a practical scope. Your exact address and the proposed work guide the next steps.",
    source,
  },
  {
    slug: "owings-mills", name: "Owings Mills", county: "Baltimore County", status: "review",
    introduction: "A useful renovation starts with how you live in the space. Explore deck building, window and door renewal, and bathroom remodeling for your Owings Mills home, then tell us which changes matter most.",
    planningTitle: "Plan the work around your home",
    planningText: "Access for materials, the rooms you need to keep using and any property or association requirements are worth discussing early. Include these details with your Owings Mills inquiry so the proposed work reflects the way your property is used.",
    source,
  },
  {
    slug: "pikesville", name: "Pikesville", county: "Baltimore County", status: "review",
    introduction: "Deciding what to replace is as important as choosing the new finish. Discuss your Pikesville home with KrasPro, whether the next step is a deck, a window or door project, or a bathroom renovation.",
    planningTitle: "Keep the details that work",
    planningText: "Tell us which features of your Pikesville home you want to retain. Matching trim, keeping an existing layout or changing access to the yard can shape the scope. We use the existing conditions and your priorities to discuss the options.",
    source,
  },
  community("baltimore", "Baltimore", "Baltimore City",
    "Planning a remodel or restoration in Baltimore? Explore ten services and start with the features you want to keep, the changes you need and how crews can reach the work area.",
    "Plan access before work starts", baltimoreRemodelingFacts[2],
    "If the work is at the back of a rowhouse, include photos of the route from the street. Mention shared passages, narrow gates or stairs when you ask for a visit."),
  community("bel-air", "Bel Air", "Harford County",
    "Compare exterior repairs, interior remodeling and seasonal services in Bel Air. Start with photos that show how the work area connects to the rest of the house.",
    "Bring the full property address", belAirRemodelingFacts[4],
    "If your mailing address says Bel Air, share the street address up front so the project can be discussed with the right local jurisdiction in mind."),
  community("bethesda", "Bethesda", "Montgomery County",
    "Plan your Bethesda remodel around the parts of the house that still work well. Browse updates to windows, entrances, kitchens, bathrooms and more.",
    "Record the architectural details worth keeping", bethesdaRemodelingFacts[1],
    "For an exterior update, photograph the window proportions, trim and the whole wall before deciding which parts can be repaired or matched."),
  community("catonsville", "Catonsville", "Baltimore County",
    "Whether you are working on a Summit Park porch or updating the interior of a Catonsville home, start with the features you use every day and what you want to improve.",
    "Plan around the original porch and entry", catonsville.lead,
    "For a porch or window inquiry, include both a full exterior view and close-ups of damaged wood or worn hardware."),
  community("college-park", "College Park", "Prince George’s County",
    "Explore College Park remodeling services for older houses and everyday updates, from an entry or deck project to a kitchen or bathroom with a better layout.",
    "Map the existing layout first", collegeParkRemodelingFacts[2],
    "For a house with earlier additions, mark which rooms connect to the work and where you have seen changes in the floor level or walls."),
  community("columbia", "Columbia", "Howard County",
    "Plan a home update in Columbia with a scope that reflects your household and property. Compare deck, siding, window and interior remodeling services.",
    "Check exterior design documents early", columbiaRemodelingFacts[3],
    "Share any relevant association documents before you settle on visible changes to paint, railings or the deck footprint."),
  community("dundalk", "Dundalk", "Baltimore County",
    "Compare options for repairing or remodeling your Dundalk home. Tell us where wear first appeared and whether you need an exterior repair, a room update or both.",
    "Show how the exterior meets adjoining spaces", dundalkRemodelingFacts[1],
    "Take wide photos that include adjacent walls and access paths, especially for work on an attached property."),
  community("ellicott-city", "Ellicott City", "Howard County",
    "From restoration work to kitchens and bathrooms, explore ten home services in Ellicott City. Show us the house, the project area and any conditions you already know about.",
    "Show the approach to the work area", ellicottCityRemodelingFacts[0],
    "For a house on a slope, photograph the route from parking to the work area and note any steps or grade changes that could affect material access."),
  community("essex", "Essex", "Baltimore County",
    "Plan exterior maintenance or an interior update in Essex. Choose a service and describe where the condition starts, how long you have noticed it and what outcome you want.",
    "Document exposed surfaces", essexRemodelingFacts[0],
    "For cleaning or paint work, send close-ups of the surface as well as a photo that shows its exposure and the areas you want included."),
  community("finksburg", "Finksburg", "Carroll County",
    "Start your Finksburg project by deciding what matters most, from a better connection to the yard to repairs that keep existing windows or siding in service.",
    "Explain driveway and delivery access", finksburgRemodelingFacts[5],
    "Include a driveway photo or note any tight turns, gates or limited space for staging so a visit can cover practical access questions."),
  community("frederick", "Frederick", "Frederick County",
    "Explore remodeling and restoration in Frederick for an older property or a newer home. Start with the area you want to update and the original details you want to retain.",
    "Describe the existing windows and trim", frederickRemodelingFacts[0],
    "If an original opening is part of the project, share wide views and close-ups of the sash, sill and exterior trim so repair and replacement can be discussed."),
  community("glen-burnie", "Glen Burnie", "Anne Arundel County",
    "Remodel a family room, basement, kitchen or bathroom in Glen Burnie, or plan practical repairs to the exterior. Tell us how you want the space to work after the project.",
    "Document the existing layout", glenBurnieRemodelingFacts[3],
    "For an older lower level, send photos of ceiling height, stairs, any visible moisture and equipment you need to keep accessible."),
  community("hanover", "Hanover", "Anne Arundel and Howard counties",
    "Explore Hanover home remodeling services by project. Share the property's full address and whether it is detached, attached or part of a community with exterior design rules.",
    "Identify the property and its access", hanoverRemodelingFacts[7],
    "Note available parking, a possible delivery route and any community documents that apply to changes visible from outside."),
  community("laurel", "Laurel", "City of Laurel and surrounding counties",
    "Find the right starting point for your Laurel renovation, from a kitchen or bath to exterior woodwork, deck changes and window renewal.",
    "Use the full address for early planning", laurelRemodelingFacts[0],
    "Include the street address as well as the Laurel mailing address. Share whether the proposed work changes the footprint, the front elevation or any shared access."),
  community("lutherville-timonium", "Lutherville-Timonium", "Baltimore County",
    "Explore Lutherville-Timonium remodeling and restoration services. To start, identify the elements you want to keep, the repairs you can see and where the finished space needs to work differently.",
    "Photograph wood details before choosing materials", luthervilleRemodelingFacts[0],
    "For a porch or trim project, document a sound section as well as the worn areas. Matching the profile can influence the repair scope."),
  community("mt-airy", "Mt. Airy", "Carroll and Frederick counties",
    "Explore project options in Mt. Airy for a deck, exterior restoration or room remodel. Share your address along with photos of the area and the changes you want.",
    "Confirm the jurisdiction for the address", mountAiryRemodelingFacts[0],
    "If a project expands a deck or changes an exterior opening, include the location of the proposed work on the property when you ask about the next step."),
  community("parkton", "Parkton", "Baltimore County",
    "Plan Parkton repairs and improvements around the property you have. Browse restoration, deck building and interior options, then share how the crew would reach the work area.",
    "Show siding, trim and site access together", parktonRemodelingFacts[4],
    "For an exterior repair, include one photo of the full wall and closer views of the lower trim, stair or door details that need attention."),
  community("phoenix", "Phoenix", "Baltimore County",
    "Explore deck, window, exterior and interior work in Phoenix. Include your address and explain the part of the property you want to improve so the first visit can cover the right details.",
    "Document the work area and the route to it", phoenixRemodelingFacts[0],
    "If the job is behind the house, note the grade, a route for carrying materials and any section of the yard you need to keep clear."),
  community("rockville", "Rockville", "Montgomery County",
    "Compare repairs and remodeling for your Rockville home, including exterior upkeep, kitchens, baths and basements. Share what is working now and what you need to change.",
    "Define what you intend to change", rockvilleRemodelingFacts[0],
    "If you plan to move fixtures or change an exterior opening, mark the proposed locations on a photo or sketch to make the review more specific."),
  community("severn", "Severn", "Anne Arundel County",
    "Browse Severn remodeling, restoration and outdoor services. Tell us what materials you want to retain and how you want to use the finished space.",
    "Share an overview and detail photos", severnRemodelingFacts[0],
    "For painting, cleaning or trim work, show the full elevation so the quote can account for height changes, nearby planting and the route to the surface.",
  ),
  community("silver-spring", "Silver Spring", "Montgomery County",
    "Explore your options for updating a Silver Spring home and protecting the details that give it character. Choose a service to see the questions to bring to a visit.",
    "Consider light and access in the existing layout", silverSpringRemodelingFacts[5],
    "For a lower-level project, send photos of daylight openings, the stair and any locations where you have noticed dampness."),
  community("sparks", "Sparks", "Baltimore County",
    "Plan a home improvement in Sparks by starting with the existing materials, access to the site and the changes that would make the property easier to use.",
    "Identify materials where the work meets the house", sparksRemodelingFacts[0],
    "When planning a repair or new deck connection, photograph the wall materials where the work would meet the house and any adjacent steps."),
  community("towson", "Towson", "Baltimore County",
    "Explore interior and exterior remodeling around Towson. Tell us which materials should stay, which spaces need to work differently and where you have noticed wear.",
    "Document the visible character of your home", towson.lead,
    "For a window or exterior change, share a full photo of the facade and a detail of the opening before choosing styles or materials."),
  community("westminster", "Westminster", "Carroll County",
    "Plan your Westminster renovation around the existing house, whether you are comparing a porch repair, renewed windows or a kitchen or bathroom layout.",
    "Confirm the location and distinctive exterior details", westminsterRemodelingFacts[0],
    "Bring images of the entire exterior and the materials involved so the scope can cover how a change meets neighboring trim, siding or masonry."),
];

export const locationPath = (location: Pick<Location, "slug">) => `/home-remodeling-${location.slug}-md`;
