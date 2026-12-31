import { draftsAllowed, isApproved, isPublicRequest, type Approval } from './release.ts';

// DRAFT CLINICAL CONTENT. Every page here needs sign-off from a physician at the
// practice before patients see it. While `approval` is null a production
// deployment returns 404 for the page and nothing links to it. See release.ts
// for how to publish one.
//
// Rules for edits: describe only treatments the practice lists on its live site,
// attribute general medical statements to a source below, and leave out prices,
// session counts, and outcomes the practice has not confirmed.

export interface Treatment {
  slug: string;
  approval: Approval | null;
  name: string;
  metaTitle: string;
  metaDescription: string;
  primary: string;
  accent: string;
  lead: string;
  image: string;
  imageAlt: string;
  /** Tailwind object-position class for the crop. */
  imagePosition?: string;
  /** Wide frame, for pictures a tall crop would cut. */
  imageLandscape?: boolean;
  concern: { heading: string; paragraphs: string[] };
  evaluation: { heading: string; paragraphs: string[] };
  optionsHeading: string;
  options: Array<{ name: string; body: string }>;
  visit: string[];
  safety: string;
  providerNote: string;
  providers: string[];
  faqs: Array<{ question: string; answer: string }>;
  related: Array<{ label: string; href: string }>;
  sources: Array<{ label: string; url: string }>;
  about: { type: 'MedicalCondition' | 'MedicalProcedure'; names: string[] };
}

const treatments: Treatment[] = [
  {
    slug: 'acne-and-acne-scars',
    approval: null,
    name: 'Acne and Acne Scar Treatment',
    metaTitle: 'Acne and Acne Scar Treatment in Bloomfield Hills, MI',
    metaDescription:
      'Acne care for teens and adults, and in-office acne scar treatment, from board-certified dermatologists in Bloomfield Hills, near Birmingham, Michigan.',
    primary: 'Acne care for teens and adults,',
    accent: 'and for the scars it leaves.',
    lead: 'Bring the products you have tried, including the ones that did not work. We will look at your skin and build a plan you can keep up with.',
    image: '/images/hallway-tablet.jpg',
    imageAlt: 'A Novice Group dermatologist with a tablet in the office hallway',
    concern: {
      heading: 'When to see a dermatologist about acne',
      paragraphs: [
        'Acne starts when pores clog with oil and dead skin. It can show up as blackheads and whiteheads, red bumps, or deep, painful cysts. Teenagers get it, and so do adults who never had it in high school.',
        'It is worth a visit when store-bought products are not enough, when bumps are deep or sore, when marks are staying behind, or when it is affecting how you or your child feels. Treating active acne early can help limit new scars.',
      ],
    },
    evaluation: {
      heading: 'How we evaluate your skin',
      paragraphs: [
        'We look at which kinds of acne you have, where they are, and whether there is scarring. We ask what you have used, for how long, and what irritated your skin. Tell us about other medicines, and about pregnancy or plans for one, because both change which treatments are safe.',
        'Acne scars are not all the same. Some are narrow and deep, some are broad and shallow, and some are raised. Dark or red marks may be color change and not a scar at all. The type decides the treatment.',
      ],
    },
    optionsHeading: 'Treatment options to discuss',
    options: [
      {
        name: 'Prescription creams and gels',
        body: 'Retinoids, benzoyl peroxide, and other topical medicines are often combined because they work in different ways. It usually takes at least 6 to 8 weeks to see fewer breakouts.',
      },
      {
        name: 'Oral medicine',
        body: 'For more widespread or stubborn acne, a dermatologist may consider a short course of oral antibiotics, or hormonal treatment for some women. Isotretinoin is reserved for severe acne and requires enrollment in a federal safety program and strict pregnancy prevention for anyone who could become pregnant. Lab tests may also be needed.',
      },
      {
        name: 'Light-based treatment',
        body: 'Our office offers photodynamic therapy for acne. We will tell you whether it makes sense for the kind of acne you have.',
      },
      {
        name: 'Acne scar treatment',
        body: 'We offer microneedling with or without platelet-rich plasma, a nonablative 1540 nm fractional laser, chemical peels, and filler for certain scars. Scar treatment usually starts after breakouts are under control, and more than one method may be used.',
      },
    ],
    visit: [
      'We go over your history and what you have already tried.',
      'We examine the skin on your face, and your chest or back if you want us to.',
      'You leave with a plan for morning and night, and we tell you when to check back.',
    ],
    safety:
      'Some acne medicines can cause serious birth defects. Tell us if you are pregnant, could become pregnant, or are breastfeeding before you start any treatment.',
    providerNote:
      'Dr. Karlee and Dr. Taylor both treat acne and acne scars, and see teenagers as well as adults.',
    providers: ['karlee-novice', 'taylor-novice'],
    faqs: [
      {
        question: 'Should a parent come to a teenager’s visit?',
        answer:
          'Yes, plan to come to the first visit so we can go over history, treatment choices, and consent. Call the office if you need to arrange something different.',
      },
      {
        question: 'How long does acne treatment take to work?',
        answer:
          'Most prescription treatments need at least 6 to 8 weeks before you see fewer breakouts. Stopping early is a common reason a treatment seems to fail.',
      },
      {
        question: 'Can acne scars be removed?',
        answer:
          'Treatment can make many scars less noticeable, but it does not erase them. A 2016 Cochrane review found that no single treatment has enough evidence to be the first choice for everyone, so the plan depends on the type of scar.',
      },
      {
        question: 'Can scars be treated while I still break out?',
        answer:
          'Usually we get active acne under control first. New breakouts can cause new scars and undo some of the work.',
      },
    ],
    related: [
      { label: 'Medical dermatology', href: '/services/medical-dermatology' },
      { label: 'Cosmetic treatments', href: '/services/cosmetic-aesthetics' },
      { label: 'Cleansers in the Skin Shop', href: '/skin-shop/category/cleansers' },
    ],
    sources: [
      { label: 'American Academy of Dermatology: Acne diagnosis and treatment', url: 'https://www.aad.org/public/diseases/acne/derm-treat/treat' },
      { label: 'American Academy of Dermatology: Isotretinoin', url: 'https://www.aad.org/public/diseases/acne/derm-treat/isotretinoin' },
      { label: 'American Academy of Dermatology: Acne scars', url: 'https://www.aad.org/public/diseases/acne/derm-treat/scars/treatment' },
      { label: 'Cochrane review: Interventions for acne scars (2016)', url: 'https://pubmed.ncbi.nlm.nih.gov/27038134/' },
    ],
    about: { type: 'MedicalCondition', names: ['Acne', 'Acne scars'] },
  },
  {
    slug: 'botox-dysport',
    approval: null,
    name: 'Botox and Dysport',
    metaTitle: 'Botox and Dysport in Bloomfield Hills, MI',
    metaDescription:
      'Botox and Dysport injections from board-certified dermatologists in Bloomfield Hills. What they treat, how long they last, side effects, and what a visit is like.',
    primary: 'Botox and Dysport,',
    accent: 'injected by a dermatologist.',
    lead: 'Dr. Fred Novice has more than 30 years of experience with Botox and filler injections. Dr. Karlee and Dr. Taylor also treat patients with both products.',
    image: '/images/cosmetic/botox-expression.jpg',
    imageAlt: 'Woman in a cream sweater laughing beside a window',
    imagePosition: 'object-[62%_48%]',
    concern: {
      heading: 'What these injections do',
      paragraphs: [
        'Frowning, squinting, and raising your brows fold the skin in the same places for years. Botox and Dysport relax the muscles that make those folds, so the lines soften for a few months.',
        'They do not fill hollows, lift loose skin, or change texture. If one of those is what bothers you, we will say so and talk about something else.',
      ],
    },
    evaluation: {
      heading: 'How we plan your treatment',
      paragraphs: [
        'We watch your face at rest and while you talk, frown, and smile. Muscle strength differs from person to person and often from one side to the other, and brow position matters as much as the lines do.',
        'Tell us what you want to keep. Some people want a smooth forehead, and others want to be able to raise an eyebrow. We also ask about past injections, muscle or nerve conditions, medicines, allergies, and pregnancy.',
      ],
    },
    optionsHeading: 'Areas and products to discuss',
    options: [
      {
        name: 'Botox Cosmetic',
        body: 'Approved by the FDA for adults to temporarily improve moderate to severe frown lines, crow’s feet, forehead lines, and neck bands.',
      },
      {
        name: 'Dysport',
        body: 'Approved by the FDA for moderate to severe frown lines in adults under 65. It should not be used by people with a cow’s milk protein allergy.',
      },
      {
        name: 'Chin, jaw, and other areas',
        body: 'We also treat the chin, neck, and masseter muscles of the jaw. Some of these uses are off-label, which means the product is approved but not for that specific area. We will tell you when that applies.',
      },
      {
        name: 'Underarm sweating',
        body: 'Botulinum toxin can also reduce heavy underarm sweating. This is a medical concern with its own dosing, so mention it when you book.',
      },
    ],
    visit: [
      'We talk about what bothers you and examine how your face moves.',
      'We tell you what we recommend, what we would leave alone, and what it costs.',
      'You decide whether to be treated. A consultation does not commit you to anything.',
    ],
    safety:
      'All botulinum toxin products carry an FDA boxed warning: the effect can spread beyond the injection site and cause trouble swallowing or breathing, which can be life-threatening. Get emergency care if that happens. More common side effects include headache, bruising or pain where the needle went in, and a temporary droop of the eyelid or brow.',
    providerNote:
      'Dr. Fred has trained many colleagues in advanced injection techniques. All three Novice doctors offer Botox and Dysport.',
    providers: ['fred-novice', 'karlee-novice', 'taylor-novice'],
    faqs: [
      {
        question: 'How soon does Botox work, and how long does it last?',
        answer:
          'According to the Botox Cosmetic label, frown lines begin to improve in 1 to 2 days, with more change over the first week. The effect on frown lines lasts about 3 to 4 months. Your result may differ.',
      },
      {
        question: 'Is Botox or Dysport better?',
        answer:
          'Neither is better for everyone. They are different products with different dosing, and their units cannot be compared or converted. We will recommend one after examining you.',
      },
      {
        question: 'How much does it cost?',
        answer:
          'Cost depends on the areas and the amount of product. We will give you the price before treatment. Elective cosmetic procedures are paid for at the time of service.',
      },
      {
        question: 'Who should not have these injections?',
        answer:
          'Anyone allergic to a botulinum toxin product or its ingredients, or with an infection where the needle would go. Tell us about any muscle or nerve condition, trouble swallowing or breathing, pregnancy, or breastfeeding.',
      },
    ],
    related: [
      { label: 'All cosmetic treatments', href: '/services/cosmetic-aesthetics' },
      { label: 'About Dr. Fred Novice', href: '/providers/fred-novice' },
    ],
    sources: [
      { label: 'DailyMed: Botox Cosmetic prescribing information', url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=485d9b71-6881-42c5-a620-a4360c7192ab' },
      { label: 'DailyMed: Dysport prescribing information', url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=71313a04-1349-4c26-b840-a39e4a3ddaed' },
    ],
    about: { type: 'MedicalProcedure', names: ['Botox Cosmetic injection', 'Dysport injection'] },
  },
  {
    slug: 'hair-loss-prp',
    approval: null,
    name: 'Hair Loss and PRP',
    metaTitle: 'Hair Loss Treatment and PRP in Bloomfield Hills, MI',
    metaDescription:
      'Dermatologists in Bloomfield Hills evaluate hair loss and offer PRP scalp injections. What causes thinning, how it is diagnosed, and what the evidence shows.',
    primary: 'Hair loss,',
    accent: 'starting with the cause.',
    lead: 'Thinning has many causes, and they are treated differently. We look at your scalp and your history before we recommend anything, including PRP.',
    image: '/images/hair-consultation.jpg',
    imageAlt: 'Woman with brown hair, seen from behind, across a desk from a person in a white coat writing in a notebook',
    imageLandscape: true,
    concern: {
      heading: 'Why hair thins or sheds',
      paragraphs: [
        'Hereditary hair loss is the most common cause, in women and in men. Hair can also fall out after childbirth, illness, or stress, because of tight hairstyles, medicines, hormones, or infection, or because the immune system attacks the follicles.',
        'Some kinds of hair loss scar the scalp, and hair lost that way does not grow back. Come in soon if you have sudden shedding, bald patches, or a scalp that is painful, itchy, or scaly.',
      ],
    },
    evaluation: {
      heading: 'How we find the cause',
      paragraphs: [
        'We ask when it started, how it has changed, and about your family, health, diet, and medicines. We examine your scalp, hair, and nails, and may tug gently on small sections of hair to see how easily it comes out.',
        'If the answer is not clear, we may suggest blood tests or a small scalp biopsy. A lab processes the biopsy, and Dr. Fred or Dr. Taylor reads it.',
      ],
    },
    optionsHeading: 'Treatment options to discuss',
    options: [
      {
        name: 'Treating the trigger',
        body: 'When shedding follows an illness, childbirth, or stress, it often slows by itself. After the shedding stops, hair usually fills back in over 6 to 9 months.',
      },
      {
        name: 'Medicine',
        body: 'Minoxidil is applied to the scalp and usually takes 6 to 12 months to show a result. Finasteride is a prescription used mainly for men with pattern hair loss. The benefit of either fades if you stop, and both have side effects to go over first.',
      },
      {
        name: 'PRP injections',
        body: 'Platelet-rich plasma is prepared from a sample of your own blood and injected into the scalp. The FDA has cleared some devices that prepare it, but PRP is not FDA-approved for hair loss, and this use is off-label. Some studies found more hair after PRP. A 2023 review found no significant difference from placebo in hair count or thickness, and a 2024 review found signs that studies with weak results go unpublished.',
      },
    ],
    visit: [
      'Come with your hair clean and without fibers or concealer so we can see the scalp.',
      'Bring a list of medicines and supplements, and older photos if you have them.',
      'We explain what we think is happening and which options have the best chance of helping.',
    ],
    safety:
      'PRP involves a blood draw and injections in the scalp. Tell us if you have a bleeding or platelet disorder, take a blood thinner, have had skin cancer or a precancer on the scalp, or have an active infection. Women who are or could become pregnant should not take finasteride.',
    providerNote:
      'Dr. Karlee and Dr. Taylor both evaluate hair loss and perform hair loss procedures.',
    providers: ['karlee-novice', 'taylor-novice'],
    faqs: [
      {
        question: 'Does PRP work for hair loss?',
        answer:
          'It may help some people with pattern hair loss. Reviews of clinical trials disagree: some found more hairs per area after PRP than after placebo, and others found no clear difference. The trials were small and their methods varied. We will tell you if your type of hair loss is unlikely to respond.',
      },
      {
        question: 'How many PRP sessions would I need?',
        answer:
          'The American Academy of Dermatology describes a common schedule of monthly injections for three months, then every three to six months. Your schedule would be set at your visit.',
      },
      {
        question: 'Does insurance cover it?',
        answer:
          'Plans often treat an exam for hair loss differently from PRP. Call your plan about the visit, and ask us for the cost of PRP before you decide.',
      },
      {
        question: 'Do you treat women with hair loss?',
        answer: 'Yes. We see women and men, and the causes and treatment choices can differ.',
      },
    ],
    related: [
      { label: 'Medical dermatology', href: '/services/medical-dermatology' },
      { label: 'How biopsies are read here', href: '/services/dermatopathology' },
    ],
    sources: [
      { label: 'American Academy of Dermatology: Causes of hair loss', url: 'https://www.aad.org/public/diseases/hair-loss/causes/18-causes' },
      { label: 'American Academy of Dermatology: Hair loss diagnosis and treatment', url: 'https://www.aad.org/public/diseases/hair-loss/treatment/diagnosis-treat' },
      { label: 'Systematic review of PRP for pattern hair loss (2023)', url: 'https://pubmed.ncbi.nlm.nih.gov/37533146/' },
      { label: 'Systematic review of PRP for pattern hair loss (2024)', url: 'https://pubmed.ncbi.nlm.nih.gov/39013743/' },
      { label: 'International Society of Hair Restoration Surgery: PRP', url: 'https://ishrs.org/patients/treatments-for-hair-loss/medications/platelet-rich-plasma/' },
      { label: 'MedlinePlus: Finasteride', url: 'https://medlineplus.gov/druginfo/meds/a698016.html' },
    ],
    about: { type: 'MedicalCondition', names: ['Hair loss', 'Androgenic alopecia'] },
  },
  {
    slug: 'skin-cancer-screening',
    approval: null,
    name: 'Skin Cancer Screening',
    metaTitle: 'Skin Cancer Screening in Bloomfield Hills, MI',
    metaDescription:
      'Full-body skin exams with board-certified dermatologists in Bloomfield Hills, serving Oakland County. What we look for and what happens if a spot needs a biopsy.',
    primary: 'Skin cancer screening,',
    accent: 'and answers about a spot.',
    lead: 'If you have a spot that is new, changing, bleeding, or not healing, do not wait for a yearly exam. Call us and describe it.',
    image: '/images/providers/taylor-microscope.jpg',
    imageAlt: 'Dr. Taylor Novice looking through a microscope',
    concern: {
      heading: 'What to watch for',
      paragraphs: [
        'The ABCDE guide helps people notice a possible melanoma: asymmetry, an uneven border, more than one color, a diameter over about 6 millimeters, and evolving, which means any change. Some melanomas are smaller or do not follow the pattern.',
        'Also show us a sore that does not heal, a growth that bleeds, or a mole that itches or hurts. Risk is higher with a history of sunburn or tanning beds, many moles, a personal or family history of skin cancer, or a weakened immune system.',
      ],
    },
    evaluation: {
      heading: 'How we examine your skin',
      paragraphs: [
        'We ask about your history and any spots that worry you, then look at your skin from scalp to feet, one area at a time. You will have a gown, and you can tell us to skip any area.',
        'If a spot looks suspicious, we may recommend a biopsy, which removes a small sample after the skin is numbed. A lab processes the slides. Dr. Fred or Dr. Taylor, both trained in dermatopathology, reads them.',
      ],
    },
    optionsHeading: 'What happens after the exam',
    options: [
      { name: 'Nothing needs treatment', body: 'We tell you what we saw, what to watch, and when it makes sense to come back.' },
      { name: 'A spot needs a biopsy', body: 'We explain what we are looking for and how you will hear the result.' },
      { name: 'It is a skin cancer', body: 'Many skin cancers can be removed in our office. When Mohs surgery is the better choice, we coordinate it with an outside surgeon and continue your skin checks afterward.' },
    ],
    visit: [
      'Take off nail polish and makeup, and wear your hair loose so we can see your scalp.',
      'Make a list of spots you want us to look at, including any that have changed.',
      'Bring records from earlier biopsies or skin cancers if you have them.',
    ],
    safety:
      'Experts differ on routine screening. In 2023 the U.S. Preventive Services Task Force found too little evidence to recommend for or against routine skin exams for people with no symptoms. Screening exams have not been shown to reduce deaths from skin cancer. Neither point applies to someone with a suspicious spot, who should be seen. We can talk about what makes sense given your own risk.',
    providerNote:
      'All of our providers check skin. Dr. Fred, Dr. Karlee, and Dr. Taylor also treat skin cancer surgically.',
    providers: ['karlee-novice', 'taylor-novice', 'fred-novice'],
    faqs: [
      {
        question: 'How often should I have a skin exam?',
        answer:
          'It depends on your risk. Someone who has had skin cancer needs exams more often than someone with no risk factors. We will suggest a schedule after your first exam.',
      },
      {
        question: 'Do I have to undress completely?',
        answer:
          'Most people undress to their underwear and wear a gown. We uncover one area at a time, and you can decline any part of the exam.',
      },
      {
        question: 'Will I need a biopsy?',
        answer: 'Only if we see something that needs a closer look. Many people do not.',
      },
      {
        question: 'Is the exam covered by insurance?',
        answer:
          'Many plans cover a visit with a dermatologist, but copays, deductibles, and referral rules differ. Call us with your plan name and we will check before your visit.',
      },
    ],
    related: [
      { label: 'Skin surgery', href: '/services/surgical-dermatology' },
      { label: 'How biopsies are read here', href: '/services/dermatopathology' },
      { label: 'What to expect at a full-body exam', href: '/blog/skin-cancer-screening-what-to-expect' },
    ],
    sources: [
      { label: 'U.S. Preventive Services Task Force: Skin cancer screening (2023)', url: 'https://www.uspreventiveservicestaskforce.org/uspstf/recommendation/skin-cancer-screening' },
      { label: 'National Cancer Institute: Skin cancer screening', url: 'https://www.cancer.gov/types/skin/patient/skin-screening-pdq' },
      { label: 'American Cancer Society: Signs of melanoma', url: 'https://www.cancer.org/cancer/types/melanoma-skin-cancer/detection-diagnosis-staging/signs-and-symptoms.html' },
      { label: 'American Cancer Society: Melanoma risk factors', url: 'https://www.cancer.org/cancer/types/melanoma-skin-cancer/causes-risks-prevention.html' },
    ],
    about: { type: 'MedicalProcedure', names: ['Skin cancer screening'] },
  },
];

/** The pages that exist in a given environment. */
export function treatmentsFor(env: Record<string, string | undefined>) {
  return treatments.filter(({ approval }) => isApproved(approval) || draftsAllowed(env));
}

export const visibleTreatments = treatmentsFor(process.env);

/** The pages that menus link to. Drafts open only from a direct link, so a
 *  preview shows the same menus patients will see. */
export const linkedTreatments = treatments.filter(({ approval }) => isApproved(approval));

/** The detailed page once it is approved, otherwise the service page. */
export function treatmentHref(slug: string, service: string) {
  return linkedTreatments.some((page) => page.slug === slug) ? `/treatments/${slug}` : `/services/${service}`;
}

export function isDraftTreatment(slug: string) {
  return treatments.some((treatment) => treatment.slug === slug && !isApproved(treatment.approval));
}

/**
 * On the address patients use, only the exact address of an approved page opens.
 * Anything else under /treatments/, encoded spellings included, is refused.
 */
export function isRefusedTreatmentPath(pathname: string, headers: Pick<Headers, 'get'>) {
  const [, section, slug, ...rest] = pathname.split('/');
  if (section !== 'treatments' || !isPublicRequest(headers)) return false;
  return rest.some(Boolean) || !treatments.some((page) => page.slug === slug && isApproved(page.approval));
}

export function getTreatment(slug: string) {
  return visibleTreatments.find((treatment) => treatment.slug === slug);
}
