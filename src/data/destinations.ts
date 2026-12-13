import type { Destination } from "./types";

/**
 * Ten destination guides. Source of truth for /destinations,
 * /destinations/[slug], the home page route board and mosaic, and the
 * TouristDestination JSON-LD.
 *
 * Fees are indicative as of 2026 and drawn from municipal and DOT notices
 * plus operator listings. Local government units revise them often, so
 * pages always label them "approximate".
 */
export const destinations: Destination[] = [
  {
    slug: "el-nido",
    name: "El Nido",
    area: "Northern Palawan",
    islandGroup: "Palawan",
    tagline: "Limestone cathedrals rising out of glass-clear water.",
    intro: [
      "Forty-five islands and islets of jagged black limestone scattered across Bacuit Bay, each one hiding a lagoon, a cove or a sliver of beach you can only reach by boat. Mornings start with a bangka ride across water so clear you can count the coral heads from the deck.",
      "El Nido grew up fast, but the bay is still protected: island tours follow fixed routes, visitor numbers at the lagoons are capped each day, and the town collects an eco-fee that goes back into the reserve. Our job is to get you on the right boat at the right hour.",
    ],
    photo: "el-nido",
    secondaryPhoto: "hero",
    highlights: [
      {
        name: "Big Lagoon",
        detail:
          "Paddle a kayak through a narrow mouth into a still, jade-green basin walled in by cliffs. The water goes from turquoise to emerald as you go deeper. It's the headline stop on Tour A.",
      },
      {
        name: "Small Lagoon",
        detail:
          "Swim or kayak through a gap in the rock barely wider than a boat into a hidden pool. Go at high tide and you'll float straight in.",
      },
      {
        name: "Secret Lagoon",
        detail:
          "Crawl through a hole in a limestone wall and stand up inside a tiny, roofless room of rock and seawater.",
      },
      {
        name: "Hidden Beach and Matinloc Shrine",
        detail:
          "Tour C's long run out to the edge of the bay: a cove sealed off by cliffs, and an abandoned shrine with a viewpoint over the open sea.",
      },
      {
        name: "Nacpan Beach",
        detail:
          "Four kilometres of golden sand, a 40-minute ride north of town. Climb the hill at the south end for the twin-beach view.",
      },
      {
        name: "Las Cabañas sunset",
        detail:
          "The town's sunset spot, with the islands lined up on the horizon. A zipline runs out to the islet just offshore.",
      },
    ],
    bestTime:
      "November to May. March to May brings the calmest, clearest water. From June to October the southwest monsoon can cancel island tours for days at a time.",
    gettingThere:
      "Fly direct from Manila to El Nido's small Lio Airport (about 1 hour 20 minutes). Cheaper flights land in Puerto Princesa, which is 5 to 6 hours away by van.",
    localTip:
      "Tours A to D are set by the municipality, so every operator visits the same stops. What changes is boat size, crowding and lunch. Leaving at 8 a.m. instead of 9 puts you ahead of the convoy at Big Lagoon.",
    fees: [
      { label: "Eco-Tourism Development Fee (valid 10 days)", amount: "₱400" },
      { label: "Big Lagoon (Tour A)", amount: "₱200" },
      { label: "Small Lagoon (Tour D)", amount: "₱200" },
    ],
  },
  {
    slug: "coron",
    name: "Coron",
    area: "Busuanga, Calamian Islands",
    islandGroup: "Palawan",
    tagline: "Hidden lakes, sunken warships and the clearest water you'll float in.",
    intro: [
      "Coron feels like El Nido's wilder sibling. The limestone here is sharper and the lakes are hidden inside the island itself. Under the bay lies a fleet of Japanese supply ships sunk by a US Navy air raid on 24 September 1944, now some of the best wreck diving in the world.",
      "Coron Island is the ancestral domain of the Tagbanua people, who manage access to its lakes. Some places stay closed to visitors because they're sacred. The entrance fees you pay go to the community that has protected this water for generations.",
    ],
    photo: "coron",
    highlights: [
      {
        name: "Kayangan Lake",
        detail:
          "A short, steep climb of about 300 steps leads to the viewpoint on every Coron postcard. Then you head down the other side into a brackish lake so clear the drop-offs look like glass.",
      },
      {
        name: "Barracuda Lake",
        detail:
          "Snorkel or dive over underwater limestone spires. Below a few metres a thermocline makes the water suddenly, strangely warm.",
      },
      {
        name: "Twin Lagoon",
        detail:
          "Two lagoons joined by a gap in the rock. At low tide you swim through it, at high tide you climb a ladder over it.",
      },
      {
        name: "The WWII wrecks",
        detail:
          "Skeleton Wreck sits shallow enough for snorkellers. Divers can explore Okikawa Maru, Akitsushima and a dozen more.",
      },
      {
        name: "Mount Tapyas",
        detail:
          "Over 700 steps to a giant cross above town, worth it at sunset when the whole bay turns gold.",
      },
      {
        name: "Maquinit Hot Spring",
        detail:
          "A rare saltwater hot spring at the mangrove's edge. It's the best way to end a long day on the boat.",
      },
    ],
    bestTime:
      "November to May for calm seas. Wreck diving runs all year, but visibility and boat comfort are best from March to May.",
    gettingThere:
      "Fly from Manila or Cebu to Busuanga (Francisco B. Reyes Airport), then take a 30 to 40 minute van ride to Coron town. Daily fast ferries connect Coron and El Nido in 4 to 5 hours.",
    localTip:
      "Kayangan Lake jams up by 10 a.m. Ask your boat to run the classic loop backwards so you reach it first, or last.",
    fees: [
      { label: "Kayangan Lake", amount: "₱300" },
      { label: "Barracuda Lake", amount: "₱250" },
      { label: "Twin Lagoon", amount: "₱200" },
      { label: "Beaches and coral gardens (each)", amount: "₱150" },
    ],
  },
  {
    slug: "siargao",
    name: "Siargao",
    area: "Surigao del Norte",
    islandGroup: "Mindanao",
    tagline: "A surf town with palm-sea horizons and lagoons from a dream.",
    intro: [
      "Siargao is the island people plan to visit for a week and stay a month. It runs on surf reports and tide charts. Mornings are for the reef break at Cloud 9, afternoons for island hopping, and nights for the sound of someone's guitar outside a General Luna bar.",
      "Away from the surf strip, the interior is an ocean of coconut palms, mangrove forests, and lagoons the colour of bottle glass. Siargao is also a protected landscape and seascape, one of the largest mangrove reserves in Mindanao.",
    ],
    photo: "siargao",
    secondaryPhoto: "sugba-lagoon",
    highlights: [
      {
        name: "Cloud 9",
        detail:
          "The thick, hollow right-hander that put the Philippines on the surf map. Watch from the boardwalk tower, or take a lesson at the gentler breaks nearby.",
      },
      {
        name: "Sugba Lagoon",
        detail:
          "A boat ride through the Del Carmen mangroves opens onto an emerald lagoon. Jump off the diving board, paddle out on a SUP and float.",
      },
      {
        name: "Naked, Daku and Guyam islands",
        detail:
          "The classic island-hopping trio: a bare sandbar, a fishing village with grilled-fish lunches, and a postcard islet ringed by palms.",
      },
      {
        name: "Magpupungko Rock Pools",
        detail:
          "Natural tidal pools that only appear at low tide, with a flat rock to jump from. Check the tide chart before you ride out.",
      },
      {
        name: "The coconut road",
        detail:
          "The ride from General Luna to Pacifico cuts through endless palm forest, with a viewpoint that looks out over a green sea of coconuts.",
      },
    ],
    bestTime:
      "March to October brings the most sunshine. The big surf season is August to November, when the Siargao International Surfing Cup usually runs. December and January are the wettest months here.",
    gettingThere:
      "Fly direct to Sayak Airport from Manila, Cebu or Clark (about 1 to 2 hours), then a 45-minute drive to General Luna. You can also fly to Surigao City and take a ferry.",
    localTip:
      "Rent a scooter only if you've ridden one before. The roads are good but the night potholes aren't. Download the tide chart: it decides your Magpupungko day.",
    fees: [
      { label: "Island hopping and lagoon fees (per stop)", amount: "₱50 to ₱300" },
      { label: "Sugba Lagoon boat and entrance", amount: "Included on our tours" },
    ],
  },
  {
    slug: "bohol",
    name: "Bohol",
    area: "Central Visayas",
    islandGroup: "Visayas",
    tagline: "Chocolate Hills, the world's tiniest primates, and Panglao's powder-white coast.",
    intro: [
      "More than 1,200 perfectly rounded hills roll across Bohol's interior. Each is grass-covered and roughly the same height, and in the dry months the grass turns cocoa-brown, which is where the name comes from. Nobody's quite sure how they formed, and the legends involving feuding giants are more fun anyway.",
      "Bohol also shelters the Philippine tarsier, a palm-sized primate with eyes bigger than its brain. Off its southwest corner, Panglao Island has the white-sand beaches, dive sites and dawn dolphin trips that make a perfect second half to the trip.",
    ],
    photo: "bohol",
    secondaryPhoto: "panglao",
    highlights: [
      {
        name: "Chocolate Hills",
        detail:
          "Climb the 214 steps at the Carmen viewing complex for the classic panorama. Come early in the morning for soft light and no tour buses.",
      },
      {
        name: "Philippine tarsiers",
        detail:
          "We visit sanctuaries where the tarsiers live free in the forest and are never handled. They're nocturnal and stress easily, so whispers only and no flash.",
      },
      {
        name: "Loboc River cruise",
        detail:
          "A floating lunch of Boholano dishes, drifting past nipa palms with a stop for a local cultural performance on the riverbank.",
      },
      {
        name: "Balicasag and Pamilacan",
        detail:
          "Leave Panglao at dawn to spot spinner dolphins, then snorkel Balicasag's reef wall, where green sea turtles are almost guaranteed.",
      },
      {
        name: "Baclayon Church",
        detail:
          "One of the oldest stone churches in the country, built from coral stone said to be bound with egg whites, and carefully restored after the 2013 earthquake.",
      },
    ],
    bestTime:
      "December to May. The hills are greenest just after the rains (around December and January) and most 'chocolate' in the hot months, March to May.",
    gettingThere:
      "Fly direct from Manila to Bohol–Panglao International Airport, or fly to Cebu and take a fast craft to Tagbilaran (about 2 hours).",
    localTip:
      "The countryside loop takes a full day. Don't try to fit it around a morning island-hopping trip. Ask for calamay, Bohol's sticky coconut sweet packed in a coconut shell.",
    fees: [
      { label: "Chocolate Hills Complex", amount: "₱100" },
      { label: "Tarsier sanctuary", amount: "₱150" },
      { label: "Loboc River lunch cruise", amount: "₱850 to ₱1,000" },
    ],
  },
  {
    slug: "cebu",
    name: "Cebu",
    area: "Central Visayas",
    islandGroup: "Visayas",
    tagline: "Canyons to jump, sardines in the millions, and the island where it all began.",
    intro: [
      "In 1521 Ferdinand Magellan planted a cross on Cebu's shore, and the city around it has been the beating heart of the Visayas ever since. Today it's the country's second gateway, the home of Sinulog, and arguably the best place on earth to eat lechon.",
      "Drive three hours south and Cebu turns wild. Kawasan's turquoise canyon is made for jumping, scrambling and swimming. Off Moalboal's shore, a school of millions of sardines turns the water into a moving silver wall, a few kicks from the beach.",
    ],
    photo: "cebu",
    secondaryPhoto: "moalboal",
    highlights: [
      {
        name: "Kawasan canyoneering",
        detail:
          "Helmet on, life vest on, and you follow the river down through the canyon. Jump from ledges of 3 to 10 metres (or take the side path), swim through narrow gorges, and finish under Kawasan Falls.",
      },
      {
        name: "Moalboal sardine run",
        detail:
          "Walk into the water at Panagsama Beach and the sardine ball is right there, shifting shape around you. Sea turtles graze the reef nearby.",
      },
      {
        name: "Pescador Island",
        detail: "A short boat ride out of Moalboal to a coral-wrapped islet with a dramatic wall dive.",
      },
      {
        name: "Heritage Cebu City",
        detail:
          "Magellan's Cross, the Basilica del Santo Niño and Fort San Pedro, all within a short walk, then a lechon lunch. Cebuano lechon needs no sauce.",
      },
    ],
    bestTime:
      "December to May. For the Sinulog festival, come on the third Sunday of January and book rooms months ahead.",
    gettingThere:
      "Mactan–Cebu International Airport has direct flights from across Asia and domestic links to almost everywhere. Moalboal and Badian are about 3 hours by road from the city.",
    localTip:
      "Bring water shoes for canyoneering. The rocks are slippery and sandals don't last. Every jump is optional, and the guides will never pressure you.",
    fees: [
      { label: "Canyoneering (guide, helmet, vest)", amount: "Included on our tours" },
      { label: "Pescador Island marine sanctuary", amount: "₱100" },
    ],
  },
  {
    slug: "boracay",
    name: "Boracay",
    area: "Malay, Aklan",
    islandGroup: "Visayas",
    tagline: "Four kilometres of flour-soft sand and the country's most famous sunset.",
    intro: [
      "Boracay's White Beach is the reason people fall in love with Philippine beaches: four kilometres of sand so fine it squeaks, water that fades from clear to turquoise, and a sunset that gets a round of applause most evenings.",
      "The island closed for six months in 2018 for a deep environmental clean-up, and it came back with stricter rules: capped visitor numbers, a clear beach easement, and no smoking or drinking on the sand. It's calmer and cleaner for it.",
    ],
    photo: "boracay",
    highlights: [
      {
        name: "White Beach, Stations 1 to 3",
        detail:
          "Station 1 has the widest, finest sand. Station 2 is the lively middle, with D'Mall. Station 3 is quieter and cheaper. Walk the whole thing at sunset.",
      },
      {
        name: "Paraw sunset sail",
        detail:
          "A traditional double-outrigger sailboat skims the water just as the sun drops. It's the one Boracay cliché you should do.",
      },
      {
        name: "Puka Shell Beach",
        detail:
          "The wilder north end: coarser sand mixed with tiny shells and fewer people. Bring your own shade.",
      },
      {
        name: "Island hopping",
        detail: "Crystal Cove, Crocodile Island's reef, and lunch on a quiet cove away from the main strip.",
      },
      {
        name: "Bulabog kitesurfing",
        detail:
          "From November to April the east side catches the steady amihan wind and fills with kites. Lessons are available for complete beginners.",
      },
    ],
    bestTime:
      "November to May, when the amihan wind keeps White Beach calm. From June to October the habagat brings waves to the west side, and boats shift to the Tambisaan port.",
    gettingThere:
      "Fly to Caticlan (about 10 minutes from the jetty port) or Kalibo (about 1.5 to 2 hours by road), then take a 15-minute boat across.",
    localTip:
      "Caticlan flights cost more but save two hours of road. If you're only staying three nights, it's worth it. Fees are paid at the Caticlan jetty port, so keep pesos handy.",
    fees: [
      { label: "Environmental fee (foreign visitors)", amount: "₱300" },
      { label: "Environmental fee (Filipino visitors)", amount: "₱150" },
      { label: "Caticlan terminal fee", amount: "₱150" },
    ],
  },
  {
    slug: "cordillera",
    name: "Banaue, Batad and Sagada",
    area: "Ifugao and Mountain Province",
    islandGroup: "Luzon",
    tagline: "Two-thousand-year-old staircases carved into the mountains by hand.",
    intro: [
      "The Ifugao people sculpted these terraces out of mountainsides with stone tools and their own hands, and they've farmed them for generations since. UNESCO lists five clusters as the Rice Terraces of the Philippine Cordilleras. Standing above Batad's amphitheatre of green, it's hard to believe they weren't made by giants.",
      "Over the ridge, Sagada is cool pine forest, limestone caves, and the hanging coffins of Echo Valley, where the Igorot dead are still laid to rest high on the cliffs. You'll want a jacket, and a second slice of lemon pie.",
    ],
    photo: "cordillera",
    secondaryPhoto: "sagada",
    highlights: [
      {
        name: "Batad amphitheatre",
        detail:
          "No road reaches the village. Walk the last stretch in, sleep in a homestay facing the terraces, and trek down to Tappiya Falls.",
      },
      {
        name: "Banaue viewpoint",
        detail:
          "The view once printed on the back of the old twenty-peso bill, with Ifugao elders in traditional dress who'll pose for a small tip.",
      },
      {
        name: "Sagada's hanging coffins",
        detail:
          "Walk through Echo Valley with a local guide to see coffins pinned to the cliff face, a burial tradition that's still practised.",
      },
      {
        name: "Sumaguing Cave connection",
        detail:
          "Three to four hours of scrambling, wading and rappelling through Lumiang and Sumaguing caves, barefoot on smooth limestone and guided by lamplight.",
      },
      {
        name: "Kiltepan sea of clouds",
        detail:
          "Get up at 4:30 a.m. to watch the valley below fill with cloud as the sun comes up. It's best from November to February.",
      },
    ],
    bestTime:
      "March to May for green terraces and dry trails. June to July for golden harvest colours. November to February for cold mornings and the sea of clouds. Avoid the peak of typhoon season in August and September.",
    gettingThere:
      "Overnight buses run from Manila to Banaue (about 9 hours). Sagada is a further 2.5 to 3 hours by van. Our tours include private transfers from Manila.",
    localTip:
      "Register at the Sagada Tourist Information Center when you arrive, since guides are mandatory for caves and Echo Valley. Always ask before photographing elders or burial sites.",
    fees: [
      { label: "Sagada environmental fee", amount: "₱100" },
      { label: "Banaue environmental fee", amount: "₱50" },
      { label: "Licensed cave guide (per group)", amount: "₱800 to ₱1,600" },
    ],
  },
  {
    slug: "vigan",
    name: "Vigan",
    area: "Ilocos Sur",
    islandGroup: "Luzon",
    tagline: "A Spanish-colonial town that never stopped living in its old houses.",
    intro: [
      "Most colonial quarters in Asia were bombed, rebuilt or turned into museums. Vigan just kept going. Its bahay na bato houses, with stone ground floors and wooden upper storeys behind sliding capiz-shell windows, still line Calle Crisologo the way they did in the 1700s. That's why UNESCO listed it in 1999.",
      "Come hungry. Vigan is the home of the orange, crackly Vigan empanada stuffed with egg and garlicky longganisa, of bagnet crisped twice in its own fat, and of burnay jars still thrown on kick-wheels in the pottery district.",
    ],
    photo: "vigan",
    highlights: [
      {
        name: "Calle Crisologo",
        detail:
          "The cobblestone heart of the old town, closed to cars, with only kalesa horse carts allowed. Come back after 9 p.m. when the lamps glow and the day-trippers are gone.",
      },
      {
        name: "Pagburnayan pottery",
        detail:
          "Watch potters shape burnay jars the traditional way, and try the wheel yourself.",
      },
      {
        name: "Plaza Salcedo fountain show",
        detail: "A nightly dancing-fountain show set to music in front of the cathedral. It's free and the whole town turns up.",
      },
      {
        name: "Bantay Bell Tower",
        detail:
          "A brick watchtower on a hill just outside town, once used to spot pirates and now used to spot sunsets.",
      },
      {
        name: "Paoay Church",
        detail:
          "Up the road in Ilocos Norte, the massive buttressed 'earthquake baroque' church that's part of the UNESCO Baroque Churches of the Philippines listing.",
      },
    ],
    bestTime:
      "November to April for dry, sunny days. Late January brings the Longganisa Festival, and the Raniag Twilight Festival lights up the old town in the cooler months.",
    gettingThere:
      "Fly from Manila to Laoag (about 1 hour), then drive about 1.5 hours south. Overnight buses from Manila take 8 to 10 hours.",
    localTip:
      "Eat empanada at the plaza stalls, not in the restaurants. Watching it fried to order is half the fun.",
    fees: [
      { label: "Kalesa tour (per carriage, hourly)", amount: "about ₱300" },
      { label: "Museums and heritage houses (each)", amount: "₱30 to ₱100" },
    ],
  },
  {
    slug: "siquijor",
    name: "Siquijor",
    area: "Central Visayas",
    islandGroup: "Visayas",
    tagline: "The island of folk healers, with waterfalls the colour of jade.",
    intro: [
      "For generations, Filipinos have whispered about Siquijor: an island of mananambal folk healers, love potions and things that go bump in the night. Visit and you'll find the gentlest, friendliest island in the Visayas, small enough to circle in a day on a 72-kilometre coastal road.",
      "The healers are real, and so are the potions, brewed each Holy Week from herbs gathered on the slopes. So are the turquoise pools of Cambugahay Falls, the cliff jumps at Salagdoong, and a centuries-old balete tree with a spring at its roots where tiny fish nibble your feet.",
    ],
    photo: "siquijor",
    highlights: [
      {
        name: "Cambugahay Falls",
        detail:
          "Three tiers of milky-turquoise pools in the jungle near Lazi. Swing from the rope, then float in the pool below.",
      },
      {
        name: "Century-old balete tree",
        detail:
          "A giant strangler fig said to be around 400 years old, with a natural spring at its roots. Dip your feet in for a free fish spa.",
      },
      {
        name: "Lazi Church and Convent",
        detail:
          "A coral-stone church and one of the largest old convents in Asia, built in the late 1800s and floored with hardwood.",
      },
      {
        name: "Salagdoong Beach",
        detail: "Cliff-jumping platforms over clear water, with a shady forest of molave trees behind.",
      },
      {
        name: "Paliton Beach sunset",
        detail: "A small white-sand beach on the west coast where the sun drops into the sea between the palms.",
      },
    ],
    bestTime:
      "December to May. For the island's lore, Holy Week brings the Healing Festival, when healers prepare potions in the hills of San Antonio.",
    gettingThere:
      "Fly to Dumaguete from Manila or Cebu, then take a 1 to 1.5 hour ferry to Siquijor port.",
    localTip:
      "Visiting a healer? Go with a guide who knows them, bring a small donation rather than haggling, and treat it as the living tradition it is, not a show.",
    fees: [
      { label: "Cambugahay Falls entrance", amount: "₱50" },
      { label: "Salagdoong Beach entrance", amount: "₱25" },
      { label: "Island environmental fee", amount: "₱50" },
    ],
  },
  {
    slug: "batanes",
    name: "Batanes",
    area: "Northernmost Philippines",
    islandGroup: "Luzon",
    tagline: "Rolling green hills at the edge of the country, where doors stay unlocked.",
    intro: [
      "Batanes doesn't look like the Philippines you've seen in photos. It's the country's northernmost province, closer to Taiwan than to Manila: treeless green hills that run straight into the sea, cows grazing on the clifftops, and lighthouses facing the Pacific.",
      "The Ivatan people built their houses from limestone and coral with metre-thick walls and cogon-grass roofs to survive the typhoons that roll through every year. Life here is slow, crime is almost unheard of, and the coffee shop on Ivana has no staff. You pay on the honour system.",
    ],
    photo: "batanes",
    secondaryPhoto: "sabtang",
    highlights: [
      {
        name: "Marlboro Country (Racuh a Payaman)",
        detail:
          "Communal pastureland on rolling hills high above the sea, the image most people picture when they hear 'Batanes'.",
      },
      {
        name: "Sabtang and Chavayan",
        detail:
          "Cross by faluwa boat to see the best-preserved stone-house village in the province, where women still wear the vakul, a headdress woven from voyavoy palm.",
      },
      {
        name: "Basco Lighthouse",
        detail: "A stone lighthouse on Naidi Hills, the classic spot to watch sunset over the harbour.",
      },
      {
        name: "Honesty Coffee Shop",
        detail:
          "No cashier and no staff. You pick up what you need, write it in the logbook and leave the money in the box.",
      },
      {
        name: "Vayang Rolling Hills and Valugan Boulder Beach",
        detail: "Wind-swept ridges on one side, and on the other a shore of smooth volcanic boulders from Mount Iraya.",
      },
    ],
    bestTime:
      "March to May is the only reliably calm window. After that, typhoons and rough seas can ground flights and cancel the Sabtang crossing.",
    gettingThere:
      "Fly from Manila to Basco (about 1.5 hours). Flights are limited and weather-dependent. Sabtang is a 30 to 45 minute faluwa crossing from Ivana port.",
    localTip:
      "Always build in a buffer day. Flights out of Basco cancel in bad weather, and you don't want to miss your connection home.",
    fees: [
      { label: "Batanes environmental fee", amount: "₱300" },
      { label: "Sabtang Island fee", amount: "₱200" },
    ],
  },
];

export function getDestinationBySlug(slug: string): Destination | undefined {
  return destinations.find((destination) => destination.slug === slug);
}

export default destinations;
