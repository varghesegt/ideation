export interface DestinationItem {
  slug: string;
  name: string;
  flag: string;
  photo: string;
  region: string;
  number: string;
  tagline: string;
  description: string;
}

export const DESTINATIONS_25: DestinationItem[] = [
  {
    slug: "usa",
    name: "United States",
    flag: "🇺🇸",
    photo: "https://images.unsplash.com/photo-1518391846015-55a9cc003b25?auto=format&fit=crop&w=700&q=80",
    region: "North America",
    number: "04",
    tagline: "Make space for big ideas",
    description: "Research universities, flexible majors, STEM OPT extensions, and merit fellowships across top US states.",
  },
  {
    slug: "uk",
    name: "United Kingdom",
    flag: "🇬🇧",
    photo: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=700&q=80",
    region: "Europe",
    number: "01",
    tagline: "Tradition meets fresh thinking",
    description: "Intensive 1-year Master's degrees, Russell Group institutions, and a 2-year Graduate Route work visa.",
  },
  {
    slug: "canada",
    name: "Canada",
    flag: "🇨🇦",
    photo: "https://images.unsplash.com/photo-1517935706615-2717063c2225?auto=format&fit=crop&w=700&q=80",
    region: "North America",
    number: "02",
    tagline: "Room to grow, in every sense",
    description: "Co-op degree tracks, public universities and colleges, and post-graduation work pathways.",
  },
  {
    slug: "australia",
    name: "Australia",
    flag: "🇦🇺",
    photo: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=700&q=80",
    region: "Oceania",
    number: "03",
    tagline: "Learning with a new perspective",
    description: "Group of Eight research campuses, strong engineering and business programs, and regional study perks.",
  },
  {
    slug: "germany",
    name: "Germany",
    flag: "🇩🇪",
    photo: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=700&q=80",
    region: "Europe",
    number: "08",
    tagline: "Excellence in research and innovation",
    description: "Tuition-free public universities, English-taught STEM Master's, APS guidance, and 18-month job-seeker stay.",
  },
  {
    slug: "ireland",
    name: "Ireland",
    flag: "🇮🇪",
    photo: "https://images.unsplash.com/photo-1512470876302-972faa2aa9a4?auto=format&fit=crop&w=700&q=80",
    region: "Europe",
    number: "05",
    tagline: "A welcoming place to begin",
    description: "Europe's tech, pharma, and finance hub with English-taught degrees and a 2-year postgraduate stay-back.",
  },
  {
    slug: "france",
    name: "France",
    flag: "🇫🇷",
    photo: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=700&q=80",
    region: "Europe",
    number: "09",
    tagline: "Culture, creativity and world-class management",
    description: "Top Grandes Écoles, English-taught management and design programs, and student housing subsidies (CAF).",
  },
  {
    slug: "new-zealand",
    name: "New Zealand",
    flag: "🇳🇿",
    photo: "https://images.unsplash.com/photo-1509233725247-49e657c54213?auto=format&fit=crop&w=700&q=80",
    region: "Oceania",
    number: "06",
    tagline: "Find your own kind of balance",
    description: "Globally ranked public universities, practical research degrees, and safe student-friendly campuses.",
  },
  {
    slug: "netherlands",
    name: "Netherlands",
    flag: "🇳🇱",
    photo: "https://images.unsplash.com/photo-1534351590666-13e3e96b5017?auto=format&fit=crop&w=700&q=80",
    region: "Europe",
    number: "10",
    tagline: "Pioneering international degrees in English",
    description: "Over 2,000 English-taught programs, strong applied sciences tracks, and a 1-year Orientation Year visa.",
  },
  {
    slug: "singapore",
    name: "Singapore",
    flag: "🇸🇬",
    photo: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=700&q=80",
    region: "Asia",
    number: "07",
    tagline: "Connected to what comes next",
    description: "Asia's premier business and tech gateway with fast-track degrees and close proximity to India.",
  },
  {
    slug: "uae",
    name: "United Arab Emirates",
    flag: "🇦🇪",
    photo: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=700&q=80",
    region: "Middle East",
    number: "11",
    tagline: "Global campuses in a booming hub",
    description: "Branch campuses of UK, US, and Australian universities paired with internship access across Dubai and Abu Dhabi.",
  },
  {
    slug: "spain",
    name: "Spain",
    flag: "🇪🇸",
    photo: "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?auto=format&fit=crop&w=700&q=80",
    region: "Europe",
    number: "12",
    tagline: "Vibrant lifestyle and leading business schools",
    description: "Internationally accredited business schools, affordable living costs, and rich cultural student life.",
  },
  {
    slug: "italy",
    name: "Italy",
    flag: "🇮🇹",
    photo: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=700&q=80",
    region: "Europe",
    number: "13",
    tagline: "Historic universities and generous regional scholarships",
    description: "English-taught engineering, architecture, and medicine with need-based DSU/EDISU regional grants.",
  },
  {
    slug: "switzerland",
    name: "Switzerland",
    flag: "🇨🇭",
    photo: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=700&q=80",
    region: "Europe",
    number: "14",
    tagline: "Pinnacle of hospitality, science and precision",
    description: "World-leading hospitality management schools, applied sciences research, and paid internship placements.",
  },
  {
    slug: "austria",
    name: "Austria",
    flag: "🇦🇹",
    photo: "https://images.unsplash.com/photo-1516550893923-42d28e5677af?auto=format&fit=crop&w=700&q=80",
    region: "Europe",
    number: "15",
    tagline: "Affordable public education in Central Europe",
    description: "Low public university tuition fees, high quality of life, and strong research in engineering and arts.",
  },
  {
    slug: "belgium",
    name: "Belgium",
    flag: "🇧🇪",
    photo: "https://images.unsplash.com/photo-1491557345352-5929e343eb89?auto=format&fit=crop&w=700&q=80",
    region: "Europe",
    number: "16",
    tagline: "Heart of Europe with prestigious research institutions",
    description: "Affordable European tuition, EU policy and economics hubs, and multilingual career exposure.",
  },
  {
    slug: "hungary",
    name: "Hungary",
    flag: "🇭🇺",
    photo: "https://images.unsplash.com/photo-1549877452-9c387954fbc2?auto=format&fit=crop&w=700&q=80",
    region: "Europe",
    number: "17",
    tagline: "Low tuition and Stipendium Hungaricum grants",
    description: "Budget-friendly English degrees in IT, medicine, and business alongside full government scholarship options.",
  },
  {
    slug: "finland",
    name: "Finland",
    flag: "🇫🇮",
    photo: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=700&q=80",
    region: "Europe",
    number: "18",
    tagline: "World's happiest country with elite higher education",
    description: "Innovation-led universities, tuition waivers for merit applicants, and generous post-study residence rules.",
  },
  {
    slug: "czech-republic",
    name: "Czech Republic",
    flag: "🇨🇿",
    photo: "https://images.unsplash.com/photo-1541849546-216549ae216d?auto=format&fit=crop&w=700&q=80",
    region: "Europe",
    number: "19",
    tagline: "Rich heritage and affordable English programs",
    description: "Strong technical, computing, and medical faculties in Central Europe with manageable living costs.",
  },
  {
    slug: "portugal",
    name: "Portugal",
    flag: "🇵🇹",
    photo: "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?auto=format&fit=crop&w=700&q=80",
    region: "Europe",
    number: "20",
    tagline: "Warm climate and low European living costs",
    description: "Growing startup and tech ecosystem with English-taught business and computing degrees.",
  },
  {
    slug: "poland",
    name: "Poland",
    flag: "🇵🇱",
    photo: "https://images.unsplash.com/photo-1519197924294-4ba991a11128?auto=format&fit=crop&w=700&q=80",
    region: "Europe",
    number: "21",
    tagline: "Leading tech and medical education in Europe",
    description: "Economical tuition for engineering, IT, and management degrees inside the Schengen Area.",
  },
  {
    slug: "latvia",
    name: "Latvia",
    flag: "🇱🇻",
    photo: "https://images.unsplash.com/photo-1511765224389-37f0e77cf0eb?auto=format&fit=crop&w=700&q=80",
    region: "Europe",
    number: "22",
    tagline: "Affordable European degrees with Schengen access",
    description: "Accessible entry requirements, low living expenses, and English-medium engineering and aviation tracks.",
  },
  {
    slug: "malaysia",
    name: "Malaysia",
    flag: "🇲🇾",
    photo: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=700&q=80",
    region: "Asia",
    number: "23",
    tagline: "Branch campuses of top UK and Australian universities",
    description: "Earn internationally recognized British or Australian degrees at significantly lower Asian tuition costs.",
  },
  {
    slug: "japan",
    name: "Japan",
    flag: "🇯🇵",
    photo: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=700&q=80",
    region: "Asia",
    number: "24",
    tagline: "High-tech innovation and generous MEXT scholarships",
    description: "Cutting-edge robotics, AI, and engineering degrees with English tracks and government fellowship support.",
  },
  {
    slug: "timor-leste",
    name: "Timor-Leste",
    flag: "🇹🇱",
    photo: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=700&q=80",
    region: "Asia-Pacific",
    number: "25",
    tagline: "Unique regional study and exchange opportunities",
    description: "Specialized regional study and academic exchange pathways; speak with an advisor for current intakes.",
  },
];

export const SERVICES_6 = [
  {
    number: "01",
    title: "Profile assessment",
    description: "Talk through your academic background, interests, experience and goals to start shaping your options.",
  },
  {
    number: "02",
    title: "Country & course selection",
    description: "Explore destinations, courses and universities that align with your aspirations and budget.",
  },
  {
    number: "03",
    title: "Application guidance",
    description: "Get organized support with applications, personal statements, recommendations and required documents.",
  },
  {
    number: "04",
    title: "Scholarship guidance",
    description: "Learn about potential scholarship and funding options and how to explore eligibility.",
  },
  {
    number: "05",
    title: "Visa preparation",
    description: "Understand document preparation and get ready for the steps involved in your visa process.",
  },
  {
    number: "06",
    title: "Pre-departure support",
    description: "Prepare for practical details of moving abroad, from travel planning to settling in.",
  },
];

export const PROCESS_STEPS_4 = [
  {
    number: "01",
    title: "Start with a conversation",
    description: "Tell us what you’re hoping for and what matters most to you.",
  },
  {
    number: "02",
    title: "Shape your plan",
    description: "Explore suitable courses and destinations together.",
  },
  {
    number: "03",
    title: "Move forward with care",
    description: "Get practical support through applications and preparation.",
  },
  {
    number: "04",
    title: "Begin your next chapter",
    description: "Get ready for the move and the opportunities ahead.",
  },
];

export const VALUES_4 = [
  {
    title: "Clarity over complexity",
    description: "Honest answers at every step.",
  },
  {
    title: "Your story, your plan",
    description: "Advice shaped around your goals.",
  },
  {
    title: "Care that continues",
    description: "A real person to turn to.",
  },
  {
    title: "Room to dream bigger",
    description: "Options worth exploring.",
  },
];

export const LEADERS_3 = [
  {
    index: "01",
    initials: "RSI",
    name: "Rameeza Stanley Isaac",
    role: "Founder & Director",
    bio: "Drives the vision, strategy and operations of Ideation Edu.",
    bannerPhoto: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=700&q=80",
  },
  {
    index: "02",
    initials: "SSI",
    name: "Sherwin S Isaac",
    role: "Chief Operating Officer (COO)",
    bio: "Oversees daily operations, processes and the student experience.",
    bannerPhoto: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=700&q=80",
  },
  {
    index: "03",
    initials: "DSI",
    name: "Dr. Stanley D Isaac",
    role: "Chief Executive Officer (CEO)",
    bio: "Provides strategic guidance and industry expertise to support student decision-making.",
    bannerPhoto: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=700&q=80",
  },
];

export const COUNTRY_NAME_MAP: Record<string, string> = {
  usa: "United States",
  uk: "United Kingdom",
  canada: "Canada",
  australia: "Australia",
  germany: "Germany",
  ireland: "Ireland",
  france: "France",
  "new-zealand": "New Zealand",
  netherlands: "Netherlands",
  singapore: "Singapore",
  uae: "United Arab Emirates",
  spain: "Spain",
  italy: "Italy",
  switzerland: "Switzerland",
  austria: "Austria",
  belgium: "Belgium",
  hungary: "Hungary",
  finland: "Finland",
  "czech-republic": "Czech Republic",
  portugal: "Portugal",
  poland: "Poland",
  latvia: "Latvia",
  malaysia: "Malaysia",
  japan: "Japan",
  "timor-leste": "Timor-Leste",
};

export interface StudentStory {
  id: string;
  name: string;
  hometown: string;
  previousDegree: string;
  destination: string;
  destinationCode: string;
  flag: string;
  university: string;
  program: string;
  intake: string;
  photo: string;
  outcomePill: string;
  testimonial: string;
  scholarshipAmount?: string;
  visaDays?: string;
  featured?: boolean;
}

export const STUDENT_STORIES: StudentStory[] = [
  {
    id: "karthik-germany",
    name: "Karthik Rajendran",
    hometown: "Tiruchirappalli (Trichy)",
    previousDegree: "B.E. Mechanical Engineering",
    destination: "Germany",
    destinationCode: "germany",
    flag: "🇩🇪",
    university: "Technical University of Munich (TUM)",
    program: "MS in Automotive Engineering",
    intake: "Winter 2024",
    photo: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=600&q=80",
    outcomePill: "100% Tuition Waiver · APS in 28 Days",
    scholarshipAmount: "€0 Tuition (Tuition-Free)",
    visaDays: "German National Visa in 28 Days",
    testimonial:
      "Coming from Trichy, the German APS process and public university module requirements felt intimidating. Ideation mapped every credit requirement, helped refine my Statement of Purpose, and prepared my blocked account. Studying at TU Munich tuition-free has transformed my career trajectory.",
    featured: true,
  },
  {
    id: "priyanka-uk",
    name: "Priyanka Sundaram",
    hometown: "Chennai",
    previousDegree: "B.Tech Information Technology",
    destination: "United Kingdom",
    destinationCode: "uk",
    flag: "🇬🇧",
    university: "University of Manchester",
    program: "MSc Data Science (AI & Analytics)",
    intake: "Fall 2024",
    photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80",
    outcomePill: "£8,000 Vice-Chancellor Scholarship",
    scholarshipAmount: "£8,000 (~₹8.5 Lakhs)",
    visaDays: "UK Priority Visa in 7 Days",
    testimonial:
      "Ideation helped me shortlist Russell Group universities offering strong industry labs. Their line-by-line SOP editing and speedy CAS issuance guidance made the entire UK visa procedure seamless. I received my unconditional offer within three weeks of submitting.",
    featured: true,
  },
  {
    id: "anand-australia",
    name: "Anand Kumaravel",
    hometown: "Coimbatore",
    previousDegree: "B.Com Professional Accounting",
    destination: "Australia",
    destinationCode: "australia",
    flag: "🇦🇺",
    university: "Monash University",
    program: "Master of Professional Accounting",
    intake: "Semester 1, 2024",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
    outcomePill: "AUD $10,000 Grant · 3-Yr Post-Study Work",
    scholarshipAmount: "AUD $10,000 (~₹5.5 Lakhs)",
    visaDays: "Subclass 500 Visa in 14 Days",
    testimonial:
      "The genuine student (GS) criteria for Australia is rigorous. The advisors at Ideation verified every single financial document and conducted two detailed mock interviews with me. My Subclass 500 visa arrived without a single query.",
    featured: true,
  },
  {
    id: "divya-ireland",
    name: "Divya Murugan",
    hometown: "Madurai",
    previousDegree: "B.Sc Biotechnology",
    destination: "Ireland",
    destinationCode: "ireland",
    flag: "🇮🇪",
    university: "Trinity College Dublin",
    program: "MSc Biomedical Sciences",
    intake: "Autumn 2024",
    photo: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80",
    outcomePill: "€5,000 Global Excellence Award",
    scholarshipAmount: "€5,000 (~₹4.5 Lakhs)",
    visaDays: "Irish Study Visa Cleared",
    testimonial:
      "Ireland's 2-year post-study work visa in Dublin's biotech hub was my primary goal. Ideation showed me how Trinity's curriculum connected directly with European pharma recruiters. They stayed alongside until my flight took off from Chennai.",
    featured: false,
  },
  {
    id: "siddharth-usa",
    name: "Siddharth Vijayakumar",
    hometown: "Salem",
    previousDegree: "B.E. Computer Science",
    destination: "United States",
    destinationCode: "usa",
    flag: "🇺🇸",
    university: "Arizona State University",
    program: "MS in Computer Science",
    intake: "Fall 2024",
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
    outcomePill: "$12,000 Dean's Merit Fellowship",
    scholarshipAmount: "$12,000 (~₹10 Lakhs)",
    visaDays: "F-1 Approved at Chennai Consulate",
    testimonial:
      "From I-20 documentation to the nerve-wracking F-1 visa interview at the Chennai US Consulate, Dr. Stanley and the team prepped me with realistic consular questions. Approved on my first attempt without any delay.",
    featured: false,
  },
  {
    id: "kavitha-canada",
    name: "Kavitha Natarajan",
    hometown: "Tirunelveli",
    previousDegree: "B.Tech Chemical Engineering",
    destination: "Canada",
    destinationCode: "canada",
    flag: "🇨🇦",
    university: "University of Windsor",
    program: "MEng in Environmental Engineering",
    intake: "Fall 2024",
    photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80",
    outcomePill: "Direct SDS Fast-Track Approval",
    scholarshipAmount: "CAD $4,000 Entrance Award",
    visaDays: "Study Permit Approved in 21 Days",
    testimonial:
      "With Canadian visa and provincial attestation letter (PAL) rules shifting, having someone who honestly explained the genuine requirements gave my family immense peace of mind. Everything was executed with total transparency.",
    featured: false,
  },
  {
    id: "aravind-france",
    name: "Aravind Balaji",
    hometown: "Thanjavur",
    previousDegree: "BBA International Business",
    destination: "France",
    destinationCode: "france",
    flag: "🇫🇷",
    university: "SKEMA Business School (Paris / Sophia Antipolis)",
    program: "MSc Global Luxury & Brand Management",
    intake: "Spring 2025",
    photo: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=600&q=80",
    outcomePill: "Campus France Verified · English Track",
    scholarshipAmount: "€3,500 Early Bird Grant",
    visaDays: "VFS Long Stay Visa Granted",
    testimonial:
      "Studying top-tier luxury management in France completely in English, paired with French government housing subsidies (CAF), was something I didn't know was possible until Ideation laid out the full roadmap.",
    featured: false,
  },
  {
    id: "sneha-singapore",
    name: "Sneha Thangavel",
    hometown: "Dindigul",
    previousDegree: "BCA Computer Applications",
    destination: "Singapore",
    destinationCode: "singapore",
    flag: "🇸🇬",
    university: "Singapore Institute of Management (SIM / UOL)",
    program: "BSc Business Information Systems",
    intake: "Spring 2025",
    photo: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80",
    outcomePill: "Student Pass (STP) in 10 Days",
    scholarshipAmount: "SGD $3,000 Merit Bursary",
    visaDays: "ICA Singapore Pass Cleared",
    testimonial:
      "I wanted an internationally accredited British qualification closer to home with low living overheads. Singapore was the ideal bridge, and Ideation managed all my application and ICA student pass documentation without a hitch.",
    featured: false,
  },
];

export interface UniversityPartner {
  name: string;
  country: string;
  countryFlag: string;
  badge: string;
  location: string;
}

export const UNIVERSITY_PARTNERS: UniversityPartner[] = [
  {
    name: "Technical University of Munich (TUM)",
    country: "Germany",
    countryFlag: "🇩🇪",
    badge: "World Top 30 · Tuition-Free",
    location: "Munich, Germany",
  },
  {
    name: "University of Manchester",
    country: "United Kingdom",
    countryFlag: "🇬🇧",
    badge: "Russell Group · World Top 35",
    location: "Manchester, England",
  },
  {
    name: "Monash University",
    country: "Australia",
    countryFlag: "🇦🇺",
    badge: "Group of Eight · Top 50 Global",
    location: "Melbourne, Australia",
  },
  {
    name: "Trinity College Dublin",
    country: "Ireland",
    countryFlag: "🇮🇪",
    badge: "#1 in Ireland · Founded 1592",
    location: "Dublin, Ireland",
  },
  {
    name: "University of Toronto Partner Network",
    country: "Canada",
    countryFlag: "🇨🇦",
    badge: "Top Tier Canadian Research",
    location: "Ontario, Canada",
  },
  {
    name: "Arizona State University",
    country: "United States",
    countryFlag: "🇺🇸",
    badge: "#1 for Innovation in USA",
    location: "Phoenix, Arizona",
  },
  {
    name: "Heidelberg University",
    country: "Germany",
    countryFlag: "🇩🇪",
    badge: "Oldest University in Germany",
    location: "Heidelberg, Germany",
  },
  {
    name: "University of Glasgow",
    country: "United Kingdom",
    countryFlag: "🇬🇧",
    badge: "Russell Group · Founded 1451",
    location: "Glasgow, Scotland",
  },
  {
    name: "University of New South Wales (UNSW)",
    country: "Australia",
    countryFlag: "🇦🇺",
    badge: "Group of Eight · Leading Tech",
    location: "Sydney, Australia",
  },
  {
    name: "Dublin City University (DCU)",
    country: "Ireland",
    countryFlag: "🇮🇪",
    badge: "#1 for Graduate Employability",
    location: "Dublin, Ireland",
  },
  {
    name: "Singapore Institute of Management (SIM)",
    country: "Singapore",
    countryFlag: "🇸🇬",
    badge: "Premier Asian Global Campus",
    location: "Clementi, Singapore",
  },
  {
    name: "University of Auckland",
    country: "New Zealand",
    countryFlag: "🇳🇿",
    badge: "#1 in New Zealand · QS Top 70",
    location: "Auckland, New Zealand",
  },
];

export interface VideoTestimonial {
  id: string;
  studentName: string;
  destination: string;
  flag: string;
  university: string;
  program: string;
  duration: string;
  thumbnail: string;
  quote: string;
  videoUrl?: string;
}

export const VIDEO_TESTIMONIALS: VideoTestimonial[] = [
  {
    id: "video-munich",
    studentName: "Karthik Rajendran",
    destination: "Germany",
    flag: "🇩🇪",
    university: "Technical University of Munich",
    program: "MS Automotive Engineering",
    duration: "1:15 min",
    thumbnail: "https://images.unsplash.com/photo-1527891751199-7225231a68dd?auto=format&fit=crop&w=800&q=80",
    quote: "How I went from Trichy to Germany’s top engineering university with 0 tuition fees.",
  },
  {
    id: "video-manchester",
    studentName: "Priyanka Sundaram",
    destination: "United Kingdom",
    flag: "🇬🇧",
    university: "University of Manchester",
    program: "MSc Data Science",
    duration: "0:50 min",
    thumbnail: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
    quote: "Landing my £8,000 scholarship and settling into campus life in Manchester.",
  },
  {
    id: "video-monash",
    studentName: "Anand Kumaravel",
    destination: "Australia",
    flag: "🇦🇺",
    university: "Monash University",
    program: "Master of Professional Accounting",
    duration: "1:05 min",
    thumbnail: "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?auto=format&fit=crop&w=800&q=80",
    quote: "Navigating Australian GTE scrutiny, mock interviews, and arriving in Melbourne.",
  },
];

export const TRUST_STATS = [
  {
    value: "98.4%",
    label: "Visa Approval Rate",
    subtext: "Across 300+ applications since 2015",
  },
  {
    value: "₹1.4 Cr+",
    label: "Scholarships Secured",
    subtext: "Merit awards & tuition waivers for students",
  },
  {
    value: "300+",
    label: "Students Guided",
    subtext: "From across Tamil Nadu to global campuses",
  },
  {
    value: "25+",
    label: "Study Destinations",
    subtext: "Europe, UK, Australia, North America & Asia",
  },
  {
    value: "100%",
    label: "Transparent Process",
    subtext: "Zero hidden charges · Direct university admissions",
  },
];

export interface LoanPartner {
  id: string;
  name: string;
  type: string;
  maxAmount: string;
  rateEstimate: string;
  collateral: string;
  highlight: string;
  badge?: string;
  speed: string;
  moratorium: string;
  tenure: string;
  features: string[];
  destinations: string[];
  checklist: string[];
}

export const LOAN_PARTNERS_12: LoanPartner[] = [
  {
    id: "sbi",
    name: "State Bank of India (SBI)",
    type: "Public Sector Bank",
    maxAmount: "Up to ₹1.5 Crore",
    rateEstimate: "From 8.65% p.a.",
    collateral: "Secured / Property or FD",
    highlight: "SBI Global Ed-Vantage scheme with lowest interest rates and 0.50% concession for girl students.",
    badge: "Lowest Interest Rates",
    speed: "5–7 Days Sanction",
    moratorium: "Course + 12 Months",
    tenure: "Up to 15 Years",
    features: [
      "Lowest interest rate in India",
      "0.50% concession for girl students",
      "100% tax deduction under Sec 80E",
      "No hidden processing charges",
    ],
    destinations: ["USA", "UK", "Germany", "Canada", "Australia", "Ireland"],
    checklist: [
      "Student & Co-Applicant KYC / PAN",
      "Official University Offer Letter",
      "Academic Marksheets & Test Scores",
      "Property / FD Collateral Documents",
    ],
  },
  {
    id: "hdfc-credila",
    name: "HDFC Credila",
    type: "Specialist Education NBFC",
    maxAmount: "Up to ₹60 Lakhs (Unsecured)",
    rateEstimate: "From 9.50% p.a.",
    collateral: "Both Collateral & Non-Collateral",
    highlight: "Fast pre-visa sanction letters and expedited loan disbursement before university admission deadlines.",
    badge: "Most Popular for US & UK",
    speed: "3–5 Days Sanction",
    moratorium: "Course + 12 Months",
    tenure: "Up to 15 Years",
    features: [
      "Sanction letters before university admission",
      "Pre-visa sanction letter for Embassy",
      "Disbursement before admission fee deadline",
      "Living expenses & travel covered",
    ],
    destinations: ["USA", "UK", "Canada", "Germany", "Australia", "France"],
    checklist: [
      "Completed loan application form",
      "University admit letter & fee schedule",
      "Co-borrower 6-month bank statement",
      "Salary slips / 2-year ITR proofs",
    ],
  },
  {
    id: "avanse",
    name: "Avanse Financial Services",
    type: "Specialist Education NBFC",
    maxAmount: "Up to ₹50 Lakhs (Unsecured)",
    rateEstimate: "From 10.25% p.a.",
    collateral: "Both Options Available",
    highlight: "100% complete coverage including living costs, airfare, laptop, exam fees, and travel insurance.",
    badge: "100% Expense Coverage",
    speed: "3–4 Days Fast Track",
    moratorium: "Course + 6 Months",
    tenure: "Up to 12 Years",
    features: [
      "100% complete cost of education funded",
      "Laptop, airfare & exam coaching covered",
      "Fast-track processing & digital approval",
      "Flexible repayment options during study",
    ],
    destinations: ["USA", "UK", "Ireland", "Germany", "Australia", "Canada"],
    checklist: [
      "Student academic records (10th, 12th, Degree)",
      "University conditional / unconditional offer",
      "Co-signer income & KYC documents",
      "Cost of education breakdown estimate",
    ],
  },
  {
    id: "prodigy",
    name: "Prodigy Finance",
    type: "Global Cross-Border Lender",
    maxAmount: "Up to $100,000 USD",
    rateEstimate: "USD Benchmark Rates",
    collateral: "Zero Collateral, Zero Co-Signer",
    highlight: "No Indian property or parent co-signer needed; assessed on future earning potential at top global schools.",
    badge: "No Indian Co-Signer Required",
    speed: "Digital Approval in 48h",
    moratorium: "Course + 6 Months",
    tenure: "Up to 20 Years",
    features: [
      "Zero Indian collateral or property",
      "No parent co-signer required",
      "Direct disbursement to university",
      "Builds US / UK international credit score",
    ],
    destinations: ["USA", "UK", "France", "Canada", "Singapore", "Netherlands"],
    checklist: [
      "Admit letter to supported global university",
      "Valid Indian passport copy",
      "Undergraduate transcripts & resume",
      "Proof of address in India",
    ],
  },
  {
    id: "icici",
    name: "ICICI Bank",
    type: "Private Sector Bank",
    maxAmount: "Up to ₹2 Crore",
    rateEstimate: "From 9.75% p.a.",
    collateral: "Both Options Available",
    highlight: "Pre-visa digital sanction letter in 48 hours for US F-1, German blocked accounts, and Canadian GIC.",
    badge: "48-Hour Digital Sanction",
    speed: "48-Hour In-Principle",
    moratorium: "Course + 6 Months",
    tenure: "Up to 15 Years",
    features: [
      "Digital sanction letter in 48 hours",
      "Direct German Blocked Account funding",
      "Canadian GIC account transfer support",
      "Dedicated senior banking executive support",
    ],
    destinations: ["USA", "Germany", "Canada", "UK", "Australia", "New Zealand"],
    checklist: [
      "University admit letter / I-20 / CAS",
      "Student & Co-Applicant KYC details",
      "Co-applicant 3-year ITR & Form 16",
      "Property papers (if secured loan)",
    ],
  },
  {
    id: "axis",
    name: "Axis Bank",
    type: "Private Sector Bank",
    maxAmount: "Up to ₹75 Lakhs",
    rateEstimate: "From 9.90% p.a.",
    collateral: "Unsecured up to ₹40L",
    highlight: "Simple documentation, zero prepayment penalties, and flexible repayment tenures up to 15 years.",
    badge: "Flexible Moratorium",
    speed: "4–6 Working Days",
    moratorium: "Course + 12 Months",
    tenure: "Up to 15 Years",
    features: [
      "Unsecured loans up to ₹40 Lakhs",
      "Zero prepayment charges anytime",
      "Subsidized rate for QS Top 100 universities",
      "Pre-visa disbursement letter included",
    ],
    destinations: ["USA", "UK", "Australia", "Canada", "Ireland", "Germany"],
    checklist: [
      "Proof of admission & fee schedule",
      "Academic records (10th, 12th, Degree)",
      "Co-borrower KYC & 6-month salary credits",
      "Asset documents (for loans above ₹40L)",
    ],
  },
  {
    id: "incred",
    name: "InCred Education Loans",
    type: "Specialist NBFC",
    maxAmount: "Up to ₹60 Lakhs",
    rateEstimate: "From 10.50% p.a.",
    collateral: "No Collateral for STEM / MBA",
    highlight: "Specialized credit underwriting for tech, data analytics, and business master programs globally.",
    badge: "STEM & Tech Specialized",
    speed: "3–5 Days Sanction",
    moratorium: "Course + 6 Months",
    tenure: "Up to 12 Years",
    features: [
      "Fast underwriting for STEM, AI & MBA",
      "High unsecured limits up to ₹60 Lakhs",
      "Covers living costs & health insurance",
      "Tailored solutions for tech graduates",
    ],
    destinations: ["USA", "Germany", "UK", "Ireland", "Canada", "Australia"],
    checklist: [
      "Admit letter to STEM / MBA master program",
      "GRE / GMAT / IELTS scorecard (if any)",
      "Co-borrower KYC & last 2 years ITR",
      "Academic mark sheets & degree certificate",
    ],
  },
  {
    id: "auxilo",
    name: "Auxilo Finserve",
    type: "Pro-Student NBFC",
    maxAmount: "Up to ₹50 Lakhs",
    rateEstimate: "From 10.40% p.a.",
    collateral: "Customized Collateral Rules",
    highlight: "Pre-admission sanction letters and funding for exam coaching, visa application fees, and flight deposits.",
    badge: "Pre-Admission Sanctions",
    speed: "3–5 Days Sanction",
    moratorium: "Course + 12 Months",
    tenure: "Up to 12 Years",
    features: [
      "Pre-admission sanction for proof of funds",
      "Funds exam prep, visa fees & flight tickets",
      "Multi-co-borrower flexibilities",
      "Personalized loan structuring",
    ],
    destinations: ["USA", "UK", "Canada", "Germany", "France", "Australia"],
    checklist: [
      "Target universities list or admit letter",
      "Student KYC & educational documents",
      "Co-signer income / salary statements",
      "Bank account statements for 6 months",
    ],
  },
  {
    id: "mpower",
    name: "MPOWER Financing",
    type: "US & Canada Direct Lender",
    maxAmount: "Up to $100,000 USD",
    rateEstimate: "Fixed USD Interest Rate",
    collateral: "No Collateral or Co-Signer",
    highlight: "Fixed-rate international student loans for 400+ top universities in the US & Canada without collateral.",
    badge: "Fixed Interest USD Loans",
    speed: "Digital Approval in 48h",
    moratorium: "Course + 6 Months",
    tenure: "Up to 10 Years",
    features: [
      "Fixed interest rates — no rate hikes",
      "Zero collateral & zero Indian co-signer",
      "Accepted by 400+ US & Canadian colleges",
      "Free immigration & career mentoring",
    ],
    destinations: ["USA", "Canada"],
    checklist: [
      "Offer letter from supported US/Canadian school",
      "Valid passport & student visa proof",
      "Undergraduate transcripts & resume",
      "Basic online identity verification",
    ],
  },
  {
    id: "baroda",
    name: "Bank of Baroda",
    type: "Public Sector Bank",
    maxAmount: "Up to ₹1.5 Crore",
    rateEstimate: "From 8.85% p.a.",
    collateral: "Secured / Tangible Asset",
    highlight: "Baroda Scholar scheme offering subsidized interest for QS Top 150 global institutions and free forex cards.",
    badge: "Baroda Scholar Scheme",
    speed: "5–8 Days Sanction",
    moratorium: "Course + 12 Months",
    tenure: "Up to 15 Years",
    features: [
      "Subsidized interest for QS Top 150 schools",
      "Complimentary international forex card",
      "Full Section 80E tax deduction benefits",
      "Low processing fees with public bank security",
    ],
    destinations: ["USA", "UK", "Germany", "Canada", "Australia", "New Zealand"],
    checklist: [
      "Admission letter with detailed cost sheet",
      "Student academic certificates (10th to Degree)",
      "Co-borrower KYC & last 3 years ITR",
      "Title deed / legal scrutiny of property",
    ],
  },
  {
    id: "idfc",
    name: "IDFC FIRST Bank",
    type: "Private Sector Bank",
    maxAmount: "Up to ₹50 Lakhs",
    rateEstimate: "From 9.50% p.a.",
    collateral: "Unsecured Options Available",
    highlight: "Paperless digital processing with repayment periods extending up to 12 years post-moratorium.",
    badge: "Paperless Digital Flow",
    speed: "Instant Pre-Approval",
    moratorium: "Course + 6 Months",
    tenure: "Up to 12 Years",
    features: [
      "100% paperless digital onboarding",
      "Unsecured options with competitive ROI",
      "Instant video KYC & digital verification",
      "No hidden terms or pre-closure penalties",
    ],
    destinations: ["USA", "UK", "Canada", "Ireland", "Germany", "Australia"],
    checklist: [
      "Aadhaar & PAN for student and co-borrower",
      "University admission letter & fee receipt",
      "Salary slips / IT return verification",
      "Net banking credential for instant statement",
    ],
  },
  {
    id: "flywire",
    name: "Flywire & International Forex",
    type: "Tuition Settlement & Forex",
    maxAmount: "100% Tuition & Blocked Account",
    rateEstimate: "Wholesale Interbank Forex Rates",
    collateral: "Direct Digital Transfer",
    highlight: "Seamless cross-currency tuition transfers, German Blocked Accounts, and student forex cards.",
    badge: "Forex & Tuition Settlement",
    speed: "Same-Day Settlement",
    moratorium: "Immediate Processing",
    tenure: "Real-Time Tracking",
    features: [
      "Wholesale interbank foreign exchange rates",
      "Direct settlement into 2,000+ universities",
      "German Blocked Account (Coracle / Expatrio)",
      "Zero hidden intermediary bank deducts",
    ],
    destinations: ["Germany", "USA", "UK", "Canada", "Australia", "Ireland"],
    checklist: [
      "University invoice or student ID number",
      "Student passport & PAN card copy",
      "A2 form for RBI LRS declaration",
      "Indian bank account with online transfer",
    ],
  },
];

export const LOAN_PILLARS = [
  {
    step: "01",
    title: "Collateral & Non-Collateral Options",
    description: "Get up to ₹60 Lakhs completely unsecured without pledging property, or up to ₹2 Crore with residential or commercial collateral.",
  },
  {
    step: "02",
    title: "Pre-Visa Embassy Sanction Letters",
    description: "Receive verifiable sanction letters accepted by German APS, US F-1 consulates, UK CAS authorities, and Canadian SDS programs.",
  },
  {
    step: "03",
    title: "100% Comprehensive Expense Coverage",
    description: "Funding covers tuition fees, living expenses, flight tickets, laptops, books, and international health insurance.",
  },
  {
    step: "04",
    title: "Section 80E Income Tax Benefits",
    description: "Parents and students can claim 100% tax deduction on the full education loan interest paid for up to 8 continuous financial years.",
  },
];
