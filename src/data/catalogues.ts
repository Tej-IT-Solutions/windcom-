import { CatalogueDoc } from '../types';

export const CATALOGUES: CatalogueDoc[] = [
  {
    id: 'worldone',
    title: 'Worldone Business Stationery Catalogue',
    code: 'CAT-WLD-2026',
    year: '2026',
    category: 'business-stationery',
    sourceFilename: 'Worldone Catalogue.pdf',
    pageCount: 68,
    fileSize: '14.2 MB',
    pdfUrl: '#',
    samplePages: [
      'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'The definitive catalogue for corporate document management and business archival filing. Comprehensive specifications for 2-D, 4-D and lever arch binders, clear pocket display albums, polypropylene index dividers, clip files, expanding files, and executive conference portfolios.',
    coverImage: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=800&q=80',
    toc: [
      { section: 'Ring Binders & Lever Arch Systems (2-D, 4-D, 25mm to 70mm)', pageRange: '04 - 18', description: 'Heavy-duty virgin PP and board binders with nickel mechanisms.' },
      { section: 'Display Books & Presentation Portfolios (10 to 100 Pockets)', pageRange: '19 - 32', description: 'Anti-static clear pocket books in A4 and FS legal format.' },
      { section: 'Sheet Protectors & Index Separators', pageRange: '33 - 42', description: 'Ultrasonic punched top-loading sheets and multi-color mylar tab dividers.' },
      { section: 'Clip Files, Spring Action & Report Covers', pageRange: '43 - 52', description: 'No-punch clip mechanisms, cobra files and quotation files.' },
      { section: 'Executive Conference Folders & Expanding Portfolios', pageRange: '53 - 62', description: 'Padded leatherette zipper portfolios with notepad and calculator slots.' },
      { section: 'Information Display Systems & Card Albums', pageRange: '63 - 68', description: 'Wall & desk mounted pivoting flip panel units and business card books.' }
    ]
  },
  {
    id: 'journal-2026',
    title: 'Journal & Executive Organizers Catalogue 2026',
    code: 'CAT-JRN-2026',
    year: '2026',
    category: 'journals',
    sourceFilename: 'Journal Catalogue 2026.pdf',
    pageCount: 84,
    fileSize: '18.6 MB',
    pdfUrl: '#',
    samplePages: [
      'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Luxury executive diaries, undated daily planners, and bespoke corporate notebooks. Covers 24 distinct signature collections including FLUCT, FLUCT ROYAL, EKO, HUE, SWAY, DAILY NOTES, LAVISH, POSH, WFO, and MFO. Features thermal reactive PU, gilded edges, magnetic closures, and 80-100 GSM acid-free paper.',
    coverImage: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80',
    toc: [
      { section: 'Executive Flagship Hardbound: FLUCT, FLUCT PRO & ROYAL', pageRange: '02 - 16', description: 'Thermo-reactive leatherette with blind deboss and metallic gilded edges.' },
      { section: 'Eco-Friendly & Sustainable Series: EKO & BLOOK', pageRange: '17 - 26', description: 'Recycled agricultural fiber covers and natural linen bookcloth.' },
      { section: 'Contemporary Color: HUE, SWAY, ENVY, CORD & HEXY', pageRange: '27 - 44', description: 'Vibrant edge printing, asymmetrical magnetic flaps and textured geometric reliefs.' },
      { section: 'Productivity & Agility: DAILY NOTES, FLYNN & SLIK', pageRange: '45 - 58', description: 'Undated daily checklist pads and ultra-supple lay-flat softcover books.' },
      { section: 'Luxury & Gifting: POSH, CHARM, LAVISH & GLITZ', pageRange: '59 - 72', description: 'Saffiano leatherette, rose gold foil accents, and padded luxury thermo covers.' },
      { section: 'Project Planners & Hybrid Work: WFO, MFO & STAGGER', pageRange: '73 - 84', description: 'Work-from-anywhere sprints, project Gantt logs, and 5-step die-cut index books.' }
    ]
  },
  {
    id: 'art-2026',
    title: 'Hobby, Art & Craft Catalogue 2026',
    code: 'CAT-ART-2026',
    year: '2026',
    category: 'art-craft',
    sourceFilename: 'Art Catalogue 2026.pdf',
    pageCount: 56,
    fileSize: '16.4 MB',
    pdfUrl: '#',
    samplePages: [
      'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1583521214690-73421a1829a9?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Fine art media, heavyweight sketchbooks, and specialty papers for creative practitioners and academic art institutions. Encompasses 100-140 GSM student drawing books, 150 GSM Pro Sketcher hardbound books, 300 GSM 100% Cotton cold-pressed watercolour blocks, primed acrylic/oil paper, kraft pads, and toned black sheets.',
    coverImage: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80',
    toc: [
      { section: 'Student Drawing Books & Cartridge Pads (100 - 140 GSM)', pageRange: '02 - 12', description: 'Staple and spiral drawing books for schools and foundation drawing.' },
      { section: 'Wire-O Sketchbooks & Sketch-E Designer Range', pageRange: '13 - 22', description: 'Twin-wire 360° fold books with 130-150 GSM natural cartridge paper.' },
      { section: 'Hard Bound Sketch Books & Pro Sketcher Series', pageRange: '23 - 34', description: '150 GSM rough grain paper in cloth & leatherette hardbound bindings.' },
      { section: 'Water Colour Books & 100% Cotton Rag Blocks (300 GSM)', pageRange: '35 - 44', description: 'Cold-pressed and rough grain archival blocks with 4-side glued edges.' },
      { section: 'Acrylic & Oil Painting Primed Paper (300 - 400 GSM)', pageRange: '45 - 50', description: 'Linen textured barrier primed paper designed for heavy wet media.' },
      { section: 'Specialty Toned Papers (Kraft, Black & Grey Pads)', pageRange: '51 - 56', description: '120-140 GSM opaque colored papers for gouache, pastels and colored pencils.' }
    ]
  },
  {
    id: 'office-2026',
    title: 'Office Products & Commercial Records 2026',
    code: 'CAT-OFC-2026',
    year: '2026',
    category: 'office-products',
    sourceFilename: 'Office Products 2026.pdf',
    pageCount: 72,
    fileSize: '15.8 MB',
    pdfUrl: '#',
    samplePages: [
      'https://images.unsplash.com/photo-1583521214690-73421a1829a9?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Essential commercial records, legal duplicate/triplicate NCR books, account books, long college notebooks, Rangeela series, desk planning pads, and office filing accessories.',
    coverImage: 'https://images.unsplash.com/photo-1583521214690-73421a1829a9?auto=format&fit=crop&w=800&q=80',
    toc: [
      { section: 'Notepads, Refill Pads, Jotting & Squared Paper Pads', pageRange: '02 - 14', description: 'Micro-perforated legal pads, steno pads, graph pads and desk cubes.' },
      { section: 'NCR Duplicate & Triplicate Commercial Books', pageRange: '15 - 28', description: 'Cash Memos, Delivery Challans, Order Books, Receipts & Payment Vouchers.' },
      { section: 'Account Registers, Ledgers & Official Log Books', pageRange: '29 - 42', description: 'Hardbound Cash Books, Day Books, General Ledgers, Pass Books & Motor Logs.' },
      { section: 'Subject Notebooks, Long Books & Rangeela Series', pageRange: '43 - 56', description: '3 & 5-Subject poly divider notebooks and vibrant laminated long books.' },
      { section: 'Office Filing, Lever Files, Box Files & Exam Boards', pageRange: '57 - 66', description: 'Cobra clip files, chain fold files, expanding document boxes and acrylic clipboards.' },
      { section: 'Desk Accessories, Desktop Planners & Writing Pens', pageRange: '67 - 72', description: 'Weekly tear-off planners, gel pens, rollerballs and tape dispensers.' }
    ]
  }
];
