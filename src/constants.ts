import { Project } from './types';

export const PROJECTS: Project[] = [
  {
    id: 'iringa-itunundu',
    title: 'Iringa (Pawaga Jct) – Itunundu (Pawaga) Road, 71.93 km',
    year: '2021–2023',
    location: 'Iringa, Tanzania',
    client: 'TANROADS Iringa',
    role: 'Highway Engineer & Project Manager',
    discipline: 'Highway',
    summary: 'Feasibility Study, ESIA, Detailed Engineering Design & tender documents. Project includes major bridges (50m, 40m, 30m) and multiple culverts.',
    metrics: '71.93 km length, 3 major bridges',
    software: ['Civil 3D', 'AutoCAD', 'MS Project'],
    status: 'Completed',
    featured: true
  },
  {
    id: 'mbalizi-mkwajuni',
    title: 'Mbalizi – Mkwajuni (Galula–Mkwajuni–Makongolosi), 61 km',
    year: '2021–2023',
    location: 'Songwe, Tanzania',
    client: 'TANROADS Songwe',
    role: 'Highway Engineer',
    discipline: 'Highway',
    summary: 'Detailed design of 61km road including 4 major bridges (52m, 35m, 20m, 20m) and drainage structures.',
    metrics: '61 km length, 4 major bridges',
    software: ['Civil 3D', 'AutoCAD'],
    status: 'Completed',
    featured: true
  },
  {
    id: 'buhigwe-kalela',
    title: 'Buhigwe – Kalela Road, 57.53 km',
    year: '2021–2023',
    location: 'Kigoma, Tanzania',
    client: 'TANROADS Kigoma',
    role: 'Highway Engineer',
    discipline: 'Highway',
    summary: 'Engineering design for 57.53km road with bridges of 20m, 15m, and 12.5m spans.',
    metrics: '57.53 km length, 3 bridges',
    software: ['Civil 3D', 'AutoCAD'],
    status: 'Completed'
  },
  {
    id: 'airport-igombe',
    title: 'Airport – Igombe – Nyanguge Road, 46 km',
    year: '2021–2022',
    location: 'Mwanza, Tanzania',
    client: 'TANROADS Mwanza',
    role: 'Highway Engineer',
    discipline: 'Highway',
    summary: 'Design of 46km road including bridges of 90m, 50m, and 30m spans.',
    metrics: '46 km length, 3 major bridges',
    software: ['Civil 3D', 'AutoCAD'],
    status: 'Completed'
  },
  {
    id: 'ngudu-jojiro',
    title: 'Ngudu – Jojiro – Mabuki Road, 28 km',
    year: '2021–2022',
    location: 'Mwanza, Tanzania',
    client: 'TANROADS Mwanza',
    role: 'Highway Engineer',
    discipline: 'Highway',
    summary: 'Design of 28km road featuring a 50m bridge and various culverts.',
    metrics: '28 km length, 50m bridge',
    software: ['Civil 3D', 'AutoCAD'],
    status: 'Completed'
  },
  {
    id: 'zanzibar-rural',
    title: 'Zanzibar Rural & Feeder Roads (Unguja & Pemba), ~275 km',
    year: '2021–2023',
    location: 'Zanzibar, Tanzania',
    client: 'IRIS ASER JV for Ministry of Works',
    role: 'Design Review & Supervision',
    discipline: 'Highway',
    summary: 'Design review and supervision of 275km of rural roads, including 35 bridges (longest 130m) and 170 drainage structures.',
    metrics: '275 km length, 35 bridges, 170 culverts',
    software: ['AutoCAD', 'Civil 3D'],
    status: 'Completed',
    featured: true
  },
  {
    id: 'bukoba-mjini',
    title: 'Bukoba Mjini (Magoti) – Busimbe – Maluku – Ngongo, 19.1 km',
    year: '2021–2022',
    location: 'Kagera, Tanzania',
    client: 'TANROADS Kagera',
    role: 'Highway Engineer',
    discipline: 'Highway',
    summary: 'Design of 19.1km road including a 30m bridge and drainage structures.',
    metrics: '19.1 km length, 30m bridge',
    software: ['Civil 3D', 'AutoCAD'],
    status: 'Completed'
  },
  {
    id: 'viuatilifu-road',
    title: 'Construction of 230 m Viuatilifu Road at TAMCO–Kibaha',
    year: '2022–2023',
    location: 'Kibaha, Tanzania',
    client: 'NDC',
    role: 'Resident Engineer',
    discipline: 'Highway',
    summary: 'Supervision of construction for the Viuatilifu industrial access road.',
    metrics: '230 m length',
    status: 'Completed'
  },
  {
    id: 'tata-warehouse',
    title: 'TATA Bonded Warehouse & Shop Floor (Kibaha)',
    year: '2023–2024',
    location: 'Kibaha, Tanzania',
    client: 'Motor Hub East African Ltd & TATA Africa Ltd',
    role: 'Resident Engineer',
    discipline: 'Buildings/Industrial',
    summary: 'Supervision of warehouse and shop floor construction. Contractor: Ingunity Works Ltd. Cost: TZS 10.2B.',
    metrics: 'TZS 10,214,953,890 project cost',
    status: 'Completed',
    featured: true
  },
  {
    id: 'shumba-port',
    title: 'Design & Build: Shumba Port – Pemba',
    year: '2021–2022',
    location: 'Pemba, Zanzibar',
    client: 'Zanzibar Ports Corporation',
    role: 'Civil Engineer (Contract Management) & CAD Engineer',
    discipline: 'Ports',
    summary: 'Contract management and CAD engineering for the Shumba Port design and build project. Contractor: Comfix & Engineering. Cost: TZS 5.7B.',
    metrics: 'TZS 5,772,506,880 project cost',
    software: ['AutoCAD'],
    status: 'Completed'
  },
  {
    id: 'natural-gas-supply',
    title: 'Natural Gas Supply to Households – Lindi & Pwani',
    year: '2024–2025',
    location: 'Lindi & Pwani (Mkuranga), Tanzania',
    client: 'TPDC / REA',
    role: 'Project Engineer',
    discipline: 'Utilities',
    summary: 'Project engineering for natural gas supply infrastructure to households. Main Contractor: Lootah Gas BC.',
    status: 'Ongoing',
    featured: true
  }
];

export const SKILLS = [
  'Highway geometric design',
  'Pavement design',
  'Bridge & drainage structures',
  'Feasibility studies & ESIA coordination',
  'Detailed engineering design & tender documents',
  'BOQs & quantity surveying',
  'Site supervision & QA/QC',
  'Contract management',
  'Project planning & reporting',
  'Safety & compliance'
];

export const SOFTWARE = [
  'AutoCAD',
  'Civil 3D',
  'Prota Structure',
  'MS Project',
  'MS Excel/Word',
  'ArcGIS',
  'Global Mapper',
  'Google Earth',
  'Nitro Pro'
];

export const CERTIFICATIONS = [
  { name: 'Autodesk Master Class: Ultimate Civil 3D', issuer: 'Autodesk' },
  { name: 'Cisco Network Academy: Intro to Data Science', issuer: 'Cisco' },
  { name: 'Intro to Cyber Security', issuer: 'Cisco' },
  { name: 'Tender Writing Masterclass', issuer: 'Tenda Yangu Consultancy' },
  { name: 'MBA AI in Business (Participation)', issuer: 'UniAthena' },
  { name: 'AI for Project Management Master Class', issuer: 'Coursiv' },
  { name: 'PMP Achievement', issuer: 'Infolounch Africa' }
];

export const CONTACT_INFO = {
  email: 'mahmoudramadhani5@gmail.com',
  phone: '+255 683 162 036',
  linkedin: 'https://linkedin.com/in/mahmoud-kinyaiya',
  whatsapp: 'https://wa.me/255683162036',
  location: 'Dar es Salaam, Tanzania'
};
