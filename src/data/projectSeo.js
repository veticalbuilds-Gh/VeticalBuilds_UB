import { normalizeProjectType, normalizeText } from '@/lib/seo';

/**
 * Verified per-project SEO metadata overrides keyed by exact Sanity slug.
 * Strictly aligned with actual Sanity project records (no fabricated prices,
 * ratings, approvals, or configurations).
 */
export const PROJECT_SEO_MAP = {
  'sobha-one-world': {
    title: 'Sobha One World – Apartments on Old Madras Road',
    metaDescription:
      'Explore Sobha One World off Old Madras Road, East Bengaluru. RERA-approved 1, 2, 3 & 4 BHK apartments across 48 acres with 80% open space.',
    primaryKeyword: 'Sobha One World Old Madras Road Bangalore',
    h1: 'Sobha One World – 1, 2, 3 & 4 BHK Apartments on Old Madras Road',
    displayLocation: 'Old Madras Road, Greater Whitefield, East Bengaluru',
    categoryLabel: 'Apartments',
    introParagraph:
      'Sobha One World brings 48 acres of integrated township living to Greater Whitefield off Old Madras Road (OMR), East Bengaluru. Featuring 1, 2, 3 & 4 BHK residences across 14 towers with 80% open space, six continent-themed landscape zones, and a 90-meter cricket ground, it suits homebuyers and investors seeking connectivity to Whitefield, STRR, and the airport corridor.',
    faqs: [
      {
        q: 'What apartment configurations are available at Sobha One World?',
        a: 'Sobha One World offers 1, 2, 3 & 4 BHK apartments ranging from 734 sqft to 2,416 sqft.',
      },
      {
        q: 'Where is Sobha One World located?',
        a: 'It is located off Old Madras Road (OMR) in Greater Whitefield, East Bengaluru, with access to STRR, Whitefield, and the airport.',
      },
      {
        q: 'Is Sobha One World RERA approved and when is possession?',
        a: 'According to current project details, Sobha One World is RERA approved and under construction with handover scheduled for July 2032.',
      },
    ],
  },
  'mahendra-solterra': {
    title: 'Mahendra Solterra – 3 BHK Flats in Electronic City Ph 2',
    metaDescription:
      'Mahendra Solterra offers RERA & BMRDA-approved 3 BHK apartments in Electronic City Phase 2 across 8.4 acres with 84% open space & dual clubhouses.',
    primaryKeyword: 'Mahendra Solterra Electronic City Phase 2',
    h1: 'Mahendra Solterra – 3 BHK Apartments in Electronic City Phase 2',
    displayLocation: 'Heelalige Main Road, Electronic City Phase 2, Bengaluru',
    categoryLabel: 'Apartments',
    introParagraph:
      'Mahendra Solterra is an exclusive 3 BHK residential community by M5 Mahendra Group on Heelalige Main Road, Ananth Nagar, Electronic City Phase 2. Spread across 8.4 acres with 522 zero-common-wall MIVAN homes, 84% open space, a 24,000 sq. ft. urban forest, and dual clubhouses spanning 50,000 sq. ft., it is built for spacious family living near Hosur Road and Bommasandra Metro.',
    faqs: [
      {
        q: 'What unit sizes are offered at Mahendra Solterra?',
        a: 'Mahendra Solterra exclusively offers 3 BHK luxury apartments sized between 1,354 sqft and 2,029 sqft.',
      },
      {
        q: 'What approvals does Mahendra Solterra hold?',
        a: 'Mahendra Solterra is RERA and BMRDA approved. Verify the exact RERA registration number and latest status with Vetical Builds during your enquiry.',
      },
      {
        q: 'How is connectivity from Mahendra Solterra?',
        a: 'Located in Ananth Nagar, Electronic City Phase 2, the project offers quick access to Hosur Road, Bommasandra Metro, and major IT campuses.',
      },
    ],
  },
  'the-lake-terrace': {
    title: 'The Lake Terrace – Ready 2, 3 BHK & Duplex, Electronic City',
    metaDescription:
      'Discover The Lake Terrace by Keya Homes in Electronic City Phase 1. Ready-to-move, RERA & BDA-approved 2 & 3 BHK flats and duplex homes with lake views.',
    primaryKeyword: 'The Lake Terrace Electronic City Phase 1',
    h1: 'The Lake Terrace – Ready-to-Move Apartments & Duplexes in Electronic City',
    displayLocation: '100 Feet Road, Neotown, Electronic City Phase 1, Bengaluru',
    categoryLabel: 'Apartments',
    introParagraph:
      'The Lake Terrace by Keya Homes is a ready-to-move lakefront community on 100 Feet Road, Neotown, Electronic City, Bengaluru. With 2 & 3 BHK apartments, spacious duplex residences, 65+ lifestyle amenities, and indoor sports including badminton, squash, pickleball, and basketball, it combines immediate possession with peaceful waterside family living.',
    faqs: [
      {
        q: 'Is The Lake Terrace ready to move in?',
        a: 'Yes, The Lake Terrace is listed as ready to move, with RERA and BDA approvals.',
      },
      {
        q: 'What home types are available at The Lake Terrace?',
        a: 'Buyers can choose from 2 BHK, 3 BHK apartments, and duplex homes sized between 1,280 and 2,450 sqft.',
      },
      {
        q: 'What is the starting price of The Lake Terrace?',
        a: 'Indicative starting prices are ₹1.27 Cr for 2 BHK, ₹1.7 Cr for 3 BHK, and ₹2.5 Cr for duplex homes. Contact Vetical Builds for current unit availability.',
      },
    ],
  },
  'habulus-tranquil': {
    title: 'Habulus Tranquil – 2 & 3 BHK Apartments, Electronic City',
    metaDescription:
      'Explore Habulus Tranquil in Electronic City Phase 1. RERA & BDA-approved 2 & 3 BHK apartments with a 20,000 sqft clubhouse, 5 mins to Infosys & Wipro.',
    primaryKeyword: 'Habulus Tranquil Electronic City Phase 1',
    h1: 'Habulus Tranquil – 2 & 3 BHK Apartments in Electronic City Phase 1',
    displayLocation: 'Electronic City Phase 1, South Bengaluru',
    categoryLabel: 'Apartments',
    introParagraph:
      'Habulus Tranquil places modern 2 & 3 BHK residences in the heart of Electronic City Phase 1, just five minutes from Infosys and Wipro. With sizes ranging from 1,223 to 1,781 sq. ft., a 20,000 sq. ft. clubhouse, smart home automation, landscaped gardens, and 40+ lifestyle amenities, it balances daily IT-corridor convenience with calm residential living.',
    faqs: [
      {
        q: 'Where is Habulus Tranquil located?',
        a: 'Habulus Tranquil is situated in Electronic City Phase 1, South Bengaluru, roughly 5 minutes from Infosys and Wipro campuses.',
      },
      {
        q: 'What are the configurations and sizes at Habulus Tranquil?',
        a: 'The project features 2 & 3 BHK apartments ranging from 1,223 to 1,781 sq. ft., with indicative pricing from ₹1.2 Cr (2 BHK) and ₹1.6 Cr (3 BHK).',
      },
      {
        q: 'When is Habulus Tranquil possession expected?',
        a: 'Habulus Tranquil is currently under construction with possession listed as December 2028. It holds RERA and BDA approvals.',
      },
    ],
  },
  'mahindra-arto-helix': {
    title: 'Mahindra Arto Helix – 3 BHK Suites, Electronic City Ph 1',
    metaDescription:
      'Discover Mahindra Arto Helix on Neeladri Neo-Town Road, Electronic City Phase 1. RERA & BDA-approved 3 BHK apartments with 86% open space.',
    primaryKeyword: 'Mahindra Arto Helix Electronic City Phase 1',
    h1: 'Mahindra Arto Helix – 3 BHK Apartments on Neeladri Neo-Town Road',
    displayLocation: 'Neeladri Neo-Town Road, Electronic City Phase 1, Bengaluru',
    categoryLabel: 'Apartments',
    introParagraph:
      'Spread across 3.75 acres on Neeladri Neo-Town Road in Electronic City Phase 1, Mahindra Arto Helix focuses on natural light, ventilation, and privacy. With 86% open space, thoughtfully positioned balconies that never overlook one another, and dedicated sports and wellness amenities, these 3 BHK suites offer calm high-rise living near Bengaluru’s leading IT employers.',
    faqs: [
      {
        q: 'What apartment configurations are offered at Mahindra Arto Helix?',
        a: 'Mahindra Arto Helix offers 3 BHK apartments ranging from 1,160 to 1,820 sq. ft.',
      },
      {
        q: 'What are the approvals and handover date for Mahindra Arto Helix?',
        a: 'The project is RERA and BDA approved, currently under construction, with handover scheduled for June 2028.',
      },
      {
        q: 'What is the starting price for a 3 BHK at Mahindra Arto Helix?',
        a: 'Indicative starting price for 3 BHK residences is ₹1.6 Cr. Contact Vetical Builds for latest floor plans and pricing.',
      },
    ],
  },
  'habulus-oasis-grove': {
    title: 'Habulus Oasis Grove – 2 & 3 BHK Flats, Electronic City Ph 1',
    metaDescription:
      'Habulus Oasis Grove in Electronic City Phase 1 features RERA & BDA-approved 2 & 3 BHK zero-common-wall flats, 80% open space & 40,000 sqft clubhouse.',
    primaryKeyword: 'Habulus Oasis Grove Electronic City',
    h1: 'Habulus Oasis Grove – Zero-Common-Wall 2 & 3 BHK Apartments',
    displayLocation: 'Maragondanahalli Road, Electronic City Phase 1, Bengaluru',
    categoryLabel: 'Apartments',
    introParagraph:
      'Habulus Oasis Grove is a MIVAN-constructed high-rise community by Habulus Group on Maragondanahalli Road, Electronic City Phase 1. Featuring 2 & 3 BHK zero-common-wall homes, over 80% open space, and a 40,000+ sq. ft. clubhouse, it connects residents quickly to Infosys, Wipro, NICE Road, and Bommasandra Metro Station.',
    faqs: [
      {
        q: 'What is special about the apartment layout at Habulus Oasis Grove?',
        a: 'The project uses MIVAN construction with zero-common-wall 2 & 3 BHK floor plans ranging from 1,197 sqft to 2,010 sqft.',
      },
      {
        q: 'Is Habulus Oasis Grove RERA and BDA approved?',
        a: 'Yes, project records list Habulus Oasis Grove as RERA and BDA approved, with handover scheduled for March 2031.',
      },
      {
        q: 'What is the starting price at Habulus Oasis Grove?',
        a: 'Prices start from ₹1.19 Cr onwards. Book a site visit with Vetical Builds for detailed cost sheets.',
      },
    ],
  },
  'navami-kudlu-one': {
    title: 'Navami Kudlu One – 2, 2.5 & 3 BHK Apartments, Kudlu Gate',
    metaDescription:
      'Explore Navami Kudlu One in South Bengaluru near Kudlu Gate. Boutique single-tower 2, 2.5 & 3 BHK apartments with rooftop pool & 65% open space.',
    primaryKeyword: 'Navami Kudlu One South Bengaluru',
    h1: 'Navami Kudlu One – Boutique High-Rise Apartments in South Bengaluru',
    displayLocation: 'Near Kudlu Gate, Hosur Road, South Bengaluru',
    categoryLabel: 'Apartments',
    introParagraph:
      'Navami Kudlu One is a boutique 1.5-acre single-tower development in South Bengaluru rising 24 floors with just 146 residences. Offering 2, 2.5 & 3 BHK homes, 65% open space, and a rooftop swimming pool, it provides easy access to HSR Layout, Outer Ring Road, Silk Board, and Electronic City.',
    faqs: [
      {
        q: 'How many apartments are in Navami Kudlu One?',
        a: 'Navami Kudlu One is a low-density single-tower development featuring 146 residences across 24 floors.',
      },
      {
        q: 'What is the approval status of Navami Kudlu One?',
        a: 'Navami Kudlu One is currently in pre-launch stage and RERA approval is awaited. Please verify current approval status before booking.',
      },
      {
        q: 'What configurations and indicative prices are available?',
        a: 'The project plans 2, 2.5 & 3 BHK apartments (1,295–1,850 sqft) with indicative pricing starting at ₹1.8 Cr onwards and target handover in 2029.',
      },
    ],
  },
  'abhee-celestial-city': {
    title: 'Abhee Celestial City – Apartments near Sarjapur, Bengaluru',
    metaDescription:
      'Explore Abhee Celestial City in East Bengaluru near Sarjapur & Greenwood High. RERA & BDA-approved 2, 2.5 & 3 BHK apartments with rooftop infinity pool.',
    primaryKeyword: 'Abhee Celestial City Sarjapur Road',
    h1: 'Abhee Celestial City – 2, 2.5 & 3 BHK Apartments in East Bengaluru',
    displayLocation: 'Sarjapur Road, East Bengaluru',
    categoryLabel: 'Apartments',
    introParagraph:
      'Located beside Greenwood High International School in East Bengaluru’s Sarjapur corridor, Abhee Celestial City delivers high-rise 2, 2.5 & 3 BHK apartments ranging from 1,345 to 1,990 sq. ft. Amenities include a rooftop infinity pool, jogging track, mini theatre, indoor badminton, co-working space, and yoga deck.',
    faqs: [
      {
        q: 'Where is Abhee Celestial City situated?',
        a: 'Abhee Celestial City is in East Bengaluru near Sarjapur, right behind Greenwood High International School.',
      },
      {
        q: 'What unit types are available at Abhee Celestial City?',
        a: 'The community offers 2, 2.5 & 3 BHK apartments sized between 1,345 and 1,990 sq. ft.',
      },
      {
        q: 'When is possession and what approvals does it have?',
        a: 'Abhee Celestial City is RERA and BDA approved, currently under construction with handover scheduled for June 2029.',
      },
    ],
  },
  'provident-botanico-puravankara-group': {
    title: 'Provident Botanico – 2 & 3 BHK Flats, Soukya Rd Whitefield',
    metaDescription:
      'Discover Provident Botanico by Puravankara on Soukya Road, Whitefield. RERA-approved 2 & 3 BHK biophilic apartments across 17 acres & 70% open space.',
    primaryKeyword: 'Provident Botanico Soukya Road Whitefield',
    h1: 'Provident Botanico – 2 & 3 BHK Apartments on Soukya Road, Whitefield',
    displayLocation: 'Soukya Road, Whitefield, East Bengaluru',
    categoryLabel: 'Apartments',
    introParagraph:
      'Provident Botanico by Puravankara Group is a 17-acre biophilic residential community on Soukya Road, Whitefield. Spanning 9 high-rise towers with over 70% open green space, a 20,000 sq. ft. clubhouse, bio pond, rain tree plaza, and skating rink, it connects seamlessly to ITPL and Hopefarm Metro Station.',
    faqs: [
      {
        q: 'Who is the developer of Provident Botanico?',
        a: 'Provident Botanico is developed by Provident Housing (Puravankara Group) on Soukya Road, Whitefield.',
      },
      {
        q: 'What apartment configurations and prices are offered?',
        a: 'It offers 2 & 3 BHK Comfort and Grand apartments (986–1,494 sqft) starting from ₹1.6 Cr onwards.',
      },
      {
        q: 'Is Provident Botanico RERA approved?',
        a: 'Yes, Provident Botanico is listed as RERA approved, under construction, with handover expected mid-2028.',
      },
    ],
  },
  'urbanise-parks-ridge': {
    title: 'Urbanise Parks Ridge – BDA Villa Plots, Electronic City Ph 1',
    metaDescription:
      'Explore Urbanise Parks Ridge in Hulimangala, Electronic City Phase 1. RERA & BDA-approved 30×40 & 30×50 gated villa plots across 6.5 acres.',
    primaryKeyword: 'Urbanise Parks Ridge Electronic City',
    h1: 'Urbanise Parks Ridge – BDA-Approved Gated Villa Plots in Electronic City',
    displayLocation: 'Hulimangala, Electronic City Phase 1, South Bengaluru',
    categoryLabel: 'Plots',
    introParagraph:
      'Urbanise Parks Ridge is a 6.5-acre BDA & RERA-approved plotted enclave by Urbanize Group in Hulimangala near Electronic City Phase 1. Featuring 102–103 low-density villa plots (30×40, 30×50, and odd sizes), roughly 46% open green space, and a 19,000 sq. ft. clubhouse, it sits minutes from Ryan International School, Infosys, Biocon, and Neeladri Road.',
    faqs: [
      {
        q: 'What plot dimensions are available at Urbanise Parks Ridge?',
        a: 'Urbanise Parks Ridge offers 30×40, 30×50, and odd-dimension villa plots starting from 1,200 sqft to 1,500+ sqft.',
      },
      {
        q: 'What is the approval status and price per sq. ft.?',
        a: 'The development is RERA and BDA approved, currently in pre-launch, with indicative pricing around ₹7,600 per sq. ft. and handover expected September 2027.',
      },
      {
        q: 'Where is Urbanise Parks Ridge located?',
        a: 'It is located in Hulimangala, off Electronic City Phase 1, South Bengaluru.',
      },
    ],
  },
  'evershine-stone-park': {
    title: 'Evershine Stone Park – BDA Villas, Electronic City Phase 1',
    metaDescription:
      'Explore Evershine Stone Park near Electronic City Phase 1. BDA & RERA-approved 3 BHK gated villas (2,448–2,466 sqft) with high UDS & no common walls.',
    primaryKeyword: 'Evershine Stone Park Electronic City',
    h1: 'Evershine Stone Park – BDA-Approved Villas near Electronic City Phase 1',
    displayLocation: 'Near Electronic City Phase 1, South Bengaluru',
    categoryLabel: 'Villas',
    introParagraph:
      'Evershine Stone Park brings together 117 gated villas near Electronic City Phase 1 with high undivided land share (~160% UDS), BDA approval, and zero common walls. Close to Infosys, Wipro, Jigani, and Bommasandra, it is designed for families who prioritize privacy, land value, and gated community amenities.',
    faqs: [
      {
        q: 'What villa sizes are available at Evershine Stone Park?',
        a: 'Evershine Stone Park features 3 BHK villas sized between 2,448 and 2,466 sqft, starting at ₹2.7 Cr onwards.',
      },
      {
        q: 'What approvals does Evershine Stone Park have?',
        a: 'Project records confirm BDA and RERA approvals, with possession targeted by 2030.',
      },
      {
        q: 'What sports and leisure amenities are planned?',
        a: 'Amenities include a swimming pool, kids pool, badminton court, pickleball court, cricket net, outdoor gym, and flower garden.',
      },
    ],
  },
  'plots-near-electronic-city-phase-1': {
    title: 'BDA Residential Plots in Nanjapura, Electronic City Ph 1',
    metaDescription:
      'Discover RERA, BDA & A-Khata residential plots in Nanjapura near Electronic City Phase 1. 30×40 & 30×50 gated villa plots starting ₹8,500/sqft.',
    primaryKeyword: 'BDA plots Nanjapura Electronic City Phase 1',
    h1: 'Residential Villa Plots in Nanjapura near Electronic City Phase 1',
    displayLocation: 'Nanjapura, Near Electronic City Phase 1, Bengaluru',
    categoryLabel: 'Plots',
    introParagraph:
      'Located in Nanjapura near Electronic City Phase 1, these thoughtfully planned residential villa plots offer connectivity toward Bommasandra, Jigani, and Bannerghatta. With RERA, BDA, and A-Khata documentation, the gated enclave gives buyers and investors an opportunity to build a custom home or hold a well-connected South Bengaluru land asset.',
    faqs: [
      {
        q: 'Are the Nanjapura plots BDA approved and A-Khata?',
        a: 'Yes, project records list RERA, BDA, and A-Khata status. Vetical Builds can assist with document verification during a site visit.',
      },
      {
        q: 'What plot sizes are offered?',
        a: 'Listed plot areas range from 1,100–1,200 sqft, with 30×40 and 30×50 options mentioned in the project overview.',
      },
      {
        q: 'What is the indicative price per sq. ft.?',
        a: 'Pricing is listed at ₹8,500 per sq. ft. Contact Vetical Builds for current plot availability and site inspection.',
      },
    ],
  },
  'puravankara-the-sound-of-water': {
    title: 'Puravankara The Sound of Water – Villas, South Bengaluru',
    metaDescription:
      'Ready-to-move 3 & 4 BHK luxury villas at Puravankara The Sound of Water off Bannerghatta Road. 20 acres, 75-ft waterfall, RERA & BDA approved.',
    primaryKeyword: 'Puravankara The Sound of Water Bannerghatta Road',
    h1: 'Puravankara The Sound of Water – Ready-to-Move Villas in South Bengaluru',
    displayLocation: 'Off Bannerghatta Road, Near NICE Junction, South Bengaluru',
    categoryLabel: 'Villas',
    introParagraph:
      'Puravankara The Sound of Water is a 20-acre tropical water-themed villa township off Bannerghatta Road near NICE Junction. With 207 ready-to-move 3 & 4 BHK duplex and triplex villas, private backyard gardens, a signature 75-foot waterfall, and an Aqua Clubhouse, it delivers resort-style living with strong access to Electronic City.',
    faqs: [
      {
        q: 'Is Puravankara The Sound of Water ready to move?',
        a: 'Yes, the villas are ready to move and backed by RERA and BDA approvals.',
      },
      {
        q: 'What are the villa sizes and starting prices?',
        a: 'The community features 3 & 4 BHK villas from 3,009 to 5,516 sqft, starting at ₹5.0 Cr onwards.',
      },
      {
        q: 'What makes this township unique?',
        a: 'Key highlights include a 75-ft entrance waterfall, flowing water streams, an Aqua Clubhouse, Garden of Five Senses, and private backyard gardens.',
      },
    ],
  },
  'dhruvija-gopura': {
    title: 'Dhruvija Gopura – Flats in KIADB Aerospace Park, Bengaluru',
    metaDescription:
      'Explore Dhruvija Gopura at KIADB Aerospace Park, North Bengaluru. RERA-approved 1, 2 & 3 BHK MIVAN apartments with skydeck pool & 20,000 sqft clubhouse.',
    primaryKeyword: 'Dhruvija Gopura KIADB Aerospace Park',
    h1: 'Dhruvija Gopura – 1, 2 & 3 BHK Apartments in KIADB Aerospace Park',
    displayLocation: 'KIADB Aerospace Park, Bagaluru, North Bengaluru',
    categoryLabel: 'Apartments',
    introParagraph:
      'Dhruvija Gopura is a 2-acre MIVAN-constructed residential apartment community in KIADB Aerospace Park, Bagaluru, North Bengaluru. Rising G+17 floors across two towers with 250 Vastu-compliant 1, 2 & 3 BHK homes, a 20,000 sq. ft. clubhouse, and a rooftop skydeck infinity pool, it targets buyers looking at Bengaluru’s fast-growing airport corridor.',
    faqs: [
      {
        q: 'What apartment configurations are available at Dhruvija Gopura?',
        a: 'Dhruvija Gopura offers 1, 2 & 3 BHK apartments sized from 1,005 sqft to 1,980 sqft.',
      },
      {
        q: 'What is the starting price and handover timeline?',
        a: 'Indicative prices start from ₹1.1 Cr onwards, with RERA approval in place and handover scheduled for March 2032.',
      },
      {
        q: 'How close is Dhruvija Gopura to the airport?',
        a: 'Situated in KIADB Aerospace Park, Bagaluru, the project enjoys direct SH-104 corridor connectivity to Kempegowda International Airport.',
      },
    ],
  },
  'tru-aquapolis': {
    title: 'TRU Aquapolis – 3 & 4 BHK Lakefront Flats, Varthur Road',
    metaDescription:
      'Explore TRU Aquapolis on Varthur Main Road, Whitefield. RERA & BBMP-approved 3 & 4 BHK lake-facing apartments across 8.25 acres with 90+ amenities.',
    primaryKeyword: 'TRU Aquapolis Varthur Main Road Whitefield',
    h1: 'TRU Aquapolis – 3 & 4 BHK Lakefront Apartments on Varthur Main Road',
    displayLocation: 'Varthur Main Road, Whitefield, East Bengaluru',
    categoryLabel: 'Apartments',
    introParagraph:
      'TRU Aquapolis by TRU Dwellings is an 8.25-acre high-rise enclave overlooking Varthur Lake in East Bengaluru. Comprising 7 towers and 666 Vastu-compliant zero-common-wall 3 & 4 BHK residences, ~80% open space, and dual clubhouses spanning 70,000+ sq. ft., it offers lakeside comfort minutes from Prestige Tech Forest and ITPL.',
    faqs: [
      {
        q: 'What sizes and configurations are available at TRU Aquapolis?',
        a: 'TRU Aquapolis offers 3 & 4 BHK apartments ranging between 1,575 and 2,590 sqft, starting from ₹2.3 Cr onwards.',
      },
      {
        q: 'What approvals does TRU Aquapolis hold?',
        a: 'Project records confirm RERA and BBMP approvals, with handover scheduled for April 2029.',
      },
      {
        q: 'What amenities are featured at TRU Aquapolis?',
        a: 'Highlights include dual clubhouses (70,000+ sq. ft.), 90+ amenities, mini-theatre, indoor sports courts, creche, EV charging, and Varthur Lake views.',
      },
    ],
  },
  'godrej-florenne': {
    title: 'Godrej Florenne – 4 & 5 BHK Rowhouses, Whitefield',
    metaDescription:
      'Discover Godrej Florenne off Soukya Road, Whitefield. RERA-approved 4 & 5 BHK French-inspired rowhouses across 20 acres with private lifts.',
    primaryKeyword: 'Godrej Florenne Soukya Road Whitefield',
    h1: 'Godrej Florenne – 4 & 5 BHK Rowhouses off Soukya Road, Whitefield',
    displayLocation: 'Off Soukya Road, Whitefield, East Bengaluru',
    categoryLabel: 'Villas',
    introParagraph:
      'Godrej Florenne is a 20-acre French-inspired rowhouse community by Godrej Properties off Soukya Road, Whitefield. Designed by Hafeez Contractor with 242 ultra-spacious 4 & 5 BHK residences, private lifts, open-to-sky courtyards, and a 22,000 sq. ft. clubhouse, it connects East Bengaluru luxury living to NH 648, ITPL, and Hope Farm Junction.',
    faqs: [
      {
        q: 'What home configurations are available at Godrej Florenne?',
        a: 'Godrej Florenne offers 4 & 5 BHK luxury rowhouses ranging from 3,700 sqft to 5,500 sqft.',
      },
      {
        q: 'What is the starting price and possession date?',
        a: 'Indicative pricing begins at ₹5.15 Cr onwards. The RERA-approved community is under construction with handover scheduled for October 2030.',
      },
      {
        q: 'Who designed Godrej Florenne?',
        a: 'The architectural design is by Hafeez Contractor, featuring French Renaissance styling, private lifts, and landscaped courtyards.',
      },
    ],
  },
  'urbanize-villa-bellissimo': {
    title: 'Urbanize Villa Bellissimo – 4 & 5 BHK Villas, Hulimangala',
    metaDescription:
      'Explore Urbanize Villa Bellissimo in Hulimangala near Electronic City. RERA-approved Spanish-inspired 4 & 5 BHK luxury villas with private terraces.',
    primaryKeyword: 'Urbanize Villa Bellissimo Electronic City',
    h1: 'Urbanize Villa Bellissimo – Spanish-Inspired Villas in Hulimangala',
    displayLocation: 'Vabasandra, Hulimangala, Near Electronic City, Bengaluru',
    categoryLabel: 'Villas',
    introParagraph:
      'Villa Bellissimo by Urbanize is a Spanish-inspired luxury villa enclave spread across 8 acres in Vabasandra, Hulimangala, close to Electronic City. Designed with private terraces, courtyards, integrated smart home automation, a 20,000 sq. ft. clubhouse, and landscaping by One Landscape Hong Kong, it brings resort-style villa living to South Bengaluru.',
    faqs: [
      {
        q: 'What villa sizes are offered at Urbanize Villa Bellissimo?',
        a: 'Project specifications list 4 & 5 BHK villas sized between 3,226 and 4,430 sq. ft.',
      },
      {
        q: 'What is the starting price and possession timeline?',
        a: 'Prices start around ₹4.2 Cr. The RERA-approved project is under construction with handover scheduled for early 2029.',
      },
      {
        q: 'What lifestyle amenities does Club Bellissimo include?',
        a: 'Amenities include a clubhouse, swimming pool, open deck, community park, open gym, hammock garden, paddle court, and jogging track.',
      },
    ],
  },
  'grand-la-palazzo': {
    title: 'Grand La Palazzo – 4 & 5 BHK Villas off Sarjapur Road',
    metaDescription:
      'Grand La Palazzo in Muthanallur off Sarjapur Road offers RERA & BMRDA-approved 4 & 5 BHK gated villas across 18.6 acres with 52% open space.',
    primaryKeyword: 'Grand La Palazzo Sarjapur Road',
    h1: 'Grand La Palazzo – 4 & 5 BHK Luxury Villas off Sarjapur Road',
    displayLocation: 'Muthanallur, Off Sarjapur Road, Bengaluru',
    categoryLabel: 'Villas',
    introParagraph:
      'Grand La Palazzo is an 18.6-acre gated villa township by TBC Home Infra Corp in Muthanallur, off Sarjapur Road. Comprising 310 G+2 independent 4 & 5 BHK villas with 10-foot ceilings and over 52% open space, it sits equidistant from Sarjapur Road, Electronic City, and Whitefield for effortless cross-corridor commuting.',
    faqs: [
      {
        q: 'What villa configurations and sizes are available at Grand La Palazzo?',
        a: 'The township features 4 & 5 BHK independent villas sized between 2,400 sqft and 3,650 sqft.',
      },
      {
        q: 'What is the price and handover timeline?',
        a: 'Indicative prices start at ₹2.9 Cr, with handover stated as 14 months after registration. Approvals include RERA and BMRDA.',
      },
      {
        q: 'What amenities are provided inside the gated community?',
        a: 'Residents get access to a clubhouse, swimming pool, badminton court, gym, yoga/aerobics studio, turf cricket & football, and party hall.',
      },
    ],
  },
  'aratt-alchemy-elixir': {
    title: 'ARATT Alchemy Elixir – Ready 2 & 3 BHK, Electronic City Ph 1',
    metaDescription:
      'ARATT Alchemy Elixir in Electronic City Phase 1 offers ready-to-move, RERA-approved 2 & 3 BHK apartments with a 1.5-acre courtyard & koi pond.',
    primaryKeyword: 'ARATT Alchemy Elixir Electronic City',
    h1: 'ARATT Alchemy Elixir – Ready-to-Move 2 & 3 BHK Flats in Electronic City',
    displayLocation: 'Maragondanahalli, Electronic City Phase 1, Bengaluru',
    categoryLabel: 'Apartments',
    introParagraph:
      'ARATT Alchemy Elixir is a ready-to-move 4-acre community in Maragondanahalli, Electronic City Phase 1. Featuring 349 thoughtfully designed 2 & 3 BHK apartments across two towers centered around a 1.5-acre landscaped courtyard and koi pond, it places residents minutes from Wipro, Infosys, NICE Road, and Bommasandra Metro.',
    faqs: [
      {
        q: 'Is ARATT Alchemy Elixir ready for possession?',
        a: 'Yes, ARATT Alchemy Elixir is ready to move in and is RERA approved.',
      },
      {
        q: 'What sizes and starting prices are offered?',
        a: 'The community offers 2 & 3 BHK apartments from 1,131 sqft to 1,342 sqft, starting at ₹1.18 Cr onwards.',
      },
      {
        q: 'What makes the community layout appealing?',
        a: 'It centers around a 1.5-acre landscaped courtyard and koi pond, complemented by a clubhouse, swimming pool, gym, tennis, and sports courts.',
      },
    ],
  },
  'rainbow-mayfair': {
    title: 'Rainbow Mayfair – Lakefront Villas near Bannerghatta Rd',
    metaDescription:
      'Explore Rainbow Mayfair off Begur–Koppa Road near Bannerghatta Road. RERA-approved 4 & 5 BHK lake-facing London townhouses with private lifts.',
    primaryKeyword: 'Rainbow Mayfair Bannerghatta Road',
    h1: 'Rainbow Mayfair – 4 & 5 BHK Lakefront Townhouse Villas',
    displayLocation: 'Begur–Koppa Road, Near Bannerghatta Road, South Bengaluru',
    categoryLabel: 'Villas',
    introParagraph:
      'Rainbow Mayfair is a boutique 4-acre community of 62 Georgian and Victorian townhouse villas overlooking Thoobinakere Lake off Begur–Koppa Road, South Bengaluru. Each spacious 4 & 5 BHK G+3/G+4 home features a private home elevator and sits inside a vehicle-free ground podium with 60% open space and an 11,000 sq. ft. clubhouse.',
    faqs: [
      {
        q: 'What makes Rainbow Mayfair unique in South Bengaluru?',
        a: 'Only 62 London-inspired townhouse villas with direct frontage beside Thoobinakere Lake, private home elevators, domestic staff quarters, and a vehicle-free ground podium.',
      },
      {
        q: 'What are the sizes, price, and handover timeline?',
        a: 'Homes span 3,905 to 4,894 sqft starting from ₹4.3 Cr onwards. The RERA-approved project targets handover in January 2030.',
      },
      {
        q: 'Where is Rainbow Mayfair located?',
        a: 'It lies off Begur–Koppa Road, close to Bannerghatta Road and Electronic City in South Bengaluru.',
      },
    ],
  },
  oxyrich: {
    title: 'Oxyrich Villas – 4 BHK Villas, Chandapura South Bengaluru',
    metaDescription:
      'Explore Oxyrich Villas off Chandapura–Anekal Road, South Bengaluru. RERA & BMRDA-approved Mediterranean 4 BHK independent villas with private gardens.',
    primaryKeyword: 'Oxyrich Villas South Bengaluru',
    h1: 'Oxyrich Villas – Mediterranean Independent Villas in South Bengaluru',
    displayLocation: 'Chandapura–Anekal Road, South Bengaluru',
    categoryLabel: 'Villas',
    introParagraph:
      'Oxyrich Villas is an 8-acre Mediterranean-inspired gated enclave of 135 independent G+2 villas off Chandapura–Anekal Road, South Bengaluru. Designed with 10-foot ceiling heights, mezzanine lounges, skylit interiors, private terrace gardens, sky decks, and a 10,000 sq. ft. clubhouse, it connects in 15–25 minutes to Electronic City, Bommasandra Metro, and Narayana Health City.',
    faqs: [
      {
        q: 'What villa sizes and approvals does Oxyrich have?',
        a: 'Oxyrich lists 4 BHK independent villas (2,070–3,495 sqft) with RERA and BMRDA approvals.',
      },
      {
        q: 'What is the starting price and possession schedule?',
        a: 'Indicative pricing starts at ₹2.25 Cr onwards. Check current unit readiness with Vetical Builds—records list status as ready to move / handover in 14 months after registration depending on unit phase.',
      },
      {
        q: 'How far is Oxyrich from Electronic City?',
        a: 'Oxyrich Villas is situated roughly 15–25 minutes from Electronic City, Bommasandra Metro, and Narayana Health City.',
      },
    ],
  },
};

export function getProjectSeo(project) {
  const slug = project?.id || project?.slug || '';
  const override = PROJECT_SEO_MAP[slug];
  const cleanName = normalizeText(project?.name || 'Residential Project');
  const cleanLoc = normalizeText(project?.location || 'Bengaluru');
  const cleanConfig = normalizeText(project?.configuration || project?.type || 'Residences');
  const categoryLabel = override?.categoryLabel || normalizeProjectType(project?.type, cleanName);

  if (override) {
    return {
      ...override,
      categoryLabel,
      altText: `${cleanName} ${cleanConfig} in ${override.displayLocation} — Vetical Builds`,
    };
  }

  // Dynamic, unique fallback for any new project added in Sanity in the future
  const titleCandidate = `${cleanName} – ${cleanConfig} in ${cleanLoc}`;
  const title = titleCandidate.length <= 62 ? titleCandidate : `${cleanName} – ${cleanLoc}`;
  const fallbackMeta =
    normalizeText(project?.metaDescription) ||
    `Explore ${cleanName} in ${cleanLoc}. View ${cleanConfig.toLowerCase()}, project amenities, floor plans and enquiry details with Vetical Builds.`;

  return {
    title: title.slice(0, 62),
    metaDescription: fallbackMeta.slice(0, 160),
    primaryKeyword: `${cleanName} ${cleanLoc}`,
    h1: `${cleanName} – ${cleanConfig} in ${cleanLoc}`,
    displayLocation: cleanLoc,
    categoryLabel,
    introParagraph:
      normalizeText(project?.overview || project?.description) ||
      `${cleanName} is a ${categoryLabel.toLowerCase()} development located in ${cleanLoc}. Contact Vetical Builds Pvt Ltd for verified project specifications, floor plans, pricing, and site visits.`,
    faqs: [
      {
        q: `Where is ${cleanName} located?`,
        a: `${cleanName} is located in ${cleanLoc}.`,
      },
      {
        q: `What property configurations are available at ${cleanName}?`,
        a: `${cleanName} features ${cleanConfig}${project?.sqft ? ` spanning ${project.sqft}` : ''}.`,
      },
      {
        q: `How can I schedule a site visit for ${cleanName}?`,
        a: `You can download the brochure on this page or call Vetical Builds Pvt Ltd at +91 95017 31511 to arrange a guided site visit.`,
      },
    ],
    altText: `${cleanName} ${cleanConfig} in ${cleanLoc} — Vetical Builds`,
  };
}
