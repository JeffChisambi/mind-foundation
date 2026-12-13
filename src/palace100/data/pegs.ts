import { TWO_DIGIT_PEGS } from "@/data/majorPegs";
import type { PegStop } from "./types";
import { WINGS } from "./wings";

// [action, emotion, scene] for 00..99, keyed by index 0..99
const SCENES: [string, string, string][] = [
  // 00–09 Seaward Rotunda
  ["Boiling marinara erupts out of the Tidepool Basin, splashing your shoes.", "Hot surprise", "You peer into the Tidepool Basin expecting crabs, but a volcano of red Sauce (00) boils over onto the glass floor."],
  ["A giant green Seed cracks open the Driftwood Planter and shoots toward the roof.", "Sudden awe", "At the Driftwood Planter, one glowing Seed (01) splits the timber wide open and sprouts a beanstalk in seconds."],
  ["A blinding miniature Sun drops through the Glass Skylight and hisses on the wet boards.", "Dazzling heat", "Look up at the Glass Skylight: a blazing Sun (02) melts the panes and warms your face with salt steam."],
  ["A 400-pound Sumo wrestler stomps the Saltwater Ring, sending a wave over the railing.", "Chest-rattling shock", "In the center of the Saltwater Ring, a Sumo (03) slaps his thighs and stamps—water sloshes over every visitor."],
  ["A spinning neon Zero spins off the Brass Compass needle like a glowing halo.", "Dizzy fascination", "On the Brass Compass, the needle snaps off and twists into a humming neon Zero (04) hovering above north."],
  ["A billowing white Sail rips loose from the Pier Gangplank and wraps you like a ghost.", "Wind-whipped thrill", "Stepping onto the Pier Gangplank, a giant canvas Sail (05) catches a gust and sweeps you off your feet."],
  ["Fresh Sushi rolls march themselves across the Coral Sushi Bar and bow before jumping in your mouth.", "Delighted amusement", "On the Coral Sushi Bar, plump pieces of Sushi (06) line up like soldiers and leap onto your plate."],
  ["A soggy wool Sock drips seawater from the Harbor Clothesline right onto your head.", "Cold disgust", "Under the Harbor Clothesline, one oversized striped Sock (07) swings in the gale and slaps you with icy brine."],
  ["A plush red velvet Sofa floats past the Velvet Sun-Lounger like a luxury barge.", "Absurd comfort", "Beside the Velvet Sun-Lounger, a sunken Sofa (08) bobs on the swell—you flop onto it as waves lap the cushions."],
  ["Mountains of Soap suds foam out of the Marble Washstand until you're knee-deep in bubbles.", "Slippery panic", "At the Marble Washstand, a bar of Soap (09) multiplies into a blizzard of iridescent bubbles."],

  // 10–19 Titan Armory
  ["Ten giant bronze Toes wiggle out of the Boot Scraper and kick your shin.", "Startled yelp", "At the Boot Scraper, ten articulated bronze Toes (10) curl up from the iron grate and tap-dance on the stone."],
  ["A warty green Toad the size of a helmet croaks from the Moated Pedestal, rattling the shields.", "Slimy revulsion", "On the Moated Pedestal, a swollen Toad (11) puffs its throat and launches a tongue at your visor."],
  ["A dented Tin ration can clatters down the Ration Shelf, spilling glowing bolts.", "Metallic clatter", "Along the Ration Shelf, a rusted Tin (12) bursts open and showers the flagstones with spinning gears."],
  ["A spinning silver Dime tips the giant Coin Scale with the thunderous crash of an anvil.", "Heavy disbelief", "On the Coin Scale, one tiny Dime (13) outweighs an entire suit of plate armor and slams the beam down."],
  ["A flaming rubber Tire bounces off the Chariot Wheel-Rack and bowls through the spears.", "Adrenaline rush", "From the Chariot Wheel-Rack, a blazing Tire (14) tears loose and ricochets between the iron pillars."],
  ["A cracked stone Tile pops out of the Mosaic Alcove and hovers like a magic carpet.", "Off-balance wonder", "Inside the Mosaic Alcove, one square Tile (15) levitates under your boots and spins you in a tight circle."],
  ["A gleaming silver Dish spins on a lance tip atop the Banquet Credenza.", "Tense balance", "On the Banquet Credenza, an ornate silver Dish (16) wobbles at impossible speed without dropping a crumb."],
  ["A giant brass Tack pins your cloak straight to the Cork Noticeboard.", "Pinned alarm", "Passing the Cork Noticeboard, a thumb-sized brass Tack (17) shoots out and nails your sleeve to the board."],
  ["A snow-white Dove bursts out of the Bellcote Window, showering feathers over the armor.", "Sudden peace", "Through the Bellcote Window, a radiant Dove (18) glides in and lands gently on a battleaxe."],
  ["A roll of silver Tape unwinds across the Quartermaster's Desk, mummifying his quill.", "Sticky frustration", "At the Quartermaster's Desk, shiny duct Tape (19) whips around the ledger and seals the drawers shut."],

  // 20–29 Neon Observatory
  ["A colossal marble Nose sneezes a gust of stardust from the Bronze Bust.", "Comedic shock", "Looking at the Bronze Bust, its giant Nose (20) twitches and blasts a gale of glittering dust across the dome."],
  ["A glowing laser Net drops from the Starlight Hammock and scoops you off the floor.", "Trapped panic", "Above the Starlight Hammock, a neon mesh Net (21) snaps shut around your ankles."],
  ["A silent Nun glides past the Quiet Pew holding a glowing constellation chart.", "Hushed reverence", "Beside the Quiet Pew, a serene Nun (22) raises one finger to her lips as the stars hum overhead."],
  ["A mischievous Gnome climbs the Telescope Base and peers backward through the lens.", "Playful amusement", "At the Telescope Base, a pointed-hat Gnome (23) cranks the brass gears and winks at you."],
  ["Emperor Nero strums a flaming lyre on the Emperor's Balcony while comets streak past.", "Dramatic awe", "High on the Emperor's Balcony, Nero (24) laughs in crimson robes, conducting shooting stars with his bow."],
  ["A glowing iron Nail drives itself into the Rivet Workbench with sparks flying.", "Sharp jolt", "On the Rivet Workbench, a six-inch Nail (25) hammers itself through solid oak in three deafening strikes."],
  ["A neon-lit Nacho triangle floats off the Midnight Snack Cart, dripping molten cheese.", "Midnight craving", "From the Midnight Snack Cart, a crispy Nacho (26) orbits like a comet, trailing golden cheddar."],
  ["A giraffe's impossibly long Neck cranes up the Spiral Staircase to peek at Saturn.", "Vertigo", "Winding up the Spiral Staircase, a spotted Neck (27) stretches three stories above your head."],
  ["A gleaming silver Knife slices a beam of moonlight on the Astronomer's Bench.", "Razor tension", "Resting on the Astronomer's Bench, a cold Knife (28) splits a ray of starlight into seven colors."],
  ["A glowing brass Knob turns by itself on the Brass Dome Hatch, letting in the night wind.", "Eerie anticipation", "On the Brass Dome Hatch, a heavy Knob (29) clicks open and reveals the abyss of space."],

  // 30–39 Marble Menagerie
  ["A tiny white Mouse wears a velvet cape atop the Cheese Display.", "Charming surprise", "At the Cheese Display, a twitching Mouse (30) nibbles a marble wedge and squeaks like a trumpet."],
  ["A woven welcome Mat curls up at the Welcome Threshold and trips your heel.", "Sudden stumble", "On the Welcome Threshold, a thick fiber Mat (31) flips upward like a trapdoor under your step."],
  ["A luminous full Moon hovers inches above the Crescent Fountain, rippling the water.", "Cool serenity", "Over the Crescent Fountain, a pale Moon (32) hangs low enough to touch, turning the spray to silver."],
  ["A bandaged Mummy sits bolt upright in the Sarcophagus Alcove and points at you.", "Spine-tingling fright", "Inside the Sarcophagus Alcove, a dusty Mummy (33) unwinds one arm and beckons you closer."],
  ["A snowy white Mare rears inside the Marble Stable, hooves striking sparks.", "Thundering awe", "In the Marble Stable, a proud Mare (34) stamps the stone and tosses her silver mane."],
  ["A blizzard of wax-sealed Mail erupts from the Curator's Inbox and swirls to the ceiling.", "Chaotic flurry", "At the Curator's Inbox, hundreds of envelopes of Mail (35) burst upward like startled pigeons."],
  ["One giant wooden Match strikes the Torch Sconce and lights the whole colonnade.", "Blazing flash", "Against the Torch Sconce, a huge Match (36) flares crimson, filling the marble hall with dancing shadows."],
  ["A steaming ceramic Mug overflows with dark espresso on the Coffee Pedestal.", "Warm comfort", "Sitting on the Coffee Pedestal, an oversized Mug (37) sends rich roasted aroma curling through the arches."],
  ["An old-time Movie reel clatters inside the Velvet Screening Alcove, projecting giants.", "Nostalgic wonder", "In the Velvet Screening Alcove, a flickering Movie (38) beams black-and-white heroes onto the marble wall."],
  ["A giant parchment Map unfurls across the Cartographer's Table, its ink rivers flowing.", "Explorer's thrill", "Spread over the Cartographer's Table, a living Map (39) shifts its borders as you trace your finger across it."],

  // 40–49 Crimson Greenhouse
  ["A velvety crimson Rose blooms open on the Thorny Trellis and breathes sweet perfume.", "Lush delight", "Along the Thorny Trellis, a fist-sized Rose (40) unfolds its petals and drops ruby dew onto your sleeve."],
  ["A sleek brown Rat darts out of the Compost Bin carrying a shiny brass key.", "Startled flinch", "Behind the Compost Bin, a fat Rat (41) freezes on its hind legs, whiskers twitching in the steam."],
  ["Warm tropical Rain pours straight down from the Glass Roof Vent in a silver curtain.", "Soaked exhilaration", "Under the Glass Roof Vent, sudden Rain (42) drums on the broad leaves and drenches your shoulders."],
  ["A horned mountain Ram charges across the Stone Pasture and butts a marble urn.", "Bone-shaking impact", "In the Stone Pasture, a curled-horn Ram (43) lowers its head and shatters a planter in two."],
  ["A wooden Rower glides down the Lily Canal, dipping oars through glowing water.", "Rhythmic calm", "Along the Lily Canal, a solitary Rower (44) pulls crimson oars past floating lotus pads."],
  ["A warm crusty bread Roll tumbles off the Potting Bench into fresh soil.", "Appetizing absurdity", "On the Potting Bench, a golden crusty Roll (45) splits open, steaming like a loaf fresh from the oven."],
  ["A shiny bronze Roach skitters across the Bark Terrarium glass right at eye level.", "Crawling shiver", "Pressed against the Bark Terrarium, an armored Roach (46) waves its antennae two inches from your nose."],
  ["A jagged granite Rock crashes onto the Mossy Boulder, splitting it in half.", "Crushing weight", "Beside the Mossy Boulder, a towering Rock (47) cracks with a thunderous boom."],
  ["A shingled miniature Roof shelters an orchid bed under the Cedar Gable.", "Cozy shelter", "Perched on the Cedar Gable, a steep red Roof (48) sheds mist into copper gutters."],
  ["A thick hemp Rope swings down from the Hanging Vine Arch like a jungle trapeze.", "Swinging impulse", "Through the Hanging Vine Arch, a coiled Rope (49) dangles right into your waiting hands."],

  // 50–59 Lantern Conservatory
  ["Delicate white Lace drapes from the Silk Curtain and catches the lantern glow.", "Gentle elegance", "Across the Silk Curtain, intricate Lace (50) sways like spiderwebs spun from moonlight."],
  ["A heavy copper Lid clangs shut on the Copper Cauldron, trapping fragrant steam.", "Resonant clang", "Over the Copper Cauldron, a gleaming Lid (51) rattles furiously until you press it down."],
  ["A golden-maned Lion lounges across the Golden Dais, blinking amber eyes.", "Regal tension", "On the Golden Dais, a massive Lion (52) lets out a low rumble that vibrates through the floorboards."],
  ["A fluffy white Lamb trots across the Clover Meadow, silver bell chiming.", "Soft tenderness", "In the Clover Meadow, a woolly Lamb (53) nudges your knee with a wet pink nose."],
  ["A glittering feathered Lure dangles over the Koi Pond, teasing giant orange fish.", "Focused patience", "Above the Koi Pond, a bright Lure (54) bobs on a silk line as carp leap beneath it."],
  ["A giant pink Lily floats open on the Lotus Pool, cradling a glowing pearl.", "Serene beauty", "In the middle of the Lotus Pool, a star-shaped Lily (55) unfolds in slow motion."],
  ["A braided leather Leash snaps taut along the Timber Walkway, pulled by an unseen hound.", "Sudden tug", "On the Timber Walkway, a taut Leash (56) yanks forward, dragging you toward the next bridge."],
  ["A heavy brass Lock clicks shut on the Iron Gate, sealing the walkway behind you.", "Finality", "At the Iron Gate, an ornate Lock (57) turns with a crisp metallic snap."],
  ["One emerald maple Leaf spirals down into the Bonsai Alcove and lands on your palm.", "Quiet stillness", "Inside the Bonsai Alcove, a crisp Leaf (58) drifts through the amber lantern light."],
  ["A sculpted crimson Lip smiles out from the Moon Gate's stone keystone.", "Surreal mischief", "At the Moon Gate, a giant painted Lip (59) whispers the pass-phrase as you step through."],

  // 60–69 Jade Bazaar
  ["A wheel of golden Cheese rolls down the Fromage Counter, scattering wooden cups.", "Rich aroma", "At the Fromage Counter, a giant wedge of Cheese (60) oozes creamy gold onto slate platters."],
  ["A sleek silver Jet screams low over the Rooftop Landing Pad, rattling every jade tile.", "Sonic boom", "Above the Rooftop Landing Pad, a supersonic Jet (61) banks hard and blasts hot exhaust."],
  ["Heavy iron Chain links clank across the Blacksmith Stall anvil like thunder.", "Gritty weight", "At the Blacksmith Stall, glowing links of Chain (62) coil around a jade pillar."],
  ["A cracked jar of ruby strawberry Jam spills across the Preserve Shelf.", "Sticky sweetness", "On the Preserve Shelf, thick crimson Jam (63) oozes slowly down the glass jars."],
  ["An apothecary Jar rattles on the Apothecary Rack, filled with glowing fireflies.", "Curious wonder", "On the Apothecary Rack, a corked Jar (64) pulses with golden light."],
  ["Iron bars slam shut around the Guardhouse Cage, locking a cackling parrot inside.", "Claustrophobic clank", "Inside the Guardhouse Cage, a miniature Jail (65) cell swings from jade chains."],
  ["A stern Judge slams a wooden gavel on the Magistrate's Bench, silencing the bazaar.", "Sudden authority", "At the Magistrate's Bench, a powdered Judge (66) points straight at you over his spectacles."],
  ["A fluffy yellow Chick chirps wildly inside the Poultry Coop, pecking at your lace.", "Bright amusement", "In the Poultry Coop, a tiny Chick (67) hops onto the rim and flaps stubby wings."],
  ["A tall-hatted Chef tosses blazing noodles high above the Open-Flame Kitchen.", "Fiery excitement", "Behind the Open-Flame Kitchen, a sweating Chef (68) flips a wok that sends sparks to the rafters."],
  ["A three-masted wooden Ship creaks against the Harbor Pier, sails furled in jade mist.", "Nautical grandeur", "Moored to the Harbor Pier, a towering Ship (69) rocks gently on emerald water."],

  // 70–79 Clockwork Treasury
  ["A scarlet lipstick Kiss stamps itself onto the parchment at the Wax-Seal Desk.", "Cheeky shock", "At the Wax-Seal Desk, a floating Kiss (70) seals the royal scroll instead of wax."],
  ["A sleek black Cat arches its back on the Velvet Cushion, eyes ticking like gears.", "Feline poise", "Curled on the Velvet Cushion, a velvet-black Cat (71) swishes its tail in exact pendulum time."],
  ["A gleaming gold Coin spins endlessly on the Minting Press without ever falling.", "Hypnotic gleam", "On the Minting Press, a freshly stamped Coin (72) hums on edge like a gyroscope."],
  ["A jeweled ivory Comb glides through the air at the Gilded Vanity, parting silk tassels.", "Crisp precision", "On the Gilded Vanity, a golden Comb (73) clicks through velvet ribbons by itself."],
  ["A miniature brass Car zooms around the Turntable Platform, headlights blinding.", "Mechanical speed", "Across the Turntable Platform, a wind-up Car (74) drifts around piles of rubies."],
  ["Glowing black Coal tumbles down the Furnace Chute, hissing with trapped heat.", "Smoldering grit", "Under the Furnace Chute, chunks of Coal (75) crackle red-orange in an iron bucket."],
  ["Crisp green Cash fans out of the Safe Deposit Wall like shuffling cards.", "Greedy thrill", "From the Safe Deposit Wall, thick bundles of Cash (76) shoot out of a brass drawer."],
  ["A towering three-tier Cake spins on the Tasting Pedestal, candles blazing.", "Festive delight", "Atop the Tasting Pedestal, a frosted Cake (77) rotates slowly on clockwork gears."],
  ["A echoing dark Cave opens behind the Crystal Grotto, dripping silver stalactites.", "Cool mystery", "Beyond the Crystal Grotto, a deep Cave (78) breathes cold mineral air onto your face."],
  ["A velvet-lined Cap hangs on the Vault Steward's Hook, chiming whenever touched.", "Brisk readiness", "On the Vault Steward's Hook, a braided Cap (79) tips politely as you walk past."],

  // 80–89 Velvet Hearth
  ["A tall porcelain Vase wobbles on the Mantelpiece Urn ledge before catching itself.", "Heart-stopping tilt", "High on the Mantelpiece Urn shelf, a painted blue Vase (80) teeters over the flames."],
  ["A sizzling slab of Fat crackles on the Carving Sideboard, spitting golden sparks.", "Rich savor", "On the Carving Sideboard, roasted marbling Fat (81) glistens beneath a brass heat lamp."],
  ["A painted silk Fan snaps open by the Hearth Bellows, blowing embers skyward.", "Cozy breeze", "Beside the Hearth Bellows, a folding Fan (82) flutters fast, sending orange sparks dancing."],
  ["Billowing white Foam spills out of the Washbasin Tub onto the Persian rug.", "Frothy surprise", "Inside the Washbasin Tub, thick shaving Foam (83) rises like a thundercloud."],
  ["Roaring orange Fire leaps up the Roaring Fireplace chimney, warming your palms.", "Radiant heat", "In the Roaring Fireplace, wild Fire (84) crackles around seasoned oak logs."],
  ["A bursting manila File spills secret blueprints out of the Oak Cabinet.", "Sharp intrigue", "Inside the Oak Cabinet, a thick crimson File (85) slides open, revealing stamped diagrams."],
  ["A shimmering silver Fish leaps out of the Aquarium Niche and splashes back in.", "Quick splash", "At the Aquarium Niche, a darting Fish (86) breaks the surface with a silver flash."],
  ["Thick silver Fog creeps under the Frosted Bay Window and curls around your ankles.", "Chilly hush", "Against the Frosted Bay Window, swirling Fog (87) blurs the glass into milky white."],
  ["A wooden Fife whistles a piercing tune by itself atop the Music Stand.", "Shrill melody", "Resting on the Music Stand, a carved Fife (88) pipes a jaunty march into the room."],
  ["A heavy gold pocket Fob swings like a pendulum beside the Grandfather Clock.", "Ticking poise", "Hanging from the Grandfather Clock, a gleaming Fob (89) glints with every chime."],

  // 90–99 Brass Station
  ["A double-decker brass Bus rumbles straight into the Coach Bay, horn blaring.", "Deafening arrival", "Pulling into the Coach Bay, a towering red Bus (90) hisses its air brakes right beside you."],
  ["A leather-winged Bat swoops down from the Rafters Archway, brushing your hair.", "Flapping startle", "Under the Rafters Archway, a diving Bat (91) loops past a glowing brass lamp."],
  ["A giant ivory Bone clatters across the Signal Mast platform like a dropped club.", "Hollow clack", "At the foot of the Signal Mast, a massive Bone (92) spins and points down the track."],
  ["A cheeky cartoon Bum sits right on the Luggage Bench, squashing a suitcase flat.", "Slapstick laugh", "On the Luggage Bench, an oversized Bum (93) bounces onto a leather trunk with a squeak."],
  ["A towering grizzly Bear stands at the Ticket Barrier, holding a brass puncher.", "Woolly intimidation", "Blocking the Ticket Barrier, a huge Bear (94) sniffs your ticket and stamps it twice."],
  ["A giant bronze Bell swings at the Departure Bell post, booming across the concourse.", "Ear-ringing clang", "Above the Departure Bell stand, a polished Bell (95) tolls three deep notes."],
  ["A manicured boxwood Bush walks across the Topiary Planter in tiny clay boots.", "Whimsical shock", "In the Topiary Planter, a round green Bush (96) rustles its leaves and blocks the aisle."],
  ["A leather-bound Book snaps open on the Newsstand, pages fluttering like wings.", "Studious wonder", "On the Newsstand rack, a heavy gilt Book (97) flips straight to page 97."],
  ["A giant white Puff of locomotive steam blasts out of the Steam Vent, hiding your boots.", "Cloudy rush", "From the Steam Vent, a sudden Puff (98) of warm mist engulfs the brass railing."],
  ["A carved briar Pipe blows glowing smoke rings out of the Boiler Valve.", "Calm finality", "Beside the Boiler Valve, a curved wooden Pipe (99) sends three perfect rings drifting to the roof."],
];

export const PEGS: PegStop[] = Array.from({ length: 100 }, (_, n) => {
  const code = String(n).padStart(2, "0");
  const p = TWO_DIGIT_PEGS[code];
  const wing = WINGS[Math.floor(n / 10)];
  const locus = wing.loci[n % 10];
  const [action, emotion, scene] = SCENES[n];
  return {
    n,
    code,
    word: p.word,
    emoji: p.emoji,
    sounds: p.sounds,
    speak: p.speak,
    locus,
    action,
    emotion,
    scene,
    chain: [
      `${code} (${p.speak})`,
      `${p.emoji} ${p.word}`,
      action,
      emotion,
      `${wing.name} — ${locus}`,
    ],
  };
});

export const pegByN = (n: number): PegStop => PEGS[n];
export const pegsInWing = (wingId: number): PegStop[] => PEGS.slice(wingId * 10, wingId * 10 + 10);
