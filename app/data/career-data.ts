export type Occupation = {
  title: string;
  overview: string;
  responsibilities: string[];
  skillThemes: string[];
};

export type Industry = {
  slug: string;
  name: string;
  icon: string;
  color: string;
  description: string;
  skills: string;
  vacancyIndustry?: string;
  occupations: Occupation[];
};

export const industries: Industry[] = [
  {
    slug: "information-technology",
    name: "Information Technology",
    icon: "⌘",
    color: "lavender",
    description: "Build, support and secure the digital systems people use every day.",
    skills: "Programming · troubleshooting · systems thinking",
    vacancyIndustry: "Information Technology",
    occupations: [
      {
        title: "Software Engineer",
        overview: "Designs, builds and maintains software for users or organisations.",
        responsibilities: ["Develop and test software features", "Review code and resolve defects", "Work with a team to understand technical needs"],
        skillThemes: ["Programming", "Problem solving", "Collaboration"],
      },
      {
        title: "IT Support Engineer",
        overview: "Helps people use workplace devices, applications and networks.",
        responsibilities: ["Diagnose common technical issues", "Set up devices and accounts", "Explain solutions to users"],
        skillThemes: ["Troubleshooting", "Clear communication", "Customer support"],
      },
      {
        title: "Network Engineer",
        overview: "Helps configure, monitor and maintain computer networks.",
        responsibilities: ["Support network equipment and services", "Investigate connection issues", "Document changes and incidents"],
        skillThemes: ["Networking", "Systems thinking", "Documentation"],
      },
    ],
  },
  {
    slug: "automobile",
    name: "Automobile",
    icon: "↗",
    color: "blue",
    description: "Help design, build and maintain the vehicles of today and tomorrow.",
    skills: "Mechanical fundamentals · diagnostics · quality",
    vacancyIndustry: "Automotive",
    occupations: [
      {
        title: "Automobile Technician",
        overview: "Inspects and services vehicles using workshop procedures and diagnostic tools.",
        responsibilities: ["Inspect vehicle systems", "Carry out routine maintenance", "Record findings and work completed"],
        skillThemes: ["Mechanical knowledge", "Safe tool use", "Attention to detail"],
      },
      {
        title: "Automotive Production Engineer",
        overview: "Supports manufacturing processes used to assemble vehicles and components.",
        responsibilities: ["Review production processes", "Help investigate quality issues", "Coordinate process improvements"],
        skillThemes: ["Engineering fundamentals", "Quality", "Teamwork"],
      },
      {
        title: "Automotive Quality Technician",
        overview: "Checks parts or finished products against defined quality procedures.",
        responsibilities: ["Perform assigned inspections", "Record measurements and defects", "Communicate issues to the production team"],
        skillThemes: ["Measurement", "Quality procedures", "Accuracy"],
      },
    ],
  },
  {
    slug: "manufacturing",
    name: "Manufacturing",
    icon: "▦",
    color: "orange",
    description: "Turn materials and ideas into reliable products at scale.",
    skills: "Production processes · safety · continuous improvement",
    vacancyIndustry: "Manufacturing",
    occupations: [
      {
        title: "Production Operator",
        overview: "Runs or supports equipment and follows procedures on a production line.",
        responsibilities: ["Prepare materials and equipment", "Follow operating and safety instructions", "Report irregularities to a supervisor"],
        skillThemes: ["Safe work practices", "Consistency", "Team coordination"],
      },
      {
        title: "Machine Operator",
        overview: "Sets up and operates machinery used to process or make products.",
        responsibilities: ["Check machine settings", "Monitor production runs", "Carry out routine checks and report issues"],
        skillThemes: ["Equipment operation", "Observation", "Procedure following"],
      },
      {
        title: "Quality Inspector",
        overview: "Checks products or processes using the employer's inspection standards.",
        responsibilities: ["Inspect samples or finished items", "Record inspection results", "Escalate out-of-spec findings"],
        skillThemes: ["Quality awareness", "Measurement", "Accurate records"],
      },
    ],
  },
  {
    slug: "construction",
    name: "Construction",
    icon: "⌁",
    color: "yellow",
    description: "Create and maintain the buildings and infrastructure communities need.",
    skills: "Technical drawing · site safety · construction methods",
    occupations: [
      {
        title: "Civil Engineering Technician",
        overview: "Supports engineering teams with site, drawing or project coordination tasks.",
        responsibilities: ["Assist with measurements and site records", "Read project drawings under supervision", "Coordinate information with project teams"],
        skillThemes: ["Technical drawing", "Maths", "Communication"],
      },
      {
        title: "Construction Site Assistant",
        overview: "Helps site teams coordinate daily work and maintain an orderly work area.",
        responsibilities: ["Support site preparation", "Follow site safety instructions", "Help communicate work progress"],
        skillThemes: ["Safety awareness", "Practical problem solving", "Teamwork"],
      },
      {
        title: "Building Maintenance Worker",
        overview: "Helps inspect and maintain building fixtures, equipment or shared spaces.",
        responsibilities: ["Carry out assigned checks", "Report maintenance needs", "Support routine repair tasks"],
        skillThemes: ["Practical skills", "Careful observation", "Safety"],
      },
    ],
  },
  {
    slug: "hospitality-tourism",
    name: "Hospitality & Tourism",
    icon: "⌂",
    color: "pink",
    description: "Welcome visitors and help guests make the most of their stay.",
    skills: "Customer care · communication · teamwork",
    vacancyIndustry: "Hospitality",
    occupations: [
      {
        title: "Hotel Staff",
        overview: "Supports guests and daily hotel operations in an assigned service area.",
        responsibilities: ["Respond to guest questions", "Coordinate requests with colleagues", "Follow service and safety procedures"],
        skillThemes: ["Hospitality", "Communication", "Teamwork"],
      },
      {
        title: "Front Office Associate",
        overview: "Assists with guest arrival, departure and information at a reception desk.",
        responsibilities: ["Support check-in and check-out tasks", "Answer routine enquiries", "Coordinate with other hotel teams"],
        skillThemes: ["Customer service", "Organisation", "Language skills relevant to the role"],
      },
      {
        title: "Restaurant Staff",
        overview: "Helps prepare for service and supports a positive dining experience.",
        responsibilities: ["Prepare service areas", "Assist guests during service", "Follow food-handling procedures"],
        skillThemes: ["Communication", "Food safety", "Working in a team"],
      },
    ],
  },
  {
    slug: "healthcare-nursing-care",
    name: "Healthcare & Nursing Care",
    icon: "+",
    color: "green",
    description: "Support health and wellbeing through care, technology and services.",
    skills: "Care · communication · role-specific credentials",
    occupations: [
      {
        title: "Care Worker",
        overview: "Supports a person's daily living and wellbeing within an assigned care setting.",
        responsibilities: ["Assist with daily routines as appropriate", "Communicate observations to the care team", "Respect privacy and care plans"],
        skillThemes: ["Empathy", "Communication", "Care procedures"],
      },
      {
        title: "Nursing Care Assistant",
        overview: "Assists qualified staff with non-clinical support tasks in a care environment.",
        responsibilities: ["Help maintain a clean and safe environment", "Support delegated daily tasks", "Follow workplace instructions"],
        skillThemes: ["Care awareness", "Reliability", "Teamwork"],
      },
      {
        title: "Healthcare Support Staff",
        overview: "Helps patients and healthcare teams with assigned support activities.",
        responsibilities: ["Provide non-clinical assistance as assigned", "Help organise supplies or spaces", "Direct questions to qualified staff"],
        skillThemes: ["Communication", "Organisation", "Respect for privacy"],
      },
    ],
  },
  {
    slug: "logistics-warehousing",
    name: "Logistics & Warehousing",
    icon: "⇢",
    color: "teal",
    description: "Keep goods moving from producers to the people who need them.",
    skills: "Planning · accuracy · safe equipment use",
    vacancyIndustry: "Logistics",
    occupations: [
      {
        title: "Warehouse Associate",
        overview: "Supports the receipt, storage, picking or dispatch of goods.",
        responsibilities: ["Receive and check items", "Pick or pack orders", "Keep inventory records accurate"],
        skillThemes: ["Attention to detail", "Safe handling", "Teamwork"],
      },
      {
        title: "Inventory Assistant",
        overview: "Helps maintain accurate stock records and supports inventory checks.",
        responsibilities: ["Record incoming and outgoing goods", "Assist with stock counts", "Flag discrepancies"],
        skillThemes: ["Accuracy", "Organisation", "Basic digital tools"],
      },
      {
        title: "Logistics Coordinator",
        overview: "Helps coordinate the movement of goods and the information around shipments.",
        responsibilities: ["Track shipment details", "Communicate schedules", "Update logistics records"],
        skillThemes: ["Planning", "Communication", "Problem solving"],
      },
    ],
  },
  {
    slug: "agriculture",
    name: "Agriculture",
    icon: "❋",
    color: "lime",
    description: "Grow, harvest and handle the food that sustains communities.",
    skills: "Growing methods · equipment · quality control",
    occupations: [
      {
        title: "Agricultural Worker",
        overview: "Supports crop or farm operations according to seasonal and site needs.",
        responsibilities: ["Prepare growing areas", "Assist with planting or harvesting", "Follow equipment and safety instructions"],
        skillThemes: ["Practical skills", "Safe equipment use", "Adaptability"],
      },
      {
        title: "Greenhouse Worker",
        overview: "Helps care for plants and maintain tasks in a controlled growing environment.",
        responsibilities: ["Support planting and crop care", "Monitor assigned growing conditions", "Keep work areas and tools orderly"],
        skillThemes: ["Plant care", "Observation", "Consistency"],
      },
      {
        title: "Farm Equipment Operator",
        overview: "Operates assigned agricultural equipment after appropriate workplace instruction.",
        responsibilities: ["Perform pre-use checks", "Operate equipment as authorised", "Report faults or hazards"],
        skillThemes: ["Equipment awareness", "Safety", "Practical judgement"],
      },
    ],
  },
  {
    slug: "food-processing",
    name: "Food Processing",
    icon: "◌",
    color: "cream",
    description: "Prepare, process and package food while following quality and hygiene procedures.",
    skills: "Food hygiene · process consistency · quality checks",
    occupations: [
      {
        title: "Food Production Worker",
        overview: "Supports food preparation or production tasks under workplace procedures.",
        responsibilities: ["Prepare ingredients or materials", "Follow hygiene and safety procedures", "Keep production records as assigned"],
        skillThemes: ["Food safety", "Consistency", "Attention to detail"],
      },
      {
        title: "Food Packaging Operator",
        overview: "Runs or supports packaging activities for food products.",
        responsibilities: ["Prepare packaging materials", "Check packaging and labels", "Report production or quality issues"],
        skillThemes: ["Quality awareness", "Equipment operation", "Careful checking"],
      },
      {
        title: "Food Quality Assistant",
        overview: "Assists with routine checks that support product quality and traceability.",
        responsibilities: ["Collect or record check results", "Follow hygiene requirements", "Share exceptions with responsible staff"],
        skillThemes: ["Hygiene", "Accurate records", "Process awareness"],
      },
    ],
  },
  {
    slug: "electronics",
    name: "Electronics",
    icon: "⌁",
    color: "blue",
    description: "Help assemble, test and maintain electronic products and equipment.",
    skills: "Electrical fundamentals · testing · careful assembly",
    vacancyIndustry: "Electronics",
    occupations: [
      {
        title: "Electronics Assembly Worker",
        overview: "Assembles electronic components or products using workplace instructions.",
        responsibilities: ["Prepare components and tools", "Follow assembly steps", "Check completed work"],
        skillThemes: ["Manual dexterity", "Careful work", "Procedure following"],
      },
      {
        title: "Electronics Test Technician",
        overview: "Runs assigned tests and records results for electronic components or products.",
        responsibilities: ["Set up test equipment as instructed", "Record readings", "Report unexpected results"],
        skillThemes: ["Basic electronics", "Measurement", "Documentation"],
      },
      {
        title: "Electronics Maintenance Technician",
        overview: "Supports inspection and maintenance of electronic equipment.",
        responsibilities: ["Inspect equipment condition", "Assist with routine maintenance", "Escalate faults to qualified colleagues"],
        skillThemes: ["Electrical fundamentals", "Diagnostics", "Safety"],
      },
    ],
  },
];

export const japaneseCities = [
  "Tokyo",
  "Osaka",
  "Kyoto",
  "Nagoya",
  "Fukuoka",
  "Yokohama",
  "Sapporo",
  "Kobe",
  "Hiroshima",
];
