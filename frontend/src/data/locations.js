/**
 * Location landing pages — single source for routes, copy, photos, FAQs.
 * Footer city links resolve via locationPathForCity().
 *
 * Photos: no portfolio rows are tagged city=Thonotosassa yet, so these are
 * real Cloudinary portfolio stills chosen manually (residential jobs).
 */

import { FAQS } from './faqs'

const faqByQuestion = (q) => {
  const faq = FAQS.find((f) => f.question === q)
  if (!faq) throw new Error(`FAQ not found in faqs.js: ${q}`)
  return faq
}

export const LOCATIONS = [
  {
    slug: 'stump-grinding-thonotosassa-fl',
    city: 'Thonotosassa',
    county: 'Hillsborough',
    state: 'FL',
    path: '/stump-grinding-thonotosassa-fl',
    title: 'Stump Grinding in Thonotosassa, FL | M&A Stump Grinding',
    h1: 'Stump Grinding in Thonotosassa, FL',
    description:
      'Stump grinding and stump removal in Thonotosassa, FL. Free estimates and cleanup included. Call, text, or request a quote today.',
    intro:
      'M&A Stump Grinding is based in Thonotosassa and serves homeowners and businesses across Hillsborough County. We grind stumps flush or below grade, clean up the site, and get your yard ready for sod, landscaping, or the next project.',
    photos: [
      {
        src: 'https://res.cloudinary.com/dsxjzbf2c/image/upload/v1789573569/mna-stump-portfolio/portfolio-1789573569453-dahohgcov.jpg',
        alt: 'Multi-trunk stump ground flush near a home foundation in Thonotosassa, FL',
        width: 1600,
        height: 1200,
      },
      {
        src: 'https://res.cloudinary.com/dsxjzbf2c/image/upload/v1789573538/mna-stump-portfolio/portfolio-1789573537864-w0oqxi24i.jpg',
        alt: 'Large stump removed and ground below grade with the yard leveled in Thonotosassa, FL',
        width: 1600,
        height: 1200,
      },
      {
        src: 'https://res.cloudinary.com/dsxjzbf2c/image/upload/v1788972811/mna-stump-portfolio/portfolio-1788972811125-thpr5ewef.jpg',
        alt: 'Large oak stump ground below grade — front yard ready for new sod in Thonotosassa, FL',
        width: 1600,
        height: 1200,
      },
    ],
    /** Local detail from Nick; rendered as H2 + paragraph between photos and FAQ */
    sections: [
      {
        heading: 'Stump grinding in Thonotosassa',
        body: 'M&A is based in Thonotosassa, and the stumps we grind here are a mix of all kinds.',
      },
      {
        heading: 'Front yard or back yard',
        body: 'Most jobs are front-yard stumps, with some in backyards. Either way, we bring the equipment to get to the stump.',
      },
      {
        heading: 'What happens to the wood chips',
        body: "When the stump is ground, we spread the chips out neatly and fill the hole with what's left. If you'd rather not keep them, we can pick the chips up completely. We offer both.",
      },
      {
        heading: 'Before we arrive',
        body: 'Let us know about anything near the stump: rocks, concrete, or concrete or plastic borders. It helps us plan the job.',
      },
    ],
    /** Seeded from homepage FAQ set (3.1a), localized for Thonotosassa */
    faqs: [
      {
        question: 'Do you offer stump grinding in Thonotosassa?',
        answer:
          'Yes. M&A Stump Grinding is based in Thonotosassa and regularly works throughout Hillsborough County and the greater Tampa Bay area. Call or text (813) 325-5306 and we’ll confirm we can reach your property.',
      },
      {
        question: 'How much does stump grinding cost in Thonotosassa?',
        answer:
          'Pricing depends on stump size, how many stumps you have, root spread, and access to the job site. Most residential stumps fall in a straightforward range once we see the work in person. We provide free quotes so you know the cost before we start — no surprises.',
      },
      {
        question: 'How deep do you grind stumps?',
        answer:
          'We typically grind 6 to 12 inches below ground level, which is enough for grass, sod, or most landscaping. If you’re planting a tree or need a deeper grind for a specific project, tell us when you request a quote and we’ll plan accordingly.',
      },
      {
        question: 'Are you insured?',
        answer:
          'Yes. M&A Stump Grinding is fully insured for stump removal and grinding work in Florida. You get professional service and peace of mind on every job in Thonotosassa and across Tampa Bay.',
      },
    ],
    relatedCities: [
      { name: 'Tampa', path: '/stump-grinding-tampa-fl' },
      { name: 'Brandon', path: '/stump-grinding-brandon-fl' },
      { name: 'Lutz', path: '/stump-grinding-lutz-fl' },
      { name: 'Temple Terrace', path: '/stump-grinding-temple-terrace-fl' },
    ],
  },
  {
    slug: 'stump-grinding-tampa-fl',
    city: 'Tampa',
    county: 'Hillsborough',
    state: 'FL',
    path: '/stump-grinding-tampa-fl',
    title: 'Stump Grinding in Tampa, FL | M&A Stump Grinding',
    h1: 'Stump Grinding in Tampa, FL',
    description:
      'Stump grinding and stump removal in Tampa, FL. Fully insured, free estimates, and cleanup included. Call, text, or request an estimate online.',
    intro:
      'M&A Stump Grinding grinds stumps for Tampa homeowners and businesses. We take the stump below ground level, clean up the site, and leave your yard ready for sod, landscaping, or the next project.',
    /** Real Tampa jobs: portfolio_items rows tagged city = 'Tampa'; alt text is the stored alt_text */
    photos: [
      {
        src: 'https://res.cloudinary.com/dsxjzbf2c/image/upload/v1788972802/mna-stump-portfolio/portfolio-1788972802471-nt9yvk7xm.jpg',
        alt: 'Stubborn stump removed and ground level, clearing the way for driveway and yard work to continue.',
        width: 2048,
        height: 1365,
      },
      {
        src: 'https://res.cloudinary.com/dsxjzbf2c/image/upload/v1788972818/mna-stump-portfolio/portfolio-1788972818729-t3inq9dpd.jpg',
        alt: 'Dense, overgrown stump cleared and ground flush — reclaiming usable yard space from years of overgrowth.',
        width: 2048,
        height: 1365,
      },
      {
        src: 'https://res.cloudinary.com/dsxjzbf2c/image/upload/v1789573553/mna-stump-portfolio/portfolio-1789573553799-xvyz90y14.jpg',
        alt: 'Stump and embedded stone base fully ground out and cleared, restoring usable space along the property line.',
        width: 2048,
        height: 1536,
      },
    ],
    /** Local detail; rendered as H2 + paragraph between photos and FAQ. The first two
        sections were written by DDS on Dec 9 2026 from public pages about Tampa's
        neighborhoods (Nick's go-ahead on city pages, Dec 8); the rest are Nick's own lines. */
    sections: [
      {
        heading: 'Older Tampa neighborhoods and their oaks',
        body: 'Seminole Heights is known for its restored bungalows and Craftsman homes, and neighborhoods like Hyde Park, Palma Ceia and Ballast Point are just as established, with streets canopied by mature oaks. When one of those trees comes down, the stump is wide and the roots run a long way. In an older yard it can sit close to a sidewalk, a driveway or a fence, so we look at how the machine gets in before we start.',
      },
      {
        heading: 'New Tampa and gated communities',
        body: "In New Tampa, communities like Tampa Palms and Hunter's Green are gated or run by an HOA. Tell us the gate code or the guard-house arrangement when you book. If your HOA wants the stump gone by a date, say so and we will work to it.",
      },
      {
        heading: 'Stump grinding across Tampa',
        body: 'We grind stumps throughout Tampa, including Carrollwood, Temple Terrace and Odessa. Most of the stumps we see in the area are oak, with some palm trees and the occasional pine.',
      },
      {
        heading: 'Front yard or back yard',
        body: 'Most jobs are front-yard stumps, with some in backyards. Either way, we bring the equipment to get to the stump.',
      },
      {
        heading: 'What happens to the wood chips',
        body: "When the stump is ground, we spread the chips out neatly and fill the hole with what's left. If you'd rather not keep them, we can pick the chips up completely. We offer both.",
      },
      {
        heading: 'Before we arrive',
        body: 'Let us know about anything near the stump: rocks, concrete, or concrete or plastic borders. It helps us plan the job.',
      },
    ],
    /** Drawn from the shared homepage FAQ data so wording never drifts */
    faqs: [
      faqByQuestion('How do I get rid of a tree stump?'),
      faqByQuestion('How much does stump grinding cost in Tampa?'),
      faqByQuestion('How long does it take to grind a stump?'),
    ],
    relatedCities: [
      { name: 'Thonotosassa', path: '/stump-grinding-thonotosassa-fl' },
      { name: 'Riverview', path: '/stump-grinding-riverview-fl' },
      { name: 'Lutz', path: '/stump-grinding-lutz-fl' },
      { name: 'Temple Terrace', path: '/stump-grinding-temple-terrace-fl' },
    ],
  },
  {
    slug: 'stump-grinding-lutz-fl',
    city: 'Lutz',
    county: 'Hillsborough',
    state: 'FL',
    path: '/stump-grinding-lutz-fl',
    title: 'Stump Grinding in Lutz, FL | M&A Stump Grinding',
    h1: 'Stump Grinding in Lutz, FL',
    description:
      'Stump grinding and stump removal in Lutz, FL. Fully insured, free estimates, and cleanup included. Call, text, or request an estimate online.',
    intro:
      'M&A Stump Grinding grinds stumps for Lutz homeowners and businesses. We take the stump below ground level, clean up the site, and leave your yard ready for sod, landscaping, or the next project.',
    /** Real Lutz jobs: portfolio_items rows tagged city = 'Lutz'; alt text is the stored alt_text */
    photos: [
      {
        src: 'https://res.cloudinary.com/dsxjzbf2c/image/upload/v1793237139/mna-stump-portfolio/portfolio-1793237139705-jk7chwb3p.webp',
        alt: 'Stump grinder positioned beside a large tree stump next to a house in Lutz, Florida',
        width: 739,
        height: 1600,
      },
      {
        src: 'https://res.cloudinary.com/dsxjzbf2c/image/upload/v1789573538/mna-stump-portfolio/portfolio-1789573537864-w0oqxi24i.jpg',
        alt: 'Large stump removed and ground below grade, with the area backfilled and leveled for a clean, walkable yard.',
        width: 2048,
        height: 1536,
      },
      {
        src: 'https://res.cloudinary.com/dsxjzbf2c/image/upload/v1788972811/mna-stump-portfolio/portfolio-1788972811125-thpr5ewef.jpg',
        alt: 'Large oak stump ground below grade and cleared — front yard ready for new sod, no trace left behind.',
        width: 2048,
        height: 1365,
      },
    ],
    /** Local detail from Nick; rendered as H2 + paragraph between photos and FAQ */
    sections: [
      {
        heading: 'Front yard or back yard',
        body: 'Most jobs are front-yard stumps, with some in backyards. Either way, we bring the equipment to get to the stump.',
      },
      {
        heading: 'What happens to the wood chips',
        body: "When the stump is ground, we spread the chips out neatly and fill the hole with what's left. If you'd rather not keep them, we can pick the chips up completely. We offer both.",
      },
      {
        heading: 'Before we arrive',
        body: 'Let us know about anything near the stump: rocks, concrete, or concrete or plastic borders. It helps us plan the job.',
      },
    ],
    /** Same shared FAQs as Tampa, with the city swapped in the cost question */
    faqs: [
      faqByQuestion('How do I get rid of a tree stump?'),
      {
        ...faqByQuestion('How much does stump grinding cost in Tampa?'),
        question: 'How much does stump grinding cost in Lutz?',
      },
      faqByQuestion('How long does it take to grind a stump?'),
    ],
    relatedCities: [
      { name: 'Tampa', path: '/stump-grinding-tampa-fl' },
      { name: 'Odessa', path: '/stump-grinding-odessa-fl' },
      { name: 'Brandon', path: '/stump-grinding-brandon-fl' },
      { name: 'Temple Terrace', path: '/stump-grinding-temple-terrace-fl' },
    ],
  },
  {
    slug: 'stump-grinding-temple-terrace-fl',
    city: 'Temple Terrace',
    county: 'Hillsborough',
    state: 'FL',
    path: '/stump-grinding-temple-terrace-fl',
    title: 'Stump Grinding in Temple Terrace, FL | M&A Stump Grinding',
    h1: 'Stump Grinding in Temple Terrace, FL',
    description:
      'Stump grinding and stump removal in Temple Terrace, FL. Fully insured, free estimates, and cleanup included. Call, text, or request an estimate online.',
    intro:
      'M&A Stump Grinding grinds stumps for Temple Terrace homeowners and businesses. We take the stump below ground level, clean up the site, and leave your yard ready for sod, landscaping, or the next project.',
    /** Real Temple Terrace jobs: portfolio_items rows tagged city = 'Temple Terrace'; alt text is the stored alt_text */
    photos: [
      {
        src: 'https://res.cloudinary.com/dsxjzbf2c/image/upload/v1793411582/mna-stump-portfolio/portfolio-1793411582329-2uu94575d.webp',
        alt: 'Stump grinder working on a large stump in a narrow side yard between a fence and a house in Temple Terrace, Florida',
        width: 1197,
        height: 1600,
      },
      {
        src: 'https://res.cloudinary.com/dsxjzbf2c/image/upload/v1793411556/mna-stump-portfolio/portfolio-1793411556070-p0lkyfalz.webp',
        alt: 'Before and after of a backyard stump beside a wood fence in Temple Terrace, Florida, with the stump ground out and wood chips spread over the area',
        width: 1600,
        height: 1067,
      },
      {
        src: 'https://res.cloudinary.com/dsxjzbf2c/image/upload/v1793411526/mna-stump-portfolio/portfolio-1793411526009-c5qnxia6j.webp',
        alt: 'Before and after of a stump in a front-yard planting bed in Temple Terrace, Florida, with the stump ground out and bare soil left',
        width: 1600,
        height: 1067,
      },
    ],
    /** Local detail from Nick; rendered as H2 + paragraph between photos and FAQ */
    sections: [
      {
        heading: 'Front yard or back yard',
        body: 'Most jobs are front-yard stumps, with some in backyards. Either way, we bring the equipment to get to the stump.',
      },
      {
        heading: 'What happens to the wood chips',
        body: "When the stump is ground, we spread the chips out neatly and fill the hole with what's left. If you'd rather not keep them, we can pick the chips up completely. We offer both.",
      },
      {
        heading: 'Before we arrive',
        body: 'Let us know about anything near the stump: rocks, concrete, or concrete or plastic borders. It helps us plan the job.',
      },
    ],
    /** Same shared FAQs as Tampa, with the city swapped in the cost question */
    faqs: [
      faqByQuestion('How do I get rid of a tree stump?'),
      {
        ...faqByQuestion('How much does stump grinding cost in Tampa?'),
        question: 'How much does stump grinding cost in Temple Terrace?',
      },
      faqByQuestion('How long does it take to grind a stump?'),
    ],
    relatedCities: [
      { name: 'Tampa', path: '/stump-grinding-tampa-fl' },
      { name: 'Thonotosassa', path: '/stump-grinding-thonotosassa-fl' },
      { name: 'Lutz', path: '/stump-grinding-lutz-fl' },
      { name: 'Brandon', path: '/stump-grinding-brandon-fl' },
    ],
  },
  {
    slug: 'stump-grinding-riverview-fl',
    city: 'Riverview',
    county: 'Hillsborough',
    state: 'FL',
    path: '/stump-grinding-riverview-fl',
    title: 'Stump Grinding in Riverview, FL | M&A Stump Grinding',
    h1: 'Stump Grinding in Riverview, FL',
    description:
      'Stump grinding and stump removal in Riverview, FL. Fully insured, free estimates, and cleanup included. Call, text, or request an estimate online.',
    intro:
      'M&A Stump Grinding grinds stumps for Riverview homeowners and businesses. We take the stump below ground level, clean up the site, and leave your yard ready for sod, landscaping, or the next project.',
    /** Real Riverview jobs: portfolio_items rows tagged city = 'Riverview'; alt text is the stored alt_text */
    photos: [
      {
        src: 'https://res.cloudinary.com/dsxjzbf2c/image/upload/v1794437508/mna-stump-portfolio/portfolio-1794437507784-jguqia1kx.webp',
        alt: 'Before and after of a front-yard stump in Riverview, Florida, with a stump grinder behind it and a bare round patch of soil left after grinding',
        width: 1600,
        height: 1200,
      },
      {
        src: 'https://res.cloudinary.com/dsxjzbf2c/image/upload/v1794437555/mna-stump-portfolio/portfolio-1794437555597-n7adz5416.webp',
        alt: 'Before and after of a large front-yard stump in Riverview, Florida, with the stump ground out and a mound of ground-up material left in its place.',
        width: 1600,
        height: 1200,
      },
      {
        src: 'https://res.cloudinary.com/dsxjzbf2c/image/upload/v1794437621/mna-stump-portfolio/portfolio-1794437621676-13y483nxx.webp',
        alt: 'Before and after of a stump near a utility pole in a Riverview, Florida neighborhood, with the stump ground out and a bare patch of soil left',
        width: 1600,
        height: 1200,
      },
    ],
    /** Local detail from Nick; rendered as H2 + paragraph between photos and FAQ */
    sections: [
      {
        heading: 'Front yard or back yard',
        body: 'Most jobs are front-yard stumps, with some in backyards. Either way, we bring the equipment to get to the stump.',
      },
      {
        heading: 'What happens to the wood chips',
        body: "When the stump is ground, we spread the chips out neatly and fill the hole with what's left. If you'd rather not keep them, we can pick the chips up completely. We offer both.",
      },
      {
        heading: 'Before we arrive',
        body: 'Let us know about anything near the stump: rocks, concrete, or concrete or plastic borders. It helps us plan the job.',
      },
    ],
    /** Same shared FAQs as Tampa, with the city swapped in the cost question */
    faqs: [
      faqByQuestion('How do I get rid of a tree stump?'),
      {
        ...faqByQuestion('How much does stump grinding cost in Tampa?'),
        question: 'How much does stump grinding cost in Riverview?',
      },
      faqByQuestion('How long does it take to grind a stump?'),
    ],
    relatedCities: [
      { name: 'Tampa', path: '/stump-grinding-tampa-fl' },
      { name: 'Temple Terrace', path: '/stump-grinding-temple-terrace-fl' },
      { name: 'Thonotosassa', path: '/stump-grinding-thonotosassa-fl' },
      { name: 'Valrico', path: '/stump-grinding-valrico-fl' },
    ],
  },
  {
    slug: 'stump-grinding-wesley-chapel-fl',
    city: 'Wesley Chapel',
    county: 'Pasco',
    state: 'FL',
    path: '/stump-grinding-wesley-chapel-fl',
    title: 'Stump Grinding in Wesley Chapel, FL | M&A Stump Grinding',
    h1: 'Stump Grinding in Wesley Chapel, FL',
    description:
      'Stump grinding and stump removal in Wesley Chapel, FL. Fully insured, free estimates, and cleanup included. Call, text, or request an estimate online.',
    intro:
      'M&A Stump Grinding grinds stumps for Wesley Chapel homeowners and businesses. We take the stump below ground level, clean up the site, and leave your yard ready for sod, landscaping, or the next project.',
    /** Real Wesley Chapel jobs: portfolio_items rows tagged city = 'Wesley Chapel'; alt text is the stored alt_text */
    photos: [
      {
        src: 'https://res.cloudinary.com/dsxjzbf2c/image/upload/v1794761722/mna-stump-portfolio/portfolio-1794761722231-k8s39kq4y.webp',
        alt: 'Tree stump ground down to ground level with wood chips and pine cones around it, with a stump grinder behind it in Wesley Chapel, FL',
        width: 739,
        height: 1600,
      },
      {
        src: 'https://res.cloudinary.com/dsxjzbf2c/image/upload/v1794761672/mna-stump-portfolio/portfolio-1794761671832-pcpsuktaa.webp',
        alt: 'Stump grinder cutting a tree stump surrounded by wood chips, with a pond and tall pine trees behind it in Wesley Chapel, FL',
        width: 739,
        height: 1600,
      },
      {
        src: 'https://res.cloudinary.com/dsxjzbf2c/image/upload/v1794761630/mna-stump-portfolio/portfolio-1794761630038-tucspzao4.webp',
        alt: 'Yellow stump grinder next to a tree stump in an open yard in Wesley Chapel, FL, with a white truck and trailer behind it',
        width: 739,
        height: 1600,
      },
    ],
    /** Local detail from Nick; rendered as H2 + paragraph between photos and FAQ */
    sections: [
      {
        heading: 'Newer neighborhoods, smaller lots',
        body: "A lot of Wesley Chapel is built out in the last twenty years: Meadow Pointe, Seven Oaks, Wiregrass Ranch and the communities off State Road 56 and Bruce B. Downs. The yards are tighter than the older parts of Hillsborough, so the stump is often a few feet from a driveway, a sidewalk or the neighbor's fence. We bring the right-sized machine for the space and grind below grade so you can sod or plant over it.",
      },
      {
        heading: 'Builder trees that outgrew the yard',
        body: 'The most common call here is a tree the builder put in that got too big for the lot: an oak or a pine lifting the sidewalk, crowding the house or dropping on the roof. Once it comes down, the stump and the surface roots are what is left in the way. We grind the stump and chase the roots that are heaving pavers or sod so the spot is usable again.',
      },
      {
        heading: 'HOA and gated communities',
        body: 'Most of our Wesley Chapel jobs are in HOA neighborhoods, and many are gated. Tell us the gate code or the guard-house arrangement when you book, and if your HOA wants the stump gone by a date, say so and we will work to it. We clean up the chips so the front yard is ready for an inspection the same day.',
      },
      {
        heading: 'Sandy ground and what we leave behind',
        body: 'Pasco soil is sandy, which makes grinding straightforward but means the hole settles. We fill it with the grindings and tamp it down, and we tell you if it will want a second top-up before sod. If you want the chips hauled instead of used as fill, we can do that too.',
      },
    ],
    /** Same shared FAQs as Tampa, with the city swapped in the cost question */
    faqs: [
      faqByQuestion('How do I get rid of a tree stump?'),
      {
        ...faqByQuestion('How much does stump grinding cost in Tampa?'),
        question: 'How much does stump grinding cost in Wesley Chapel?',
      },
      faqByQuestion('How long does it take to grind a stump?'),
    ],
    relatedCities: [
      { name: 'Tampa', path: '/stump-grinding-tampa-fl' },
      { name: 'Odessa', path: '/stump-grinding-odessa-fl' },
      { name: 'Temple Terrace', path: '/stump-grinding-temple-terrace-fl' },
      { name: 'Lutz', path: '/stump-grinding-lutz-fl' },
    ],
  },
  {
    slug: 'stump-grinding-brandon-fl',
    city: 'Brandon',
    county: 'Hillsborough',
    state: 'FL',
    path: '/stump-grinding-brandon-fl',
    title: 'Brandon, FL Stump Grinding & Removal | M&A Stump Grinding',
    h1: 'Stump Grinding and Removal in Brandon, FL',
    description:
      'Need a stump gone in Brandon, FL? M&A Stump Grinding grinds it below grade and cleans up after. Fully insured. Free estimates by call, text, or online.',
    intro:
      'M&A Stump Grinding works with Brandon homeowners and businesses to clear out leftover tree stumps. We grind the stump down below the surface, take care of the chips the way you prefer, and leave the spot ready for grass, plants, or whatever comes next.',
    /** Real Brandon jobs: portfolio_items rows tagged city = 'Brandon'; alt text is the stored alt_text */
    photos: [
      {
        src: 'https://res.cloudinary.com/dsxjzbf2c/image/upload/v1795029949/mna-stump-portfolio/portfolio-1795029949332-liia4yf4e.webp',
        alt: 'Stump grinder cutting into a large weathered tree stump on a lawn in Brandon, FL, with wood chips flying',
        width: 739,
        height: 1600,
      },
      {
        src: 'https://res.cloudinary.com/dsxjzbf2c/image/upload/v1795029969/mna-stump-portfolio/portfolio-1795029969770-etaotuhhq.webp',
        alt: 'Stump grinder parked beside a ground-down stump and loose soil on a front lawn in Brandon, FL, with a plywood sheet on the grass',
        width: 739,
        height: 1600,
      },
      {
        src: 'https://res.cloudinary.com/dsxjzbf2c/image/upload/v1795029988/mna-stump-portfolio/portfolio-1795029988511-zzi4hh15u.webp',
        alt: 'Large freshly cut tree stump with a stump grinder behind it in a waterfront backyard in Brandon, FL',
        width: 739,
        height: 1600,
      },
    ],
    /** Local detail from Nick; rendered as H2 + paragraph between photos and FAQ */
    sections: [
      {
        heading: 'Front yard or back yard',
        body: 'Most jobs are front-yard stumps, with some in backyards. Either way, we bring the equipment to get to the stump.',
      },
      {
        heading: 'What happens to the wood chips',
        body: "When the stump is ground, we spread the chips out neatly and fill the hole with what's left. If you'd rather not keep them, we can pick the chips up completely. We offer both.",
      },
      {
        heading: 'Before we arrive',
        body: 'Let us know about anything near the stump: rocks, concrete, or concrete or plastic borders. It helps us plan the job.',
      },
    ],
    /** Same shared FAQs as Tampa, with the city swapped in the cost question */
    faqs: [
      faqByQuestion('How do I get rid of a tree stump?'),
      {
        ...faqByQuestion('How much does stump grinding cost in Tampa?'),
        question: 'How much does stump grinding cost in Brandon?',
      },
      faqByQuestion('How long does it take to grind a stump?'),
    ],
    relatedCities: [
      { name: 'Tampa', path: '/stump-grinding-tampa-fl' },
      { name: 'Riverview', path: '/stump-grinding-riverview-fl' },
      { name: 'Valrico', path: '/stump-grinding-valrico-fl' },
      { name: 'Thonotosassa', path: '/stump-grinding-thonotosassa-fl' },
    ],
  },
  {
    slug: 'stump-grinding-odessa-fl',
    city: 'Odessa',
    county: 'Pasco',
    state: 'FL',
    path: '/stump-grinding-odessa-fl',
    title: 'Stump Grinding in Odessa, FL | M&A Stump Grinding',
    h1: 'Stump Grinding in Odessa, FL',
    description:
      'Stump grinding and stump removal in Odessa, FL. Fully insured, free estimates, and cleanup included. Call, text, or request an estimate online.',
    intro:
      'M&A Stump Grinding grinds stumps for Odessa homeowners and businesses. We take the stump below ground level, clean up the site, and leave your yard ready for sod, landscaping, or the next project.',
    /** Real Odessa jobs: portfolio_items rows tagged city = 'Odessa'; alt text is the stored alt_text */
    photos: [
      {
        src: 'https://res.cloudinary.com/dsxjzbf2c/image/upload/v1796771255/mna-stump-portfolio/portfolio-1796771254873-tbyq9nu5g.webp',
        alt: 'Stump grinding in Odessa, FL: large whole stump covered in sawdust with log nearby',
        width: 848,
        height: 1131,
      },
      {
        src: 'https://res.cloudinary.com/dsxjzbf2c/image/upload/v1796771251/mna-stump-portfolio/portfolio-1796771251575-e7xunnh1s.webp',
        alt: 'Stump grinding in Odessa, FL: grinder machine facing whole stump in grassy yard',
        width: 848,
        height: 1130,
      },
      {
        src: 'https://res.cloudinary.com/dsxjzbf2c/image/upload/v1796700060/mna-stump-portfolio/portfolio-1796700060215-rzva3028v.webp',
        alt: 'Stump grinder next to a freshly cut tree stump in a front yard in Odessa, FL',
        width: 848,
        height: 1131,
      },
    ],
    /** Local detail written by DDS with Nick's go-ahead (Dec 8, 2026), on the Wesley Chapel pattern; rendered as H2 + paragraph between photos and FAQ */
    sections: [
      {
        heading: 'Acreage, wooded lots and lake properties',
        body: 'Odessa sits in Pasco County where State Road 54 meets the Suncoast Parkway, and a lot of it is still older ranch homes on an acre or more, wooded lots and homes on private lakes like Lake Ann. On these properties the stump is often well back from the driveway, across the grass or between other trees. Tell us where it is and how we can get to it, and we bring the machine that fits.',
      },
      {
        heading: 'Starkey Ranch, Asturia and the newer communities',
        body: 'Across State Road 54, Starkey Ranch, Asturia and Arbor Lakes are newer neighborhoods where most homes went up after 2000. The yards are tighter, so the stump is usually close to a sidewalk, a fence or the house. We grind it below the surface so sod or a new planting can go right over the spot.',
      },
      {
        heading: 'Big oaks and what is left after',
        body: 'Established oaks line a lot of Odessa streets. When one comes down, what is left is a wide stump, surface roots and often a few log sections still sitting in the yard. We grind the stump and the roots near the surface, and you can keep the chips as fill or have us pick them up.',
      },
      {
        heading: 'Sandy ground and what we leave behind',
        body: 'Pasco soil is sandy, which makes grinding straightforward but means the hole settles. We fill it with the grindings and tamp it down, and we tell you if it will want a second top-up before sod.',
      },
    ],
    /** Same shared FAQs as Tampa, with the city swapped in the cost question */
    faqs: [
      faqByQuestion('How do I get rid of a tree stump?'),
      {
        ...faqByQuestion('How much does stump grinding cost in Tampa?'),
        question: 'How much does stump grinding cost in Odessa?',
      },
      faqByQuestion('How long does it take to grind a stump?'),
    ],
    relatedCities: [
      { name: 'Lutz', path: '/stump-grinding-lutz-fl' },
      { name: 'Wesley Chapel', path: '/stump-grinding-wesley-chapel-fl' },
      { name: 'Tampa', path: '/stump-grinding-tampa-fl' },
      { name: 'Temple Terrace', path: '/stump-grinding-temple-terrace-fl' },
    ],
  },
  {
    slug: 'stump-grinding-valrico-fl',
    city: 'Valrico',
    county: 'Hillsborough',
    state: 'FL',
    path: '/stump-grinding-valrico-fl',
    title: 'Stump Grinding in Valrico, FL | M&A Stump Grinding',
    h1: 'Stump Grinding in Valrico, FL',
    description:
      'Stump grinding and stump removal in Valrico, FL. Fully insured, free estimates, and cleanup included. Call, text, or request an estimate online.',
    intro:
      'M&A Stump Grinding grinds stumps for Valrico homeowners and businesses. We take the stump below ground level, clean up the site, and leave your yard ready for sod, landscaping, or the next project.',
    /** Real Valrico jobs: portfolio_items rows tagged city = 'Valrico'; alt text is the stored alt_text */
    photos: [
      {
        src: 'https://res.cloudinary.com/dsxjzbf2c/image/upload/v1796771368/mna-stump-portfolio/portfolio-1796771367956-e0b3xgk2n.webp',
        alt: 'Stump grinding in Valrico, FL: wide stump with exposed roots near grinder in front yard',
        width: 848,
        height: 1131,
      },
      {
        src: 'https://res.cloudinary.com/dsxjzbf2c/image/upload/v1796770988/mna-stump-portfolio/portfolio-1796770988736-3itr5kg7p.webp',
        alt: 'Stump grinding in Valrico, FL: whole stump with sawdust near grinder in front yard',
        width: 848,
        height: 1131,
      },
      {
        src: 'https://res.cloudinary.com/dsxjzbf2c/image/upload/v1796765424/mna-stump-portfolio/portfolio-1796765424551-2wzavwgpj.webp',
        alt: 'Stump grinding in Valrico, FL',
        width: 848,
        height: 1131,
      },
    ],
    /** Local detail written by DDS with Nick's go-ahead (Dec 8, 2026), on the Wesley Chapel pattern; rendered as H2 + paragraph between photos and FAQ */
    sections: [
      {
        heading: 'Established neighborhoods east of Brandon',
        body: 'Valrico is the unincorporated stretch of eastern Hillsborough County along State Road 60, between Brandon and Plant City. Bloomingdale, Buckhorn and Lithia Ridge are established neighborhoods, many with homes on larger lots and mature trees. A tree that has been growing there for decades leaves a stump to match.',
      },
      {
        heading: 'Wide stumps with roots at the surface',
        body: 'The stumps we see in Valrico front yards are often wide, with roots showing above the grass around them. We grind the stump below the surface and follow the roots that are lifting the lawn, so the spot is level enough to fill in and replant.',
      },
      {
        heading: 'Gated and HOA communities',
        body: 'River Hills is gated, and several other Valrico neighborhoods have an HOA. Tell us the gate code or the guard-house arrangement when you book. If your HOA wants the stump gone by a date, say so and we will work to it.',
      },
      {
        heading: 'What happens to the wood chips',
        body: "When the stump is ground, we spread the chips out neatly and fill the hole with what's left. If you'd rather not keep them, we can pick the chips up completely. We offer both.",
      },
    ],
    /** Same shared FAQs as Tampa, with the city swapped in the cost question */
    faqs: [
      faqByQuestion('How do I get rid of a tree stump?'),
      {
        ...faqByQuestion('How much does stump grinding cost in Tampa?'),
        question: 'How much does stump grinding cost in Valrico?',
      },
      faqByQuestion('How long does it take to grind a stump?'),
    ],
    relatedCities: [
      { name: 'Brandon', path: '/stump-grinding-brandon-fl' },
      { name: 'Riverview', path: '/stump-grinding-riverview-fl' },
      { name: 'Thonotosassa', path: '/stump-grinding-thonotosassa-fl' },
      { name: 'Tampa', path: '/stump-grinding-tampa-fl' },
    ],
  },
  {
    slug: 'stump-grinding-brooksville-fl',
    city: 'Brooksville',
    county: 'Hernando',
    state: 'FL',
    path: '/stump-grinding-brooksville-fl',
    title: 'Stump Grinding in Brooksville, FL | M&A Stump Grinding',
    h1: 'Stump Grinding in Brooksville, FL',
    description:
      'Stump grinding and stump removal in Brooksville, FL. Fully insured, free estimates, and cleanup included. Call, text, or request an estimate online.',
    intro:
      'M&A Stump Grinding grinds stumps for Brooksville homeowners and businesses. We take the stump below ground level, clean up the site, and leave your yard ready for sod, landscaping, or the next project.',
    /** Real Brooksville jobs: portfolio_items rows tagged city = 'Brooksville'; alt text is the stored alt_text */
    photos: [
      {
        src: 'https://res.cloudinary.com/dsxjzbf2c/image/upload/v1796904026/mna-stump-portfolio/portfolio-1796904026716-g0enb8g3a.webp',
        alt: 'Stump grinding in Brooksville, FL: grinder behind whole stump beside chain link fence near trees',
        width: 1600,
        height: 1200,
      },
      {
        src: 'https://res.cloudinary.com/dsxjzbf2c/image/upload/v1796904023/mna-stump-portfolio/portfolio-1796904023805-5tkgtu7g9.webp',
        alt: 'Stump grinding in Brooksville, FL: grinder facing flat stump and ground patch in front lawn',
        width: 1600,
        height: 1200,
      },
      {
        src: 'https://res.cloudinary.com/dsxjzbf2c/image/upload/v1796770824/mna-stump-portfolio/portfolio-1796770824666-t0qjp3trt.webp',
        alt: 'Stump grinding in Brooksville, FL: grinder beside stump and bare ground patch near corner',
        width: 1600,
        height: 1200,
      },
    ],
    /** Local detail from Nick; rendered as H2 + paragraph between photos and FAQ */
    sections: [
      {
        heading: 'A county seat with room to grow',
        body: 'Brooksville is the county seat of Hernando County, a residential and commercial community spread across 10.9 square miles. Lots here run from single family homes to manufactured homes, so many yards have a mix of open ground, mature trees, and room for new landscaping once old stumps are cleared.',
      },
      {
        heading: 'From downtown blocks to acreage pockets',
        body: 'Downtown Brooksville, centered on ZIP code 34601, is the historic and governmental heart of Hernando County. Subdivisions range from acreage-style pockets like Crowell Acres and Dogwood Estates to tighter lots, so some yards offer wide open space and others call for careful work around fences and close property lines.',
      },
      {
        heading: 'Stumps cleared across Brooksville yards',
        body: 'In Brooksville yards, the grinder has worked behind a whole stump beside a chain link fence, ground down a flat stump into a bare patch in a front lawn, and cleared a stump near a corner of the yard. Each time, the stump is ground below the surface so the spot can be filled in and replanted.',
      },
      {
        heading: 'What happens to the wood chips',
        body: "When the stump is ground, we spread the chips out neatly and fill the hole with what's left. If you'd rather not keep them, we can pick the chips up completely. We offer both.",
      },
    ],
    /** Same shared FAQs as Tampa, with the city swapped in the cost question */
    faqs: [
      faqByQuestion('How do I get rid of a tree stump?'),
      {
        ...faqByQuestion('How much does stump grinding cost in Tampa?'),
        question: 'How much does stump grinding cost in Brooksville?',
      },
      faqByQuestion('How long does it take to grind a stump?'),
    ],
    relatedCities: [
      { name: 'Tampa', path: '/stump-grinding-tampa-fl' },
      { name: 'Valrico', path: '/stump-grinding-valrico-fl' },
      { name: 'Odessa', path: '/stump-grinding-odessa-fl' },
      { name: 'Brandon', path: '/stump-grinding-brandon-fl' },
    ],
  },
  {
    slug: 'stump-grinding-clearwater-fl',
    city: 'Clearwater',
    county: 'Pinellas',
    state: 'FL',
    path: '/stump-grinding-clearwater-fl',
    title: 'Stump Grinding in Clearwater, FL | M&A Stump Grinding',
    h1: 'Stump Grinding in Clearwater, FL',
    description:
      'Stump grinding and stump removal in Clearwater, FL. Fully insured, free estimates, and cleanup included. Call, text, or request an estimate online.',
    intro:
      'M&A Stump Grinding grinds stumps for Clearwater homeowners and businesses. We take the stump below ground level, clean up the site, and leave your yard ready for sod, landscaping, or the next project.',
    /** Real Clearwater jobs: portfolio_items rows tagged city = 'Clearwater'; alt text is the stored alt_text */
    photos: [
      {
        src: 'https://res.cloudinary.com/dsxjzbf2c/image/upload/v1797030926/mna-stump-portfolio/portfolio-1797030926491-hy5w9cmyv.webp',
        alt: 'Stump grinding in Clearwater, FL: machine beside low stump along muddy fence line',
        width: 1131,
        height: 848,
      },
      {
        src: 'https://res.cloudinary.com/dsxjzbf2c/image/upload/v1797030923/mna-stump-portfolio/portfolio-1797030923648-k0c12rldg.webp',
        alt: 'Stump grinding in Clearwater, FL: grinder machine beside narrow stump near fence gate path',
        width: 1131,
        height: 848,
      },
      {
        src: 'https://res.cloudinary.com/dsxjzbf2c/image/upload/v1797030919/mna-stump-portfolio/portfolio-1797030919686-aeh92r7de.webp',
        alt: 'Stump grinding in Clearwater, FL: grinder wheel raised above whole stump near fence posts',
        width: 1131,
        height: 848,
      },
    ],
    /** Local detail from Nick; rendered as H2 + paragraph between photos and FAQ */
    sections: [
      {
        heading: "Clearwater's lots and setting",
        body: 'Clearwater is the county seat of Pinellas County, sitting west of Tampa with the Gulf of Mexico to its west and Tampa Bay to the southeast. The city covers 39.2 square miles, with 25.6 square miles of land. Older sections like Harbor Oaks sit on a bluff overlooking Clearwater Harbor, where yards often hold mature trees and old stumps from past clearing.',
      },
      {
        heading: 'Named areas and tighter yard work',
        body: 'Clearwater includes named areas such as Sand Key, Old Bay District, Coachman, Countryside, Northridge, Clearwater Beach, Island Estates, Downtown Clearwater, Morningside Estates, Greenbriar, Ambleside, Ashland Heights, Aspen Trail, Avondale, Bayside, Bayside Pointe, Beckett Lake Estates, and Bel-Keene. Working a yard in any of these areas can mean fences, gates, and paths to work around.',
      },
      {
        heading: 'Stumps ground out in local yards',
        body: 'In recent jobs around Clearwater, the grinder wheel worked beside a low stump along a muddy fence line, in a narrow side path next to a small exposed stump, and above a whole stump near wooden fence posts. Once ground below the surface, each spot was left level and ready for the yard to be used again.',
      },
      {
        heading: 'What happens to the wood chips',
        body: "When the stump is ground, we spread the chips out neatly and fill the hole with what's left. If you'd rather not keep them, we can pick the chips up completely. We offer both.",
      },
    ],
    /** Same shared FAQs as Tampa, with the city swapped in the cost question */
    faqs: [
      faqByQuestion('How do I get rid of a tree stump?'),
      {
        ...faqByQuestion('How much does stump grinding cost in Tampa?'),
        question: 'How much does stump grinding cost in Clearwater?',
      },
      faqByQuestion('How long does it take to grind a stump?'),
    ],
    relatedCities: [
      { name: 'Tampa', path: '/stump-grinding-tampa-fl' },
      { name: 'Brooksville', path: '/stump-grinding-brooksville-fl' },
      { name: 'Valrico', path: '/stump-grinding-valrico-fl' },
      { name: 'Odessa', path: '/stump-grinding-odessa-fl' },
    ],
  },
]

export function getLocationBySlug(slug) {
  return LOCATIONS.find((loc) => loc.slug === slug) || null
}

/** Map display city name → location path when a page exists */
export const LOCATION_PATH_BY_CITY = Object.fromEntries(
  LOCATIONS.map((loc) => [loc.city, loc.path])
)

export function locationPathForCity(city) {
  return LOCATION_PATH_BY_CITY[city] || '/'
}

export function buildLocationFaqSchema(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: (faqs || []).map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}
