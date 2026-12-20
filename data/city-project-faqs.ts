// Property-specific planning questions. Examples are not claims about completed jobs.
type Pair = readonly [string, string];
const questions: Record<string, readonly Pair[]> = {
  "baltimore": [
    ["How would materials reach the back of a rowhouse?","Walk the route from the street or alley to the rear door. Note the narrowest gate and any steps. If the only way through is inside, identify the rooms and floors that would need protection."],
    ["What if a new rear stair would block the alley gate?","Mark the gate swing and the route you use for bins on a sketch. Compare stair positions with that route open, not just with the gate closed."],
  ],
  "bel-air": [
    ["Is a Bel Air mailing address enough to identify who reviews exterior changes?","No. Start with the street address rather than the postal city. Establish whether the property is inside town limits before using a permit checklist."],
    ["Should porch repairs and an exterior repaint be quoted together?","Mark where trim is soft or separating before choosing a paint finish. Ask to see the repair scope separately so you can compare it with painting sound surfaces."],
  ],
  "bethesda": [
    ["How do I describe the original details I want to keep?","Photograph one intact example alongside the damaged feature. Show the molding profile end-on as well as straight on; the depth and shadow line can matter as much as the width."],
    ["Can I compare two finishes without committing to a whole room?","Choose the connection between old and new work for the comparison. Look at samples next to the retained flooring, cabinet or trim in the light the room actually gets."],
  ],
  "college-park": [
    ["What should I show where an addition meets the old house?","Take one photo across the threshold with both floors visible and another showing the door fully open. That makes a step, a slope or a change in flooring easier to discuss."],
    ["Can one entrance stay usable during a remodel?","Identify who uses each door and when. If there is a second entrance, trace its whole route past the work rather than assuming it will stay clear."],
  ],
  "columbia": [
    ["What should I check before changing the outside of my Columbia home?","If village or association design requirements cover the property, bring the current guidance and any prior approvals. Compare the proposed change against those documents before choosing a finish."],
    ["Can materials be delivered through a common path?","Identify where your private walk meets shared space. Ask whoever manages the common area about access before treating it as a delivery route."],
  ],
  "dundalk": [
    ["Where should a repair stop on an attached porch?","Mark the dividing line on a wide photo, then identify the rail, post or trim that crosses it. Shared elements need a separate conversation before a scope is agreed."],
    ["Can a front landing be changed without moving the rail?","Show the rail feet, the door swing and the edge of the top step together. The landing finish and the rail attachment need to be reviewed as one detail."],
  ],
  "ellicott-city": [
    ["How do I show a sloping approach without a survey?","A side view that includes both the door sill and the proposed landing is more useful than a close-up of the steps. Note where the approach changes from paving to soil."],
    ["What if runoff ends up at the basement entrance?","Describe what you see during rain and where the water first appears. Discuss drainage separately before deciding on interior finishes."],
  ],
  "essex": [
    ["Why does the same exterior finish look different on two sides of the house?","Compare the sheltered and exposed surfaces in daylight. Note which side stays damp or shows peeling; the two areas may need different preparation even if the final color is the same."],
    ["Should a fence and adjoining steps go into one repair item?","Keep them as separate surfaces in the description. Board ends close to the ground and horizontal treads have different wear patterns worth showing."],
  ],
  "finksburg": [
    ["What matters about the driveway when delivery space looks plentiful?","Show the tightest turn, the work area and where vehicles normally stand. A wide pad at the house does not explain how a long item will reach it."],
    ["How should I split work between a house and a detached building?","Label the openings or surfaces on each building separately and show the route between them. You can then compare doing the priority building first with combining both."],
  ],
  "frederick": [
    ["How do I compare a window repair with replacing the whole opening?","Name the part that fails: sash movement, glazing, sill or frame. Include a working window of the same type as a comparison instead of assuming every opening needs the same treatment."],
    ["What if a trim profile is intact on only one side?","Photograph the intact return and how it meets the wall. That surviving piece is a better reference for a repair than a generic picture of a similar house."],
  ],
  "glen-burnie": [
    ["Which basement heights should I measure before planning a room?","Mark the lowest duct, beam and stair clearance, not just the highest part of the ceiling. Add where you would like people to stand, turn or carry furniture."],
    ["Can I put storage around equipment in a lower level?","Show how access panels and nearby doors open now. Plan the service route first; use the remaining space to compare storage layouts."],
  ],
  "hanover": [
    ["Which address details matter for a Hanover project?","Use the street address and confirm the county covering the parcel. The Hanover name alone should not decide which office or documents you use."],
    ["Which drawing helps explain a change to a townhouse entrance?","Show your door, garage and the adjoining unit in the same view. Mark the parts you control separately from shared paving or trim."],
  ],
  "laurel": [
    ["Can the mailing city tell me whether City of Laurel review applies?","Use the property's actual location to check city limits and county rather than relying on the word Laurel in the address. Review the proposed work with the appropriate office."],
    ["What if the only side entrance faces a common walkway?","Measure the gate with it open, mark the shared portion and check permission to use it. If that path is unavailable, discuss an alternate route before ordering bulky materials."],
  ],
  "lutherville-timonium": [
    ["Which trim measurements help when a matching piece is missing?","Record the face width and projection of a sound piece, then photograph the profile where it turns a corner. A face-on photo alone can hide a stepped edge."],
    ["How can new casing meet wallpaper or paint we want to keep?","Show the present paint line and the edge the old casing covers. Compare the new profile against that footprint before deciding how much adjacent finish work to include."],
  ],
  "mt-airy": [
    ["Do I start a Mt. Airy inquiry with the county or the town name?","Start with the exact property location and confirm the relevant jurisdiction for the planned work. The town name by itself does not distinguish Carroll from Frederick County."],
    ["How do I explain the level change at an outside staircase?","Show the side of the flight and both places where you step on and off. Include the route around the stairs if it is also used to reach the lower yard."],
  ],
  "owings-mills": [
    ["How can we keep using part of the home during construction?","List the rooms that must remain usable and mark the path between them. Compare work phases around that route before choosing which room to start in."],
    ["What if a large fixture will not fit through the usual entrance?","Check the narrowest doorway and the turns beyond it, not just the front door. Include any common hallway rules when comparing deliveries."],
  ],
  "parkton": [
    ["What should I show before replacing siding beside a deck?","Photograph where the boards, trim and flashing meet the wall. Note which edges are hidden by the deck so the scope distinguishes visible damage from areas that need inspection."],
    ["Can exterior repairs wait until after painting?","Mark open joints or soft trim before discussing color. Separate repair and preparation from finish work rather than covering an unresolved defect."],
  ],
  "phoenix": [
    ["What helps compare routes to a rear patio on uneven ground?","Take a view along each possible route, showing steps, turns and the final height change. Identify which path has to remain open during the work."],
    ["How should a deck layout account for planting we want to keep?","Mark the planting edge and the way you reach it for maintenance. Check stair and landing options against that route before sizing the seating area."],
  ],
  "reisterstown": [
    ["Should an aging deck be repaired or completely replaced?","Start with what you can actually see: loose rails, worn boards, a moving stair or a problem where the deck meets the house. Ask for the inspection findings before choosing a finish or assuming the frame can stay."],
    ["Which part of a mixed interior and exterior project comes first?","Identify the overlap. If a door change affects both interior casing and an outside landing, settle the opening and threshold before choosing either finish."],
  ],
  "rockville": [
    ["What changes when a sink or appliance moves to a different wall?","Sketch the existing position, the proposed position and nearby cabinets or doors. Ask which connections and adjoining finishes change with each layout, not just whether the fixture fits."],
    ["Should I choose the replacement door before measuring an opening?","First distinguish the door panel from the complete framed opening. Note the swing and what it clears; those details help compare a panel change with work affecting the frame."],
  ],
  "severn": [
    ["How do I prepare a planting bed beside a wall that needs painting?","Identify delicate plants and how close they sit to the wall. Discuss access and protection before pruning or moving anything solely for the project."],
    ["Can a patio and a busy garage entrance stay usable during exterior work?","Mark the daily parking and walking routes on a photo. Ask to separate the work areas or sequence them if completing both together would block the main entrance."],
  ],
  "silver-spring": [
    ["How should I plan a lower-level room with limited daylight?","Note window position, actual daylight at different times and where you intend to sit or work. Compare wall and furniture locations before deciding that a brighter finish alone will solve it."],
    ["What if a basement wall only looks damp after heavy rain?","Keep dated photos and note where the damp patch begins. A dry-day visit and a new surface finish are not substitutes for understanding the moisture pattern."],
  ],
  "sparks": [
    ["What do you need to see where a deck meets the house?","Show the wall above the deck, the door threshold and any visible transition below the first board. Do not remove covers just to get a photo; mark what cannot be seen."],
    ["Can we change the bottom landing without altering the whole deck?","Sketch the existing walk and where people step off the stairs. Compare a landing-only scope with changes that would also affect the rail or stair direction."],
  ],
  "westminster": [
    ["How can a porch repair meet existing masonry without looking patched?","Bring a wide view of the facade and a detail of the join. Compare the replacement edge, projection and finish against the adjacent material, not just an isolated color sample."],
    ["Which windows should I include in an initial repair list?","Group openings by the problem you see, such as a sticking sash or a damaged sill. Include one sound example so similar-looking openings are not automatically assigned identical work."],
  ],
};

export function projectFaqsForCity(slug: string) {
  return questions[slug]?.map(([question, answer]) => ({ question, answer }));
}
