import type { Tour } from "./types";

/**
 * Nine sample tours. Source of truth for /tours, /tours/[slug], the home
 * page tour list, destination pages' "Tours that go here", and TouristTrip
 * JSON-LD.
 *
 * SAMPLE PRICING — per person, twin sharing, land arrangements only
 * (flights excluded). Benchmarked against 2026 operator listings for the
 * same day tours; not live rates.
 */
export const tours: Tour[] = [
  {
    slug: "palawan-island-trail",
    title: "The Palawan Island Trail",
    tagline: "El Nido to Coron by sea, with every lagoon in between.",
    summary:
      "Seven days through the two most beautiful bays in the country. You'll kayak into El Nido's lagoons before the convoy arrives, take the open-water crossing to Coron, and float in lakes hidden inside a limestone island.",
    destinationSlugs: ["el-nido", "coron"],
    days: 7,
    nights: 6,
    priceFromPhp: 42900,
    pace: "Moderate",
    groupSize: "Up to 12 travellers",
    startsIn: "El Nido",
    endsIn: "Coron (Busuanga Airport)",
    bestMonths: "November to May",
    photo: "el-nido",
    itinerary: [
      {
        title: "Arrive in El Nido",
        body: "Airport pickup and check-in, then a slow first evening at Las Cabañas Beach with the islands lined up against the sunset. Welcome dinner in town.",
      },
      {
        title: "Tour A: the lagoons",
        body: "An early start gets us to Big Lagoon ahead of the boats. Kayak in, then Secret Lagoon, Shimizu Island's snorkelling and a grilled-seafood lunch on 7 Commandos Beach.",
      },
      {
        title: "Tour C on a private boat",
        body: "Our own bangka for the day: Hidden Beach, Secret Beach, the cliff-top Matinloc Shrine and Helicopter Island, at our own pace with no fixed convoy.",
      },
      {
        title: "Nacpan Beach day",
        body: "A free morning, then four kilometres of near-empty sand up north. Climb the headland for the twin-beach view, and stay for a beach-shack dinner.",
      },
      {
        title: "Cross to Coron",
        body: "A fast ferry through the Linapacan islands (about 4 to 5 hours). In the evening, soak at Maquinit's saltwater hot spring under the stars.",
      },
      {
        title: "Coron's hidden lakes",
        body: "Kayangan Lake before the crowds, Barracuda Lake's warm thermocline, a swim through Twin Lagoon, and a snorkel over the Skeleton Wreck.",
      },
      {
        title: "Mount Tapyas and farewell",
        body: "An optional sunrise climb up Mount Tapyas for one last look over the bay, then a transfer to Busuanga Airport.",
      },
    ],
    includes: [
      "6 nights in handpicked boutique hotels, twin sharing",
      "Daily breakfast, 4 lunches on the boat or beach, welcome dinner",
      "Island tours A and C (Tour C on a private boat) and the Coron Ultimate tour",
      "El Nido–Coron fast ferry",
      "All eco-fees, lagoon fees and Tagbanua entrance fees",
      "Airport and port transfers, kayaks and snorkel gear",
      "A local guide on every tour day",
    ],
    excludes: [
      "Flights to El Nido and from Busuanga",
      "Travel insurance (required)",
      "Dinners not listed, drinks and tips",
    ],
  },
  {
    slug: "siargao-salt-and-swell",
    title: "Siargao: Salt and Swell",
    tagline: "Surf, lagoons and the slow island rhythm everyone talks about.",
    summary:
      "Five days on the island that ruined everyone for city life. You'll learn to surf, island-hop the classic trio, glide through mangroves to Sugba Lagoon, and time the tides for Magpupungko's rock pools.",
    destinationSlugs: ["siargao"],
    days: 5,
    nights: 4,
    priceFromPhp: 24500,
    pace: "Moderate",
    groupSize: "Up to 10 travellers",
    startsIn: "Sayak Airport, Siargao",
    endsIn: "Sayak Airport, Siargao",
    bestMonths: "March to October",
    photo: "sugba-lagoon",
    itinerary: [
      {
        title: "Island time starts now",
        body: "Pickup at Sayak Airport and the drive through the palms to General Luna. Watch sunset from the Cloud 9 boardwalk tower.",
      },
      {
        title: "Island hopping",
        body: "Naked Island's bare sandbar, a grilled-fish lunch on Daku Island, then a lazy afternoon on Guyam's palm-ringed beach.",
      },
      {
        title: "Sugba Lagoon",
        body: "Boat through the Del Carmen mangroves to the lagoon. Jump off the diving board, paddle a SUP, and lunch on a floating cottage.",
      },
      {
        title: "Surf lesson and land tour",
        body: "A morning surf lesson with a local instructor, then the coconut road, Maasin River's leaning palm, and Magpupungko rock pools at low tide.",
      },
      {
        title: "One last swim",
        body: "Free morning for a final surf or a smoothie bowl, then the airport transfer.",
      },
    ],
    includes: [
      "4 nights in a General Luna boutique resort, twin sharing",
      "Daily breakfast and 3 lunches",
      "Island hopping, Sugba Lagoon and land tours with entrance fees",
      "2-hour surf lesson with board rental",
      "Airport transfers and a local guide on tour days",
    ],
    excludes: ["Flights to and from Siargao", "Travel insurance", "Dinners, drinks and tips"],
  },
  {
    slug: "bohol-hills-and-tarsiers",
    title: "Bohol: Hills, Tarsiers and Turtles",
    tagline: "The countryside classics, then dolphins at dawn off Panglao.",
    summary:
      "Four easy days that pair Bohol's strange, beautiful interior with Panglao's white-sand coast. It's the trip we recommend for families and first-timers.",
    destinationSlugs: ["bohol"],
    days: 4,
    nights: 3,
    priceFromPhp: 18900,
    pace: "Easy",
    groupSize: "Up to 12 travellers, or private",
    startsIn: "Panglao Airport or Tagbilaran Port",
    endsIn: "Panglao Airport or Tagbilaran Port",
    bestMonths: "December to May",
    photo: "bohol",
    itinerary: [
      {
        title: "Welcome to Panglao",
        body: "Pickup, check-in on the coast and sunset on Alona Beach, with the bangkas pulled up on the sand.",
      },
      {
        title: "The countryside loop",
        body: "Tarsiers at a forest sanctuary (whispers only), a Loboc River lunch cruise, the man-made mahogany forest, Baclayon Church, and the Chocolate Hills as the light softens.",
      },
      {
        title: "Dolphins, turtles and a sandbar",
        body: "Head out at 6 a.m. to look for spinner dolphins off Pamilacan, snorkel with sea turtles at Balicasag, then stop at the Virgin Island sandbar on the way home.",
      },
      {
        title: "Slow morning, then home",
        body: "Free time for a swim or a calamay shopping run before your transfer.",
      },
    ],
    includes: [
      "3 nights beachfront in Panglao, twin sharing",
      "Daily breakfast, Loboc River lunch cruise, island-hopping lunch",
      "Private air-conditioned van for the countryside tour",
      "Island-hopping boat, snorkel gear and all entrance fees",
      "Airport or port transfers",
    ],
    excludes: ["Flights or ferry to Bohol", "Travel insurance", "Dinners, drinks and tips"],
  },
  {
    slug: "cebu-canyons-and-sardines",
    title: "Cebu: Canyons and Sardines",
    tagline: "Heritage, lechon, and the wild south coast.",
    summary:
      "Start where Philippine history begins, then head south for the adrenaline: jumping and swimming down Kawasan canyon, and snorkelling inside a moving wall of millions of sardines.",
    destinationSlugs: ["cebu"],
    days: 4,
    nights: 3,
    priceFromPhp: 21500,
    pace: "Active",
    groupSize: "Up to 10 travellers",
    startsIn: "Mactan–Cebu International Airport",
    endsIn: "Mactan–Cebu International Airport",
    bestMonths: "December to May",
    photo: "cebu",
    itinerary: [
      {
        title: "Old Cebu",
        body: "Magellan's Cross, the Basilica del Santo Niño and Fort San Pedro on foot, then a proper lechon dinner.",
      },
      {
        title: "South to Moalboal",
        body: "A three-hour drive down the coast. In the afternoon, swim straight off Panagsama Beach into the sardine run and look for turtles on the reef.",
      },
      {
        title: "Kawasan canyoneering",
        body: "Helmet and vest on for a half-day descent of the Kawasan river canyon: jumps, rope swings and swims, ending under Kawasan Falls.",
      },
      {
        title: "Back to the city",
        body: "Pescador Island snorkel if the sea allows, then the drive back to the airport.",
      },
    ],
    includes: [
      "1 night in Cebu City and 2 nights in Moalboal, twin sharing",
      "Daily breakfast, lechon dinner and canyoneering lunch",
      "Canyoneering with certified guides, helmet and life vest",
      "Snorkel gear, Pescador boat and sanctuary fees",
      "Private van transfers throughout",
    ],
    excludes: ["Flights to and from Cebu", "Travel insurance", "Water shoes (bring or buy locally)", "Drinks and tips"],
    note:
      "We don't include the Oslob whale-shark encounter. The sharks there are hand-fed to keep them close to shore, which changes their migration and feeding. If whale sharks are on your list, we'll plan a wild encounter in Donsol, Sorsogon, or in Southern Leyte during their season instead.",
  },
  {
    slug: "cordillera-terraces-trek",
    title: "Cordillera: The Terraces Trek",
    tagline: "Rice terraces, cliff-side coffins and a sea of clouds.",
    summary:
      "Six days in the cool mountains of northern Luzon. You'll sleep in a homestay facing Batad's amphitheatre of terraces, walk Sagada's Echo Valley, squeeze through a cave system, and wake before dawn for the sea of clouds.",
    destinationSlugs: ["cordillera"],
    days: 6,
    nights: 5,
    priceFromPhp: 27800,
    pace: "Active",
    groupSize: "Up to 8 travellers",
    startsIn: "Manila",
    endsIn: "Manila",
    bestMonths: "November to May",
    photo: "cordillera",
    itinerary: [
      {
        title: "Into the mountains",
        body: "A morning pickup in Manila and a private van north through Nueva Vizcaya. Arrive in Banaue by evening for a hearty mountain dinner.",
      },
      {
        title: "Banaue and the trail to Batad",
        body: "The Banaue viewpoint at first light, then drive to the saddle and hike the last stretch into Batad. Spend the night in a homestay facing the terraces.",
      },
      {
        title: "Batad and Tappiya Falls",
        body: "Walk the terrace walls with an Ifugao guide down to Tappiya Falls for a cold swim, then climb back up and drive to Sagada.",
      },
      {
        title: "Echo Valley and the hanging coffins",
        body: "Guided walk through Echo Valley to the hanging coffins, an afternoon in Sagada's weaving and pottery workshops, and lemon pie, obviously.",
      },
      {
        title: "Sea of clouds and the cave connection",
        body: "A 4:30 a.m. start for sunrise at Kiltepan, breakfast, then the Lumiang–Sumaguing cave connection with licensed guides.",
      },
      {
        title: "Back to Manila",
        body: "A slow breakfast with Sagada coffee and the long, scenic drive back to Manila.",
      },
    ],
    includes: [
      "5 nights in mountain lodges and a Batad homestay, twin sharing",
      "Daily breakfast and 4 lunches",
      "Private van with driver from Manila and back",
      "Licensed local guides in Batad and Sagada",
      "All environmental, cave and site fees",
    ],
    excludes: ["Travel insurance", "Dinners, drinks and tips", "Porter for the Batad trail (optional, about ₱500)"],
  },
  {
    slug: "boracay-sunset-sail",
    title: "Boracay: The Sunset Sail",
    tagline: "White Beach the easy way, plus the coves most visitors miss.",
    summary:
      "A four-day beach break done well: Caticlan transfers handled, rooms on the quieter end of White Beach, a private island-hopping day, and a paraw sail timed to the sunset.",
    destinationSlugs: ["boracay"],
    days: 4,
    nights: 3,
    priceFromPhp: 19900,
    pace: "Easy",
    groupSize: "Private, or up to 12 travellers",
    startsIn: "Caticlan Airport",
    endsIn: "Caticlan Airport",
    bestMonths: "November to May",
    photo: "boracay",
    itinerary: [
      {
        title: "Over to the island",
        body: "Meet at Caticlan, with fees and boat handled, and check in near Station 1. Your first sunset is on the sand.",
      },
      {
        title: "Private island hopping",
        body: "Crystal Cove, snorkelling off Crocodile Island, Puka Shell Beach and a seafood lunch on a quiet cove.",
      },
      {
        title: "Free day and paraw sail",
        body: "A day to yourself (we can book a kitesurf lesson or a massage), then a traditional paraw sail out into the sunset.",
      },
      {
        title: "One last swim",
        body: "Morning swim and checkout, then the boat back to Caticlan.",
      },
    ],
    includes: [
      "3 nights near Station 1, twin sharing",
      "Daily breakfast and island-hopping lunch",
      "Private island-hopping boat and snorkel gear",
      "Paraw sunset sail",
      "Environmental and terminal fees, and boat and van transfers",
    ],
    excludes: ["Flights to and from Caticlan", "Travel insurance", "Dinners, drinks and tips"],
  },
  {
    slug: "siquijor-folk-and-falls",
    title: "Siquijor: Folk and Falls",
    tagline: "Waterfalls, a 400-year-old tree and the island of healers.",
    summary:
      "Three days on the Visayas' most mysterious island. You'll loop the coast, swim at Cambugahay Falls, and, if you want to, meet a traditional healer with a guide who knows the family.",
    destinationSlugs: ["siquijor"],
    days: 3,
    nights: 2,
    priceFromPhp: 13500,
    pace: "Easy",
    groupSize: "Up to 8 travellers, or private",
    startsIn: "Dumaguete",
    endsIn: "Dumaguete",
    bestMonths: "December to May",
    photo: "siquijor",
    itinerary: [
      {
        title: "Across from Dumaguete",
        body: "A walk along Dumaguete's Rizal Boulevard, then the ferry to Siquijor. Sunset at Paliton Beach.",
      },
      {
        title: "Around the island",
        body: "The century-old balete tree and its fish spa, Lazi Church and Convent, a swim at Cambugahay Falls, and cliff jumps at Salagdoong.",
      },
      {
        title: "Meet a healer, then home",
        body: "An optional, respectful visit to a mananambal in the San Antonio hills, then the ferry back to Dumaguete.",
      },
    ],
    includes: [
      "2 nights at a beachfront resort, twin sharing",
      "Daily breakfast and 1 lunch",
      "Round-trip ferry tickets and port transfers",
      "Private island loop with driver-guide and entrance fees",
    ],
    excludes: ["Travel to Dumaguete", "Donation for the healer visit", "Travel insurance", "Drinks and tips"],
  },
  {
    slug: "batanes-edge-of-the-north",
    title: "Batanes: The Edge of the North",
    tagline: "Rolling hills, stone villages and Pacific lighthouses.",
    summary:
      "Four days at the country's northern tip, with a buffer built in because the weather here makes the rules. You'll cover North and South Batan by van and cross to Sabtang's stone villages by faluwa.",
    destinationSlugs: ["batanes"],
    days: 4,
    nights: 3,
    priceFromPhp: 32500,
    pace: "Moderate",
    groupSize: "Up to 10 travellers",
    startsIn: "Basco Airport",
    endsIn: "Basco Airport",
    bestMonths: "March to May",
    photo: "batanes",
    itinerary: [
      {
        title: "North Batan",
        body: "Arrive in Basco and see Vayang Rolling Hills and Valugan Boulder Beach, then sunset at Basco Lighthouse on Naidi Hills.",
      },
      {
        title: "South Batan",
        body: "Marlboro Country's pastures, Mahatao Church, Alapad Rock Formation, and coffee on the honour system at the Honesty Coffee Shop.",
      },
      {
        title: "Sabtang Island",
        body: "A faluwa crossing from Ivana, the stone houses of Chavayan, Morong Beach's natural arch, and a turmeric-rice lunch.",
      },
      {
        title: "Buffer morning and departure",
        body: "Kept free for any weather delays, otherwise a slow morning in Basco before your flight.",
      },
    ],
    includes: [
      "3 nights in an Ivatan-run inn, twin sharing",
      "Daily breakfast and 3 lunches",
      "North and South Batan tours by private van",
      "Sabtang faluwa crossing and island tour",
      "Environmental and Sabtang fees, and airport transfers",
    ],
    excludes: [
      "Flights to and from Basco (limited seats, so book early)",
      "Travel insurance, including weather-delay cover",
      "Dinners, drinks and tips",
    ],
  },
  {
    slug: "ilocos-heritage-road",
    title: "Ilocos: The Heritage Road",
    tagline: "Baroque churches, sand dunes and Vigan after dark.",
    summary:
      "Three days down the Ilocos coast. You'll see an earthquake-baroque church on the UNESCO list, ride a 4x4 over the Paoay dunes, and spend a night in the colonial lanes of Vigan.",
    destinationSlugs: ["vigan"],
    days: 3,
    nights: 2,
    priceFromPhp: 15900,
    pace: "Easy",
    groupSize: "Up to 12 travellers, or private",
    startsIn: "Laoag Airport",
    endsIn: "Laoag Airport",
    bestMonths: "November to April",
    photo: "vigan",
    itinerary: [
      {
        title: "Laoag and Paoay",
        body: "Paoay Church's giant buttresses, then a 4x4 ride and sandboarding over the Paoay dunes, and a bagnet dinner.",
      },
      {
        title: "A day in Vigan",
        body: "A kalesa ride through the Mestizo district, the burnay potters, Calle Crisologo, empanada at the plaza, and the fountain show after dark.",
      },
      {
        title: "Bantay and back",
        body: "Morning at the Bantay Bell Tower, then the drive back north to Laoag.",
      },
    ],
    includes: [
      "1 night in Laoag and 1 night in a Vigan heritage hotel, twin sharing",
      "Daily breakfast and 2 lunches",
      "Private van, kalesa ride, 4x4 dune ride and sandboarding",
      "Site and museum entrance fees",
    ],
    excludes: ["Flights to and from Laoag", "Travel insurance", "Dinners not listed, drinks and tips"],
  },
];

export function getTourBySlug(slug: string): Tour | undefined {
  return tours.find((tour) => tour.slug === slug);
}

export function getToursForDestination(slug: string): Tour[] {
  return tours.filter((tour) => tour.destinationSlugs.includes(slug as Tour["destinationSlugs"][number]));
}

export function formatPeso(amount: number): string {
  return `₱${amount.toLocaleString("en-PH")}`;
}

export default tours;
