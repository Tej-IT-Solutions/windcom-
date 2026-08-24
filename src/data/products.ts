import { Product } from '../types';

export const PRODUCTS: Product[] = [
  // ==========================================
  // 1. BUSINESS STATIONERY (WORLDONE CATALOGUE)
  // ==========================================
  {
    id: 'wo-rb-2d-25',
    sku: 'WO-RB-2D25-A4',
    name: 'Worldone 2-D Ring Binder File (25mm)',
    brand: 'Worldone',
    collection: 'Worldone Heavy-Duty Filing',
    category: 'business-stationery',
    categoryName: 'Business Stationery',
    subcategory: 'ring-binders',
    description: 'Heavy-duty polypropylene 2-D ring binder file engineered with precision 25mm nickel-plated O-ring/D-ring mechanism. Equipped with spine label pocket for indexing, finger-pull ring hole for easy shelf retrieval, and internal paper stopper clamp.',
    features: [
      'Heavy-duty 0.9mm virgin PP sheet construction',
      'Anti-rust nickel-plated 2-D ring mechanism (25mm ring diameter)',
      'Spine label pocket with reversible indexing card',
      'Finger-pull hole with metal eyelet for shelf retrieval',
      'Sheet capacity: Holds up to 160-200 sheets (75 GSM)'
    ],
    image: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=800&q=80',
    additionalImages: [
      'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80'
    ],
    sizes: ['A4', 'FS (Foolscap / Legal)'],
    colours: ['Classic Blue', 'Jet Black', 'Ruby Red', 'Slate Grey', 'Forest Green'],
    ringType: '2-D Ring (25mm)',
    packaging: '10 Pcs / Shrink Wrap, 60 Pcs / Master Carton',
    specifications: {
      'Mechanism': '2-D Ring Nickel-Plated Mechanism',
      'Ring Capacity': '25 mm',
      'Sheet Capacity': 'Up to 200 Sheets (75 GSM)',
      'Material': 'Virgin Polypropylene (PP) 0.9mm',
      'Dimensions': '315 x 260 x 38 mm',
      'Spine Width': '38 mm',
      'Catalogue Source': 'Worldone Catalogue (Page 06)'
    },
    catalogue: 'Worldone Catalogue',
    cataloguePage: 6,
    tags: ['Ring Binder', '2-D Ring', 'A4', 'Worldone', 'Filing', 'Office Stationery'],
    isFeatured: true
  },
  {
    id: 'wo-rb-4d-38',
    sku: 'WO-RB-4D38-A4',
    name: 'Worldone 4-D Ring Binder Executive File (38mm)',
    brand: 'Worldone',
    collection: 'Worldone Heavy-Duty Filing',
    category: 'business-stationery',
    categoryName: 'Business Stationery',
    subcategory: 'ring-binders',
    description: 'High-capacity 4-D ring binder file engineered for heavy corporate documentation, audit files, and punched sheet protectors. Provides 4-point sheet stability preventing paper sag.',
    features: [
      '4-D Ring mechanism prevents paper tear and corner sagging',
      'Heavy gauge rigid PP board with rado lock slots',
      'Full-length spine insert pocket for company branding',
      'Holds up to 350 sheets (75 GSM) or 80 heavy sheet protectors'
    ],
    image: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=800&q=80',
    sizes: ['A4', 'FS / Legal'],
    colours: ['Navy Blue', 'Executive Black', 'Silver Grey', 'Maroon'],
    ringType: '4-D Ring (38mm)',
    packaging: '10 Pcs / Box, 40 Pcs / Master Carton',
    specifications: {
      'Mechanism': '4-D Ring Heavy-Duty Mechanism',
      'Ring Capacity': '38 mm',
      'Sheet Capacity': 'Up to 350 Sheets',
      'Material': 'Rigid Laminated PP',
      'Dimensions': '315 x 275 x 52 mm',
      'Catalogue Source': 'Worldone Catalogue (Page 09)'
    },
    catalogue: 'Worldone Catalogue',
    cataloguePage: 9,
    tags: ['4-D Ring', 'Audit File', 'Worldone', 'Heavy Duty'],
    isFeatured: true
  },
  {
    id: 'wo-laf-70',
    sku: 'WO-LAF-70-FS',
    name: 'Worldone Heavy-Duty Lever Arch File (70mm)',
    brand: 'Worldone',
    collection: 'Worldone Heavy-Duty Filing',
    category: 'business-stationery',
    categoryName: 'Business Stationery',
    subcategory: 'ring-binders',
    description: 'Industrial-strength lever arch archival file with precision snap-lock lever mechanism, metal edge protective shoe, rado locking slots, and reinforced spine ring.',
    features: [
      'Precision snap-shut lever arch mechanism with wire compressor bar',
      'Metal shoe bottom corner reinforcement preventing shelf abrasion',
      'Rado cover lock prevents accidental file opening on shelf',
      'Huge 500-sheet (75 GSM) archival capacity'
    ],
    image: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=800&q=80',
    sizes: ['FS (Foolscap / Legal)', 'A4'],
    colours: ['Royal Blue', 'Deep Black', 'Dark Green', 'Charcoal Grey'],
    ringType: 'Lever Arch (70mm)',
    packaging: '10 Pcs / Inner, 30 Pcs / Master Carton',
    specifications: {
      'Mechanism': 'Precision Lever Arch with Compressor Bar',
      'Spine Capacity': '70 mm (Holds 500+ sheets)',
      'Edge Protection': 'Nickel-Coated Steel Bottom Shoes',
      'Board Core': '100% Recycled Stiff Heavyboard',
      'Catalogue Source': 'Worldone Catalogue (Page 14)'
    },
    catalogue: 'Worldone Catalogue',
    cataloguePage: 14,
    tags: ['Lever Arch File', 'Archival', 'Worldone', 'Box File', '70mm'],
    isFeatured: true
  },
  {
    id: 'wo-db-40',
    sku: 'WO-DB-40P-A4',
    name: 'Worldone Ultra-Clear Display Book (40 Pockets)',
    brand: 'Worldone',
    collection: 'Worldone Ultra-Clear Display Books',
    category: 'business-stationery',
    categoryName: 'Business Stationery',
    subcategory: 'display-books',
    description: 'Professional presentation display book with 40 ultrasonic-welded anti-static polypropylene pockets. Crystal clear transparency ensures no photocopier ink transfer.',
    features: [
      '40 permanently welded ultra-clear anti-glare pockets (80 views)',
      'Copysafe anti-static PP film prevents ink lifting from documents',
      'Full spine wrap-around index label for custom titling',
      'Ideal for project tenders, portfolios, menus and presentation decks'
    ],
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80',
    sizes: ['A4', 'FS / Legal'],
    colours: ['Opaque Black', 'Sapphire Blue', 'Burgundy Red', 'Translucent White'],
    packaging: '10 Pcs / Inner, 80 Pcs / Master Carton',
    specifications: {
      'Pockets': '40 Pockets (Holds 80 Documents back-to-back)',
      'Film Quality': 'Copysafe Anti-Glare Polypropylene (50 Microns)',
      'Cover Thickness': '0.75 mm Rigid PP',
      'Spine Pocket': 'Full Length Replaceable Insert',
      'Catalogue Source': 'Worldone Catalogue (Page 22)'
    },
    catalogue: 'Worldone Catalogue',
    cataloguePage: 22,
    tags: ['Display Book', 'Presentation', '40 Pockets', 'Worldone', 'Portfolio'],
    isFeatured: true
  },
  {
    id: 'wo-db-100',
    sku: 'WO-DB-100P-A4',
    name: 'Worldone Heavy-Duty Display Book (100 Pockets)',
    brand: 'Worldone',
    collection: 'Worldone Ultra-Clear Display Books',
    category: 'business-stationery',
    categoryName: 'Business Stationery',
    subcategory: 'display-books',
    description: 'Monumental 100-pocket presentation album for extensive company profiles, product catalogs, engineering manuals, and large archival records.',
    features: [
      '100 heavy-gauge copysafe pockets (200 viewable pages)',
      'Extra-wide spine with reinforced spine ribs',
      'Lay-flat spine opening for comfortable group viewing',
      'Durable textured cover with scratch-resistant surface'
    ],
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80',
    sizes: ['A4', 'FS'],
    colours: ['Classic Black', 'Navy Blue'],
    packaging: '5 Pcs / Inner, 30 Pcs / Master Carton',
    specifications: {
      'Pockets': '100 Pockets (200 Views)',
      'Capacity': '200 Standard Documents',
      'Spine Width': '42 mm Reinforced Rib Spine',
      'Catalogue Source': 'Worldone Catalogue (Page 26)'
    },
    catalogue: 'Worldone Catalogue',
    cataloguePage: 26,
    tags: ['Display Book', '100 Pockets', 'Archival', 'Worldone']
  },
  {
    id: 'wo-sp-a4-100',
    sku: 'WO-SP-A4-100PK',
    name: 'Worldone Premium Clear Sheet Protectors (Pack of 100)',
    brand: 'Worldone',
    collection: 'Worldone Heavy-Duty Filing',
    category: 'business-stationery',
    categoryName: 'Business Stationery',
    subcategory: 'sheet-protectors',
    description: 'Top-loading ultrasonic punched sheet protectors made from 100% virgin polypropylene. Universal 11-hole punch margin fits 2-D, 3-D, and 4-D ring binders seamlessly.',
    features: [
      'Universal 11-hole reinforced strip fits all European & US binder formats',
      'High clarity copysafe film (65 Microns)',
      'Embossed non-glare surface reduces eye strain under fluorescent light',
      'Acid-free archival grade prevents paper yellowing over decades'
    ],
    image: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=800&q=80',
    sizes: ['A4', 'FS / Legal'],
    colours: ['Crystal Clear', 'Anti-Glare Matte Clear'],
    packaging: '100 Sheets / Pack, 20 Packs (2,000 Sheets) / Master Carton',
    specifications: {
      'Gauge': '65 Micron Heavy-Duty Virgin PP',
      'Punch Configuration': 'Universal 11-Hole Mylar Reinforced Strip',
      'Loading Style': 'Top-Loading',
      'Quantity': '100 Sheets per Pack',
      'Catalogue Source': 'Worldone Catalogue (Page 35)'
    },
    catalogue: 'Worldone Catalogue',
    cataloguePage: 35,
    tags: ['Sheet Protectors', 'Punched Pockets', 'Worldone', '100 Pack']
  },
  {
    id: 'wo-sep-10t',
    sku: 'WO-SEP-10T-A4',
    name: 'Worldone Polypropylene 10-Tab Index Separators',
    brand: 'Worldone',
    collection: 'Worldone Heavy-Duty Filing',
    category: 'business-stationery',
    categoryName: 'Business Stationery',
    subcategory: 'sheet-protectors',
    description: 'Heavy-gauge indestructible polypropylene divider set featuring 10 vibrant color-coded tabs with write-on index cover sheet. Resistant to water, oil, and tearing.',
    features: [
      '10 multi-color printed step tabs with writeable index title sheet',
      '0.18mm flexible virgin polypropylene dividers',
      'Universal 11-hole punched margin for all standard binders'
    ],
    image: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=800&q=80',
    sizes: ['A4', 'FS'],
    colours: ['10 Multi-Colour Assorted Tabs'],
    packaging: '10 Sets / Inner Box, 100 Sets / Master Carton',
    specifications: {
      'Tab Count': '10-Tab Set (Numbered 1-10 / Coloured)',
      'Material': 'Tear-Proof 0.18mm Polypropylene',
      'Punching': 'Universal 11-Hole',
      'Catalogue Source': 'Worldone Catalogue (Page 38)'
    },
    catalogue: 'Worldone Catalogue',
    cataloguePage: 38,
    tags: ['Separators', 'Dividers', '10 Tab', 'Worldone']
  },
  {
    id: 'wo-cf-zip-a4',
    sku: 'WO-CF-ZIP-A4',
    name: 'Worldone Executive Zipper Conference Folder',
    brand: 'Worldone',
    collection: 'Worldone Heavy-Duty Filing',
    category: 'business-stationery',
    categoryName: 'Business Stationery',
    subcategory: 'conference-folders',
    description: 'Deluxe cushioned leatherette conference portfolio with full-perimeter zipper closure. Equipped with A4 writing pad slot, business card sleeves, pen loop, and zippered security compartment.',
    features: [
      'Heavy-duty nylon zipper with gunmetal puller',
      'Includes top-loading refillable A4 writing pad',
      'Multiple interior compartments for iPad/tablet, cards, and calculator',
      'Stitched padded edges with water-repellent finish'
    ],
    image: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=800&q=80',
    sizes: ['A4 / Executive (350 x 260 mm)'],
    colours: ['Midnight Black', 'Espresso Brown', 'Cognac Tan'],
    packaging: '1 Pc / Gift Box, 20 Pcs / Master Carton',
    specifications: {
      'Material': 'Thermo Padded Leatherette with Nylon Lining',
      'Closure': 'Full Wrap Heavy-Duty Perimeter Zipper',
      'Includes': 'A4 40-Sheet Notepad + Card Slots + Pen Loop',
      'Catalogue Source': 'Worldone Catalogue (Page 54)'
    },
    catalogue: 'Worldone Catalogue',
    cataloguePage: 54,
    tags: ['Conference Folder', 'Executive Portfolio', 'Zipper Padfolio', 'Worldone'],
    isFeatured: true
  },
  {
    id: 'wo-ds-wall10',
    sku: 'WO-DS-WALL-10P',
    name: 'Worldone Wall-Mounted Information Display System (10 Panels)',
    brand: 'Worldone',
    collection: 'Worldone Heavy-Duty Filing',
    category: 'business-stationery',
    categoryName: 'Business Stationery',
    subcategory: 'info-display',
    description: 'Industrial-grade pivoting information display unit with metal wall bracket and 10 wire-reinforced double-sided polypropylene display panels (20 document views).',
    features: [
      '10 double-sided anti-glare pivoting panels with steel wire framing',
      'Robust powder-coated steel wall mounting bracket with anchor screws',
      'Snap-on index tabs for instant document identification',
      'Ideal for manufacturing SOPs, safety charts, telephone directories and menus'
    ],
    image: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=800&q=80',
    sizes: ['A4 (Holds 20 Documents)'],
    colours: ['Assorted Border Panels (Red, Blue, Green, Yellow, Black)'],
    packaging: '1 Complete Unit / Box, 10 Units / Master Carton',
    specifications: {
      'Panels': '10 Double-Sided Wire-Framed PP Panels (20 Views)',
      'Mounting': 'Wall-Mounted Heavy-Duty Steel Base',
      'Index Tabs': '10 Clip-on Index Tabs Included',
      'Catalogue Source': 'Worldone Catalogue (Page 64)'
    },
    catalogue: 'Worldone Catalogue',
    cataloguePage: 64,
    tags: ['Display System', 'SOP Display', 'Flip Panels', 'Worldone']
  },

  // ==========================================
  // 2. JOURNALS & ORGANIZERS (JOURNAL 2026 CATALOGUE)
  // ==========================================
  {
    id: 'jrn-fluct-a5',
    sku: 'JRN-FLUCT-A5-192',
    name: 'FLUCT Executive Hardbound Journal',
    brand: 'Windcom Journal Line',
    collection: 'FLUCT',
    category: 'journals',
    categoryName: 'Journals & Organizers',
    subcategory: 'executive-journals',
    description: 'The definitive corporate hardbound journal extracted from the Journal Catalogue 2026. Features premium thermo-reactive PU cover that allows rich, dark blind deboss branding. Packed with 192 ruled pages of 80 GSM acid-free ivory paper, satin bookmark, and expandable rear gusset pocket.',
    features: [
      'Thermo-Reactive PU Leatherette (ideal for corporate logo debossing)',
      '192 Ruled Pages on 80 GSM Acid-Free Ivory Paper',
      'Satin Ribbon Page Marker & Elastic Band Closure',
      'Expandable Rear Document Gusset Pocket',
      '180° Lay-Flat Thread-Bound Binding'
    ],
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80',
    sizes: ['A5 (148 x 210 mm)', 'B5 (176 x 250 mm)'],
    colours: ['Classic Charcoal Black', 'Executive Navy Blue', 'Deep Maroon', 'Forest Green', 'Tan Brown'],
    gsm: 80,
    pages: 192,
    packaging: '1 Pc / Shrink Wrap, 40 Pcs / Master Carton',
    specifications: {
      'Format': 'A5 (148 x 210 mm)',
      'Pages': '192 Ruled Pages with Date Header',
      'Paper': '80 GSM Acid-Free Ivory Smooth Finish',
      'Cover Material': 'Thermo-Reactive Fine Grain PU Leatherette',
      'Binding': 'Thread Sewn Smyth Lay-Flat Spine',
      'Catalogue Source': 'Journal Catalogue 2026 (Page 04)'
    },
    catalogue: 'Journal Catalogue 2026',
    cataloguePage: 4,
    tags: ['FLUCT', 'Journal', 'Hardbound', 'Corporate Diary', 'A5', '80 GSM'],
    isFeatured: true
  },
  {
    id: 'jrn-fluct-royal-a5',
    sku: 'JRN-FLUCT-ROYAL-A5',
    name: 'FLUCT ROYAL Metallic Gilded Luxury Journal',
    brand: 'Windcom Journal Line',
    collection: 'FLUCT ROYAL',
    category: 'journals',
    categoryName: 'Journals & Organizers',
    subcategory: 'executive-journals',
    description: 'The pinnacle of executive luxury from the Journal Catalogue 2026. Features gold and silver metallic gilded page edges, rich dual-tone stitched cover, and 224 pages of 100 GSM silky cream paper.',
    features: [
      'Metallic Gold / Silver Gilded Page Edges with Mirror Polish',
      '224 Pages of Heavyweight 100 GSM Silky Cream Paper (Fountain-Pen Safe)',
      'Dual-Tone Perimeter Stitching with Metallic Foil Accent Lines',
      'Two-Tone Woven Satin Ribbon Markers with Engraved Metal Charm'
    ],
    image: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&w=800&q=80',
    sizes: ['A5 (148 x 210 mm)'],
    colours: ['Royal Navy & Gold', 'Obsidian Black & Silver', 'Imperial Burgundy & Gold'],
    gsm: 100,
    pages: 224,
    packaging: '1 Pc / Hard Gift Box, 30 Pcs / Master Carton',
    specifications: {
      'Format': 'A5 (148 x 210 mm)',
      'Pages': '224 Ruled Pages',
      'Paper': '100 GSM Premium Silky Cream (Zero Bleed-Through)',
      'Edge Treatment': 'Electro-Deposited Gold / Silver Foil Gilded Edges',
      'Catalogue Source': 'Journal Catalogue 2026 (Page 08)'
    },
    catalogue: 'Journal Catalogue 2026',
    cataloguePage: 8,
    tags: ['FLUCT ROYAL', 'Gilded Edges', 'Luxury Diary', '100 GSM', 'VIP Gift'],
    isFeatured: true
  },
  {
    id: 'jrn-eko-a5',
    sku: 'JRN-EKO-A5-160',
    name: 'EKO Sustainable Recycled Fiber Journal',
    brand: 'Windcom Journal Line',
    collection: 'EKO',
    category: 'journals',
    categoryName: 'Journals & Organizers',
    subcategory: 'eco-natural',
    description: 'Eco-conscious corporate journal created with 100% recycled unbleached agricultural residue board, organic cotton spine tape, and 160 pages of chlorine-free FSC-certified natural paper.',
    features: [
      'Cover crafted from recycled agro-fiber board with raw natural grain',
      '100% Post-Consumer Waste Chlorine-Free 80 GSM Paper',
      'Printed exclusively with biodegradable Soy-based vegetable inks',
      'Natural unbleached twisted cotton twine bookmark'
    ],
    image: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=800&q=80',
    sizes: ['A5 (148 x 210 mm)'],
    colours: ['Natural Kraft Earth', 'Sage Moss Green', 'Stone Grey', 'Coffee Husk Brown'],
    gsm: 80,
    pages: 160,
    packaging: '1 Pc / Recycled Kraft Sleeve, 50 Pcs / Master Carton',
    specifications: {
      'Format': 'A5',
      'Pages': '160 Ruled / Dotted Pages',
      'Paper': '80 GSM 100% Recycled Chlorine-Free (TCF)',
      'Cover': 'Raw Unbleached Agro-Residue Board with Natural Cotton Spine',
      'Sustainability': 'FSC Certified / Recycled Content',
      'Catalogue Source': 'Journal Catalogue 2026 (Page 18)'
    },
    catalogue: 'Journal Catalogue 2026',
    cataloguePage: 18,
    tags: ['EKO', 'Eco Friendly', 'Sustainable', 'Recycled Paper', 'Kraft'],
    isFeatured: true
  },
  {
    id: 'jrn-hue-a5',
    sku: 'JRN-HUE-A5-192',
    name: 'HUE Vibrant Monochromatic Edge-Colored Journal',
    brand: 'Windcom Journal Line',
    collection: 'HUE',
    category: 'journals',
    categoryName: 'Journals & Organizers',
    subcategory: 'contemporary-design',
    description: 'Contemporary design journal featuring full 3-side color-matched sprayed page edges matching the vibrant velvet-touch cover. Ideal for tech enterprises and creative design studios.',
    features: [
      'Precision 3-Side Color-Matched Edge Spraying',
      'Velvet-Touch Matte Anti-Fingerprint PU Cover',
      '192 Dotted / Ruled Pages of 80 GSM Ivory Paper',
      'Matching Color-Coded Elastic Band & Ribbon'
    ],
    image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=800&q=80',
    sizes: ['A5 (148 x 210 mm)'],
    colours: ['Electric Tangerine', 'Pacific Teal', 'Mustard Yellow', 'Crimson Scarlet', 'Midnight Indigo'],
    gsm: 80,
    pages: 192,
    packaging: '1 Pc / Shrink, 40 Pcs / Master Carton',
    specifications: {
      'Format': 'A5 (148 x 210 mm)',
      'Pages': '192 Dotted or Ruled Pages',
      'Paper': '80 GSM Ivory High-Opacity Paper',
      'Edge Finish': '3-Edge Solid Color Pantone Spray',
      'Catalogue Source': 'Journal Catalogue 2026 (Page 28)'
    },
    catalogue: 'Journal Catalogue 2026',
    cataloguePage: 28,
    tags: ['HUE', 'Colored Edges', 'Modern Journal', 'Dot Grid', 'A5']
  },
  {
    id: 'jrn-sway-a5',
    sku: 'JRN-SWAY-A5-208',
    name: 'SWAY Asymmetric Curved Wrap Magnetic Journal',
    brand: 'Windcom Journal Line',
    collection: 'SWAY',
    category: 'journals',
    categoryName: 'Journals & Organizers',
    subcategory: 'contemporary-design',
    description: 'Distinctive sculpted curved wrap-around flap journal with concealed magnetic snap closure. When opened, it reveals an elegant two-tone interior color palette.',
    features: [
      'Asymmetrical Curved Flap with Embedded Rare-Earth Magnet',
      'Dual-Tone Interior Lining with Contrast Reveal',
      '208 Pages of 80 GSM Ivory Paper with Undated Daily Priority Headers',
      'Built-in Pen Loop hidden under magnetic closure'
    ],
    image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80',
    sizes: ['A5 (148 x 210 mm)'],
    colours: ['Charcoal & Electric Lime', 'Navy & Coral Orange', 'Mocha & Sand Tan'],
    gsm: 80,
    pages: 208,
    packaging: '1 Pc / Box, 36 Pcs / Master Carton',
    specifications: {
      'Format': 'A5',
      'Pages': '208 Pages',
      'Closure': 'Concealed Magnetic Flap',
      'Catalogue Source': 'Journal Catalogue 2026 (Page 34)'
    },
    catalogue: 'Journal Catalogue 2026',
    cataloguePage: 34,
    tags: ['SWAY', 'Magnetic Wrap', 'Curved Flap', 'Dual Tone']
  },
  {
    id: 'jrn-wfo-b5',
    sku: 'JRN-WFO-B5-224',
    name: 'WFO (Work From Anywhere) Hybrid Master Planner',
    brand: 'Windcom Journal Line',
    collection: 'WFO',
    category: 'journals',
    categoryName: 'Journals & Organizers',
    subcategory: 'planners-organizers',
    description: 'Designed specifically for modern remote and hybrid professionals. Features a dedicated 3-part layout: 52-Week undated sprint planner, dot-grid concept development pages, and action-item registers.',
    features: [
      'Undated 52-Week Hybrid Sprint Planning System',
      '50 Dot-Grid Brainstorming Sheets + 50 Action-Item Checklists',
      'Large B5 executive format allows spacious writing without clutter',
      'Dual color-coded ribbon markers for simultaneous sprint & notes tracking'
    ],
    image: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=800&q=80',
    sizes: ['B5 (176 x 250 mm)', 'A5 (148 x 210 mm)'],
    colours: ['Slate Gunmetal', 'Nordic Blue', 'Olive Khaki'],
    gsm: 80,
    pages: 224,
    packaging: '1 Pc / Box, 24 Pcs / Master Carton',
    specifications: {
      'Format': 'B5 (176 x 250 mm) Executive',
      'Pages': '224 Multi-Layout Structured Pages',
      'Sections': '52-Week Sprint + Dot-Grid + Action Logs',
      'Paper': '80 GSM Natural Shade Smooth',
      'Catalogue Source': 'Journal Catalogue 2026 (Page 74)'
    },
    catalogue: 'Journal Catalogue 2026',
    cataloguePage: 74,
    tags: ['WFO', 'Planner', 'Hybrid Work', 'Sprint Planner', 'B5'],
    isFeatured: true
  },
  {
    id: 'jrn-daily-notes',
    sku: 'JRN-DN-A5-160',
    name: 'DAILY NOTES Compact Productivity Notebook',
    brand: 'Windcom Journal Line',
    collection: 'DAILY NOTES',
    category: 'journals',
    categoryName: 'Journals & Organizers',
    subcategory: 'planners-organizers',
    description: 'Slim, fast-paced daily productivity notebook featuring check-box bulleted lines, date bubbles, top 3 priorities pane, and flexible softcover binding.',
    features: [
      'Daily checklist formatting with built-in priority checkboxes',
      'Ultra-compact slim profile slips easily into laptop bags',
      'High-opacity 70 GSM paper prevents ghosting across daily tasks'
    ],
    image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=800&q=80',
    sizes: ['A5 (148 x 210 mm)', 'B6 Pocket (125 x 176 mm)'],
    colours: ['Matte Black', 'Kraft Brown', 'Steel Grey', 'Burgundy'],
    gsm: 70,
    pages: 160,
    packaging: '1 Pc / Shrink, 60 Pcs / Master Carton',
    specifications: {
      'Format': 'A5 / B6',
      'Pages': '160 Checklist Pages',
      'Paper': '70 GSM High Opacity',
      'Catalogue Source': 'Journal Catalogue 2026 (Page 46)'
    },
    catalogue: 'Journal Catalogue 2026',
    cataloguePage: 46,
    tags: ['DAILY NOTES', 'Checklist', 'To Do', 'Productivity']
  },

  // ==========================================
  // 3. HOBBY, ART & CRAFT (ART 2026 CATALOGUE)
  // ==========================================
  {
    id: 'art-pro-sketcher-a4',
    sku: 'ART-PROSK-A4-150',
    name: 'Pro Sketcher Hardbound Artist Book (150 GSM)',
    brand: 'Windcom Fine Art Series',
    collection: 'Pro Sketcher',
    category: 'art-craft',
    categoryName: 'Hobby, Art & Craft',
    subcategory: 'hardbound-sketch',
    description: 'Professional hardbound artist sketchbook with 150 GSM natural shade rough-grain cartridge paper. Engineered to lay completely flat at 180° for uninterrupted double-page panos. Ideal for graphite, charcoal, fineliners, pastels, and ink washes.',
    features: [
      '150 GSM Heavyweight Rough-Grain Acid-Free Paper',
      'Durable Hardbound Black Buckram Embossed Cover',
      '180° Flat-Lay Smyth-Sewn Thread Binding',
      'Black Ribbon Marker & Rear Storage Pocket for Swatches',
      'Archival Grade — Resists Eraser Wear & Paper Pilling'
    ],
    image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80',
    sizes: ['A4 (210 x 297 mm)', 'A3 (297 x 420 mm)', 'A5 (148 x 210 mm)', 'Square (210 x 210 mm)'],
    colours: ['Classic Ebony Black Hardcover', 'Charcoal Grey Hardcover'],
    gsm: 150,
    sheets: 80,
    pages: 160,
    packaging: '5 Pcs / Shrink, 30 Pcs / Master Carton',
    specifications: {
      'Paper Weight': '150 GSM Heavyweight Cartridge',
      'Texture': 'Natural Grain / Medium Tooth',
      'Sheets / Pages': '80 Sheets (160 Usable Pages)',
      'Media Compatibility': 'Pencil, Charcoal, Ink, Gouache, Dry Pastels, Light Washes',
      'Binding': 'Hardbound Smyth-Sewn Lay-Flat',
      'Catalogue Source': 'Art Catalogue 2026 (Page 24)'
    },
    catalogue: 'Art Catalogue 2026',
    cataloguePage: 24,
    tags: ['Pro Sketcher', '150 GSM', 'Hardbound Sketchbook', 'Art Paper', 'Drawing Book'],
    isFeatured: true
  },
  {
    id: 'art-cotton-wc-300',
    sku: 'ART-CWC-300-A4',
    name: '100% Cotton Rag Watercolour Block (300 GSM Cold Pressed)',
    brand: 'Windcom Fine Art Series',
    collection: '100% Cotton Watercolour Series',
    category: 'art-craft',
    categoryName: 'Hobby, Art & Craft',
    subcategory: 'watercolour-paper',
    description: 'Museum-grade 100% cotton watercolour block glued on all 4 sides to eliminate paper cockling and buckling during wet-on-wet painting. Internally and externally gelatin-sized for brilliant pigment luminosity.',
    features: [
      '100% Cotton Rag Acid-Free & Chlorine-Free Archival Paper',
      '300 GSM Heavy Cold-Pressed Grain (Medium Texture)',
      'Glued on all 4 edges — No stretching or taping required',
      'Exceptional lifting and scrubbing tolerance for multi-layer glazes'
    ],
    image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=800&q=80',
    sizes: ['A4 (210 x 297 mm)', 'A3 (297 x 420 mm)', '10 x 7 in', '14 x 10 in'],
    colours: ['Natural White Cotton Finish'],
    gsm: 300,
    sheets: 20,
    packaging: '1 Block / Sealed Foil, 20 Blocks / Master Carton',
    specifications: {
      'Composition': '100% Cotton Rag Fibers',
      'Weight': '300 GSM (140 lb)',
      'Surface': 'Cold Pressed (NOT Grain)',
      'Block Binding': '4-Side Glued with Corner Release Slit',
      'Sheets': '20 Archival Sheets per Block',
      'Catalogue Source': 'Art Catalogue 2026 (Page 36)'
    },
    catalogue: 'Art Catalogue 2026',
    cataloguePage: 36,
    tags: ['Watercolour', '100% Cotton', '300 GSM', 'Cold Pressed', 'Art Paper', 'Archival'],
    isFeatured: true
  },
  {
    id: 'art-sketche-wireo-a4',
    sku: 'ART-SKE-WO-A4-130',
    name: 'Sketch-E Twin-Wire Spiral Sketchbook (130 GSM)',
    brand: 'Windcom Fine Art Series',
    collection: 'Sketch-E Collection',
    category: 'art-craft',
    categoryName: 'Hobby, Art & Craft',
    subcategory: 'sketchbooks-wireo',
    description: 'Dynamic spiral-bound sketchbook designed for outdoor sketching, concept doodling, and foundation art students. Stiff 1.8mm greyboard backing provides rigid drawing support without an easel.',
    features: [
      '360° Fold-Over Twin-Wire Spiral Binding',
      '130 GSM High-Bulk Natural Cartridge Paper',
      'Micro-Perforated Leaves for Clean Edge Sheet Detachment',
      'Heavy 1.8mm Stiff Backing Board for Easel-Free Field Work'
    ],
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80',
    sizes: ['A4 (210 x 297 mm)', 'A5 (148 x 210 mm)', 'A3 (297 x 420 mm)'],
    colours: ['Abstract Graphic Art Covers (Assorted 4 Designs)'],
    gsm: 130,
    sheets: 50,
    pages: 100,
    packaging: '10 Pcs / Pack, 40 Pcs / Master Carton',
    specifications: {
      'Paper Weight': '130 GSM Natural Shade Cartridge',
      'Binding': 'Twin-Wire Double Loop Spiral (Wire-O)',
      'Sheets': '50 Micro-Perforated Sheets',
      'Backing': '1.8mm Rigid Solid Greyboard',
      'Catalogue Source': 'Art Catalogue 2026 (Page 16)'
    },
    catalogue: 'Art Catalogue 2026',
    cataloguePage: 16,
    tags: ['Sketch-E', 'Wire-O', 'Spiral Sketchbook', '130 GSM', 'Drawing Book']
  },
  {
    id: 'art-student-draw-a4',
    sku: 'ART-STU-DRW-A4',
    name: 'Student Drawing Book (120 GSM Spiral / Stapled)',
    brand: 'Windcom Fine Art Series',
    collection: 'Fine Art Series',
    category: 'art-craft',
    categoryName: 'Hobby, Art & Craft',
    subcategory: 'drawing-books-student',
    description: 'Standard curriculum drawing book for primary and secondary art education. Smooth 120 GSM acid-free cartridge paper suitable for color pencils, wax crayons, sketch pens, and poster colors.',
    features: [
      '120 GSM High-Brightness White Cartridge Paper',
      'Water-Resistant Gloss UV Laminated Cover',
      'Available in Side Wire-O Spiral or Heavy-Duty Saddle Staple',
      'Inner Name, Grade, Subject & Teacher Signature Index Page'
    ],
    image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80',
    sizes: ['A4 (210 x 297 mm)', 'A3 (297 x 420 mm)', 'Quarter Imperial (11 x 14 in)'],
    colours: ['Vibrant Educational Cover Themes'],
    gsm: 120,
    pages: 40,
    packaging: '10 Pcs / Shrink, 80 Pcs / Master Carton',
    specifications: {
      'Paper Weight': '120 GSM White Cartridge',
      'Pages / Leaves': '40 Pages (20 Leaves)',
      'Binding': 'Side Spiral or Saddle Stitched',
      'Catalogue Source': 'Art Catalogue 2026 (Page 06)'
    },
    catalogue: 'Art Catalogue 2026',
    cataloguePage: 6,
    tags: ['Student Drawing Book', 'School Stationery', '120 GSM', 'Cartridge Paper']
  },
  {
    id: 'art-acrylic-oil-350',
    sku: 'ART-ACR-OIL-350-A3',
    name: 'Acrylic & Oil Primed Linen-Texture Painting Pad (350 GSM)',
    brand: 'Windcom Fine Art Series',
    collection: 'Fine Art Series',
    category: 'art-craft',
    categoryName: 'Hobby, Art & Craft',
    subcategory: 'acrylic-oil-paper',
    description: 'Heavyweight barrier-primed paper with authentic woven linen embossing. Specially formulated to prevent oil/solvent absorption while maintaining high surface stability for heavy impasto strokes.',
    features: [
      '350 GSM Heavyweight Paper with Acid-Free Gesso Primer',
      'Woven Linen Canvas Texture embossed directly into surface',
      'Barrier-treated — Prevents oil bleeding through to the reverse',
      'Glued top-edge pad for easy single sheet removal'
    ],
    image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=800&q=80',
    sizes: ['A3 (297 x 420 mm)', 'A4 (210 x 297 mm)', '12 x 16 in'],
    colours: ['Gesso Primed Titanium White Surface'],
    gsm: 350,
    sheets: 12,
    packaging: '5 Pads / Pack, 25 Pads / Master Carton',
    specifications: {
      'Weight': '350 GSM Canvas Board Equivalent',
      'Surface': 'Embossed Linen Texture with Gesso Primer',
      'Sheets': '12 Sheets per Pad',
      'Application': 'Heavy Acrylic, Oil Paints, Alkyds, Impasto Knives',
      'Catalogue Source': 'Art Catalogue 2026 (Page 48)'
    },
    catalogue: 'Art Catalogue 2026',
    cataloguePage: 48,
    tags: ['Acrylic Paper', 'Oil Painting Pad', '350 GSM', 'Linen Texture']
  },
  {
    id: 'art-black-sketch-140',
    sku: 'ART-BLK-SK-140-A4',
    name: 'Midnight Black Heavyweight Sketch Pad (140 GSM)',
    brand: 'Windcom Fine Art Series',
    collection: 'Fine Art Series',
    category: 'art-craft',
    categoryName: 'Hobby, Art & Craft',
    subcategory: 'toned-specialty-paper',
    description: 'Deep carbon black artist paper with smooth tooth. Designed for metallic gel pens, white gouache, charcoal highlights, pastel chalks, and color pencil contrasts.',
    features: [
      '140 GSM Deep Pitch Black Mass-Dyed Paper (No White Core)',
      'Twin-Wire Spiral Top Binding with Stiff Cardboard Backing',
      'High Lightfastness and Archival Quality'
    ],
    image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80',
    sizes: ['A4 (210 x 297 mm)', 'A5 (148 x 210 mm)', 'Square (200 x 200 mm)'],
    colours: ['Carbon Pitch Black'],
    gsm: 140,
    sheets: 30,
    packaging: '10 Pcs / Pack, 50 Pcs / Master Carton',
    specifications: {
      'Paper Weight': '140 GSM Solid Mass-Dyed Black',
      'Sheets': '30 Sheets (60 Usable Sides)',
      'Binding': 'Top Twin-Wire Spiral',
      'Catalogue Source': 'Art Catalogue 2026 (Page 52)'
    },
    catalogue: 'Art Catalogue 2026',
    cataloguePage: 52,
    tags: ['Black Sketch Pad', 'Toned Paper', '140 GSM', 'White Ink', 'Pastels']
  },

  // ==========================================
  // 4. OFFICE PRODUCTS (OFFICE PRODUCTS 2026)
  // ==========================================
  {
    id: 'ofc-sq-pad-a4',
    sku: 'OFC-SQP-A4-100',
    name: 'Squared Grid / Graph Paper Pad (5mm Grid)',
    brand: 'Windcom Office Line',
    collection: 'Office Essentials',
    category: 'office-products',
    categoryName: 'Office Products & Records',
    subcategory: 'notepads-refills',
    description: 'Precision 5mm squared grid notepad extracted from Office Products 2026. Equipped with micro-perforated top header for clean tear-off and 4-hole standard punching for easy binder filing.',
    features: [
      'Precision 5mm Pale Blue / Grey Grid Lines (Zero Distraction)',
      '70 GSM High Opacity Bond Paper (Punched 4-Holes)',
      'Micro-Perforated Top Edge for clean single-pull detachment',
      'Stiff 1.2mm Cardboard Backing Board'
    ],
    image: 'https://images.unsplash.com/photo-1583521214690-73421a1829a9?auto=format&fit=crop&w=800&q=80',
    sizes: ['A4 (210 x 297 mm)', 'A5 (148 x 210 mm)'],
    colours: ['White Paper with Pale Blue Grid'],
    gsm: 70,
    sheets: 100,
    packaging: '10 Pads / Pack, 60 Pads / Master Carton',
    specifications: {
      'Ruling': '5mm x 5mm Precision Quadrille Grid',
      'Sheets': '100 Micro-Perforated Sheets',
      'Punching': 'Pre-Punched 4-Holes (Fits 2-D and 4-D binders)',
      'Paper': '70 GSM Premium White Bond',
      'Catalogue Source': 'Office Products 2026 (Page 04)'
    },
    catalogue: 'Office Products 2026',
    cataloguePage: 4,
    tags: ['Squared Paper', 'Grid Pad', 'Graph Pad', 'Office Notepad', 'A4'],
    isFeatured: true
  },
  {
    id: 'ofc-ncr-cashmemo',
    sku: 'OFC-NCR-CM-100',
    name: 'Carbonless NCR Duplicate Cash Memo (1+1)',
    brand: 'Windcom Commercial Records',
    collection: 'Commercial Legal & NCR Series',
    category: 'office-products',
    categoryName: 'Office Products & Records',
    subcategory: 'commercial-books',
    description: 'Tax-compliant carbonless duplicate Cash Memo book with 100 sequentially numbered leaves (50 sets). No carbon paper required; clean, smudge-free copy transfer onto tinted canary duplicate copy.',
    features: [
      'True Carbonless NCR Chemical Transfer (No messy carbon paper needed)',
      'Sequential Red Machine Numbering (1 to 50 / 100)',
      'Perforated Top White Leaf with Sturdy Fastened Yellow Copy',
      'Includes Fold-In Cardboard Writing Shield separator'
    ],
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=80',
    sizes: ['1/6 Size (140 x 190 mm)', '1/4 Size (190 x 240 mm)', 'Pocket 1/8'],
    colours: ['White Original / Canary Yellow Duplicate'],
    packaging: '10 Books / Pack, 100 Books / Master Carton',
    specifications: {
      'Format': '1+1 Duplicate (50 Sets / 100 Leaves)',
      'Paper': '56 GSM Top White CB + 54 GSM Bottom Yellow CF',
      'Numbering': 'Consecutive Machine Stamped Numbering',
      'Binding': 'Stitched & Cloth Taped Spine',
      'Catalogue Source': 'Office Products 2026 (Page 18)'
    },
    catalogue: 'Office Products 2026',
    cataloguePage: 18,
    tags: ['Cash Memo', 'NCR Book', 'Duplicate Book', 'Commercial Records', 'Invoice'],
    isFeatured: true
  },
  {
    id: 'ofc-ncr-challan',
    sku: 'OFC-NCR-DC-150',
    name: 'Carbonless NCR Triplicate Delivery Challan (1+2)',
    brand: 'Windcom Commercial Records',
    collection: 'Commercial Legal & NCR Series',
    category: 'office-products',
    categoryName: 'Office Products & Records',
    subcategory: 'commercial-books',
    description: 'Heavy commercial logistics delivery challan in triplicate format (Original White for Receiver, Duplicate Pink for Transporter, Triplicate Yellow for Office Records).',
    features: [
      'Triplicate 1+2 Chemical NCR Paper Sets',
      'Printed with GSTIN, Vehicle No., LR/GR No., Dispatch Mode Fields',
      '50 Triplicate Sets (150 Leaves total per book)',
      'Heavy Kraft Laminated Cover with Binding Cloth Spine'
    ],
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=80',
    sizes: ['1/4 Size (210 x 280 mm)', 'A4'],
    colours: ['White / Pink / Yellow 3-Part Set'],
    packaging: '10 Books / Shrink, 60 Books / Master Carton',
    specifications: {
      'Format': '1+2 Triplicate (50 Sets / 150 Leaves)',
      'Parts': 'Part 1: White CB, Part 2: Pink CFB, Part 3: Yellow CF',
      'Fields': 'Consignor, Consignee, GSTIN, Vehicle No., Description, Signatures',
      'Catalogue Source': 'Office Products 2026 (Page 22)'
    },
    catalogue: 'Office Products 2026',
    cataloguePage: 22,
    tags: ['Delivery Challan', 'Triplicate Book', 'NCR', 'Logistics', 'Commercial']
  },
  {
    id: 'ofc-gen-ledger',
    sku: 'OFC-ACC-GL-300',
    name: 'Hardbound General Ledger Account Book (300 Pages)',
    brand: 'Windcom Commercial Records',
    collection: 'Commercial Legal & NCR Series',
    category: 'office-products',
    categoryName: 'Office Products & Records',
    subcategory: 'account-registers',
    description: 'Traditional heavy-gauge bound commercial account ledger with hardboard cloth spine, gold foil titling, red marble endpapers, and azure ledger ruled 70 GSM paper.',
    features: [
      'Traditional Hardbound Cloth Spine & Heavy Calico Corners',
      '300 Numbered Ledger Pages with Pre-Printed Debit/Credit Columns',
      '70 GSM Archival Azure Ledger Paper (Resists Ink Feathers)',
      'Includes Alphabetical A-Z Thumb Index at front'
    ],
    image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80',
    sizes: ['No. 8 (210 x 330 mm)', 'No. 6 (180 x 280 mm)'],
    colours: ['Classic Red Marble with Blue Spine Cloth'],
    gsm: 70,
    pages: 300,
    packaging: '5 Books / Pack, 20 Books / Master Carton',
    specifications: {
      'Binding': 'Full Hardbound Section-Sewn with Cloth Reinforced Spine',
      'Pages': '300 Machine-Numbered Ledger Ruled Pages',
      'Paper': '70 GSM Azure Watermark Ledger Paper',
      'Ruling': 'Date, Particulars, Folio, Debit, Credit, Balance Columns',
      'Catalogue Source': 'Office Products 2026 (Page 32)'
    },
    catalogue: 'Office Products 2026',
    cataloguePage: 32,
    tags: ['Account Book', 'Ledger', 'Cash Book', 'Registers', 'Office Records'],
    isFeatured: true
  },
  {
    id: 'ofc-rangeela-5sub',
    sku: 'OFC-RNG-5S-250',
    name: 'Rangeela 5-Subject Spiral Notebook (250 Pages)',
    brand: 'Windcom Office Line',
    collection: 'Rangeela Vibrant Series',
    category: 'office-products',
    categoryName: 'Office Products & Records',
    subcategory: 'subject-college-books',
    description: 'High-volume 5-subject notebook featuring color-coded waterproof polypropylene dividers with index tabs. Built with 250 pages of 65 GSM super-bright writing paper and heavy-gauge spiral wire.',
    features: [
      '5 Removable & Re-positionable Color Polypropylene Dividers',
      '250 Pages of 65 GSM Bright White Fine Ruled Paper with Margin',
      'Snag-Free Double-Loop Twin-Wire Metal Binding',
      'Water-Resistant Gloss UV Laminated Heavy Poly Cover'
    ],
    image: 'https://images.unsplash.com/photo-1583521214690-73421a1829a9?auto=format&fit=crop&w=800&q=80',
    sizes: ['A4 (210 x 297 mm)', 'B5 (176 x 250 mm)'],
    colours: ['Rangeela Vibrant Geometric Themes (Assorted 6 Designs)'],
    gsm: 65,
    pages: 250,
    packaging: '5 Pcs / Shrink, 30 Pcs / Master Carton',
    specifications: {
      'Sections': '5 Distinct Color-Divided Subject Sections',
      'Pages': '250 Ruled Pages (50 per section)',
      'Dividers': 'Durable PP Dividers with Tab Cutouts',
      'Binding': 'Rust-Free Twin-Wire Spiral',
      'Catalogue Source': 'Office Products 2026 (Page 48)'
    },
    catalogue: 'Office Products 2026',
    cataloguePage: 48,
    tags: ['Rangeela', '5 Subject', 'Spiral Notebook', 'College Notebook', 'Office']
  },
  {
    id: 'ofc-desk-planner-52w',
    sku: 'OFC-DP-52W-A3',
    name: 'Desktop Weekly Tear-Off Planner Pad (52 Weeks)',
    brand: 'Windcom Office Line',
    collection: 'Office Essentials',
    category: 'office-products',
    categoryName: 'Office Products & Records',
    subcategory: 'desk-accessories',
    description: 'Large horizontal desk planning pad with 52 weekly tear-off sheets. Features Monday-Sunday time-blocking grid, weekly top priorities, habit tracker, and telephone note area.',
    features: [
      '52 Tear-Off Sheets (Full One Year of Weekly Planning)',
      'Spacious A3 Desk Format — Acts as a functional desk blotter',
      'Glue Top Binding with Clear Corner Protective Guards',
      '80 GSM Premium Uncoated Writing Paper (Fountain & Gel Pen Compatible)'
    ],
    image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=800&q=80',
    sizes: ['A3 Desk (420 x 297 mm)', 'A4 Compact Desk (297 x 210 mm)'],
    colours: ['Minimalist Slate Monochrome Grid'],
    gsm: 80,
    sheets: 52,
    packaging: '5 Pads / Pack, 20 Pads / Master Carton',
    specifications: {
      'Format': 'A3 Horizontal Desk Mat (420 x 297 mm)',
      'Sheets': '52 Weekly Sheets',
      'Paper': '80 GSM Ivory Smooth Writing Grade',
      'Sections': 'Mon-Sun Hourly Schedule, Priorities, Follow-Ups, Habits, Notes',
      'Catalogue Source': 'Office Products 2026 (Page 68)'
    },
    catalogue: 'Office Products 2026',
    cataloguePage: 68,
    tags: ['Desk Planner', 'Weekly Planner', 'Desk Blotter', 'Tear Off Pad', 'A3'],
    isFeatured: true
  },
  {
    id: 'ofc-visitor-register',
    sku: 'OFC-VIS-REG-200',
    name: 'Executive Visitor Entry & Security Register',
    brand: 'Windcom Commercial Records',
    collection: 'Commercial Legal & NCR Series',
    category: 'office-products',
    categoryName: 'Office Products & Records',
    subcategory: 'account-registers',
    description: 'Hardbound gold-foil embossed security register for corporate receptions and industrial security gates. Structured columns for Date, Visitor Name, Whom to Meet, Purpose, In/Out Times, and Signatures.',
    features: [
      'Padded Black Leatherette Cover with Elegant Gold Foil Embossed Titling',
      '200 Pre-Formatted Security Columns on 80 GSM High-Bulk Ledger Paper',
      'Lay-Flat Center Sewing for Effortless Guest Sign-In',
      'Ribbon Marker for Quick Date Navigation'
    ],
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80',
    sizes: ['Foolscap Landscape (340 x 220 mm)'],
    colours: ['Midnight Black with Gold Embossing', 'Royal Maroon with Gold Embossing'],
    gsm: 80,
    pages: 200,
    packaging: '1 Pc / Box, 20 Pcs / Master Carton',
    specifications: {
      'Format': 'Foolscap Landscape (340 x 220 mm)',
      'Pages': '200 Pages (Over 2,400 Visitor Entries)',
      'Cover': 'Cushioned Leatherette with Stitched Borders',
      'Catalogue Source': 'Office Products 2026 (Page 38)'
    },
    catalogue: 'Office Products 2026',
    cataloguePage: 38,
    tags: ['Visitor Book', 'Register', 'Security Log', 'Reception', 'Hardbound']
  },
  {
    id: 'ofc-exam-board-clip',
    sku: 'OFC-EB-ACR-A4',
    name: 'Heavy-Duty Acrylic & PVC Exam Clip Board',
    brand: 'Windcom Office Line',
    collection: 'Office Essentials',
    category: 'office-products',
    categoryName: 'Office Products & Records',
    subcategory: 'filing-clipboards',
    description: 'Unbreakable 3mm crystal clear acrylic clipboard with heavy-duty nickel-plated spring clip, rubberized paper corner grips, and retractable hanging loop.',
    features: [
      'Shatter-Resistant 3mm Cast Acrylic Board with Polished Rounded Corners',
      'Extra-Strong Spring Tension Clip with Rubberized Grip Pads (Prevents sheet slipping)',
      'Metric & Imperial Ruler Markings screen-printed on side margins',
      'Retractable Metal Eyelet for Wall Hanging'
    ],
    image: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=800&q=80',
    sizes: ['A4 (230 x 320 mm)', 'Foolscap (230 x 360 mm)'],
    colours: ['Crystal Transparent', 'Smoke Tint', 'Sapphire Blue Tint'],
    packaging: '10 Pcs / Box, 50 Pcs / Master Carton',
    specifications: {
      'Material': '3mm Shatter-Resistant Cast Acrylic',
      'Clip Mechanism': 'Rust-Resistant Steel Spring Clamp with Rubber Grips',
      'Ruler Scale': '30 cm / 12 Inch Laser Calibration on Edges',
      'Catalogue Source': 'Office Products 2026 (Page 62)'
    },
    catalogue: 'Office Products 2026',
    cataloguePage: 62,
    tags: ['Clipboard', 'Exam Board', 'Writing Pad', 'Acrylic', 'Office Supplies']
  }
];
