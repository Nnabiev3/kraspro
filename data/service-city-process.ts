// Local decision sequences for the surfaces and features in each city's service brief.
type Pair = readonly [string, string];
const serviceSteps: Record<string, Record<string, readonly Pair[]>> = {
  "power-washing": {
  "baltimore": [
    ["Mark the property edge","Identify which stoop and rail you control before including the adjacent brick."],
    ["Separate masonry from concrete","Point out open joints and patches; review the landing independently from the wall above it."],
    ["Check the rear approach","Trace the hose route through the alley and agree where the front walk will remain clear."],
  ],
  "bel-air": [
    ["Look behind the shrubs","Compare the sheltered siding with an exposed section so the scope does not assume uniform buildup."],
    ["Identify porch coatings","Check the treads and risers separately for paint or an earlier sealer."],
    ["Set a garden boundary","Walk the planting edge and agree which shrubs need clearance or protection."],
  ],
  "bethesda": [
    ["Find the change in materials","Locate where the addition joins the original wall and mark each finish separately."],
    ["Review the flagstone","Identify loose joints and any known sealer before discussing how to clean the terrace."],
    ["Confirm the side route","Check whether tools and hoses can reach the terrace without crossing a finished interior."],
  ],
  "catonsville": [
    ["Lift a mat for comparison","Show the protected patch of porch beside the exposed finish; a color difference may not be surface dirt."],
    ["Review the railing bases","Check the paint around posts and where metal feet meet the steps."],
    ["Keep a route open","Choose a way between the door and sidewalk while the primary approach is wet."],
  ],
  "college-park": [
    ["Set a work window","Coordinate dates with the people who use the property rather than assuming it will be empty."],
    ["Mark the parking limit","Identify which spaces and paved areas are yours to include."],
    ["Choose another entrance","Walk the alternate route from the door to the street before closing the main approach."],
  ],
  "columbia": [
    ["Confirm the boundary","Check which boards and shared paths the association maintains before choosing the wash area."],
    ["Compare the coatings","Review the deck surface and railing finish independently; they may not call for the same preparation."],
    ["Plan gate access","Locate the gate and identify any common area that needs prior access approval."],
  ],
  "dundalk": [
    ["Inspect the landing edge","Show how close the exterior door sits above the concrete."],
    ["Protect adjacent finishes","Distinguish painted rail feet and adjoining brick from the landing surface to be washed."],
    ["Check the lower window","Identify any opening below the steps before agreeing on the work boundary."],
  ],
  "ellicott-city": [
    ["Follow the grade","Trace the route water takes from the drive toward basement entries and low points."],
    ["Examine stone joints","Flag loose mortar and patched areas for review rather than treating the entire surface as uniform."],
    ["Agree on the stopping point","Identify vulnerable entrances and which edges should be kept outside the wash scope."],
  ],
  "essex": [
    ["Locate standing water","Mark the spots that stay wet after rain, including low points beside steps or fencing."],
    ["Inspect the lowest boards","Show fence ends near soil; soft or deteriorated wood needs separate attention."],
    ["Walk the stair edges","Check the treads and visible fasteners before deciding what can be cleaned as-is."],
  ],
  "finksburg": [
    ["Map the water source","Show the tap, the apron and the distance to the detached building in one sketch."],
    ["Distinguish traffic marks","Separate tire paths on paving from discoloration on the building itself."],
    ["Check the staging route","Confirm that the chosen approach leaves the necessary vehicle access available."],
  ],
  "frederick": [
    ["Compare old and new brick","Point out changes in brick and mortar rather than assuming a repair will respond like the original masonry."],
    ["Identify new finishes","Provide any known dates for concrete, coating or sealer work before adding it to the scope."],
    ["Review the junction","Agree where washing stops if the neighboring patch or finish needs separate attention."],
  ],
  "glen-burnie": [
    ["Map the tire paths","Separate ordinary roadway grime from concentrated fluid spots that may need different treatment."],
    ["Trace seams and patches","Mark slab repairs and joints before discussing the expected appearance."],
    ["Check the garage threshold","Review where runoff would travel at the slab edge and what must remain dry."],
  ],
  "hanover": [
    ["Start with access","Locate parking and rear staging space; identify any pavement shared with neighbors."],
    ["Look below the deck","Check the shaded area separately from the exposed walking surface overhead."],
    ["Set shared-area limits","Confirm permission for the approach and mark which paving is excluded."],
  ],
  "laurel": [
    ["Start at the property line","Mark where your private walk meets the common sidewalk before requesting work on either."],
    ["Measure the side gate","Check the opening with the gate fully swung and identify patio furniture that limits passage."],
    ["Set the patio scope","Outline the paving to include and keep neighboring access out of the work area."],
  ],
  "lutherville-timonium": [
    ["Inspect painted trim first","Show the bases of rails and posts before washing surfaces that already need repair."],
    ["Separate prep from cleaning","Say whether paint work is planned so a wash is not mistaken for complete paint preparation."],
    ["Check driveway clearance","Measure the narrow side approach and identify anything that needs to stay accessible."],
  ],
  "mt-airy": [
    ["View the stairs from below","Include the underside and the lower landing rather than judging the whole flight from the top."],
    ["Follow the alternate route","Trace a path around the grade that does not require crossing wet treads."],
    ["Review the bottom landing","Look at where runoff settles and whether surface damage needs work other than washing."],
  ],
  "owings-mills": [
    ["Identify your unit's surfaces","Mark the privately maintained deck and wall apart from the shared path."],
    ["Name the deck material","Check the board surface and wall finish before discussing the cleaning method."],
    ["Trace the setup route","Confirm distance from available parking to the gate and any restrictions along the way."],
  ],
  "parkton": [
    ["Clear a small view","Show the wood beneath accumulated leaves so staining can be distinguished from deterioration."],
    ["Check the wet landing","Note whether the lowest treads stay damp after the rest has dried."],
    ["Locate the tap","Trace the equipment route around the slope rather than assuming a straight approach."],
  ],
  "phoenix": [
    ["Divide the outdoor areas","Mark the patio, paths and pool border separately instead of requesting the whole yard as one surface."],
    ["Review paver joints","Identify loose joint material and edges near planting before discussing the cleaning scope."],
    ["Confirm protection","Walk the distances between work areas and agree which planting and pool edges must stay undisturbed."],
  ],
  "pikesville": [
    ["Separate wall finishes","Locate the joint between siding and masonry; document each material in its current condition."],
    ["Check staining at rails","Show where staining begins at a post base rather than assuming the surrounding surface is dirty."],
    ["Plan entry access","Decide how household members reach the door while the primary approach is wet."],
  ],
  "reisterstown": [
    ["Compare sun and shade","Show exposed and sheltered boards side by side, including any previous coating."],
    ["Flag damaged sections","Point out replacement boards and loose rails before putting the deck into a cleaning scope."],
    ["Clarify the next finish","If staining is planned, distinguish washing from any additional preparation that finish requires."],
  ],
  "rockville": [
    ["Mark the slab outline","Identify the pieces of apron, drive and walk you want included."],
    ["Record the sealer","Share what is known about earlier coatings; note which surfaces have different finishes."],
    ["Agree on parking","Choose where residents and visitors can park without needing to cross the wet work area."],
  ],
  "severn": [
    ["Choose the access sequence","Map the front entrance and side route around the garage before closing either path."],
    ["Check patio access","Review gate and furniture clearance along the entire route to the back."],
    ["Inspect the door edge","Include the height difference between the door and paving when discussing water control."],
  ],
  "silver-spring": [
    ["Identify the work purpose","Distinguish a maintenance wash from preparation for planned paint or repairs."],
    ["Review painted steps","Check tread edges and column bases; lifting paint belongs in the scope discussion before cleaning."],
    ["Define shared access","Mark private and common approaches and agree who needs a clear entrance during the work."],
  ],
  "sparks": [
    ["Trace the equipment path","Locate the water tap and follow the route to the areas requested."],
    ["Mark paving changes","Identify transitions and joints rather than assuming the whole approach can be treated alike."],
    ["Check door access","Keep the path from the deck landing to the door clear of the active wash area."],
  ],
  "towson": [
    ["Identify low spots","Show where the brick walk remains wet and whether the mortar is worn there."],
    ["Follow the material change","Mark where the paving gives way to the porch and review each finish separately."],
    ["Keep another entry clear","Choose a route residents can use while the steps and walk are wet."],
  ],
  "westminster": [
    ["Rank the two elevations","Decide whether the front approach or rear deck matters most if only one area is treated."],
    ["Note finish history","Group surfaces by material and coating age so recently treated work is not included by default."],
    ["Check rear access","Identify the route to the slab or deck before combining both sides in one scope."],
  ],
},
  "christmas-light-installation": {
  "baltimore": [
    ["Pick the public view","Look at the rowhouse from the sidewalk and choose whether the cornice or the entry should lead."],
    ["Mark the dividing line","Separate the private rail and porch trim from the neighbor's frontage before selecting a run."],
    ["Walk the stoop","Review the door swing and handrail with the display in place."],
  ],
  "bel-air": [
    ["Compare the gables","Stand at the normal approach and identify which gable is actually visible over the porch."],
    ["Choose the accent","Compare an illuminated porch column with a second roofline instead of adding both automatically."],
    ["Confirm the approach","Check where the installation can be reached if the ground beside the porch is wet."],
  ],
  "bethesda": [
    ["Identify the private frontage","Distinguish your entry and fixtures from anything maintained jointly or by an association."],
    ["Select the focal detail","Compare a narrow doorway outline with a wider porch treatment beside the existing exterior light."],
    ["Verify access permission","Settle how the crew reaches the selected surfaces before fixing an installation date."],
  ],
  "catonsville": [
    ["Compare porch depth","Look at the entrance from the street; features set far back may disappear under the porch roof."],
    ["Set the brightest line","Try the porch edge as the main outline before adding light behind the columns."],
    ["Review from the gate","Check the view under the trees as well as from immediately in front of the steps."],
  ],
  "college-park": [
    ["Choose who approves","Identify the owner or authorized contact for shared or rented frontage."],
    ["Mark the common entry","Plan around the door that several residents use rather than thinking only about the facade."],
    ["Agree on handover","Set who will manage the timer and arrange access for removal around occupancy dates."],
  ],
  "columbia": [
    ["Draw the private boundary","Mark the courtyard and entry features covered by your own property or permitted use."],
    ["Compare with the guidance","Check any applicable village or association design guidance before choosing attachments or colors."],
    ["Keep the shared path clear","Walk the common approach and leave a continuous route to adjoining doors."],
  ],
  "dundalk": [
    ["Set a stop line","Identify exactly where your attached frontage ends before selecting the outline length."],
    ["Choose a compact accent","Compare the door surround with a short rail treatment if the steps are narrow."],
    ["Check the handrail","Keep the usable grip clear and verify the door still opens through its full swing."],
  ],
  "ellicott-city": [
    ["Look from the lower approach","Compare what is visible from downhill with the view at the front door."],
    ["Separate trim from access","Choose the porch detail for the design and assess the sloping approach independently."],
    ["Review the evening route","Check the steps and changes of level on the way back to the street."],
  ],
  "essex": [
    ["Study the open frontage","Pick the view that matters most and decide whether the edge or the entrance should draw attention first."],
    ["Review the exposed edge","Describe the mounting surface and any areas that are difficult to reach before specifying the outline."],
    ["Compare at a distance","Assess the balance from the normal street approach rather than only from beneath the eave."],
  ],
  "finksburg": [
    ["Choose the reveal point","Start down the driveway and note where the entrance first comes into view."],
    ["Compare tree and porch","Decide whether an evergreen accent helps lead the eye or competes with the house."],
    ["Check the long route","Identify the power and access requirements for each selected feature separately."],
  ],
  "frederick": [
    ["Identify the facade type","An older porch and a garage-forward frontage call for different compositions; show the actual elevation."],
    ["Protect original details","Review the mounting surfaces before selecting any attachment to older trim."],
    ["Compare two outlines","Judge an entry accent against a garage outline from the street before including both."],
  ],
  "glen-burnie": [
    ["Follow the low eave","Check whether a continuous roofline or a shorter entry outline suits the view of the house."],
    ["Mark vehicle movement","Show garage travel and the turns used daily before laying out accents near the drive."],
    ["Check the everyday view","Look at the display with a vehicle in its usual spot, not just with the driveway empty."],
  ],
  "hanover": [
    ["Identify the townhouse entrance","Mark the door and trim you control in a wider view showing adjacent units."],
    ["Keep approaches separate","Choose where your display ends without crossing a shared walk or neighboring entrance."],
    ["Agree on access times","Arrange installation and removal around any common-area access requirements."],
  ],
  "laurel": [
    ["Set the porch boundary","Show the privately controlled porch separately from the common walk."],
    ["Outline the usable entry","Choose a door or porch detail that leaves the steps and rail unobstructed."],
    ["Check the route past neighbors","View the plan from the shared approach and confirm what remains clear throughout the season."],
  ],
  "lutherville-timonium": [
    ["Find the visible eave","Look along the actual approach and mark sections hidden behind mature branches."],
    ["Choose one tree accent","Compare the trunk or lower canopy with the long eave before treating the whole tree as a feature."],
    ["Review after dark","Check that the primary entrance remains legible rather than getting lost between competing highlights."],
  ],
  "mt-airy": [
    ["View the house across the grade","Compare the sheltered porch with the higher roofline from the normal point of arrival."],
    ["Decide what stays low","If an elevated line adds little from below, consider concentrating the display around the sheltered entry."],
    ["Confirm service access","Check the sloped route for both the original installation and later removal."],
  ],
  "owings-mills": [
    ["Identify the unit line","Mark where your townhouse trim stops and the neighbor's garage begins."],
    ["Check garage clearance","Observe the moving door and normal vehicle entry before selecting an outline."],
    ["Confirm the limits","Review any common-area rules and verify where a display can be reached for removal."],
  ],
  "parkton": [
    ["Choose the arrival view","Identify whether the house or detached building comes into view first on the long driveway."],
    ["Treat buildings separately","Compare a modest accent on the outbuilding with putting the whole display on the house."],
    ["Walk the distance","Assess power and access for each building independently before combining them in one design."],
  ],
  "phoenix": [
    ["Trace the wooded approach","Note which side of the porch becomes visible first as the driveway curves."],
    ["Light the visible layer","Choose a sheltered porch detail that reads through the trees instead of outlining hidden sections."],
    ["Review from the turn","Check the effect at the approach bend as well as directly outside the door."],
  ],
  "pikesville": [
    ["Compare facade and eave","Decide whether the broad roof edge or the brick-framed entrance should be the stronger line."],
    ["Review the mounting edge","Identify usable trim separately from masonry before discussing how the display would be attached."],
    ["Check the foreground","Stand at the walk and confirm the doorway still reads beneath the longer outline."],
  ],
  "reisterstown": [
    ["Inspect the porch detail","Show the finish and condition of older trim before choosing an attachment point."],
    ["Compare sightlines","Use both the entry view and the street view to decide how far the visible roofline should run."],
    ["Set the removal scope","Agree how the display will come down from the selected surfaces as well as how it goes up."],
  ],
  "rockville": [
    ["Separate the roof levels","Take one straight-on view to show how the split-level elevations overlap."],
    ["Choose a leading line","Compare highlighting the entry with connecting the two roof heights; they need not be equally bright."],
    ["Review from the street","Check for gaps that are visible from normal arrival but hidden from below the roof."],
  ],
  "severn": [
    ["Map the short approach","Show driveway length and the garage door fully open before picking garage accents."],
    ["Frame the entrance","Compare lighting the garage trim with directing attention to the people-sized front door."],
    ["Check clearance","Allow for vehicle and pedestrian movement while choosing the final boundaries."],
  ],
  "silver-spring": [
    ["Start on the sidewalk","Identify what a passerby sees and what belongs to the neighboring or shared entrance."],
    ["Choose a private feature","Keep the composition centered on trim or a rail that you can include in the project."],
    ["Walk both directions","Review the display from both approaches so it reads without blocking the shared entrance."],
  ],
  "sparks": [
    ["Find the first clear view","Walk the wooded approach and mark where the house appears between the trees."],
    ["Test one detached accent","Decide whether an isolated feature guides the eye toward the house or pulls it away."],
    ["Check separate access","Review the route to that accent before including it in installation and removal."],
  ],
  "towson": [
    ["Compare the two arrivals","Photograph the frontage from the sidewalk and the side drive before choosing the main outline."],
    ["Prioritize one approach","Use the doorway or a short return to connect the two views instead of wrapping every edge."],
    ["Keep the walk usable","Confirm that the street-facing installation leaves the everyday pedestrian route clear."],
  ],
  "westminster": [
    ["Compare porch and outbuilding","Choose which structure should draw attention first from the street."],
    ["Review older trim","Identify sound attachment areas separately from decorative pieces that should be left untouched."],
    ["Set a secondary scope","Quote the detached building apart from the porch so either can stand on its own."],
  ],
},
};

export function editorialSteps(serviceSlug: string, citySlug: string) {
  return serviceSteps[serviceSlug]?.[citySlug]?.map(([title, description]) => ({ title, description }));
}
