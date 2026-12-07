/**
 * DEJOEOCEAN LIMITED — Complete 13-Service Maritime & Logistics Catalog
 * Area of Coverage: West Africa & Cameroon Seaports
 * Structured source of truth powering the Homepage Preview, Quick Directory,
 * Full Services Catalog, Service Detail Modal, and Quote/RFQ Selector.
 */

window.DEJOEOCEAN_COMPANY = {
  name: "DejoeOcean Limited",
  shortName: "DEJOEOCEAN",
  tagline: "Ship Chandling & Maritime Logistics at Its Best",
  coverageArea: "West Africa & Cameroon",
  primaryEmail: "dejoeocean@yahoo.com",
  supplyEmail: "supply@dejoeocean.com",
  phoneDisplay: "+234 901 797 6721",
  phoneHref: "tel:+2349017976721",
  whatsappNumber: "2349017976721",
  address: "Number 8 Odunlami Street, Off Isashi Road, Lagos, Nigeria",
  mapsQuery: "Number+8+Odunlami+Street,+Off+Isashi+Road,+Lagos,+Nigeria",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Number+8+Odunlami+Street,+Off+Isashi+Road,+Lagos,+Nigeria",
  portGroups: [
    {
      label: "Nigeria",
      ports: [
        "Apapa Port, Lagos (Nigeria)",
        "Tin Can Island Port, Lagos (Nigeria)",
        "Lekki Deep Sea Port, Lagos (Nigeria)",
        "Onne Port, Rivers State (Nigeria)",
        "Port Harcourt Port, Rivers State (Nigeria)",
        "Warri Port, Delta State (Nigeria)",
        "Calabar Port, Cross River (Nigeria)",
        "Bonny / Offshore Terminal (Nigeria)"
      ]
    },
    {
      label: "Cameroon",
      ports: [
        "Port of Douala (Cameroon)",
        "Kribi Deep Sea Port (Cameroon)",
        "Limbe / Victoria Port & Offshore Terminal (Cameroon)"
      ]
    },
    {
      label: "West Africa",
      ports: [
        "Port of Cotonou (Benin)",
        "Port of Lomé (Togo)",
        "Port of Tema (Ghana)",
        "Port of Takoradi (Ghana)",
        "Port of Abidjan (Côte d'Ivoire)",
        "Port of San-Pédro (Côte d'Ivoire)",
        "Port of Dakar (Senegal)",
        "Port of Conakry (Guinea)",
        "Port of Freetown (Sierra Leone)",
        "Port of Monrovia (Liberia)",
        "Port of Banjul (The Gambia)",
        "Port of Nouakchott / Nouadhibou (Mauritania)",
        "Other West African / Cameroon Offshore Terminal"
      ]
    }
  ],
  ports: [
    "Apapa Port, Lagos (Nigeria)",
    "Tin Can Island Port, Lagos (Nigeria)",
    "Lekki Deep Sea Port, Lagos (Nigeria)",
    "Onne Port, Rivers State (Nigeria)",
    "Port Harcourt Port, Rivers State (Nigeria)",
    "Warri Port, Delta State (Nigeria)",
    "Calabar Port, Cross River (Nigeria)",
    "Bonny / Offshore Terminal (Nigeria)",
    "Port of Douala (Cameroon)",
    "Kribi Deep Sea Port (Cameroon)",
    "Limbe / Victoria Port & Offshore Terminal (Cameroon)",
    "Port of Cotonou (Benin)",
    "Port of Lomé (Togo)",
    "Port of Tema (Ghana)",
    "Port of Takoradi (Ghana)",
    "Port of Abidjan (Côte d'Ivoire)",
    "Port of San-Pédro (Côte d'Ivoire)",
    "Port of Dakar (Senegal)",
    "Port of Conakry (Guinea)",
    "Port of Freetown (Sierra Leone)",
    "Port of Monrovia (Liberia)",
    "Port of Banjul (The Gambia)",
    "Port of Nouakchott / Nouadhibou (Mauritania)",
    "Other West African / Cameroon Offshore Terminal"
  ]
};

window.DEJOEOCEAN_CATEGORIES = [
  { id: "all", label: "All Services", count: 13 },
  { id: "logistics", label: "Port & Freight Logistics", count: 3 },
  { id: "chandling", label: "Chandling & Provisions", count: 2 },
  { id: "marine-supply", label: "Marine Supply & Oil", count: 4 },
  { id: "technical", label: "Technical, Crew & Offshore", count: 4 }
];

window.DEJOEOCEAN_SERVICES = [
  {
    id: "clearing-forwarding",
    number: "01",
    title: "Clearing & Forwarding",
    category: "logistics",
    categoryLabel: "Port & Freight Logistics",
    featured: false,
    image: "assets/images/service-clearing-forwarding.jpg",
    imageAlt: "International container port terminal and customs freight logistics",
    shortDesc: "End-to-end freight forwarding and regional customs clearance operating as your dedicated supply chain division across West Africa & Cameroon.",
    fullDesc: "We prioritize freight forwarding logistics, managing all clearing and forwarding needs seamlessly as your internal supply chain division. Backed by deep expertise in import and export duties alongside Nigerian, West African, and Cameroon customs regulations, we prevent costly demurrage and ensure smooth, timely cargo release from port to final destination.",
    highlights: [
      "Full import & export customs documentation and duty processing",
      "Sea & air freight consolidation, release, and cross-border haulage",
      "Nigerian, West African & Cameroon customs compliance advisory",
      "Project cargo & oil-sector equipment clearance"
    ]
  },
  {
    id: "shipping-agency",
    number: "02",
    title: "Shipping Agency",
    category: "logistics",
    categoryLabel: "Port & Freight Logistics",
    featured: false,
    image: "assets/images/service-shipping-agency.jpg",
    imageAlt: "Maritime shipping agent coordinating vessel port call and berthing",
    shortDesc: "Proactive vessel husbandry, berth coordination, and modern port agency representation across West African and Cameroon seaports.",
    fullDesc: "The modern maritime industry demands operational precision, innovation, and rapid turnaround. Our shipping agency division coordinates standardized container, tanker, bulk, and offshore vessel port calls across West Africa and Cameroon—streamlining port documentation, minimizing berth turnaround time, lowering port call costs, and supporting seamless international trade.",
    highlights: [
      "Pre-arrival clearance, berth scheduling, and port authority liaison",
      "Owner's protecting agency & full charterer husbandry",
      "Real-time Statement of Facts (SOF) and daily vessel reporting",
      "Disbursement account (PDA/FDA) transparency and cost control"
    ]
  },
  {
    id: "oil-marketing",
    number: "03",
    title: "Oil Marketing & Marine Bunkering",
    category: "marine-supply",
    categoryLabel: "Marine Supply & Oil",
    featured: false,
    image: "assets/images/service-oil-marketing.jpg",
    imageAlt: "Marine petroleum storage tanks and coastal bunkering operations",
    shortDesc: "Reliable sourcing, marketing, and on-specification supply of marine fuels and petroleum products onshore and offshore.",
    fullDesc: "DejoeOcean Limited supports maritime and oil-sector operators across West Africa and Cameroon with dependable petroleum marketing and marine fuel logistics. We source and deliver quality, specification-verified marine gas oil (MGO), diesel, and energy products directly to vessels at berth, anchorage, or onshore operational depots—ensuring uninterrupted voyages and strict HSE transfer protocols.",
    highlights: [
      "Marine Gas Oil (MGO) & AGO supply for coastal and ocean vessels",
      "Quality-tested, sealed sampling and accurate metered delivery",
      "Onshore industrial & offshore maritime petroleum distribution",
      "Strict safety, anti-spill, and regulatory transfer compliance"
    ]
  },
  {
    id: "cargo-vessel-management",
    number: "04",
    title: "Cargo & Vessel Management",
    category: "logistics",
    categoryLabel: "Port & Freight Logistics",
    featured: true,
    image: "assets/images/service-cargo-vessel.jpg",
    imageAlt: "Heavy-lift maritime vessel carrying oversized engineered cargo across deep blue ocean",
    shortDesc: "Engineered dry-transportation vessels and marine supervision for oversized floating and non-floating heavy-lift cargo.",
    fullDesc: "We provide specialized vessels and technical oversight for the dry transportation of oversized floating and non-floating cargo. Drawing on decades of collective heavy-lift and maritime engineering expertise, we deliver meticulously planned load-out, sea-fastening, and voyage execution—guaranteeing safe, compliant, and on-schedule arrival across West African, Cameroon, and international waters.",
    highlights: [
      "Oversized floating & non-floating heavy-lift vessel chartering",
      "Engineered stowage, lashing, and voyage safety planning",
      "End-to-end commercial & operational vessel management",
      "Dedicated marine superintendence for oilfield & port projects"
    ]
  },
  {
    id: "fender-supply",
    number: "05",
    title: "Fender Supply",
    category: "marine-supply",
    categoryLabel: "Marine Supply & Oil",
    featured: true,
    image: "assets/images/service-fender-supply.jpg",
    imageAlt: "Heavy-duty pneumatic Yokohama marine fenders protecting a vessel hull at port",
    shortDesc: "24/7 supply and deployment of high-performance pneumatic marine fenders in all sizes across West Africa and Cameroon seaports.",
    fullDesc: "We supply a complete range of high-quality marine and pneumatic Yokohama-style fenders in multiple sizes, ensuring fast, dependable mobilization at any hour. Operating around the clock across West African and Cameroon seaports and offshore STS zones, our fenders deliver high energy absorption with minimal unit surface pressure to protect vessel hulls during berthing and ship-to-ship transfers.",
    highlights: [
      "Full range of pneumatic Yokohama-type & cylindrical marine fenders",
      "24/7 rapid deployment to Lagos, Onne, Douala, Kribi, Tema, Lomé & Cotonou",
      "High energy absorption with low hull reaction force",
      "Inspection-certified chain & tire nets for STS and quay operations"
    ]
  },
  {
    id: "fresh-vegetable-supply",
    number: "06",
    title: "Fresh Vegetable & Perishable Supply",
    category: "chandling",
    categoryLabel: "Chandling & Provisions",
    featured: false,
    image: "assets/images/service-fresh-vegetables.jpg",
    imageAlt: "Farm-fresh vegetables and fruits packed hygienically in cold-chain crates for ship galleys",
    shortDesc: "Hygienically sourced, cold-chain delivered farm-fresh vegetables, fruits, and perishable galley produce for ocean crews.",
    fullDesc: "Healthy, well-nourished crews keep every voyage safe and productive. We source crisp, top-grade seasonal vegetables, tropical fruits, herbs, dairy, and chilled galley produce daily from inspected farms and wholesale markets—packing every order under strict hygiene and cold-chain temperature controls for direct quay or anchorage launch delivery across West Africa and Cameroon.",
    highlights: [
      "Daily-harvested fresh vegetables, leafy greens, roots & fruits",
      "Chilled, frozen & dry galley foodstuff tailored to multinational crews",
      "Hygienic cold-chain packaging for extended sea-voyage shelf life",
      "Fast replenishment at berth or outer anchorage"
    ]
  },
  {
    id: "sludge-slop-disposal",
    number: "07",
    title: "Sludge & Slop Disposal",
    category: "technical",
    categoryLabel: "Technical, Crew & Offshore",
    featured: false,
    image: "assets/images/service-sludge-disposal.jpg",
    imageAlt: "Compliant marine vacuum tanker and hose manifold handling vessel sludge and slop disposal",
    shortDesc: "MARPOL-compliant sludge, bilge, and slop collection, tank washing, and certified disposal at approved facilities.",
    fullDesc: "We provide environmentally compliant sludge, slop, bilge water, and maritime waste reception services for vessels calling at West African and Cameroon seaports. All collected oil residues and liquid wastes are transported and processed strictly at government-designated facilities, backed by official disposal certificates. Our trained teams also specialize in deep cargo and bunker tank washing and gas-free cleaning.",
    highlights: [
      "MARPOL Annex I & V compliant sludge, slop & garbage reception",
      "Government-designated facility processing with official certificates",
      "Specialized bunker, ballast & cargo tank washing and desludging",
      "Zero-spill vacuum trucks, barges & safety-certified transfer hoses"
    ]
  },
  {
    id: "chandling-provisions",
    number: "08",
    title: "Chandling Provisions & Bonded Stores",
    category: "chandling",
    categoryLabel: "Chandling & Provisions",
    featured: true,
    image: "assets/images/service-chandling-provisions.jpg",
    imageAlt: "Organized maritime ship chandling warehouse stocked with provisions and bonded stores",
    shortDesc: "Customs-compliant ship chandling of provisions, beverages, spring water, and bonded stores for all vessel classes across West Africa & Cameroon.",
    fullDesc: "Registered and compliant with Nigerian Customs Service and regional port regulations for ship chandling operations, we supply container ships, oil tankers, general cargo vessels, offshore support vessels, and passenger ships—both local and foreign-flagged. From dry & frozen provisions to alcoholic and non-alcoholic beverages, canned drinks, bottled spring water, and bonded stores including tobacco products, we deliver accurately and on time.",
    highlights: [
      "Full service for container, tanker, cargo, offshore & passenger vessels",
      "Dry, chilled & frozen provisions suited to global crew nationalities",
      "Bonded stores: beverages, bottled spring water, soft drinks & tobacco",
      "Customs-cleared, palletized quay and offshore supply launch delivery"
    ]
  },
  {
    id: "lube-oil-supply",
    number: "09",
    title: "Lube Oil Supply",
    category: "marine-supply",
    categoryLabel: "Marine Supply & Oil",
    featured: false,
    image: "assets/images/service-lube-oil.jpg",
    imageAlt: "ISO-certified marine lubricant oil drums and golden marine engine oil sample at supply depot",
    shortDesc: "ISO-certified marine engine lubricants—including Gulf Sea Oil and global OEM-approved grades—across West Africa & Cameroon ports.",
    fullDesc: "We supply high-grade marine lubricants, including Gulf Sea Oil and leading ISO-certified international marine oil brands, to both local and foreign vessels calling at West African and Cameroon seaports and navigating regional territorial waters. Every batch meets stringent OEM and marine classification standards to safeguard main engines, auxiliary generators, hydraulics, and stern tubes for peak longevity.",
    highlights: [
      "System oils, cylinder oils, trunk piston & hydraulic marine lubricants",
      "Genuine Gulf Sea Oil & ISO-certified OEM-approved marine brands",
      "Delivery in sealed 208L drums, IBC totes, or bulk pump-over",
      "Technical specification sheets and batch authenticity verification"
    ]
  },
  {
    id: "crew-change-welfare",
    number: "10",
    title: "Crew Change & Welfare",
    category: "technical",
    categoryLabel: "Technical, Crew & Offshore",
    featured: false,
    image: "assets/images/service-crew-change.jpg",
    imageAlt: "Maritime crew members safely boarding an offshore crew transfer vessel at a sunny port jetty",
    shortDesc: "Complete crew immigration clearance, airport meet-and-greet protocol, security escort, and onshore/offshore transfers.",
    fullDesc: "Our dedicated marine public and guest relations team manages seamless, stress-free sign-on and sign-off crew changes across Nigeria, West Africa, and Cameroon. From visa-on-arrival and immigration processing to airport protocol, hotel accommodation, medical assistance, vetted security escorts, and safe launch transfers to onshore berths or offshore vessels, we look after your seafarers every step of the way.",
    highlights: [
      "Immigration clearance, TWP/shore pass & regional port formalities",
      "Airport meet-and-greet protocol & vetted hotel accommodations",
      "Licensed security escorts & air-conditioned ground transport",
      "Safe boat/launch transfers between shore terminals and offshore vessels"
    ]
  },
  {
    id: "ship-repairs-maintenance",
    number: "11",
    title: "Ship Repairs & Maintenance",
    category: "technical",
    categoryLabel: "Technical, Crew & Offshore",
    featured: false,
    image: "assets/images/service-ship-repairs.jpg",
    imageAlt: "Marine engineers and certified welders performing ship deck mechanical and steel repairs",
    shortDesc: "Rapid mechanical, electrical, steel, piping, winch, welding, and maritime IT repairs for inward and outward-bound vessels.",
    fullDesc: "Minimize vessel off-hire time with our comprehensive afloat and dockside maintenance and repair services. Our skilled marine technicians deliver timely interventions for both inward and outward-bound vessels across West African and Cameroon ports—covering winch and windlass overhauls, hull steel and pipe fabrication, mechanical and electrical diagnostics, certified marine welding, and bridge/cabin IT equipment repairs.",
    highlights: [
      "Deck machinery, mooring winch & anchor windlass repairs",
      "Certified marine steel renewal, welding & pipeline fabrication",
      "Electrical motor rewinding, switchboard & mechanical servicing",
      "Onboard IT, networking & auxiliary systems troubleshooting"
    ]
  },
  {
    id: "paints-chemicals-spares",
    number: "12",
    title: "Marine Paints, Chemicals & Technical Spares",
    category: "marine-supply",
    categoryLabel: "Marine Supply & Oil",
    featured: false,
    image: "assets/images/service-paints-chemicals.jpg",
    imageAlt: "Marine epoxy coatings, industrial chemical totes, valves, anchors, and engine spare parts",
    shortDesc: "Complete marine coatings, treatment chemicals, engine spares, hydraulic components, safety gear, and deck equipment.",
    fullDesc: "Keep your vessel compliant and seaworthy with our comprehensive technical stores catalog. We supply industrial marine paints, hull coatings, water and fuel treatment chemicals, alongside critical machinery and deck spare parts: main and auxiliary engine spares, oil compressors, bearing pairs, heat exchangers, fresh water generators, turbochargers, hydraulic pumps and motors, anchors, chains, firefighting gear, navigation/communication & automation systems, deck equipment, and cabin fittings.",
    highlights: [
      "Marine anti-fouling paints, epoxy coatings & tank cleaning chemicals",
      "Main/auxiliary engine parts, compressors, bearings & turbochargers",
      "Heat exchangers, fresh water generators, hydraulic pumps & motors",
      "Anchors, chains, firefighting, navigation, automation & deck equipment"
    ]
  },
  {
    id: "marine-steel-plates",
    number: "13",
    title: "Marine Steel Plates & Structural Supply",
    category: "technical",
    categoryLabel: "Technical, Crew & Offshore",
    featured: false,
    image: "assets/images/service-steel-plates.jpg",
    imageAlt: "Heavy marine-grade structural steel plates stacked cleanly in a coastal supply depot",
    shortDesc: "Certified marine-grade steel plates, hull repair profiles, and structural steel stock for vessel repair and offshore works.",
    fullDesc: "Supporting dry-docking, afloat hull renewal, and offshore structural fabrication, DejoeOcean Limited supplies class-compliant marine-grade steel plates, shipbuilding profiles, heavy pipes, and fabrication consumables. We deliver cut-to-specification and standard thickness plates directly to shipyards, jetties, and marine engineering yards across Lagos, West Africa, and Cameroon's coastal corridors.",
    highlights: [
      "Grade A / AH36 marine structural steel plates in multiple thicknesses",
      "Shipbuilding flat bars, angles, channels & seamless marine pipes",
      "Mill test certificates (MTC) & classification compliance support",
      "Prompt crane-loaded delivery to shipyards, dry docks & jetties"
    ]
  }
];
