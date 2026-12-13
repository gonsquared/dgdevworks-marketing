import type { GuideSection } from "./types";

/**
 * Practical travel information for /travel-guide. Entry rules reflect the
 * Bureau of Immigration and etravel.gov.ph guidance as of 2026 — always
 * worded as "check before you fly" because they change.
 */
export const guideSections: GuideSection[] = [
  {
    id: "entry",
    title: "Before you fly",
    points: [
      "Citizens of over 150 countries, including the US, UK, EU members, Canada and Australia, can enter visa-free for 30 days. Check your nationality with the nearest Philippine embassy before booking.",
      "Your passport must be valid for at least six months beyond your stay, and airlines may ask for proof of an onward or return ticket.",
      "Register on eTravel (etravel.gov.ph) within 72 hours before arrival and keep the QR code on your phone. It's free, so never pay a website to do it for you. Filipino travellers register too.",
      "Want to stay longer? Visa-free stays can be extended at Bureau of Immigration offices, including in El Nido, Cebu and Siargao.",
    ],
  },
  {
    id: "money",
    title: "Money",
    points: [
      "Everything runs in Philippine pesos (₱). Cards work in cities and resorts, but island fees, boat crews, tricycles and carinderias want cash.",
      "ATMs can be scarce or run dry on small islands (Siquijor, Batanes, parts of Siargao), so withdraw in the city first.",
      "Keep a stash of ₱20, ₱50 and ₱100 bills for environmental fees and small purchases, because change is often short.",
      "GCash and Maya, the local e-wallets, are everywhere. Tourists can sign up with a foreign number on some versions, but don't rely on it.",
    ],
  },
  {
    id: "getting-around",
    title: "Getting around",
    points: [
      "With 7,641 islands, domestic flights are the backbone. Philippine Airlines, Cebu Pacific and AirAsia connect Manila and Cebu to almost everywhere.",
      "Fast craft and RoRo ferries link the Visayas. Schedules shift with the weather, so leave a buffer before international flights.",
      "On the ground: tricycles for short hops, vans and buses between towns, and Grab in Manila, Cebu and Davao.",
      "Typhoon season (roughly July to October) can cancel boats and flights at short notice. Our itineraries keep a buffer day where it matters.",
    ],
  },
  {
    id: "connected",
    title: "Staying connected",
    points: [
      "Buy a Globe or Smart SIM or eSIM at the airport. SIM registration is required by law, so bring your passport.",
      "Coverage is good in towns and patchy on remote islands, so download offline maps before island hopping.",
    ],
  },
  {
    id: "respect",
    title: "Travelling with respect",
    points: [
      "A little Filipino goes a long way. 'Salamat' (thank you) and 'po', added to show respect when speaking to elders, will earn you smiles everywhere.",
      "Dress modestly in churches and remove shoes when entering homes. Always ask before photographing people, especially at sacred sites like Sagada's hanging coffins.",
      "Don't feed or touch wildlife, whether whale sharks, turtles or tarsiers. Choose operators who don't either.",
      "Use reef-safe sunscreen, bring a refillable bottle, and carry your rubbish back from the islands. El Nido and Boracay both restrict single-use plastics.",
    ],
  },
  {
    id: "safety",
    title: "Health and safety",
    points: [
      "Travel insurance that covers adventure activities and weather delays is a condition of booking with us.",
      "Drink bottled or filtered water. Most hotels and many cafés offer refills.",
      "Check your government's travel advisory before you go, as some areas of Mindanao carry warnings. All our destinations are in areas open to tourism.",
      "Sun and heat are the most common problems. Drink water, wear a rash guard while snorkelling, and take the midday heat slowly.",
    ],
  },
];

export default guideSections;
