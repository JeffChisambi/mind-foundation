import { TWO_DIGIT_PEGS } from "@/data/majorPegs";
import type { PegStop } from "./types";
import { WINGS } from "./wings";

// [action, emotion, scene] for 00..99, keyed by index 0..99
const SCENES: [string, string, string][] = [
  // 00–09 Seaward Rotunda
  ["Boiling marinara erupts out of the Tidepool Basin, splashing your shoes.", "Hot surprise", "You step through the Seaward Rotunda's glass doors onto the curved boardwalk and peer into the Tidepool Basin—a volcano of red Sauce (00) boils over onto the wet boards."],
  ["A giant green Seed cracks open the Driftwood Planter and shoots toward the roof.", "Sudden awe", "Wiping sauce from your shoes, you walk clockwise along the boardwalk to the Driftwood Planter, where one glowing Seed (01) splits the timber wide open and sprouts a beanstalk."],
  ["A blinding miniature Sun drops through the Glass Skylight and hisses on the wet boards.", "Dazzling heat", "Following the beanstalk upward with your eyes, you step under the Glass Skylight—a blazing miniature Sun (02) drops through the panes and hisses on the damp planks."],
  ["A 400-pound Sumo wrestler stomps the Saltwater Ring, sending a wave over the railing.", "Chest-rattling shock", "Shielding your eyes from the glare, you walk down three wet steps into the sunken Saltwater Ring, where a Sumo (03) slaps his thighs and stamps—sending a wave over the railing."],
  ["A spinning neon Zero spins off the Brass Compass needle like a glowing halo.", "Dizzy fascination", "Climbing out of the flooded ring, you cross the deck to the Brass Compass pedestal—its needle snaps off and twists into a humming neon Zero (04) hovering above north."],
  ["A billowing white Sail rips loose from the Pier Gangplank and wraps you like a ghost.", "Wind-whipped thrill", "Leaving the compass pedestal behind, you stride onto the creaking Pier Gangplank, where a giant canvas Sail (05) catches a gust and sweeps you off your feet."],
  ["Fresh Sushi rolls march themselves across the Coral Sushi Bar and bow before jumping in your mouth.", "Delighted amusement", "Untangling yourself from the sail at the end of the gangplank, you turn right to the Coral Sushi Bar, where plump pieces of Sushi (06) line up like soldiers and leap onto your plate."],
  ["A soggy wool Sock drips seawater from the Harbor Clothesline right onto your head.", "Cold disgust", "Stepping away from the sushi bar, you duck under the Harbor Clothesline—one oversized striped Sock (07) swings in the gale and slaps you with icy brine."],
  ["A plush red velvet Sofa floats past the Velvet Sun-Lounger like a luxury barge.", "Absurd comfort", "Walking past the dripping clothesline toward the outer rail, you reach the Velvet Sun-Lounger just as a sunken Sofa (08) bobs up on the swell beside you."],
  ["Mountains of Soap suds foam out of the Marble Washstand until you're knee-deep in bubbles.", "Slippery panic", "Completing the rotunda loop from the sun-lounger, you arrive at the Marble Washstand, where a bar of Soap (09) multiplies into a blizzard of iridescent bubbles."],

  // 10–19 Titan Armory
  ["Ten giant bronze Toes wiggle out of the Boot Scraper and kick your shin.", "Startled yelp", "You push open the iron armory door and pause at the Boot Scraper, where ten bronze Toes (10) curl up from the grate and tap-dance on the stone."],
  ["A warty green Toad the size of a helmet croaks from the Moated Pedestal, rattling the shields.", "Slimy revulsion", "Stepping past the boot scraper into the torchlit aisle, you approach the Moated Pedestal, where a swollen Toad (11) puffs its throat and launches a tongue at your visor."],
  ["A dented Tin ration can clatters down the Ration Shelf, spilling glowing bolts.", "Metallic clatter", "Dodging the toad's tongue, you turn left along the Ration Shelf—a rusted Tin (12) bursts open and showers the flagstones with spinning gears."],
  ["A spinning silver Dime tips the giant Coin Scale with the thunderous crash of an anvil.", "Heavy disbelief", "Stepping over the rolling gears to the Coin Scale, you watch one tiny Dime (13) outweigh an entire suit of plate armor and slam the beam down."],
  ["A flaming rubber Tire bounces off the Chariot Wheel-Rack and bowls through the spears.", "Adrenaline rush", "Walking past the clanging scale toward the Chariot Wheel-Rack, you duck as a blazing Tire (14) tears loose and ricochets between the iron pillars."],
  ["A cracked stone Tile pops out of the Mosaic Alcove and hovers like a magic carpet.", "Off-balance wonder", "Sprinting clear of the flaming tire into the Mosaic Alcove, you step onto one square Tile (15) that levitates under your boots and spins you in a circle."],
  ["A gleaming silver Dish spins on a lance tip atop the Banquet Credenza.", "Tense balance", "Stepping off the hovering tile onto the main floor, you walk over to the Banquet Credenza, where an ornate silver Dish (16) wobbles at impossible speed on a lance tip."],
  ["A giant brass Tack pins your cloak straight to the Cork Noticeboard.", "Pinned alarm", "Brushing past the credenza toward the Cork Noticeboard, a thumb-sized brass Tack (17) shoots out and nails your sleeve straight to the board."],
  ["A snow-white Dove bursts out of the Bellcote Window, showering feathers over the armor.", "Sudden peace", "Pulling your sleeve free, you climb the stone steps to the Bellcote Window just as a radiant Dove (18) glides in and lands gently on a battleaxe."],
  ["A roll of silver Tape unwinds across the Quartermaster's Desk, mummifying his quill.", "Sticky frustration", "Descending from the window to the far corner, you finish the armory walk at the Quartermaster's Desk, where shiny Tape (19) whips around the ledger and seals the drawers."],

  // 20–29 Neon Observatory
  ["A colossal marble Nose sneezes a gust of stardust from the Bronze Bust.", "Comedic shock", "You enter the dark Neon Observatory and stop before the Bronze Bust—its giant Nose (20) twitches and blasts a gale of glittering stardust across the dome."],
  ["A glowing laser Net drops from the Starlight Hammock and scoops you off the floor.", "Trapped panic", "Brushing stardust from your coat, you walk past the bust to the Starlight Hammock, where a neon mesh Net (21) drops from above and snaps shut around your ankles."],
  ["A silent Nun glides past the Quiet Pew holding a glowing constellation chart.", "Hushed reverence", "Slipping free of the net, you tiptoe to the Quiet Pew, where a serene Nun (22) raises one finger to her lips as the stars hum overhead."],
  ["A mischievous Gnome climbs the Telescope Base and peers backward through the lens.", "Playful amusement", "Leaving the quiet pew, you cross the copper-ribbed floor to the Telescope Base, where a pointed-hat Gnome (23) cranks the brass gears and winks at you."],
  ["Emperor Nero strums a flaming lyre on the Emperor's Balcony while comets streak past.", "Dramatic awe", "Climbing the short stair from the telescope base onto the Emperor's Balcony, you find Nero (24) laughing in crimson robes, conducting shooting stars with his bow."],
  ["A glowing iron Nail drives itself into the Rivet Workbench with sparks flying.", "Sharp jolt", "Stepping down from the balcony to the Rivet Workbench, you flinch as a six-inch Nail (25) hammers itself through solid oak in three deafening strikes."],
  ["A neon-lit Nacho triangle floats off the Midnight Snack Cart, dripping molten cheese.", "Midnight craving", "Walking past the smoking workbench, you reach the Midnight Snack Cart, where a crispy Nacho (26) orbits like a comet, trailing golden cheddar."],
  ["A giraffe's impossibly long Neck cranes up the Spiral Staircase to peek at Saturn.", "Vertigo", "Turning from the snack cart onto the Spiral Staircase, you look up as a spotted Neck (27) stretches three stories above your head."],
  ["A gleaming silver Knife slices a beam of moonlight on the Astronomer's Bench.", "Razor tension", "Reaching the upper landing beside the Astronomer's Bench, you watch a cold Knife (28) split a ray of starlight into seven colors."],
  ["A glowing brass Knob turns by itself on the Brass Dome Hatch, letting in the night wind.", "Eerie anticipation", "Taking the final steps from the bench to the Brass Dome Hatch, you watch a heavy Knob (29) click open and reveal the abyss of space."],

  // 30–39 Marble Menagerie
  ["A tiny white Mouse wears a velvet cape atop the Cheese Display.", "Charming surprise", "You step beneath the first marble arch into the Menagerie and pause at the Cheese Display, where a twitching Mouse (30) nibbles a marble wedge and squeaks like a trumpet."],
  ["A woven welcome Mat curls up at the Welcome Threshold and trips your heel.", "Sudden stumble", "Walking past the cheese display toward the Welcome Threshold, you stumble as a thick fiber Mat (31) flips upward like a trapdoor under your step."],
  ["A luminous full Moon hovers inches above the Crescent Fountain, rippling the water.", "Cool serenity", "Catching your balance, you stroll forward to the Crescent Fountain, where a pale Moon (32) hangs low enough to touch, turning the spray to silver."],
  ["A bandaged Mummy sits bolt upright in the Sarcophagus Alcove and points at you.", "Spine-tingling fright", "Turning left from the cool fountain into the Sarcophagus Alcove, you freeze as a dusty Mummy (33) unwinds one arm and beckons you closer."],
  ["A snowy white Mare rears inside the Marble Stable, hooves striking sparks.", "Thundering awe", "Backing quickly out of the alcove into the Marble Stable, you watch a proud Mare (34) stamp the stone and toss her silver mane."],
  ["A blizzard of wax-sealed Mail erupts from the Curator's Inbox and swirls to the ceiling.", "Chaotic flurry", "Walking past the stables toward the Curator's Inbox, you duck as hundreds of envelopes of Mail (35) burst upward like startled pigeons."],
  ["One giant wooden Match strikes the Torch Sconce and lights the whole colonnade.", "Blazing flash", "Brushing through the swirling letters to the Torch Sconce, you shield your eyes as a huge Match (36) flares crimson, filling the hall with dancing shadows."],
  ["A steaming ceramic Mug overflows with dark espresso on the Coffee Pedestal.", "Warm comfort", "Following the warm glow down the colonnade to the Coffee Pedestal, you smell an oversized Mug (37) sending rich roasted aroma through the arches."],
  ["An old-time Movie reel clatters inside the Velvet Screening Alcove, projecting giants.", "Nostalgic wonder", "Stepping past the coffee pedestal into the Velvet Screening Alcove, you watch a flickering Movie (38) beam black-and-white heroes onto the marble wall."],
  ["A giant parchment Map unfurls across the Cartographer's Table, its ink rivers flowing.", "Explorer's thrill", "Exiting the screening alcove to the far end of the hall, you finish at the Cartographer's Table, where a living Map (39) shifts its borders under your finger."],

  // 40–49 Crimson Greenhouse
  ["A velvety crimson Rose blooms open on the Thorny Trellis and breathes sweet perfume.", "Lush delight", "You step through the steaming glass doors of the Crimson Greenhouse and brush past the Thorny Trellis, where a fist-sized Rose (40) unfolds and drops ruby dew onto your sleeve."],
  ["A sleek brown Rat darts out of the Compost Bin carrying a shiny brass key.", "Startled flinch", "Walking past the trellis to the steaming Compost Bin, you flinch as a fat Rat (41) freezes on its hind legs, whiskers twitching."],
  ["Warm tropical Rain pours straight down from the Glass Roof Vent in a silver curtain.", "Soaked exhilaration", "Stepping away from the bin onto the central brick path, you walk under the Glass Roof Vent just as sudden Rain (42) drums on the broad leaves and drenches your shoulders."],
  ["A horned mountain Ram charges across the Stone Pasture and butts a marble urn.", "Bone-shaking impact", "Dashing out of the downpour onto the Stone Pasture, you leap aside as a curled-horn Ram (43) lowers its head and shatters a planter in two."],
  ["A wooden Rower glides down the Lily Canal, dipping oars through glowing water.", "Rhythmic calm", "Crossing the pasture to the water's edge, you watch a solitary Rower (44) glide along the Lily Canal, pulling crimson oars past floating lotus pads."],
  ["A warm crusty bread Roll tumbles off the Potting Bench into fresh soil.", "Appetizing absurdity", "Following the canal bank up to the Potting Bench, you spot a golden crusty Roll (45) splitting open on the damp earth, steaming like a loaf fresh from the oven."],
  ["A shiny bronze Roach skitters across the Bark Terrarium glass right at eye level.", "Crawling shiver", "Turning from the potting bench to the Bark Terrarium, you recoil as an armored Roach (46) waves its antennae two inches from your nose."],
  ["A jagged granite Rock crashes onto the Mossy Boulder, splitting it in half.", "Crushing weight", "Stepping back from the glass onto the fern trail, you reach the Mossy Boulder just as a towering Rock (47) cracks it with a thunderous boom."],
  ["A shingled miniature Roof shelters an orchid bed under the Cedar Gable.", "Cozy shelter", "Walking past the split boulder under the Cedar Gable, you look up at a steep red Roof (48) shedding warm mist into copper gutters."],
  ["A thick hemp Rope swings down from the Hanging Vine Arch like a jungle trapeze.", "Swinging impulse", "Completing the greenhouse path at the Hanging Vine Arch, you catch a coiled Rope (49) dangling right into your waiting hands."],

  // 50–59 Lantern Conservatory
  ["Delicate white Lace drapes from the Silk Curtain and catches the lantern glow.", "Gentle elegance", "You part the entrance Silk Curtain of the Lantern Conservatory and run your fingers over delicate white Lace (50) swaying like moonlit spiderwebs."],
  ["A heavy copper Lid clangs shut on the Copper Cauldron, trapping fragrant steam.", "Resonant clang", "Stepping through the curtain onto the timber floor, you walk to the Copper Cauldron, where a gleaming Lid (51) rattles furiously until you press it down."],
  ["A golden-maned Lion lounges across the Golden Dais, blinking amber eyes.", "Regal tension", "Leaving the steaming cauldron, you ascend three steps onto the Golden Dais and freeze—a massive Lion (52) lets out a low rumble that vibrates through the boards."],
  ["A fluffy white Lamb trots across the Clover Meadow, silver bell chiming.", "Soft tenderness", "Backing quietly off the dais into the Clover Meadow, you smile as a woolly Lamb (53) trots up and nudges your knee with a wet pink nose."],
  ["A glittering feathered Lure dangles over the Koi Pond, teasing giant orange fish.", "Focused patience", "Crossing the soft clover to the edge of the Koi Pond, you watch a bright Lure (54) bob on a silk line as giant carp leap beneath it."],
  ["A giant pink Lily floats open on the Lotus Pool, cradling a glowing pearl.", "Serene beauty", "Walking along the pond's stone rim to the Lotus Pool, you see a star-shaped Lily (55) unfold in slow motion at the center."],
  ["A braided leather Leash snaps taut along the Timber Walkway, pulled by an unseen hound.", "Sudden tug", "Stepping from the pool onto the Timber Walkway, you grab a taut Leash (56) that yanks forward, pulling you toward the next bridge."],
  ["A heavy brass Lock clicks shut on the Iron Gate, sealing the walkway behind you.", "Finality", "Following the walkway to the Iron Gate, you hear an ornate Lock (57) turn with a crisp metallic snap."],
  ["One emerald maple Leaf spirals down into the Bonsai Alcove and lands on your palm.", "Quiet stillness", "Slipping through the side arch into the Bonsai Alcove, you hold out your hand as a crisp Leaf (58) drifts through the amber lantern light."],
  ["A sculpted crimson Lip smiles out from the Moon Gate's stone keystone.", "Surreal mischief", "Walking out of the alcove to the Moon Gate, you pause as a giant painted Lip (59) whispers the pass-phrase from the keystone."],

  // 60–69 Jade Bazaar
  ["A wheel of golden Cheese rolls down the Fromage Counter, scattering wooden cups.", "Rich aroma", "You enter the bustling Jade Bazaar and stop at the Fromage Counter, where a giant wedge of Cheese (60) oozes creamy gold onto slate platters."],
  ["A sleek silver Jet screams low over the Rooftop Landing Pad, rattling every jade tile.", "Sonic boom", "Climbing the bazaar stairs from the counter to the Rooftop Landing Pad, you duck as a supersonic Jet (61) banks hard and blasts hot exhaust."],
  ["Heavy iron Chain links clank across the Blacksmith Stall anvil like thunder.", "Gritty weight", "Hustling back down the stairs to the Blacksmith Stall, you hear glowing links of Chain (62) coil noisily around a jade pillar."],
  ["A cracked jar of ruby strawberry Jam spills across the Preserve Shelf.", "Sticky sweetness", "Stepping past the anvil's heat to the Preserve Shelf, you watch thick crimson Jam (63) ooze slowly down the glass jars."],
  ["An apothecary Jar rattles on the Apothecary Rack, filled with glowing fireflies.", "Curious wonder", "Moving along the narrow aisle to the Apothecary Rack, you lift a corked Jar (64) pulsing with golden firefly light."],
  ["Iron bars slam shut around the Guardhouse Cage, locking a cackling parrot inside.", "Claustrophobic clank", "Turning the corner past the spice sacks to the Guardhouse Cage, you watch a miniature Jail (65) cell swing from jade chains."],
  ["A stern Judge slams a wooden gavel on the Magistrate's Bench, silencing the bazaar.", "Sudden authority", "Walking past the cage into the central square, you reach the Magistrate's Bench just as a powdered Judge (66) points straight at you over his spectacles."],
  ["A fluffy yellow Chick chirps wildly inside the Poultry Coop, pecking at your lace.", "Bright amusement", "Slipping away from the bench toward the Poultry Coop, you laugh as a tiny Chick (67) hops onto the rim and flaps stubby wings."],
  ["A tall-hatted Chef tosses blazing noodles high above the Open-Flame Kitchen.", "Fiery excitement", "Following the sizzling aroma past the coops to the Open-Flame Kitchen, you watch a sweating Chef (68) flip a wok that sends sparks to the rafters."],
  ["A three-masted wooden Ship creaks against the Harbor Pier, sails furled in jade mist.", "Nautical grandeur", "Walking out the bazaar's back arch onto the Harbor Pier, you finish beside a towering Ship (69) rocking gently on emerald water."],

  // 70–79 Clockwork Treasury
  ["A scarlet lipstick Kiss stamps itself onto the parchment at the Wax-Seal Desk.", "Cheeky shock", "You step through the ticking vault door into the Clockwork Treasury and pause at the Wax-Seal Desk, where a floating Kiss (70) seals the royal scroll instead of wax."],
  ["A sleek black Cat arches its back on the Velvet Cushion, eyes ticking like gears.", "Feline poise", "Walking past the desk to the Velvet Cushion, you watch a velvet-black Cat (71) swish its tail in exact pendulum time."],
  ["A gleaming gold Coin spins endlessly on the Minting Press without ever falling.", "Hypnotic gleam", "Stepping from the cushion to the clanking Minting Press, you stare at a freshly stamped Coin (72) humming on edge like a gyroscope."],
  ["A jeweled ivory Comb glides through the air at the Gilded Vanity, parting silk tassels.", "Crisp precision", "Turning right from the press to the Gilded Vanity, you see a golden Comb (73) clicking through velvet ribbons by itself."],
  ["A miniature brass Car zooms around the Turntable Platform, headlights blinding.", "Mechanical speed", "Walking past the vanity onto the Turntable Platform, you step back as a wind-up Car (74) drifts around piles of rubies."],
  ["Glowing black Coal tumbles down the Furnace Chute, hissing with trapped heat.", "Smoldering grit", "Crossing the platform toward the glowing Furnace Chute, you hear chunks of Coal (75) crackle red-orange in an iron bucket."],
  ["Crisp green Cash fans out of the Safe Deposit Wall like shuffling cards.", "Greedy thrill", "Stepping away from the chute's heat to the Safe Deposit Wall, you catch thick bundles of Cash (76) shooting out of a brass drawer."],
  ["A towering three-tier Cake spins on the Tasting Pedestal, candles blazing.", "Festive delight", "Walking down the vault aisle to the Tasting Pedestal, you admire a frosted Cake (77) rotating slowly on clockwork gears."],
  ["A echoing dark Cave opens behind the Crystal Grotto, dripping silver stalactites.", "Cool mystery", "Ducking past the pedestal into the Crystal Grotto, you peer into a deep Cave (78) breathing cold mineral air onto your face."],
  ["A velvet-lined Cap hangs on the Vault Steward's Hook, chiming whenever touched.", "Brisk readiness", "Emerging from the grotto to the exit arch, you finish at the Vault Steward's Hook, where a braided Cap (79) tips politely as you walk past."],

  // 80–89 Velvet Hearth
  ["A tall porcelain Vase wobbles on the Mantelpiece Urn ledge before catching itself.", "Heart-stopping tilt", "You enter the warm Velvet Hearth lounge and step up to the Mantelpiece Urn shelf, where a painted blue Vase (80) teeters over the flames."],
  ["A sizzling slab of Fat crackles on the Carving Sideboard, spitting golden sparks.", "Rich savor", "Turning left from the mantel to the Carving Sideboard, you hear roasted marbling Fat (81) glisten and pop beneath a brass heat lamp."],
  ["A painted silk Fan snaps open by the Hearth Bellows, blowing embers skyward.", "Cozy breeze", "Stepping back toward the Hearth Bellows, you feel a folding Fan (82) flutter fast, sending orange sparks dancing."],
  ["Billowing white Foam spills out of the Washbasin Tub onto the Persian rug.", "Frothy surprise", "Walking across the Persian rug to the Washbasin Tub, you laugh as thick shaving Foam (83) rises like a thundercloud."],
  ["Roaring orange Fire leaps up the Roaring Fireplace chimney, warming your palms.", "Radiant heat", "Crossing from the tub to the center of the room, you warm your hands at the Roaring Fireplace as wild Fire (84) crackles around oak logs."],
  ["A bursting manila File spills secret blueprints out of the Oak Cabinet.", "Sharp intrigue", "Stepping away from the hearth's glow to the Oak Cabinet, you watch a thick crimson File (85) slide open, revealing stamped diagrams."],
  ["A shimmering silver Fish leaps out of the Aquarium Niche and splashes back in.", "Quick splash", "Walking past the cabinet to the wall-mounted Aquarium Niche, you catch a darting Fish (86) breaking the surface with a silver flash."],
  ["Thick silver Fog creeps under the Frosted Bay Window and curls around your ankles.", "Chilly hush", "Turning from the niche toward the Frosted Bay Window, you feel swirling Fog (87) creep under the sill and blur the glass white."],
  ["A wooden Fife whistles a piercing tune by itself atop the Music Stand.", "Shrill melody", "Walking along the window seat to the Music Stand, you hear a carved Fife (88) pipe a jaunty march into the room."],
  ["A heavy gold pocket Fob swings like a pendulum beside the Grandfather Clock.", "Ticking poise", "Taking the final steps from the music stand to the Grandfather Clock, you watch a gleaming Fob (89) glint with every chime."],

  // 90–99 Brass Station
  ["A double-decker brass Bus rumbles straight into the Coach Bay, horn blaring.", "Deafening arrival", "You step onto Platform 9 of the Brass Station and pause at the Coach Bay, where a towering red Bus (90) hisses its air brakes right beside you."],
  ["A leather-winged Bat swoops down from the Rafters Archway, brushing your hair.", "Flapping startle", "Walking forward from the bus bay under the Rafters Archway, you duck as a diving Bat (91) loops past a glowing brass lamp."],
  ["A giant ivory Bone clatters across the Signal Mast platform like a dropped club.", "Hollow clack", "Striding down the platform to the Signal Mast, you step over a massive Bone (92) spinning and pointing down the track."],
  ["A cheeky cartoon Bum sits right on the Luggage Bench, squashing a suitcase flat.", "Slapstick laugh", "Walking past the signal mast to the Luggage Bench, you grin as an oversized Bum (93) bounces onto a leather trunk with a squeak."],
  ["A towering grizzly Bear stands at the Ticket Barrier, holding a brass puncher.", "Woolly intimidation", "Leaving the bench behind, you queue up at the Ticket Barrier, where a huge Bear (94) sniffs your ticket and stamps it twice."],
  ["A giant bronze Bell swings at the Departure Bell post, booming across the concourse.", "Ear-ringing clang", "Stepping through the barrier to the Departure Bell post, you cover your ears as a polished Bell (95) tolls three deep notes."],
  ["A manicured boxwood Bush walks across the Topiary Planter in tiny clay boots.", "Whimsical shock", "Walking past the ringing post to the Topiary Planter, you blink as a round green Bush (96) rustles its leaves and blocks the aisle."],
  ["A leather-bound Book snaps open on the Newsstand, pages fluttering like wings.", "Studious wonder", "Sidestepping the walking bush to the Newsstand rack, you watch a heavy gilt Book (97) flip straight to page 97."],
  ["A giant white Puff of locomotive steam blasts out of the Steam Vent, hiding your boots.", "Cloudy rush", "Walking past the newsstand toward the tracks, you pass the Steam Vent just as a sudden Puff (98) of warm mist engulfs the brass railing."],
  ["A carved briar Pipe blows glowing smoke rings out of the Boiler Valve.", "Calm finality", "Reaching the end of Platform 9 beside the Boiler Valve, you watch a curved wooden Pipe (99) send three perfect smoke rings drifting to the roof."],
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
