import type { License, Photo, PhotoKey } from "./types";

/**
 * Canonical deed for every license used below. /credits links each credit's
 * license here, which the CC licenses require; extend the `License` type and
 * this map together before using a photo under a new license.
 */
export const licenseUrls: Record<License, string> = {
  "CC BY 2.0": "https://creativecommons.org/licenses/by/2.0/",
  "CC BY 4.0": "https://creativecommons.org/licenses/by/4.0/",
  "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/",
};

/**
 * Destination photography, all sourced from Wikimedia Commons under CC BY or
 * CC BY-SA licenses and resized to 1600px. Attribution is rendered on
 * /credits — keep credit fields intact when swapping a photo, and log the
 * license check in docs/image-licenses.md.
 */
export const photos: Record<PhotoKey, Photo> = {
  "hero": {
    src: "/images/hero.jpg",
    alt: "Sheer limestone islands rising from turquoise water in Bacuit Bay, El Nido",
    width: 1600,
    height: 1067,
    credit: {
      title: "Limestone islands in Bacuit Bay, El Nido, Palawan, Philippines",
      author: "Vyacheslav Argenberg",
      license: "CC BY 4.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Limestone_islands_in_Bacuit_Bay,_El_Nido,_Palawan,_Philippines.jpg",
    },
  },
  "el-nido": {
    src: "/images/el-nido.jpg",
    alt: "A boat crossing a clear green lagoon between limestone cliffs in El Nido",
    width: 1600,
    height: 1067,
    credit: {
      title: "Tropical lagoon in Bacuit Bay, El Nido, Palawan, Philippines",
      author: "Vyacheslav Argenberg",
      license: "CC BY 4.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Tropical_lagoon_in_Bacuit_Bay,_El_Nido,_Palawan,_Philippines.jpg",
    },
  },
  "coron": {
    src: "/images/coron.jpg",
    alt: "Kayangan Lake viewpoint: limestone peaks and moored boats in a narrow cove on Coron Island",
    width: 1600,
    height: 1200,
    credit: {
      title: "Kayangan Lake, Coron Island",
      author: "Lyndon Aguila",
      license: "CC BY-SA 4.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Kayangan_Lake,_Coron_Island.jpg",
    },
  },
  "siargao": {
    src: "/images/siargao.jpg",
    alt: "A rider resting a scooter at the coconut-palm viewpoint in Siargao",
    width: 1600,
    height: 1067,
    credit: {
      title: "Coconut Trees View Deck in Siargao",
      author: "Michael Angelo Luna",
      license: "CC BY-SA 4.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Coconut_Trees_View_Deck_in_Siargao.jpg",
    },
  },
  "sugba-lagoon": {
    src: "/images/sugba-lagoon.jpg",
    alt: "Swimmers and paddleboarders on the emerald water of Sugba Lagoon, Siargao",
    width: 1600,
    height: 1067,
    credit: {
      title: "SUGBA LAGOON (MAY 2019)",
      author: "Lucky Ambago Purok Otso",
      license: "CC BY-SA 4.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:SUGBA_LAGOON_(MAY_2019).jpg",
    },
  },
  "bohol": {
    src: "/images/bohol.jpg",
    alt: "Dozens of grass-covered Chocolate Hills rolling to the horizon in Bohol",
    width: 1600,
    height: 1067,
    credit: {
      title: "Bohol Hills, Chocolate Hills 4, Philippines",
      author: "Vyacheslav Argenberg",
      license: "CC BY 4.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Bohol_Hills,_Chocolate_Hills_4,_Philippines.jpg",
    },
  },
  "panglao": {
    src: "/images/panglao.jpg",
    alt: "Sunset over outrigger bangka boats on a Panglao beach",
    width: 1600,
    height: 1200,
    credit: {
      title: "Panglao Island Beach Sunset",
      author: "A.C.T. Alejandre",
      license: "CC BY-SA 4.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Panglao_Island_Beach_Sunset.jpg",
    },
  },
  "cebu": {
    src: "/images/cebu.jpg",
    alt: "Turquoise pool and bamboo raft beneath Kawasan Falls in Badian, Cebu",
    width: 1600,
    height: 1067,
    credit: {
      title: "Badian Kawasan Falls Cebu",
      author: "Shemlongakit",
      license: "CC BY-SA 4.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Badian_Kawasan_Falls_Cebu.jpg",
    },
  },
  "moalboal": {
    src: "/images/moalboal.jpg",
    alt: "A swirling school of sardines underwater off Moalboal, Cebu",
    width: 1600,
    height: 903,
    credit: {
      title: "Sardine run over seafloor in Moalboal 04",
      author: "Iampjanz",
      license: "CC BY-SA 4.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Sardine_run_over_seafloor_in_Moalboal_04.jpg",
    },
  },
  "boracay": {
    src: "/images/boracay.jpg",
    alt: "A thatched beach umbrella on the white sand and turquoise water of Boracay",
    width: 1600,
    height: 1067,
    credit: {
      title: "Boracay White Beach in day (985286231)",
      author: "Angelo Juan Ramos from Makati City, Philippines",
      license: "CC BY 2.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Boracay_White_Beach_in_day_(985286231).jpg",
    },
  },
  "cordillera": {
    src: "/images/cordillera.jpg",
    alt: "Green rice terraces climbing the mountainside around Batad village, Ifugao",
    width: 1600,
    height: 1067,
    credit: {
      title: "Ifugao Batad Rice Terraces",
      author: "Joemill Veloso Flordelis",
      license: "CC BY-SA 4.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Ifugao_Batad_Rice_Terraces.jpg",
    },
  },
  "sagada": {
    src: "/images/sagada.jpg",
    alt: "Flooded rice terraces in the valley below the mountains of Sagada",
    width: 1600,
    height: 1049,
    credit: {
      title: "Sagada Rice Terraces 2",
      author: "Philip Nalangan",
      license: "CC BY-SA 4.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Sagada_Rice_Terraces_2.jpg",
    },
  },
  "vigan": {
    src: "/images/vigan.jpg",
    alt: "A horse-drawn kalesa on the cobblestones of Calle Crisologo, Vigan",
    width: 1600,
    height: 1200,
    credit: {
      title: "Vigan heritage village Calle Crisologo-Gen Luna calesa (Vigan, Ilocos Sur; 11-14-2022)",
      author: "Patrickroque01",
      license: "CC BY-SA 4.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Vigan_heritage_village_Calle_Crisologo-Gen_Luna_calesa_(Vigan,_Ilocos_Sur;_11-14-2022).jpg",
    },
  },
  "siquijor": {
    src: "/images/siquijor.jpg",
    alt: "Swimmers in the tiered turquoise pools of Cambugahay Falls, Siquijor",
    width: 1600,
    height: 1065,
    credit: {
      title: "Cambugahay Falls DSC00147 (34018408676)",
      author: "Harry Fozzard from Dumaguete City, Philippines",
      license: "CC BY 2.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Cambugahay_Falls_DSC00147_(34018408676).jpg",
    },
  },
  "batanes": {
    src: "/images/batanes.jpg",
    alt: "Cows grazing on rolling green hills above the sea in Batanes",
    width: 1600,
    height: 1200,
    credit: {
      title: "Batanes Protected Landscapes and Seascapes Rolling Hills with Cows",
      author: "Cid Jacobo",
      license: "CC BY-SA 4.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Batanes_Protected_Landscapes_and_Seascapes_Rolling_Hills_with_Cows.jpg",
    },
  },
  "sabtang": {
    src: "/images/sabtang.jpg",
    alt: "A rocky cove and green cliffs near Chavayan village, Sabtang Island, Batanes",
    width: 1600,
    height: 1067,
    credit: {
      title: "Chavayan, Sabtang Island in Batanes, Philippines",
      author: "Johnkevinreglos",
      license: "CC BY-SA 4.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Chavayan,_Sabtang_Island_in_Batanes,_Philippines.jpg",
    },
  },
};

export default photos;
