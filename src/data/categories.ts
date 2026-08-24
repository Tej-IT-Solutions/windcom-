import { Category } from '../types';

export const CATEGORIES: Category[] = [
  {
    id: 'business-stationery',
    name: 'Business Stationery',
    slug: 'business-stationery',
    tagline: 'Precision Document Management, Premium Binders & Executive Filing Systems',
    description: 'Comprehensive archival and filing solutions sourced from the Worldone catalogue. Features heavy-duty 2-D and 4-D ring binders, lever arch files, high-clarity display books, polypropylene separators, and executive conference portfolios.',
    catalogueSource: 'Worldone Catalogue',
    accentColor: '#B91C1C', // Deep crimson
    image: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=800&q=80',
    iconName: 'FolderArchive',
    subcategories: [
      { id: 'ring-binders', name: 'Ring Binders & Lever Arch Files', description: '2-D, 4-D and Lever Arch mechanisms in 25mm, 38mm, 50mm and 70mm capacities.' },
      { id: 'display-books', name: 'Display Books & Refillable Albums', description: 'Anti-static clear pocket presentation books from 10 to 100 pockets in A4 & FS sizes.' },
      { id: 'sheet-protectors', name: 'Sheet Protectors & Separators', description: 'Heavy-duty ultrasonic punched PP sheet protectors and index color separators.' },
      { id: 'clip-files', name: 'Clip Files & Report Covers', description: 'Quick-action clips, spring clip files, quotation files and clear report folders.' },
      { id: 'conference-folders', name: 'Conference Folders & Portfolios', description: 'Executive padded zip portfolios with writing pads, calculator slots & card pockets.' },
      { id: 'card-paper-holders', name: 'Business Card & Paper Holders', description: 'High-capacity index card albums and desk document organizers.' },
      { id: 'info-display', name: 'Information Display Systems', description: 'Wall-mounted and desktop flip-panel information display units for factory and office.' },
      { id: 'expanding-files', name: 'Expanding Files & Document Wallets', description: 'Multi-pocket accordion files with secure elastic and clasp closures.' }
    ]
  },
  {
    id: 'journals',
    name: 'Journals & Organizers',
    slug: 'journals',
    tagline: 'Luxury Corporate Executive Notebooks, Undated Planners & Master Organizers',
    description: 'Extracted directly from the Journal Catalogue 2026. Featuring over 24 distinctive designer collections including FLUCT, EKO, FLUCT ROYAL, HUE, SWAY, DAILY NOTES, LAVISH, POSH, and WFO. Built with 80-100 GSM acid-free ivory pages, gilded edges, thermal PU, and magnetic closures.',
    catalogueSource: 'Journal Catalogue 2026',
    accentColor: '#991B1B', // Wine red
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80',
    iconName: 'BookOpen',
    subcategories: [
      { id: 'executive-journals', name: 'Executive & Classic Hardbound Journals', description: 'FLUCT, FLUCT PRO, FLUCT ROYAL, LAVISH & POSH series with thermo-reactive PU.' },
      { id: 'eco-natural', name: 'Eco-Friendly & Sustainable Series', description: 'EKO and BLOOK series utilizing natural recycled textures, linen cloth and unbleached pages.' },
      { id: 'contemporary-design', name: 'Contemporary & Dual-Tone Series', description: 'HUE, SWAY, ENVY, CORD, and HEXY series with vibrant contrast spines and sculpted covers.' },
      { id: 'planners-organizers', name: 'Daily Planners, WFO & MFO Organizers', description: 'DAILY NOTES, WFO (Work From Anywhere) and MFO (Master Focus) undated project planners.' },
      { id: 'flexible-softcover', name: 'Flexible Softcover & Slim Notebooks', description: 'FLYNN, SLIK, and PROX slimline pocket and desk notebooks with lay-flat 180° binding.' },
      { id: 'specialty-embossed', name: 'Specialty Foil Embossed & Tabbed Series', description: 'GLITZ, VOLT, STAGGER, and FYLO organizers with multi-step index tab cutouts.' }
    ]
  },
  {
    id: 'art-craft',
    name: 'Hobby, Art & Craft',
    slug: 'art-craft',
    tagline: 'Fine Art Papers, Heavyweight Watercolour Blocks, Sketchbooks & Cartridge Pads',
    description: 'Source: Art Catalogue 2026. Complete media range for artists, designers and students from 100 GSM student drawing books to 300 GSM 100% Cotton cold-pressed watercolour blocks, primed acrylic sheets, toned tan/grey paper, and kraft sketch pads.',
    catalogueSource: 'Art Catalogue 2026',
    accentColor: '#C2410C', // Amber-rust
    image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80',
    iconName: 'Palette',
    subcategories: [
      { id: 'watercolour-paper', name: 'Watercolour Paper & 100% Cotton Blocks', description: '300 GSM cold-pressed, rough grain and 100% cotton rag acid-free archival pads.' },
      { id: 'sketchbooks-wireo', name: 'Sketchbooks & Wire-O Artist Pads', description: '120-150 GSM natural shade cartridge sketchbooks with 360° twin-wire spiral binding.' },
      { id: 'hardbound-sketch', name: 'Hardbound Artist & Pro Sketcher Series', description: 'Stiff-board black leatherette and clothbound journals with 150-160 GSM paper.' },
      { id: 'drawing-books-student', name: 'Student Drawing Books & Cartridge Paper', description: '100-140 GSM staple and wirebound drawing books in A4, A3, and Imperial sizes.' },
      { id: 'acrylic-oil-paper', name: 'Acrylic & Oil Painting Paper', description: '300-400 GSM primed linen-textured barrier papers for wet heavy media.' },
      { id: 'toned-specialty-paper', name: 'Toned Tan, Grey & Black Sketch Pads', description: 'Heavyweight black sheets (140 GSM), kraft brown pads and dual-tone artist media.' }
    ]
  },
  {
    id: 'office-products',
    name: 'Office Products & Records',
    slug: 'office-products',
    tagline: 'Commercial Account Books, Legal NCR Challans, Notepads & Office Registers',
    description: 'Complete commercial registry, legal carbonless duplicate/triplicate pads, accounts ledgers, long college notebooks, Rangeela series, desk planners, and executive clipboards compiled from Office Products 2026.',
    catalogueSource: 'Office Products 2026',
    accentColor: '#1E3A8A', // Corporate Navy
    image: 'https://images.unsplash.com/photo-1583521214690-73421a1829a9?auto=format&fit=crop&w=800&q=80',
    iconName: 'Briefcase',
    subcategories: [
      { id: 'notepads-refills', name: 'Notepads, Refill Pads & Jotting Cubes', description: 'Squared grid paper pads, perforated writing pads, steno pads and executive refill leaves.' },
      { id: 'commercial-books', name: 'NCR Duplicate & Triplicate Books', description: 'Tax-compliant Cash Memos, Delivery Challans, Order Forms, Receipt & Voucher Books.' },
      { id: 'account-registers', name: 'Account Books, Ledgers & Log Books', description: 'Hardbound cash books, day books, ledger registers, pass books & motor log books.' },
      { id: 'subject-college-books', name: 'Subject Notebooks & Rangeela Series', description: '3 & 5-Subject poly divider notebooks, Rangeela series, and student long books.' },
      { id: 'filing-clipboards', name: 'Office Box Files, Lever Files & Exam Boards', description: 'Cobra spring files, lever arch box files, chain fold files and heavy-duty exam boards.' },
      { id: 'desk-accessories', name: 'Desktop Planners, Pens & Dispensers', description: 'Weekly tear-off desk planners, rollerball/gel pens, tape dispensers and note cubes.' }
    ]
  }
];
