/**
 * Site imagery, grouped by purpose.
 * Centralized so photography can be managed in one place.
 *
 * Photos of the doctors and the office are real. These are not, so never caption
 * them as patients, staff, results, or our office:
 * - AI illustrations: cosmetic/botox-expression, cosmetic/fillers-profile, cosmetic/peels-dish,
 *   hair-consultation
 * - Licensed stock (Pexels): cosmetic/laser-handpiece, skin-check-hat, surgical-hands,
 *   surgical-tray
 * - The other cosmetic/ images are illustrative too.
 */

export const images = {
  hero: {
    // Higher-res harvested original of the family trio
    main: '/images/hero-family.jpg',
    portrait: '/images/hero-family.jpg',
    practice: '/images/office-art-hallway.jpg',
  },
  providers: {
    fred: '/images/providers/fred.jpg',
    karlee: '/images/providers/karlee.jpg',
    taylor: '/images/providers/taylor.jpg',
    erin: '/images/providers/erin.jpg',
    taylorMicroscope: '/images/providers/taylor-microscope.jpg',
  },
  lab: '/images/lab-microscope.jpg',
  labPortrait: '/images/fred-karlee-lab-portrait.jpg',
  hallway: '/images/providers-hallway.jpg',
  hallwayTablet: '/images/hallway-tablet.jpg',
  providersTrio: '/images/providers-trio.jpg',
  duo: '/images/fred-karlee-duo.jpg',
  surgicalHands: '/images/surgical-hands.jpg',
  treatmentRoom: '/images/taylor-treatment-room.jpg',
  services: {
    medical: '/images/hallway-tablet.jpg',
    cosmetic: '/images/office-art-hallway.jpg',
    surgical: '/images/surgical-tray.jpg',
    pathology: '/images/providers/taylor-microscope.jpg',
  },
  cosmetic: {
    botox: '/images/cosmetic/botox-expression.jpg',
    fillers: '/images/cosmetic/fillers-profile.jpg',
    kybella: '/images/cosmetic/kybella.jpg',
    laser: '/images/cosmetic/laser-handpiece.jpg',
    peels: '/images/cosmetic/peels-dish.jpg',
    microneedling: '/images/cosmetic/microneedling.jpg',
  },
  shop: {
    cleanser: '/images/office-art-hallway.jpg',
    sunscreen: '/images/office-art-hallway.jpg',
    retinoid: '/images/office-art-hallway.jpg',
    moisturizer: '/images/office-art-hallway.jpg',
    serum: '/images/office-art-hallway.jpg',
    eye: '/images/office-art-hallway.jpg',
    lip: '/images/office-art-hallway.jpg',
    mask: '/images/office-art-hallway.jpg',
  },
  lifestyle: {
    family: '/images/fred-karlee-duo.jpg',
    office: '/images/hallway-tablet.jpg',
    consultation: '/images/hallway-tablet.jpg',
    detail: '/images/taylor-treatment-room.jpg',
  },
  blog: {
    post1: '/images/lab-microscope.jpg',
    post2: '/images/hallway-tablet.jpg',
    post3: '/images/providers/taylor-microscope.jpg',
    post4: '/images/fred-karlee-duo.jpg',
    post5: '/images/fred-karlee-lab-portrait.jpg',
    post6: '/images/taylor-treatment-room.jpg',
  },
};
