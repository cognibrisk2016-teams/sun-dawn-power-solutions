export const COMPANY_INFO = {
  name: 'Sun Dawn Power Solutions',
  shortName: 'SUN DAWN',
  tagline: 'POWER SOLUTIONS',
  director: 'Ashish Deshpande',
  coDirector: 'Harshita Deshpande',
  directorRole: 'Director',
  phoneDisplay: '+91 75175 01951',
  phoneRaw: '7517501951',
  phoneHref: 'tel:+917517501951',
  whatsappHref: 'https://wa.me/917517501951',
  email: 'sundawnpowersolutions@gmail.com',
  emailHref: 'mailto:sundawnpowersolutions@gmail.com',
  address: '13/7 MIG Housing Board Colony, Timurtinagar, Nagpur - 440022',
  shortAddress: '13/7 MIG Housing Board Colony, Timurtinagar 440022',
  city: 'Nagpur, Maharashtra',
  hours: 'Mon – Sat: 9:30 AM – 7:00 PM',
};

// Exact Tarang Solar calculator configuration (all assumptions centralized)
export const CALCULATOR_CONFIG = {
  autoRateHome: 12.5, // ₹ per unit (Home Auto)
  autoRateCommercial: 18.5, // ₹ per unit (Business / Industry Auto)
  unitsPerKwPerMonth: 133.3, // ~400 units/month for 3 kW
  roofSqFtPerKw: 50, // 50 sq.ft shadow-free area per kW
  co2KgPerUnit: 0.814, // kg CO2 saved per kWh
  kgCo2PerTreePerYear: 21, // 21 kg CO2 absorbed per tree/year
  plantLifeYears: 30,
  emiDownPaymentRatio: 0.1, // 10% down payment
  emiAnnualInterest: 0.1, // 10% p.a.
  emiTenureMonths: 120, // 10 years (120 months)
  homeStandardSizes: [1, 1.5, 2, 2.5, 3, 3.6, 4, 5], // then 0.5 kW steps up to 10 kW
  homeMaxKw: 10,
  businessMaxKw: 1000,
  homePriceList: {
    3: 200000,
    3.6: 215000,
    4: 250000,
    5: 300000,
  },
  homeBelow3PerKw: 66667, // rounded to nearest ₹1,000
  extraPerKwAbove5: 45000, // ₹3,00,000 + ₹45,000 per extra kW
  businessPricePerKw: 45000, // Business & Industry ₹45,000 × kW
  subsidyRules: {
    perKwUpTo2: 30000, // 1 kW = ₹30,000, 2 kW = ₹60,000
    above2PerKw: 18000, // 2.5 kW = ₹60,000 + ₹18,000 × 0.5 = ₹69,000
    maxCap: 78000, // 3 kW and above = ₹78,000
  },
};

export const HERO_STATS = [
  {
    value: 90,
    suffix: '%',
    label: 'Potential Bill Reduction*',
    note: 'With properly sized On-Grid solar',
    isPlaceholder: false,
  },
  {
    value: 25,
    suffix: ' Yrs',
    label: 'Typical Panel Output Life*',
    note: 'Standard linear performance span',
    isPlaceholder: false,
  },
  {
    value: 78,
    prefix: '₹',
    suffix: 'K',
    label: 'Max Residential Subsidy*',
    note: 'Under PM Surya Ghar (3 kW+)',
    isPlaceholder: false,
  },
  {
    value: 100,
    suffix: '%',
    label: 'End-to-End Support',
    note: 'Survey, Net Metering & Handover',
    isPlaceholder: false,
  },
];

// Clearly marked editable placeholder metrics until company-verified totals are supplied
export const ABOUT_COUNTERS = [
  {
    id: 'projects',
    value: 120,
    suffix: '+',
    label: 'Sample Milestone: Systems Installed',
    editableNote: 'Editable placeholder',
  },
  {
    id: 'capacity',
    value: 650,
    suffix: ' kW+',
    label: 'Sample Milestone: Solar Capacity',
    editableNote: 'Editable placeholder',
  },
  {
    id: 'cities',
    value: 6,
    suffix: '+',
    label: 'Vidarbha Regions Served',
    editableNote: 'Nagpur & surrounding belt',
  },
  {
    id: 'warranty',
    value: 300,
    suffix: '+',
    label: 'Sunny Days / Year in Nagpur',
    editableNote: 'High solar irradiance zone',
  },
];

export const SOLAR_SERVICES = [
  {
    id: 'residential-rooftop',
    title: 'Residential Rooftop Solar',
    category: 'Residential',
    shortDesc: 'Custom rooftop solar plants designed for independent homes, bungalows, and housing societies in Nagpur.',
    fullDesc: 'Turn idle terrace space into a clean power plant. We engineer shadow-free elevated or flush-mount structures tailored for Indian concrete roofs, handling MSEDCL net metering and PM Surya Ghar subsidy paperwork end-to-end.',
    benefits: ['Up to ₹78,000 subsidy eligibility*', 'Elevated walk-friendly GI structures', 'Clean concealed DC/AC cabling'],
    image: '/images/residential-solar.jpg',
    iconName: 'Home',
    badge: 'Most Popular',
  },
  {
    id: 'commercial-solar',
    title: 'Commercial Solar Systems',
    category: 'Commercial',
    shortDesc: 'High-ROI solar arrays for offices, hospitals, schools, showrooms, and hotels looking to cut daytime tariffs.',
    fullDesc: 'Commercial electricity tariffs in Maharashtra are among the highest cost drivers for businesses. Daytime solar generation directly offsets peak daytime air-conditioning and lighting loads, improving operating margins.',
    benefits: ['Accelerated depreciation tax benefits*', 'Rapid 3–4 year typical payback*', 'Smart string-level monitoring'],
    image: '/images/commercial-solar.jpg',
    iconName: 'Building2',
    badge: 'High ROI',
  },
  {
    id: 'industrial-solar',
    title: 'Industrial Solar Systems',
    category: 'Industrial',
    shortDesc: 'Heavy-duty rooftop & shed-mounted solar plants engineered for factories, cold storages, and MIDC units.',
    fullDesc: 'Built for demanding industrial environments across Hingna, Butibori, and MIHAN. Our engineering team designs wind-rated tin-shed and RCC solar plants with industrial switchgear and power factor harmony.',
    benefits: ['Non-penetrating tin-shed clamps', 'High-capacity 3-phase string inverters', 'Dedicated LT/HT synchronization'],
    image: '/images/commercial-solar.jpg',
    iconName: 'Factory',
    badge: 'Heavy Duty',
  },
  {
    id: 'on-grid-solar',
    title: 'On-Grid Solar Systems',
    category: 'Grid Systems',
    shortDesc: 'Grid-tied solar systems with bi-directional net metering to export surplus daytime power back to the grid.',
    fullDesc: 'The most cost-effective solar architecture for grid-connected homes and businesses. Excess solar units exported during sunny afternoons are credited directly against your monthly utility bill.',
    benefits: ['Zero battery maintenance cost', 'Bi-directional net meter export credits', 'Lowest cost per kW installed'],
    image: '/images/hero-solar-home.jpg',
    iconName: 'Zap',
    badge: 'Best Value',
  },
  {
    id: 'off-grid-solar',
    title: 'Off-Grid Solar Systems',
    category: 'Grid Systems',
    shortDesc: 'Self-reliant solar + battery backup setups for farmhouses, remote sites, and outage-prone areas.',
    fullDesc: 'Stay powered even when utility power lines go down. Off-grid solar stores daytime harvest inside deep-cycle or lithium battery banks for reliable 24/7 energy autonomy.',
    benefits: ['Complete freedom from power cuts', 'Ideal for farms & remote facilities', 'Expandable battery bank capacity'],
    image: '/images/solar-storage.jpg',
    iconName: 'BatteryCharging',
    badge: '24/7 Backup',
  },
  {
    id: 'hybrid-solar',
    title: 'Hybrid Solar Systems',
    category: 'Grid Systems',
    shortDesc: 'Best of both worlds: grid export savings combined with intelligent lithium battery backup during outages.',
    fullDesc: 'Hybrid solar inverters prioritize solar consumption for your home loads, charge your storage bank, export surplus to the grid, and switch seamlessly in milliseconds during grid failures.',
    benefits: ['Uninterrupted backup + net metering', 'Smart load prioritization modes', 'Compact lithium wall-mount compatibility'],
    image: '/images/solar-storage.jpg',
    iconName: 'Cpu',
    badge: 'Smart Choice',
  },
  {
    id: 'solar-panel-installation',
    title: 'Solar Panel Installation',
    category: 'Engineering',
    shortDesc: 'Precision mechanical mounting, wind-load anchoring, and weatherproof cabling by trained technicians.',
    fullDesc: 'A solar plant performs reliably for 25+ years only when its civil and mechanical foundation is right. We use hot-dip galvanized / aluminum structures, chemical anchoring, and UV-resistant DC cabling.',
    benefits: ['Zero roof leakage chemical anchoring', '3D shading & tilt optimization', 'IS-compliant earthing & lightning arrestor'],
    image: '/images/about-engineers.jpg',
    iconName: 'Wrench',
    badge: 'Precision EPC',
  },
  {
    id: 'solar-inverter-solutions',
    title: 'Solar Inverter Solutions',
    category: 'Equipment',
    shortDesc: 'High-efficiency MPPT string and hybrid inverters with real-time Wi-Fi smartphone generation tracking.',
    fullDesc: 'The inverter is the brain of your solar plant. We supply and commission multi-MPPT inverters with IP65 weather protection, surge defense, and intuitive mobile monitoring apps.',
    benefits: ['Multi-MPPT shade resilience', 'Live mobile app generation alerts', 'IP65 outdoor-rated enclosures'],
    image: '/images/solar-storage.jpg',
    iconName: 'Activity',
    badge: 'Smart MPPT',
  },
  {
    id: 'net-metering-assistance',
    title: 'Net Metering Assistance',
    category: 'Approvals',
    shortDesc: 'Complete utility paperwork, feasibility approvals, and bi-directional meter coordination with MSEDCL.',
    fullDesc: 'Skip confusing utility queues. Our documentation team handles online portal registration, technical feasibility clearance, CEIG/safety inspection coordination, and net-meter installation follow-up.',
    benefits: ['Full MSEDCL portal submission', 'Bi-directional meter testing support', 'Transparent stage-wise updates'],
    image: '/images/hero-solar-home.jpg',
    iconName: 'FileCheck2',
    badge: 'Hassle-Free',
  },
  {
    id: 'government-subsidy-assistance',
    title: 'Government Subsidy Assistance',
    category: 'Approvals',
    shortDesc: 'Step-by-step guidance for PM Surya Ghar Muft Bijli Yojana registration, inspection, and DBT claim.',
    fullDesc: 'We assist eligible residential homeowners through every milestone on the National Portal—from application filing and technical installation upload to DISCOM verification and subsidy release tracking.',
    benefits: ['National Portal registration help', 'Document & geo-tag compliance', 'Direct bank DBT claim guidance'],
    image: '/images/residential-solar.jpg',
    iconName: 'Landmark',
    badge: 'Up to ₹78,000*',
  },
  {
    id: 'solar-maintenance-support',
    title: 'Solar Maintenance and Support',
    category: 'Support',
    shortDesc: 'Preventive cleaning schedules, thermal/string health checks, and rapid service diagnostics.',
    fullDesc: 'Dust and seasonal debris can reduce solar generation by 10–20%. Our AMC & on-demand service team keeps your modules spotless, checks torque/earthing integrity, and monitors inverter logs.',
    benefits: ['Scheduled module cleaning plans', 'ACDB/DCDB & earthing health audit', 'Prompt local Nagpur technician visit'],
    image: '/images/rooftop-before.jpg',
    iconName: 'ShieldCheck',
    badge: 'AMC Care',
  },
  {
    id: 'energy-storage-solutions',
    title: 'Energy Storage Solutions',
    category: 'Equipment',
    shortDesc: 'Modern LiFePO4 lithium battery packs and high-cycle tubular banks tailored for clean energy storage.',
    fullDesc: 'Store abundant afternoon sunshine for evening peak hours or critical backup circuits. Our modular storage solutions scale cleanly from compact home backup to commercial UPS replacements.',
    benefits: ['Long-cycle LiFePO4 battery options', 'High round-trip charge efficiency', 'Clean, compact wall or rack footprint'],
    image: '/images/solar-storage.jpg',
    iconName: 'DatabaseZap',
    badge: 'Future Ready',
  },
];

export const BENEFITS_LIST = [
  {
    title: 'Reduced Electricity Bills',
    desc: 'Offset up to 80–90% of monthly utility charges by generating your own clean daytime power.',
    iconName: 'ReceiptIndianRupee',
    highlight: 'Immediate Savings',
  },
  {
    title: 'Long-Term Savings',
    desc: 'Lock in predictable energy costs for decades and shield your budget from annual tariff hikes.',
    iconName: 'TrendingUp',
    highlight: '3–5 Yr Typical Payback*',
  },
  {
    title: 'Renewable Energy',
    desc: 'Harvest abundant Vidarbha sunshine every day with zero fuel dependency and zero emissions.',
    iconName: 'Sun',
    highlight: '100% Clean Source',
  },
  {
    title: 'Low Maintenance',
    desc: 'Solid-state solar arrays have no moving parts—only simple periodic panel washing is needed.',
    iconName: 'Sparkles',
    highlight: 'Minimal Upkeep',
  },
  {
    title: 'Energy Independence',
    desc: 'Reduce reliance on grid inflation and add battery storage for uninterrupted backup power.',
    iconName: 'Shield',
    highlight: 'Self-Reliant Power',
  },
  {
    title: 'Environment Protection',
    desc: 'Every kilowatt of rooftop solar prevents roughly a tonne of carbon emissions each year.',
    iconName: 'Leaf',
    highlight: 'Lower Carbon Footprint',
  },
  {
    title: 'Increased Property Value',
    desc: 'Solar-equipped homes and commercial buildings command stronger resale and rental appeal.',
    iconName: 'Building',
    highlight: 'Smart Asset Upgrade',
  },
  {
    title: 'Long-Lasting Solar Panels',
    desc: 'Modern high-efficiency solar panels are built to withstand heat, hail, and 25+ years outdoors.',
    iconName: 'Award',
    highlight: '25-Yr Output Span*',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Free Site Survey',
    desc: 'Our engineer visits your roof in Nagpur or nearby regions to measure shadow-free area, roof strength, and sun path.',
    iconName: 'Compass',
  },
  {
    step: '02',
    title: 'Energy Consumption Assessment',
    desc: 'We review 12 months of electricity bills, sanctioned load, and daytime usage to size the ideal kW capacity.',
    iconName: 'BarChart3',
  },
  {
    step: '03',
    title: 'Solar System Design',
    desc: 'Custom 3D layout, elevated or flush GI structure blueprint, cable routing plan, and transparent cost proposal.',
    iconName: 'PenTool',
  },
  {
    step: '04',
    title: 'Installation',
    desc: 'Clean, waterproof mounting, panel placement, inverter wiring, ACDB/DCDB protection, and earthing setup.',
    iconName: 'Hammer',
  },
  {
    step: '05',
    title: 'Net Metering & Documentation',
    desc: 'Complete handling of DISCOM feasibility, net-metering approvals, and PM Surya Ghar subsidy portal filing.',
    iconName: 'FileText',
  },
  {
    step: '06',
    title: 'Testing & Commissioning',
    desc: 'Insulation checks, bi-directional meter synchronization, safety verification, and mobile app walkthrough.',
    iconName: 'CheckCircle2',
  },
  {
    step: '07',
    title: 'After-Sales Support',
    desc: 'Ongoing generation guidance, warranty coordination, and local maintenance support whenever you need us.',
    iconName: 'Headphones',
  },
];

export const PROJECTS_SHOWCASE = [
  {
    id: 'proj-1',
    title: 'Dual-Row Rooftop Solar Array',
    category: 'Residential',
    location: 'Nagpur',
    image: '/images/installations/install-01.jpg',
    summary: 'Clean dual-row residential rooftop photovoltaic array aligned for maximum daytime solar harvest.',
    specs: ['Dual-Row Tilt Alignment', 'Galvanized Mounting', 'Rooftop On-Grid Setup'],
  },
  {
    id: 'proj-2',
    title: 'Tin-Shed & Terrace Solar Mounting',
    category: 'Rooftop',
    location: 'Nagpur',
    image: '/images/installations/install-02.jpg',
    summary: 'Precision rail-mounted monocrystalline panels anchored cleanly over corrugated tin-shed roofing.',
    specs: ['Non-Penetrating Clamps', 'High-Efficiency Modules', 'Weather-Sealed Rails'],
  },
  {
    id: 'proj-3',
    title: 'Elevated Concrete Terrace Array',
    category: 'Residential',
    location: 'Nagpur',
    image: '/images/installations/install-03.jpg',
    summary: 'Elevated multi-panel terrace installation maximizing roof utility and unobstructed solar exposure.',
    specs: ['Elevated HDGI Structure', 'Walkable Terrace Below', 'Clean String Layout'],
  },
];

export const INSTALLATION_GALLERY = [
  {
    id: 'gal-04',
    title: 'Elevated HDGI Structure Underside',
    caption: 'Heavy-duty hot-dip galvanized beams keeping the terrace cool and accessible',
    image: '/images/installations/install-04.jpg',
  },
  {
    id: 'gal-05',
    title: 'Evening Structural Inspection',
    caption: 'High-clearance galvanized frame anchored cleanly on concrete terrace',
    image: '/images/installations/install-05.jpg',
  },
  {
    id: 'gal-06',
    title: 'Multi-Row Terrace Installation',
    caption: 'On-site commissioning and alignment of residential solar arrays',
    image: '/images/installations/install-06.jpg',
  },
  {
    id: 'gal-07',
    title: 'Dual-Bank Rooftop Setup',
    caption: 'Split rooftop array oriented cleanly for morning-to-evening sunlight',
    image: '/images/installations/install-07.jpg',
  },
  {
    id: 'gal-08',
    title: 'Urban Residence Solar Grid',
    caption: 'Compact twin-row panel layout engineered for residential terraces',
    image: '/images/installations/install-08.jpg',
  },
  {
    id: 'gal-09',
    title: 'Shaded Walkable Solar Canopy',
    caption: 'High-elevation pergola structure preserving full rooftop floor space',
    image: '/images/installations/install-09.jpg',
  },
  {
    id: 'gal-10',
    title: 'Elevated Terrace Canopy Array',
    caption: 'Durable steel-column solar canopy built for Nagpur summers',
    image: '/images/installations/install-10.jpg',
  },
  {
    id: 'gal-11',
    title: 'High-Clearance Structural Bracing',
    caption: 'Cross-braced galvanized structure with neat DC conduit routing',
    image: '/images/installations/install-11.jpg',
  },
  {
    id: 'gal-13',
    title: 'Overhead Roof-Top Solar Mount',
    caption: 'Elevated solar modules mounted cleanly over stair-head slab',
    image: '/images/installations/install-13.jpg',
  },
];

export const SOLAR_PRODUCTS = [
  {
    id: 'prod-panels',
    title: 'Solar Panels',
    tag: 'High Efficiency Modules',
    image: '/images/residential-solar.jpg',
    description: 'Tier-1 high-efficiency monocrystalline solar modules engineered for high ambient temperatures like Nagpur summers.',
    specs: [
      { label: 'Wattage Range', value: '540 Wp – 590 Wp+' },
      { label: 'Cell Tech', value: 'High-Efficiency Monocrystalline' },
      { label: 'Note', value: 'Specs vary by selected OEM model' },
    ],
  },
  {
    id: 'prod-inverters',
    title: 'Solar Inverters (On-Grid & Hybrid)',
    tag: 'Intelligent Power Conversion',
    image: '/images/solar-storage.jpg',
    description: 'High-efficiency MPPT string and hybrid inverters featuring Wi-Fi monitoring, low startup voltage, and IP65 protection.',
    specs: [
      { label: 'Phases', value: '1-Phase & 3-Phase Options' },
      { label: 'Monitoring', value: 'Wi-Fi / Mobile App Telemetry' },
      { label: 'Enclosure', value: 'Outdoor Weather-Rated Design' },
    ],
  },
  {
    id: 'prod-structures',
    title: 'Mounting Structures',
    tag: 'Wind-Rated Engineering',
    image: '/images/hero-solar-home.jpg',
    description: 'Hot-dip galvanized iron (HDGI) and anodized aluminum structures—available in low-rise, elevated pergola, and tin-shed profiles.',
    specs: [
      { label: 'Material', value: 'HDGI / Anodized Aluminum' },
      { label: 'Fasteners', value: 'SS-304 Rust-Proof Hardware' },
      { label: 'Sealing', value: 'Waterproof Chemical Anchoring' },
    ],
  },
  {
    id: 'prod-batteries',
    title: 'Solar Batteries & Storage',
    tag: '24/7 Energy Backup',
    image: '/images/solar-storage.jpg',
    description: 'Compact wall-mounted LiFePO4 lithium packs and deep-discharge solar tubular batteries for reliable outage resilience.',
    specs: [
      { label: 'Chemistry', value: 'LiFePO4 / C10 Solar Tubular' },
      { label: 'Scalability', value: 'Modular kWh Expansion' },
      { label: 'BMS', value: 'Smart Thermal & Cell Protection' },
    ],
  },
  {
    id: 'prod-monitoring',
    title: 'Smart Monitoring Systems',
    tag: 'Live Telemetry',
    image: '/images/residential-solar.jpg',
    description: 'Track daily solar generation, grid export, load consumption, and historical savings right from your phone.',
    specs: [
      { label: 'Metrics', value: 'kW, Daily kWh, Grid Export' },
      { label: 'Alerts', value: 'Instant Fault Notifications' },
      { label: 'Access', value: 'Android, iOS & Web Dashboard' },
    ],
  },
  {
    id: 'prod-protection',
    title: 'Electrical Protection Equipment',
    tag: 'IS-Compliant Safety',
    image: '/images/solar-storage.jpg',
    description: 'Complete DCDB & ACDB distribution boxes with SPD surge arrestors, MCBs, DC fuses, chemical earthing, and lightning arrestors.',
    specs: [
      { label: 'Surge Defense', value: 'Type-2 AC & DC SPDs' },
      { label: 'Earthing', value: 'Dedicated DC, AC & LA Pits' },
      { label: 'Cabling', value: 'UV-Resistant Tinned Copper DC' },
    ],
  },
];

export const SUBSIDY_DATA = {
  schemeName: 'PM Surya Ghar: Muft Bijli Yojana',
  officialPortal: 'https://pmsuryaghar.gov.in/',
  summary: 'A flagship Government of India initiative aimed at providing up to 300 units of free electricity per month to eligible households through rooftop solar adoption.',
  slabs: [
    { capacity: '1 kW System', subsidy: '₹30,000', note: 'Suitable for ~100–120 units/month usage' },
    { capacity: '2 kW System', subsidy: '₹60,000', note: 'Suitable for ~200–240 units/month usage' },
    { capacity: '3 kW & Above', subsidy: '₹78,000 (Cap)', note: 'Maximum residential CFA cap under current rules*' },
  ],
  eligibility: [
    'Applicant must be an Indian citizen owning a residential house with a suitable roof.',
    'Household must have a valid residential electricity connection (e.g., MSEDCL in Maharashtra).',
    'Applicant must not have previously availed a central rooftop solar subsidy on the same connection.',
    'System must use DCR (Domestic Content Requirement) compliant solar modules installed via a registered vendor.',
  ],
  steps: [
    'Register on the National Portal (pmsuryaghar.gov.in) using state, DISCOM, and consumer number.',
    'Apply for rooftop solar technical feasibility approval from your electricity distribution company.',
    'Complete installation with compliant DCR panels and inverter.',
    'Submit plant details, geo-tagged photos, and apply for net-metering inspection.',
    'Receive commissioning certificate and submit bank details for direct DBT subsidy credit.',
  ],
  documents: [
    'Latest Electricity Bill (with Consumer Number)',
    'Aadhaar Card & PAN Card of Applicant',
    'Property Ownership / Tax Receipt Proof',
    'Cancelled Cheque / Bank Passbook Copy (for DBT)',
    'Passport-size Photograph & Roof Access Details',
  ],
};

// Strictly avoiding fake reviews: clearly labelled sample slots awaiting verified client feedback
export const TESTIMONIAL_SLOTS = [
  {
    id: 'slot-1',
    name: 'Client Review Slot #1 (Sample Placeholder)',
    projectType: '3 kW – 5 kW Residential Rooftop',
    location: 'Trimurti Nagar, Nagpur',
    feedback: 'Placeholder layout ready for verified homeowner feedback upon system commissioning and MSEDCL net-meter activation.',
    isPlaceholder: true,
  },
  {
    id: 'slot-2',
    name: 'Client Review Slot #2 (Sample Placeholder)',
    projectType: 'Commercial Rooftop Solar',
    location: 'Nagpur Metro Region',
    feedback: 'Placeholder layout reserved for verified commercial client review sharing daytime electricity bill savings and installation quality.',
    isPlaceholder: true,
  },
  {
    id: 'slot-3',
    name: 'Client Review Slot #3 (Sample Placeholder)',
    projectType: 'Hybrid Solar + Battery Backup',
    location: 'Vidarbha Region',
    feedback: 'Placeholder layout reserved for verified customer story—contact Sun Dawn Power Solutions to inspect local live sites or submit your review.',
    isPlaceholder: true,
  },
];

export const FAQ_ITEMS = [
  {
    q: 'How much does a solar panel system cost in Nagpur?',
    a: 'Indicative turnkey residential rooftop systems typically range around ₹55,000 to ₹65,000 per kW before subsidy, depending on panel efficiency, inverter brand, and elevated vs flush structure height. Eligible homeowners can reduce net cost significantly via PM Surya Ghar subsidy.',
  },
  {
    q: 'What is the installation process from enquiry to power generation?',
    a: 'It starts with a free site survey and bill assessment, followed by 3D system design, DISCOM feasibility approval, physical installation (usually 2–4 days for homes), net-meter installation, and final commissioning.',
  },
  {
    q: 'How do I choose the right solar system capacity (kW) for my home or business?',
    a: 'As a rule of thumb in Nagpur, 1 kW generates roughly 120 units per month (around 4 units/day average). Divide your average monthly units by 120 to get your starting kW size—or use our interactive Solar Savings Calculator above.',
  },
  {
    q: 'How does the PM Surya Ghar government subsidy work?',
    a: 'Under current central guidelines, residential consumers receive ₹30,000 for 1 kW, ₹60,000 for 2 kW, and ₹78,000 capped for 3 kW and above, credited directly to their bank account after DISCOM inspection. Rules are subject to official MNRE portal updates.',
  },
  {
    q: 'What is Net Metering and how does it reduce my electricity bill?',
    a: 'A bi-directional net meter tracks both electricity you draw from the grid and surplus solar power you export during sunny afternoons. At billing time, exported units are offset against imported units, leaving only minimal fixed charges or net difference.',
  },
  {
    q: 'What is the difference between On-Grid and Off-Grid solar systems?',
    a: 'On-Grid systems connect directly to the utility grid without batteries—offering the fastest ROI and net metering, though they shut down during power cuts for safety. Off-Grid systems use batteries to store power independently and run even when the grid is down.',
  },
  {
    q: 'When should I choose a Hybrid solar system?',
    a: 'Choose a Hybrid system if you want both net-metering bill savings and seamless battery backup during power outages—ideal for homes with work-from-home setups, medical equipment, or frequent summer grid fluctuations.',
  },
  {
    q: 'How much maintenance do solar panels require?',
    a: 'Very little! Solar panels have no moving parts. Washing dust off panels with plain water every 2–3 weeks (or more often during dry summer months) keeps energy generation at peak efficiency.',
  },
  {
    q: 'What warranties come with solar panels and inverters?',
    a: 'Standard Tier-1 solar panels typically carry 10–12 years of product warranty and 25–30 years of linear performance warranty from the manufacturer, while inverters generally carry 5–10 years of OEM warranty depending on the selected model.',
  },
  {
    q: 'How much can I save on electricity bills every month?',
    a: 'A properly sized On-Grid system typically offsets 75% to 90%+ of energy charges. For example, a 3 kW residential system generating ~360 units/month can save around ₹3,000–₹3,600 monthly depending on your tariff slab.',
  },
  {
    q: 'How long does physical installation take?',
    a: 'For most residential rooftops (2 kW to 10 kW), physical mounting, wiring, and earthing take 2 to 4 working days. Net-metering approvals and DISCOM meter swap timelines depend on utility scheduling.',
  },
  {
    q: 'Do solar panels work during monsoon or cloudy weather?',
    a: 'Yes, solar panels still generate electricity from diffused daylight on cloudy days—typically at 15% to 40% of peak sunny output. With annual net metering, surplus units banked during Nagpur’s bright summers help offset monsoon months.',
  },
];

export const SERVICE_AREAS = [
  {
    name: 'Trimurti Nagar, Nagpur (Office)',
    badge: 'Single Branch',
    coverage:
      '13/7 MIG Housing Board Colony, Timurtinagar, Nagpur - 440022 — Serving Trimurti Nagar, Pratap Nagar, Dharampeth, Civil Lines, Manish Nagar, Hingna, Wardha Road & entire Nagpur region.',
    responseTime: 'Same-Day / 24h Site Survey',
  },
];
