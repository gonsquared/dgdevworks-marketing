# Image licenses

Audit of every image shipped by this site, confirming each one is free to use
and recording what the license requires of us.

- **Last audited:** 2026-12-14
- **Method:** each photo's license, author and restrictions were read from the
  live Wikimedia Commons record via the Commons API
  (`prop=imageinfo&iiprop=extmetadata`) and compared with `src/data/photos.ts`.
- **Result:** all 16 photos are free to use commercially under Creative Commons.
  Recorded author and license match Commons exactly for every file, and none
  carry extra restrictions (personality rights, trademark, etc.).

> This is a good-faith compliance record, not legal advice.

## Photography (`public/images/`)

Each `*.jpg` is a 1600px resize of the Commons original. The `-640`, `-1024`,
`-1280` and `-1600` `.webp` and `.avif` siblings are generated from it by
`scripts/optimize-images.mjs` (resize + format conversion only) and fall under
the same license.

| Key | Author | License | Source |
| --- | --- | --- | --- |
| hero | Vyacheslav Argenberg | CC BY 4.0 | [Commons](https://commons.wikimedia.org/wiki/File:Limestone_islands_in_Bacuit_Bay,_El_Nido,_Palawan,_Philippines.jpg) |
| el-nido | Vyacheslav Argenberg | CC BY 4.0 | [Commons](https://commons.wikimedia.org/wiki/File:Tropical_lagoon_in_Bacuit_Bay,_El_Nido,_Palawan,_Philippines.jpg) |
| coron | Lyndon Aguila | CC BY-SA 4.0 | [Commons](https://commons.wikimedia.org/wiki/File:Kayangan_Lake,_Coron_Island.jpg) |
| siargao | Michael Angelo Luna | CC BY-SA 4.0 | [Commons](https://commons.wikimedia.org/wiki/File:Coconut_Trees_View_Deck_in_Siargao.jpg) |
| sugba-lagoon | Lucky Ambago Purok Otso | CC BY-SA 4.0 | [Commons](https://commons.wikimedia.org/wiki/File:SUGBA_LAGOON_(MAY_2019).jpg) |
| bohol | Vyacheslav Argenberg | CC BY 4.0 | [Commons](https://commons.wikimedia.org/wiki/File:Bohol_Hills,_Chocolate_Hills_4,_Philippines.jpg) |
| panglao | A.C.T. Alejandre | CC BY-SA 4.0 | [Commons](https://commons.wikimedia.org/wiki/File:Panglao_Island_Beach_Sunset.jpg) |
| cebu | Shemlongakit | CC BY-SA 4.0 | [Commons](https://commons.wikimedia.org/wiki/File:Badian_Kawasan_Falls_Cebu.jpg) |
| moalboal | Iampjanz | CC BY-SA 4.0 | [Commons](https://commons.wikimedia.org/wiki/File:Sardine_run_over_seafloor_in_Moalboal_04.jpg) |
| boracay | Angelo Juan Ramos | CC BY 2.0 | [Commons](https://commons.wikimedia.org/wiki/File:Boracay_White_Beach_in_day_(985286231).jpg) |
| cordillera | Joemill Veloso Flordelis | CC BY-SA 4.0 | [Commons](https://commons.wikimedia.org/wiki/File:Ifugao_Batad_Rice_Terraces.jpg) |
| sagada | Philip Nalangan | CC BY-SA 4.0 | [Commons](https://commons.wikimedia.org/wiki/File:Sagada_Rice_Terraces_2.jpg) |
| vigan | Patrickroque01 | CC BY-SA 4.0 | [Commons](https://commons.wikimedia.org/wiki/File:Vigan_heritage_village_Calle_Crisologo-Gen_Luna_calesa_(Vigan,_Ilocos_Sur;_11-14-2022).jpg) |
| siquijor | Harry Fozzard | CC BY 2.0 | [Commons](https://commons.wikimedia.org/wiki/File:Cambugahay_Falls_DSC00147_(34018408676).jpg) |
| batanes | Cid Jacobo | CC BY-SA 4.0 | [Commons](https://commons.wikimedia.org/wiki/File:Batanes_Protected_Landscapes_and_Seascapes_Rolling_Hills_with_Cows.jpg) |
| sabtang | Johnkevinreglos | CC BY-SA 4.0 | [Commons](https://commons.wikimedia.org/wiki/File:Chavayan,_Sabtang_Island_in_Batanes,_Philippines.jpg) |

## How we meet the license terms

CC BY and CC BY-SA allow commercial use on condition of attribution
(**TASL**: Title, Author, Source, License):

| Requirement | Where it's satisfied |
| --- | --- |
| Title, author, link to source | `/credits` (`src/app/credits/page.tsx`), linked from the footer on every page |
| Link to the license | `/credits` links each license name to its deed (`licenseUrls` in `src/data/photos.ts`) |
| Indicate changes | `/credits` states "Images were resized for the web." |
| No implied endorsement | Nothing on the site suggests the photographers endorse the business |
| ShareAlike (BY-SA only) | Applies to *adaptations*. Resizing and format conversion are not adaptations, so the site itself is unaffected. See the Open Graph note below. |

`tests/unit/data/photos.test.ts` fails if a photo is missing a file, author,
Commons source URL, or a license deed link.

### Open Graph cards

`src/lib/ogCard.tsx` composites a photo with a gradient, title text and the
brand chip for social previews. Text overlaid on a photo is arguably an
adaptation, so any card built from a **CC BY-SA** photo should itself be treated
as CC BY-SA 4.0 (the photographer's credit is still covered by `/credits`).
This does not affect the site's own code or brand, only the card image. To
avoid the question entirely, build OG cards from the CC BY photos (hero,
el-nido, bohol, boracay, siquijor).

## Other image files

| File | Origin | Status |
| --- | --- | --- |
| `src/app/favicon.ico` | create-next-app default: the **Vercel logo** | ⚠️ **Replace.** A Vercel trademark, not a free asset, and the wrong brand for Lakbay Kaagapay. |
| `public/next.svg`, `public/vercel.svg` | create-next-app boilerplate (Next.js / Vercel logos) | Unused by any page. Trademarks; safe to delete. |
| `public/file.svg`, `public/globe.svg`, `public/window.svg` | create-next-app boilerplate icons (MIT) | Unused by any page; safe to delete. |
| Open Graph images (`opengraph-image.tsx`) | Generated at build time from the photos above | Covered by the photo licenses (see note above). |

## Adding or replacing a photo

1. Use only **CC0, public domain, CC BY, or CC BY-SA** images. No NC
   (non-commercial) or ND (no-derivatives) licenses, and nothing from stock
   sites with watermarks or paid licenses (Shutterstock, Getty, etc.).
2. On the Commons file page, check the **Restrictions** and personality-rights
   notices. Avoid identifiable people in close-up unless model-released.
3. Copy title, author (as Commons asks to be credited), license and source URL
   into `src/data/photos.ts`. Add the license to `licenseUrls` if it's new.
4. Run `bun run images` to regenerate the AVIF and WebP variants, then the unit tests.
5. Add a row to the table above and update **Last audited**.
