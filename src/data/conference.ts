export interface ImportantDate {
  /** Last day (IST) as YYYY-MM-DD, for the days-left note. */
  deadline?: string;
  /** True when the deadline is for sending an abstract. */
  isAbstract?: boolean;
  date: string;
  label: string;
  note?: string;
  highlight?: boolean;
}

export interface Track {
  roman: string;
  number: string;
  title: string;
  shortTitle: string;
  subThemes: readonly string[];
}

export interface FeeItem {
  category: string;
  amount: string;
  /** Per day, on a sharing basis. */
  accommodation?: string;
}

export interface BankField {
  label: string;
  value: string;
  copyable?: boolean;
  mono?: boolean;
}

export interface Person {
  role?: string;
  name: string;
  affiliation: string;
}

export interface ContactPerson {
  name: string;
  role: string;
  phoneDisplay: string;
  phoneHref: string;
}

// Direct Google Form (the brochure's surl.li/swygrk shortener triggers a Cloudflare interstitial).
const REGISTRATION_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLScAtidPinQ57ZfcpyFk0xQ8sXGTyol_rZBTEQLLve59DF2Cew/viewform';

export const CONFERENCE_META = {
  shortTitle: 'GeoIntelligence 2027',
  kicker: 'National Conference on',
  fullTitle:
    'Geospatial Intelligence for Climate Change, Ecosystems and Resilient Landscapes',
  tagline:
    'Earth Observation, GeoAI and Spatial Science for Viksit Bharat @2047 & Sustainable Global Futures',
  dates: 'February 1–3, 2027',
  datesCompact: '01–03 Feb 2027',
  // Used by the hero countdown (Indian Standard Time).
  startsAt: '2027-02-01T00:00:00+05:30',
  endsAt: '2027-02-04T00:00:00+05:30',
  organizer: 'Department of Geography, Institute of Science',
  university: 'Banaras Hindu University, Varanasi',
  location: 'Varanasi, U.P., Bharat',
  coordinates: '25.2677° N, 82.9913° E',
  registrationUrl: REGISTRATION_FORM_URL,
  // Same Google Form is used for abstracts and registration (asks for Google sign-in).
  abstractUrl: REGISTRATION_FORM_URL,
  mapUrl: 'https://maps.app.goo.gl/kMrbzm4uZHzbWBzf9',
  email: 'geointel2027@gmail.com',
  // Official UPI payment QR from the conference brochure, stored in public/.
  paymentQrPath: '/payment-qr.png' as string | null,
} as const;

export const PARTNER_MARKS = [
  { name: 'IUCN CEM', detail: 'Commission on Ecosystem Management' },
  { name: 'Banaras Hindu University', detail: 'काशी हिन्दू विश्वविद्यालय · Est. 1916' },
  { name: 'ISRS', detail: 'Indian Society of Remote Sensing' },
  { name: 'Viksit Bharat @2047', detail: 'National Sustainability Alignment' },
] as const;

export const IMPORTANT_DATES: readonly ImportantDate[] = [
  {
    date: '20 Nov 2026',
    label: 'Abstract Submission Opens',
  },
  {
    date: '31 Dec 2026',
    deadline: '2026-12-31',
    isAbstract: true,
    label: 'Extended Abstract Deadline',
    note: 'Extended from 21 Dec',
    highlight: true,
  },
  {
    date: '05 Jan 2027',
    label: 'Acceptance Notice',
  },
  {
    date: '10 Jan 2027',
    deadline: '2027-01-10',
    label: 'Fee Payment & Full Paper',
    note: 'Post acceptance',
  },
  {
    date: '01–03 Feb 2027',
    label: 'Conference Dates',
    note: 'Varanasi, Bharat',
  },
] as const;

export const ABOUT_CONTENT = {
  conference:
    'Climate change, biodiversity loss, ecosystem degradation and increasing disaster risks necessitate an integrated geospatial approach to sustainable development. Advances in Earth observation, GeoAI and spatial modelling offer significant opportunities to address these challenges through evidence-based research and policy interventions. Aligned with India’s geospatial priorities, Viksit Bharat @2047 and global sustainability frameworks, GeoIntelligence 2027 will provide a national platform for high-level scientific exchange among leading academicians, researchers, policymakers, funding agencies and technology partners. The conference will strengthen interdisciplinary collaborations, facilitate research partnerships, attract competitive funding and translate scientific advances into actionable solutions for resilient landscapes.',
  university:
    'Banaras Hindu University (BHU), located in the historic and culturally rich city of Varanasi, was established in 1916 by the great nationalist leader and educationist Mahamana Pandit Madan Mohan Malaviya. Established under the Banaras Hindu University Act of 1915, BHU is one of India’s oldest, largest and most prestigious residential universities and has played a significant role in advancing higher education, scientific research and nation-building. Recognised as an Institution of Eminence by the Government of India, the university is spread across a sprawling green campus and attracts students and scholars from across India and abroad. BHU comprises multiple institutes, faculties, departments, interdisciplinary centres and constituent colleges, offering academic programmes across a wide spectrum of disciplines.',
  universityStats: [
    { value: '1916', label: 'Established' },
    { value: '38,000+', label: 'Enrolled Students' },
    { value: '#6', label: 'NIRF 2025 · Universities' },
    { value: '#10', label: 'NIRF 2025 · Overall' },
    { value: '501–600', label: 'THE World Rank 2026' },
  ],
  department: [
    'The Department of Geography, Institute of Science, Banaras Hindu University, founded on 01 April 1946, occupies a distinguished place in the annals of Indian higher education. Rooted in the rich traditions of Banaras Hindu University, the Department integrates the classical spirit of geographical inquiry with modern scientific approaches—offering holistic engagement across physical, human, and applied geography while nurturing a deep understanding of nature, space, and society.',
    'Recognized as the Urban School of Geography for its contribution to redefining urban studies in India and beyond, the Department has published over eight dozen books, monographs, and edited volumes and consistently organizes national and international seminars and conferences. Supported by UGC through its DRS and SAP programmes and major projects from CSIR and DST, it houses state-of-the-art laboratories in Surveying, Cartography, Environmental Analysis, Remote Sensing, GIS, and Computing, alongside a dedicated PG Computer Lab and a library of over 9,000 volumes.',
    'One of the largest Geography departments in Asia, it attracts scholars from across India and countries including Japan, Iran, Nepal, Thailand, Bangladesh, Nigeria, Kenya, West Indies, and Bhutan across B.A./B.Sc. (Hons.), M.A./M.Sc., Ph.D., and Postgraduate Diploma in GIS & Remote Sensing programmes.',
  ],
  departmentStats: [
    { value: '1946', label: 'Founded 01 April' },
    { value: '9,000+', label: 'Library Volumes' },
    { value: '96+', label: 'Books & Monographs' },
    { value: '4 Tiers', label: 'UG · PG · Ph.D. · PGD' },
  ],
} as const;

export const TRACKS: readonly Track[] = [
  {
    roman: 'I',
    number: '01',
    title: 'Earth Observation, GeoAI and Geospatial Innovation',
    shortTitle: 'Earth Observation & GeoAI',
    subThemes: [
      'Satellite remote sensing, multi-sensor integration and advanced Earth-observation technologies.',
      'GeoAI, machine learning, spatial analytics and geospatial foundation models.',
      'UAV, LiDAR, hyperspectral sensing and three-dimensional landscape analysis.',
      'Digital twins, geospatial big data, uncertainty assessment.',
      'Geospatial Intelligence for Decision Making, responsible GeoAI, spatial decision-support frameworks.',
    ],
  },
  {
    roman: 'II',
    number: '02',
    title: 'Climate Change, Environmental Hazards and Disaster Resilience',
    shortTitle: 'Climate & Disaster Resilience',
    subThemes: [
      'Climate extremes, floods, landslides, wildfires, droughts and heat-related risks.',
      'Multi-hazard assessment, vulnerability, exposure and disaster-risk reduction.',
      'Climate adaptation, early warning and resilient urban and regional planning.',
      'Mountain, river-basin and other climate-sensitive landscapes, and resilient infrastructure.',
      'Early Warning Systems, Geospatial Emergency Response and Disaster Resilience.',
      'Risk-Informed Planning and Resilience Policy, climate adaptation pathways, risk-sensitive land-use planning, anticipatory action and disaster-risk governance.',
    ],
  },
  {
    roman: 'III',
    number: '03',
    title: 'Ecosystems, Biodiversity and Nature-Positive Landscapes',
    shortTitle: 'Ecosystems & Biodiversity',
    subThemes: [
      'Forest structure, biomass, carbon dynamics and ecosystem productivity.',
      'Biodiversity monitoring, habitat modelling and landscape connectivity.',
      'Ecosystem degradation, invasive species, restoration and protected-area management.',
      'Ecosystem services, nature-based solutions and ecosystem-based adaptation.',
      'Nature-Positive Policy and Landscape Restoration, spatial prioritisation of conservation and restoration, biodiversity-inclusive planning, ecosystem-service valuation, and the governance of nature-based interventions.',
    ],
  },
  {
    roman: 'IV',
    number: '04',
    title: 'Land, Water, Urban Systems and Sustainable Development',
    shortTitle: 'Land, Water & Urban Systems',
    subThemes: [
      'Land-use change, land degradation and sustainable landscape management.',
      'Water resources, watershed dynamics, soil conservation and agricultural monitoring.',
      'Urban expansion, heat stress, green infrastructure and environmental sustainability.',
      'Rural-urban linkages, regional disparities and resource security.',
      'Spatial Planning and Sustainable Development Policy, integrated land and water governance, climate-resilient urban and regional planning, and geospatial assessment of development interventions.',
    ],
  },
  {
    roman: 'V',
    number: '05',
    title: 'Geospatial Governance, Society & Viksit Bharat@2047',
    shortTitle: 'Governance & Viksit Bharat@2047',
    subThemes: [
      'National geospatial policy, data infrastructure and evidence-based governance.',
      'Climate vulnerability, environmental justice, livelihoods and societal resilience.',
      'Geospatial applications for public policy, sustainable development and disaster governance.',
      'Responsible GeoAI, geospatial innovation, capacity building and industry–academia collaboration.',
      'From Geospatial Evidence to Policy Action, accountability and sustainable development, geospatial roadmaps for Viksit Bharat @2047 and Sustainable Global Futures.',
    ],
  },
] as const;

interface PaperCard {
  title: string;
  specs: readonly { label: string; value: string; note?: string }[];
}

export const CALL_FOR_PAPERS: {
  summary: string;
  cards: readonly PaperCard[];
} = {
  summary:
    'Presentations and poster presentations on the theoretical and methodological aspects of identified fields and related areas are welcomed. Submitted papers will be reviewed by the expert committee, and only recommended papers will be considered for publication in proceedings or an edited volume.',
  cards: [
    {
      title: 'Abstract',
      specs: [
        {
          label: 'Deadline',
          value: '31 December 2026',
          note: 'Extended from 21 December 2026',
        },
        { label: 'Length', value: 'Maximum 300 words' },
        { label: 'Keywords', value: '4–6 suitable keywords' },
      ],
    },
    {
      title: 'Full paper',
      specs: [
        {
          label: 'Deadline',
          value: '10 January 2027',
          note: 'After intimation of acceptance',
        },
        {
          label: 'Publication',
          value: 'Expert-reviewed proceedings / edited volume',
        },
      ],
    },
    {
      title: 'Taking part',
      specs: [
        {
          label: 'Who can submit',
          value:
            'Researchers, faculty, research scholars, students and practitioners working across the five tracks',
        },
        { label: 'Formats', value: 'Oral and poster presentations' },
        {
          label: 'Originality',
          value: 'Free from plagiarism and AI-generated content',
        },
      ],
    },
  ],
};

export const REGISTRATION_FEES: readonly FeeItem[] = [
  {
    category: 'Delegate / Faculty',
    amount: '₹4,500',
    accommodation: '₹1,000',
  },
  {
    category: 'Research Scholars / Students',
    amount: '₹3,500',
    accommodation: '₹500',
  },
  { category: 'Accompanying Person', amount: '₹3,500' },
];

/** Added to any registration fee. */
export const LATE_FEE = '+₹500';

export const REGISTRATION_INCLUSIONS = [
  'All technical sessions',
  'Conference kit',
  'Banquet',
  'Lunches and teas',
  'Participation certificate',
] as const;

export const BANK_DETAILS: readonly BankField[] = [
  { label: 'Name of Beneficiary', value: 'Geointelligence 2027', copyable: true },
  {
    label: 'Saving Bank Account No.',
    value: '45795037203',
    copyable: true,
    mono: true,
  },
  { label: 'IFSC Code', value: 'SBIN0000211', copyable: true, mono: true },
  { label: 'Bank Name', value: 'State Bank of India' },
  { label: 'Branch', value: 'BHU, Varanasi' },
  { label: 'Branch Code', value: '01622', copyable: true, mono: true },
] as const;

export const PATRONS: readonly Person[] = [
  {
    role: 'Chief Patron',
    name: 'Prof. Ajit Kumar Chaturvedi',
    affiliation: 'Honorable Vice-Chancellor, Banaras Hindu University, Varanasi',
  },
  {
    role: 'Patron',
    name: 'Sr. Prof. Sanjay Kumar',
    affiliation: 'Director, Institute of Science, BHU',
  },
  {
    role: 'Co-Patron',
    name: 'Sr. Prof. Krishna Nand Singh',
    affiliation: 'Dean, Faculty of Science, BHU',
  },
  {
    role: 'Chairman',
    name: 'Prof. V. K. Tripathi',
    affiliation: 'Head, Department of Geography, Institute of Science, BHU',
  },
] as const;

export const EXECUTIVE_TEAM: readonly {
  role: string;
  members: readonly string[];
  affiliation?: string;
}[] = [
  {
    role: 'Convener',
    members: ['Prof. Amit Kumar'],
    affiliation: 'Department of Geography, Institute of Science, BHU',
  },
  {
    role: 'Co-Conveners',
    members: ['Dr. Rambooshan Tiwari', 'Dr. Kapil Kumar Gavsker'],
  },
  {
    role: 'Organizing Secretaries',
    members: ['Dr. Shikha Singh', 'Dr. Deeksha Mishra', 'Dr. Shahfahad'],
  },
] as const;

export const ORGANIZING_COMMITTEE: readonly string[] = [
  'Dr. Harpreet Singh',
  'Dr. Sabina Bano',
  'Dr. Sanjay Kumar',
  'Dr. Seema Rani',
  'Dr. Apala Saha',
  'Dr. Aditya Singh',
] as const;

export const LOCAL_ADVISORY_COMMITTEE: readonly string[] = [
  'Sr. Prof. Arun Singh',
  'Prof. D. Gownamani',
  'Prof. Sarfaraz Alam',
  'Prof. Gayatri Rai',
  'Prof. Srabani Sanyal',
  'Prof. K.P. Goswami',
  'Prof. Suman Singh',
  'Prof. Seema Tiwari',
  'Prof. Ripudaman Singh',
  'Prof. Narender Verma',
] as const;

export const NATIONAL_ADVISORY_COMMITTEE: readonly Person[] = [
  { name: 'Dr. Prakash Chauhan', affiliation: 'NRSC, Hyderabad' },
  { name: 'Prof. V C Jha', affiliation: 'Visva Bharti University, W.B.' },
  { name: 'Dr. R.P. Singh', affiliation: 'IIRS, Dehradun' },
  { name: 'Prof. Prithvish Nag', affiliation: 'Varanasi' },
  { name: 'Dr. S.P. Agrawal', affiliation: 'NESAC, Shillong' },
  { name: 'Dr. Binod Kumar Singh', affiliation: 'NATMO, Kolkata' },
  { name: 'Dr. Jayaprakash V. Thomas', affiliation: 'EDPO, ISRO HQ, Bengaluru' },
  { name: 'Prof. Raman Sukumar', affiliation: 'Indian Institute of Science, Bengaluru' },
  { name: 'Prof. M. Ishtiaq', affiliation: 'Jamia Millia Islamia, New Delhi' },
  { name: 'Prof. Milap Punia', affiliation: 'JNU, New Delhi' },
  { name: 'Prof. Avik Bhattacharya', affiliation: 'IIT Bombay' },
  { name: 'Prof. Mukund D. Behra', affiliation: 'IIT Kharagpur' },
  { name: 'Prof. M.S. Nathawat', affiliation: 'IGNOU, New Delhi' },
  { name: 'Dr. Bimal Bhattacharya', affiliation: 'SAC, Ahmedabad' },
  { name: 'Prof. Shrikamal Sharma', affiliation: 'HS Gour University, Sagar' },
  { name: 'Prof. Atiqur Rahman', affiliation: 'Jamia Millia Islamia, New Delhi' },
  { name: 'Prof. Amit Dhorde', affiliation: 'SPPU, Pune' },
  { name: 'Prof. Shahab Fazal', affiliation: 'Aligarh Muslim University, U.P.' },
  { name: 'Prof. Subhash Anand', affiliation: 'University of Delhi, New Delhi' },
  { name: 'Prof. P.S. Roy', affiliation: 'World Resources Institute India' },
  { name: 'Prof. S.C. Rai', affiliation: 'University of Delhi, New Delhi' },
  { name: 'Prof. R.B.P. Singh', affiliation: 'Patna University, Bihar' },
  { name: 'Prof. A.R. Siddiqui', affiliation: 'University of Allahabad, U.P.' },
  { name: 'Prof. P.K. Joshi', affiliation: 'JNU, New Delhi' },
  { name: 'Prof. Sohel Firdos', affiliation: 'Sikkim University, Gangtok' },
  { name: 'Prof. Md. Sarfaraz Asgher', affiliation: 'University of Jammu, J & K' },
  { name: 'Prof. Gaurav Kalotra', affiliation: 'Panjab University, Punjab' },
  { name: 'Prof. Ashish Saha', affiliation: 'University of Delhi, New Delhi' },
  { name: 'Prof. Ravindra G. Jaybhaye', affiliation: 'SPPU, Pune' },
  { name: 'Prof. Anzar Khuroo', affiliation: 'University of Kashmir, Srinagar' },
  { name: 'Dr. B.D. Bharat', affiliation: 'ISRO HQ, Bengaluru' },
  { name: 'Prof. Haroon Sajjad', affiliation: 'JMI, New Delhi' },
  { name: 'Dr. Prashant K. Srivastava', affiliation: 'Secretary, ISRS Varanasi Chapter' },
  { name: 'Prof. Richa Chaturvedi', affiliation: 'IGNTU, Amarkantak' },
  { name: 'Prof. Sunil Nautiyal', affiliation: 'UOS, Bangalore' },
  { name: 'Prof. M.L. Khan', affiliation: 'Integral University, Lucknow' },
  { name: 'Prof. Deepak Kumar', affiliation: 'Nalanda University' },
  { name: 'Prof. Anup Saikia', affiliation: 'Gauhati University' },
  { name: 'Prof. Tariq M. Usmani', affiliation: 'Aligarh Muslim University, U.P.' },
  { name: 'Prof. Sunando Bandyopadhyay', affiliation: 'University of Calcutta, W.B.' },
  { name: 'Prof. Praveen K. Pathak', affiliation: 'University of Delhi, New Delhi' },
  { name: 'Prof. Parvez Ahmed', affiliation: 'University of Kashmir, Srinagar' },
  { name: 'Prof. Swades Pal', affiliation: 'University of Gour Banga, W.B.' },
  { name: 'Prof. Kiran Kumari Singh', affiliation: 'University of Allahabad' },
  { name: 'Prof. Soumendu Chatterjee', affiliation: 'Presidency University, W.B.' },
  { name: 'Prof. T.V. Krishna', affiliation: 'Andhra University, Visakhapatnam' },
  { name: 'Prof. Vinod Kumar Bhardwaj', affiliation: 'Sagar, M.P.' },
  { name: 'Dr. B.R. Thakur', affiliation: 'Himachal Pradesh University, Shimla' },
  { name: 'Prof. C Jeganathan', affiliation: 'Birla Institute of Technology, Mesra' },
  { name: 'Dr. Shalini Dhayani', affiliation: 'CSIR–NEERI' },
  { name: 'Prof. Ravi Shekhar', affiliation: 'CSRD, JNU, New Delhi' },
  { name: 'Prof. Pankaj Kumar', affiliation: 'University of Delhi, New Delhi' },
  { name: 'Prof. Sulochana Shekhar', affiliation: 'Central University of Tamil Nadu' },
  { name: 'Dr. Hitendra Padalia', affiliation: 'Secretary, Indian Society of Remote Sensing' },
  { name: 'Dr. Anup Das', affiliation: 'SAC, Ahmedabad' },
] as const;

export const CONTACTS: readonly ContactPerson[] = [
  {
    name: 'Dr. Deeksha Mishra',
    role: 'Organizing Secretary',
    phoneDisplay: '+91 82996 57491',
    phoneHref: 'tel:+918299657491',
  },
  {
    name: 'Dr. Shahfahad',
    role: 'Organizing Secretary',
    phoneDisplay: '+91 88003 43539',
    phoneHref: 'tel:+918800343539',
  },
] as const;

export const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'themes', label: 'Themes' },
  { id: 'call-for-papers', label: 'Call for Papers' },
  { id: 'registration', label: 'Registration' },
  { id: 'committees', label: 'Committees' },
  { id: 'venue', label: 'Venue' },
] as const;
