import type { Guide, GuideCardData } from '@/types'

const author1 = {
  name: 'Mariama Koroma',
  username: 'mariama_k',
  reputation: 340,
}

const author2 = {
  name: 'Ibrahim Sesay',
  username: 'ibsesay',
  reputation: 210,
}

const author3 = {
  name: 'Fatmata Bangura',
  username: 'fatmata_b',
  reputation: 95,
}

export const guides: Guide[] = [
  {
    id: '1',
    slug: 'register-a-business',
    country: 'Sierra Leone',
    countryCode: 'sl',
    city: 'Freetown',
    category: 'Business',
    title: 'How to Register a Business in Sierra Leone',
    description:
      'Complete guide to registering a business with the Office of the Administrator and Registrar General (OARG) and the National Revenue Authority (NRA) in Freetown.',
    estimatedTime: '3–5 business days',
    estimatedCost: 'Le 600,000+',
    difficulty: 'Moderate',
    officeName: 'Office of the Administrator and Registrar General (OARG)',
    officeAddress: 'Gloucester Street, Freetown',
    status: 'published',
    steps: [
      {
        number: 1,
        title: 'Choose a business name',
        description:
          'Before registering, select a unique business name. Check availability at the OARG office or via their online portal. You can reserve up to 3 name options in order of preference.',
        proTip: 'Bring 3 alternative names in case your first choice is taken. Common names are rejected quickly.',
      },
      {
        number: 2,
        title: 'Complete the registration forms',
        description:
          'Obtain Form A (for sole proprietorships) or Form B (for partnerships) from the OARG office. Fill in business name, nature of business, address, and owner details. Forms can also be obtained at the counter on the day.',
        warning: 'Make sure all information matches your national ID exactly. Discrepancies cause delays.',
      },
      {
        number: 3,
        title: 'Submit documents and pay fees',
        description:
          'Submit completed forms along with required documents to the OARG counter. Pay the registration fee at the cashier window. Keep your receipt — you will need it to collect your certificate.',
      },
      {
        number: 4,
        title: 'Register with the National Revenue Authority (NRA)',
        description:
          'After receiving your business certificate, visit the NRA office on Siaka Stevens Street to obtain a Taxpayer Identification Number (TIN). This is required to operate legally and open a business bank account.',
        proTip: 'The NRA office opens at 8:30 AM. Arrive early to avoid long queues, especially on Mondays.',
      },
      {
        number: 5,
        title: 'Register for NASSIT',
        description:
          'If you have employees, you must register with the National Social Security and Insurance Trust (NASSIT). Visit their office on Wilberforce Street with your business certificate and NRA TIN.',
      },
      {
        number: 6,
        title: 'Collect your certificate',
        description:
          'Return to OARG with your receipt to collect the business registration certificate. This typically takes 3–5 business days from submission. You may receive an SMS notification when it is ready.',
      },
    ],
    documents: [
      { id: 'd1', name: 'National ID Card', note: 'Original + 2 photocopies' },
      { id: 'd2', name: 'Completed Form A or B', note: 'Available at OARG office' },
      { id: 'd3', name: 'Proof of address', note: 'Utility bill not older than 3 months' },
      { id: 'd4', name: 'Passport photos', note: '2 recent passport-sized photos' },
    ],
    fees: [
      { id: 'f1', name: 'Registration Fee (Sole Proprietorship)', amount: 'Le 400,000', currency: 'SLL', whereToPay: 'OARG Cashier' },
      { id: 'f2', name: 'Name Reservation Fee', amount: 'Le 50,000', currency: 'SLL', whereToPay: 'OARG Cashier' },
      { id: 'f3', name: 'TIN Registration', amount: 'Free', currency: 'SLL', whereToPay: 'NRA Office' },
      { id: 'f4', name: 'Certificate Stamp', amount: 'Le 150,000', currency: 'SLL', whereToPay: 'OARG Cashier', isUnofficial: false },
    ],
    locations: [
      { id: 'l1', name: 'OARG Main Office', address: 'Gloucester Street, Freetown', hours: 'Mon–Fri, 8:00 AM – 4:00 PM' },
      { id: 'l2', name: 'NRA Office', address: 'Siaka Stevens Street, Freetown', hours: 'Mon–Fri, 8:30 AM – 4:30 PM' },
    ],
    evidence: [],
    reviews: [
      { id: 'r1', author: author2, vote: 'approve', comment: 'Accurate as of January 2026. Fees match exactly.', createdAt: '2026-01-15' },
      { id: 'r2', author: author3, vote: 'approve', comment: 'Steps are correct. NRA step can also be done online now.', createdAt: '2026-02-03' },
    ],
    comments: [],
    tips: [
      { id: 't1', author: author2, text: 'Bring extra photocopies of everything. They sometimes ask for more than listed.', createdAt: '2026-01-20' },
    ],
    activity: [
      { id: 'a1', type: 'verified', actor: 'Ibrahim Sesay', description: 'verified this guide', timestamp: '3 days ago' },
      { id: 'a2', type: 'updated', actor: 'Mariama Koroma', description: 'updated the fees section', timestamp: '2 weeks ago' },
    ],
    author: author1,
    lastVerifiedAt: '2026-03-08',
    verificationCount: 7,
    viewCount: 1243,
    createdAt: '2025-11-01',
    updatedAt: '2026-03-08',
  },
  {
    id: '2',
    slug: 'get-a-drivers-license',
    country: 'Sierra Leone',
    countryCode: 'sl',
    city: 'Freetown',
    category: 'Transport',
    title: "How to Get a Driver's License in Sierra Leone",
    description:
      'Step-by-step guide to obtaining a Sierra Leone driver\'s license through the Sierra Leone Road Safety Authority (SLRSA).',
    estimatedTime: '2–3 weeks',
    estimatedCost: 'Le 450,000',
    difficulty: 'Moderate',
    officeName: 'Sierra Leone Road Safety Authority (SLRSA)',
    officeAddress: 'Brookfields, Freetown',
    status: 'published',
    steps: [
      {
        number: 1,
        title: 'Obtain a medical certificate',
        description: 'Visit a certified medical practitioner to obtain a medical fitness certificate. This must confirm you are fit to drive and have adequate eyesight.',
        proTip: 'Government hospitals issue these certificates faster and at lower cost than private clinics.',
      },
      {
        number: 2,
        title: 'Complete the SLRSA application form',
        description: 'Visit the SLRSA office in Brookfields to collect and complete the driver\'s license application form. Attach all required documents.',
        warning: 'The SLRSA office is closed on public holidays. Check their notice board for any service disruptions.',
      },
      {
        number: 3,
        title: 'Take the written theory test',
        description: 'Sit the Highway Code theory test at the SLRSA. The test covers traffic rules, road signs, and safe driving practices. A pass mark of 70% is required.',
      },
      {
        number: 4,
        title: 'Complete the practical driving test',
        description: 'Schedule and sit the practical driving test. You will be assessed on vehicle control, road positioning, and adherence to traffic rules. Bring a licensed vehicle.',
      },
      {
        number: 5,
        title: 'Pay fees and collect license',
        description: 'Upon passing both tests, pay the license fee at the cashier. Your license will be processed and you can collect it within 5–10 business days or receive an SMS when ready.',
      },
    ],
    documents: [
      { id: 'd1', name: 'National ID Card', note: 'Original + 1 photocopy' },
      { id: 'd2', name: 'Medical fitness certificate', note: 'From a certified practitioner' },
      { id: 'd3', name: 'Passport photos', note: '4 recent passport-sized photos' },
      { id: 'd4', name: 'Birth certificate', note: 'Or proof of age document' },
    ],
    fees: [
      { id: 'f1', name: 'Application Fee', amount: 'Le 100,000', currency: 'SLL', whereToPay: 'SLRSA Cashier' },
      { id: 'f2', name: 'Theory Test Fee', amount: 'Le 50,000', currency: 'SLL', whereToPay: 'SLRSA Cashier' },
      { id: 'f3', name: 'License Issuance', amount: 'Le 300,000', currency: 'SLL', whereToPay: 'SLRSA Cashier' },
    ],
    locations: [
      { id: 'l1', name: 'SLRSA Main Office', address: 'Brookfields, Freetown', hours: 'Mon–Fri, 8:00 AM – 4:00 PM' },
    ],
    evidence: [],
    reviews: [],
    comments: [],
    tips: [],
    activity: [],
    author: author2,
    lastVerifiedAt: '2026-02-20',
    verificationCount: 4,
    viewCount: 892,
    createdAt: '2025-12-01',
    updatedAt: '2026-02-20',
  },
  {
    id: '3',
    slug: 'apply-for-a-passport',
    country: 'Sierra Leone',
    countryCode: 'sl',
    city: 'Freetown',
    category: 'Immigration',
    title: 'How to Apply for a Sierra Leone Passport',
    description:
      'Official process for applying for a Sierra Leone international passport at the Immigration Department in Freetown.',
    estimatedTime: '4–6 weeks',
    estimatedCost: 'Le 800,000–Le 1,200,000',
    difficulty: 'Moderate',
    officeName: 'Immigration Department',
    officeAddress: 'Siaka Stevens Street, Freetown',
    status: 'published',
    steps: [
      {
        number: 1,
        title: 'Obtain and complete application form',
        description: 'Visit the Immigration Department to collect the passport application form. Complete all sections in block capitals using black ink.',
      },
      {
        number: 2,
        title: 'Submit documents',
        description: 'Submit your completed form with all supporting documents at the Immigration counter. You will receive a receipt with a reference number.',
        warning: 'Documents must be originals. Photocopies are not accepted at the initial submission stage.',
      },
      {
        number: 3,
        title: 'Biometric capture',
        description: 'On the same day or a scheduled date, have your biometrics (fingerprints and photo) captured at the Immigration Department.',
      },
      {
        number: 4,
        title: 'Pay the passport fee',
        description: 'Pay the applicable fee at the cashier. Standard processing: Le 800,000. Express processing (2 weeks): Le 1,200,000.',
        proTip: 'Express passports are issued in 2 weeks and are worth the extra cost if you have upcoming travel.',
      },
      {
        number: 5,
        title: 'Collect your passport',
        description: 'Return on the scheduled collection date with your receipt. You will need to sign for the passport.',
      },
    ],
    documents: [
      { id: 'd1', name: 'Birth certificate', note: 'Original + certified copy' },
      { id: 'd2', name: 'National ID Card', note: 'Original' },
      { id: 'd3', name: 'Passport photos', note: '6 recent passport-sized photos, white background' },
      { id: 'd4', name: 'Guarantor letter', note: 'For first-time applicants under 18' },
    ],
    fees: [
      { id: 'f1', name: 'Standard Passport (6 weeks)', amount: 'Le 800,000', currency: 'SLL', whereToPay: 'Immigration Cashier' },
      { id: 'f2', name: 'Express Passport (2 weeks)', amount: 'Le 1,200,000', currency: 'SLL', whereToPay: 'Immigration Cashier' },
    ],
    locations: [
      { id: 'l1', name: 'Immigration Department', address: 'Siaka Stevens Street, Freetown', hours: 'Mon–Fri, 9:00 AM – 3:00 PM' },
    ],
    evidence: [],
    reviews: [],
    comments: [],
    tips: [
      { id: 't1', author: author3, text: 'Go on a Tuesday or Wednesday. Mondays and Fridays have the longest queues.', createdAt: '2026-01-10' },
    ],
    activity: [],
    author: author3,
    lastVerifiedAt: '2026-01-25',
    verificationCount: 3,
    viewCount: 2105,
    createdAt: '2025-11-15',
    updatedAt: '2026-01-25',
  },
  {
    id: '4',
    slug: 'get-national-id-card',
    country: 'Sierra Leone',
    countryCode: 'sl',
    city: 'Freetown',
    category: 'Immigration',
    title: 'How to Get a National ID Card in Sierra Leone',
    description:
      'Guide to obtaining a National Identification Number (NIN) and national ID card through the National Civil Registration Authority (NCRA).',
    estimatedTime: '1–2 weeks',
    estimatedCost: 'Free',
    difficulty: 'Easy',
    officeName: 'National Civil Registration Authority (NCRA)',
    officeAddress: 'Lamina Sankoh Street, Freetown',
    status: 'published',
    steps: [
      {
        number: 1,
        title: 'Visit the NCRA office',
        description: 'Visit any NCRA registration center. The main office is on Lamina Sankoh Street. Bring your documents.',
      },
      {
        number: 2,
        title: 'Complete registration form',
        description: 'Fill out the NCRA registration form with your personal details. A registration officer will assist you.',
      },
      {
        number: 3,
        title: 'Biometric capture',
        description: 'Your photo, fingerprints, and signature will be captured digitally on-site.',
      },
      {
        number: 4,
        title: 'Collect ID card',
        description: 'You will receive an acknowledgement slip. Return within 1–2 weeks to collect your physical ID card.',
      },
    ],
    documents: [
      { id: 'd1', name: 'Birth certificate', note: 'Or baptismal certificate' },
      { id: 'd2', name: 'Proof of address', note: 'Utility bill or letter from community leader' },
    ],
    fees: [],
    locations: [
      { id: 'l1', name: 'NCRA Main Office', address: 'Lamina Sankoh Street, Freetown', hours: 'Mon–Fri, 8:30 AM – 4:30 PM' },
    ],
    evidence: [],
    reviews: [],
    comments: [],
    tips: [],
    activity: [],
    author: author1,
    lastVerifiedAt: '2026-02-10',
    verificationCount: 5,
    viewCount: 1876,
    createdAt: '2025-10-20',
    updatedAt: '2026-02-10',
  },
  {
    id: '5',
    slug: 'register-land-in-freetown',
    country: 'Sierra Leone',
    countryCode: 'sl',
    city: 'Freetown',
    category: 'Property',
    title: 'How to Register Land in Freetown',
    description:
      'Process for registering land and obtaining a title deed through the Office of the Administrator and Registrar General.',
    estimatedTime: '2–4 weeks',
    estimatedCost: 'Varies (1–3% of property value)',
    difficulty: 'Complex',
    officeName: 'Deeds Registry, OARG',
    officeAddress: 'Gloucester Street, Freetown',
    status: 'needs_reverification',
    steps: [
      {
        number: 1,
        title: 'Conduct a title search',
        description: 'Before purchasing, conduct a title search at the Deeds Registry to verify ownership history and any encumbrances on the property.',
        warning: 'Never purchase land without a title search. Disputes are extremely common in Freetown.',
      },
      {
        number: 2,
        title: 'Prepare conveyance documents',
        description: 'Hire a lawyer to prepare a Deed of Conveyance or Gift. This is legally required and cannot be done without a licensed solicitor.',
        proTip: 'Use a lawyer from the Sierra Leone Bar Association. Avoid unverified agents who offer to do this cheaper.',
      },
      {
        number: 3,
        title: 'Pay stamp duty',
        description: 'Pay stamp duty at the NRA. The rate is 2% of the property value for residential properties.',
      },
      {
        number: 4,
        title: 'Register the deed',
        description: 'Submit the stamped deed to the Deeds Registry for registration. The deed is recorded and you receive a certified copy.',
      },
    ],
    documents: [
      { id: 'd1', name: 'Deed of Conveyance', note: 'Prepared by a licensed lawyer' },
      { id: 'd2', name: 'National ID of buyer and seller', note: 'Originals' },
      { id: 'd3', name: 'Stamp duty receipt', note: 'From NRA' },
      { id: 'd4', name: 'Survey plan', note: 'Certified by a licensed surveyor' },
    ],
    fees: [
      { id: 'f1', name: 'Stamp Duty', amount: '2% of property value', currency: 'SLL', whereToPay: 'NRA' },
      { id: 'f2', name: 'Registration Fee', amount: 'Le 500,000', currency: 'SLL', whereToPay: 'OARG Deeds Registry' },
      { id: 'f3', name: 'Legal Fees', amount: 'Negotiated with lawyer', currency: 'SLL', whereToPay: 'Lawyer\'s office', isUnofficial: true },
    ],
    locations: [
      { id: 'l1', name: 'Deeds Registry', address: 'Gloucester Street, Freetown', hours: 'Mon–Fri, 9:00 AM – 3:30 PM' },
    ],
    evidence: [],
    reviews: [],
    comments: [],
    tips: [],
    activity: [],
    author: author2,
    lastVerifiedAt: '2025-09-01',
    verificationCount: 2,
    viewCount: 654,
    createdAt: '2025-09-01',
    updatedAt: '2025-09-01',
  },
  {
    id: '6',
    slug: 'open-mobile-money-account',
    country: 'Sierra Leone',
    countryCode: 'sl',
    city: 'Freetown',
    category: 'Finance',
    title: 'How to Open a Mobile Money Account (Orange Money / Afrimoney)',
    description:
      'Quick guide to opening a mobile money account with Orange Money or Afrimoney in Sierra Leone.',
    estimatedTime: '30 minutes',
    estimatedCost: 'Free',
    difficulty: 'Easy',
    officeName: 'Any Orange Money or Afrimoney Agent',
    officeAddress: 'Nationwide',
    status: 'published',
    steps: [
      {
        number: 1,
        title: 'Find an authorized agent',
        description: 'Locate an authorized Orange Money or Afrimoney agent. Look for the official signage. Agents are found at phone shops, markets, and petrol stations across Freetown.',
      },
      {
        number: 2,
        title: 'Provide your details',
        description: 'Give the agent your name and phone number. You will need to present a valid ID for KYC (Know Your Customer) registration.',
      },
      {
        number: 3,
        title: 'Complete registration',
        description: 'The agent registers your account. You will receive a confirmation SMS. For Afrimoney, you may also register via *144# on your phone.',
        proTip: 'Register with both providers — they have different agent networks and some merchants accept only one.',
      },
      {
        number: 4,
        title: 'Set your PIN',
        description: 'Follow the SMS instructions to set your security PIN. Do not share your PIN with anyone, including agents.',
        warning: 'Never share your mobile money PIN. Legitimate agents never ask for it.',
      },
    ],
    documents: [
      { id: 'd1', name: 'National ID Card or Voter Card', note: 'Any government-issued photo ID' },
    ],
    fees: [],
    locations: [
      { id: 'l1', name: 'Any authorized agent', address: 'Nationwide', hours: 'Varies by agent' },
    ],
    evidence: [],
    reviews: [],
    comments: [],
    tips: [],
    activity: [],
    author: author3,
    lastVerifiedAt: '2026-03-01',
    verificationCount: 9,
    viewCount: 3421,
    createdAt: '2025-10-05',
    updatedAt: '2026-03-01',
  },
]

export const guideCards: GuideCardData[] = guides.map((g) => ({
  id: g.id,
  slug: g.slug,
  country: g.country,
  countryCode: g.countryCode,
  city: g.city,
  category: g.category,
  title: g.title,
  description: g.description,
  estimatedTime: g.estimatedTime,
  estimatedCost: g.estimatedCost,
  difficulty: g.difficulty,
  status: g.status,
  lastVerifiedAt: g.lastVerifiedAt,
  verificationCount: g.verificationCount,
  viewCount: g.viewCount,
}))

export function getGuide(countryCode: string, slug: string): Guide | undefined {
  return guides.find((g) => g.countryCode === countryCode && g.slug === slug)
}

export function getGuidesByCategory(category: string): GuideCardData[] {
  if (!category || category === 'All') return guideCards
  return guideCards.filter((g) => g.category === category)
}
