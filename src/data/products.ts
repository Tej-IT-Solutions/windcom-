import { Product } from '../types';

export const PRODUCTS: Product[] = [
  // =========================================================================
  // 1. BUSINESS STATIONERY & FILING (WORLDONE PRODUCT CATALOGUE - 56 PAGES)
  // =========================================================================
  {
    id: 'wo-rb-2d-25',
    sku: 'RB400 / RB400F',
    name: 'Worldone 2-D Ring Binder File (25mm)',
    brand: 'Worldone',
    collection: 'Worldone Heavy-Duty Filing',
    category: 'business-stationery',
    categoryName: 'Business Stationery',
    subcategory: 'ring-binders',
    description: 'Precision engineered 2-D ring binder file with 25mm nickel/chrome plated mechanism. Manufactured with 30% higher clip specification and high-density virgin PP. Features spine label pocket, thumb ring hole, and internal paper stopper.',
    features: [
      '30% higher wire & sheet thickness specification over regular clips',
      '26mm wide heavy base plate with high closing tension rings',
      'Spine label pocket with reversible indexing card & finger pull ring',
      'Smooth edges manufactured with high-precision German tooling',
      'Holds up to 160-200 sheets (70 GSM)'
    ],
    image: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=800&q=80',
    additionalImages: [
      'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=800&q=80'
    ],
    sizes: ['A4 (RB400)', 'FC / Legal (RB400F)', 'A5 (RB417)'],
    colours: ['Blue (BL)', 'Black (BK)', 'Grey (GY)', 'Red (RD)', 'Assorted'],
    ringType: '2-D Ring (25mm)',
    packaging: '1-10-100 Pcs Master Carton (100 Pcs)',
    specifications: {
      'SKU Code': 'RB400 (A4) / RB400F (FC) / RB417 (A5)',
      'Ring Type': '2-D Ring 25mm Chrome-Plated',
      'Capacity': '25mm (Holds up to 200 Sheets 70 GSM)',
      'Cover Material': 'High Density Compressed Virgin PP',
      'Packaging': '1-10-100 Master Packing',
      'Catalogue Reference': 'Worldone Catalogue Page 16'
    },
    catalogue: 'Worldone Catalogue',
    cataloguePage: 16,
    tags: ['Ring Binder', '2-D Ring', 'A4', 'FC', 'Worldone', 'Filing', 'RB400'],
    isFeatured: true
  },
  {
    id: 'wo-rb-4d-25',
    sku: 'RB401 / RB402',
    name: 'Worldone 4-D & 3-D Ring Binder Executive File (25mm)',
    brand: 'Worldone',
    collection: 'Worldone Heavy-Duty Filing',
    category: 'business-stationery',
    categoryName: 'Business Stationery',
    subcategory: 'ring-binders',
    description: 'High-capacity 4-D and 3-D ring binder file engineered for heavy corporate documentation, audit sheets, and punched sheet protectors. Distributes sheet weight across 4 contact points preventing paper tearing.',
    features: [
      '4-D ring mechanism prevents sheet sag and corner curl',
      'Nickel/chrome plated rust-free base plate (26mm)',
      'Full-length spine insert pocket for company identification',
      'Holds up to 200 sheets (70 GSM) or 80 punched sheet protectors'
    ],
    image: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=800&q=80',
    sizes: ['A4 (RB401 4-Ring)', 'A4 (RB402 3-Ring)'],
    colours: ['Blue (BL)', 'Black (BK)'],
    ringType: '4-D Ring (25mm) / 3-D Ring',
    packaging: '1-10-100 Pcs Master Carton',
    specifications: {
      'SKU Code': 'RB401 (4-25-D) / RB402 (3-25-D)',
      'Ring Type': '4-D Ring 25mm / 3-D Ring',
      'Sheet Capacity': 'Up to 200 Sheets',
      'Cover': 'High Density Rigid PP',
      'Catalogue Reference': 'Worldone Catalogue Page 16'
    },
    catalogue: 'Worldone Catalogue',
    cataloguePage: 16,
    tags: ['4-D Ring', '3-D Ring', 'Audit File', 'Worldone', 'RB401']
  },
  {
    id: 'wo-rb-a3-des',
    sku: 'RB408 / RB418',
    name: 'Worldone Designer Portfolio Binder (A3 / B4 Size)',
    brand: 'Worldone',
    collection: 'Worldone Heavy-Duty Filing',
    category: 'business-stationery',
    categoryName: 'Business Stationery',
    subcategory: 'ring-binders',
    description: 'Large-format designer portfolio binder file for architectural blueprints, engineering drawings, artworks, and large legal certificates in A3 and B4 formats.',
    features: [
      '4-25-D ring heavy mechanism holding wide A3/B4 leaves',
      'Reinforced spine construction with spine label pocket',
      'Durable textured cover resisting moisture and rough studio handling'
    ],
    image: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=800&q=80',
    sizes: ['A3 (RB408)', 'B4 (RB418)'],
    colours: ['Blue (BL)', 'Black (BK)'],
    ringType: '4-25-D Ring Large Format',
    packaging: '1-12-36 Pcs Master Carton',
    specifications: {
      'SKU Code': 'RB408 (A3) / RB418 (B4)',
      'Mechanism': '4-25-D Ring',
      'Packing': '1-12-36 Master Carton',
      'Catalogue Reference': 'Worldone Catalogue Page 16'
    },
    catalogue: 'Worldone Catalogue',
    cataloguePage: 16,
    tags: ['A3 Binder', 'B4 Binder', 'Portfolio', 'Worldone', 'RB408']
  },
  {
    id: 'wo-laf-pvc-70',
    sku: 'LA409F / LA409',
    name: 'Worldone Heavy-Duty Lever Arch File (70mm Spine PVC+PVC)',
    brand: 'Worldone',
    collection: 'Worldone Heavy-Duty Filing',
    category: 'business-stationery',
    categoryName: 'Business Stationery',
    subcategory: 'ring-binders',
    description: 'Industrial-strength lever arch archival file with precision snap-lock lever mechanism, wire compressor bar, rado cover lock, metal bottom edge shoes, and spine finger ring.',
    features: [
      'Snap-shut lever arch mechanism with wire compressor clamp',
      'Nickel-coated bottom metal edge shoes preventing shelf wear',
      'Rado cover lock prevents accidental file splaying',
      'Massive 500-sheet (70 GSM) archival capacity'
    ],
    image: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=800&q=80',
    sizes: ['FC / Legal (LA409F)', 'A4 (LA409)'],
    colours: ['Blue (BL)', 'Black (BK)', 'Grey (GY)', 'Navy (NAVY)', 'Red (RD)', 'Silver (SIL)'],
    ringType: 'Lever Arch (70mm Spine)',
    packaging: '2-12-36 Pcs Master Carton',
    specifications: {
      'SKU Code': 'LA409F (FC) / LA409 (A4)',
      'Spine Capacity': '70mm (Holds 500+ Sheets 70 GSM)',
      'Cover Build': 'PVC + PVC Full Laminated Board',
      'Edge Protection': 'Metal Shoe Corner & Bottom Guards',
      'Catalogue Reference': 'Worldone Catalogue Page 17'
    },
    catalogue: 'Worldone Catalogue',
    cataloguePage: 17,
    tags: ['Lever Arch File', 'LA409F', 'Archival File', 'Box File', '70mm'],
    isFeatured: true
  },
  {
    id: 'wo-laf-kraft-70',
    sku: 'LA413F',
    name: 'Worldone Eco Kraft Lever Arch File (70mm FC)',
    brand: 'Worldone',
    collection: 'Worldone Heavy-Duty Filing',
    category: 'business-stationery',
    categoryName: 'Business Stationery',
    subcategory: 'ring-binders',
    description: 'Environmentally sustainable archival lever arch file built from 100% recycled heavy kraft board with 70mm lever arch mechanism and rado locking slots.',
    features: [
      '100% Recycled heavyweight rigid kraft unbleached board',
      'Heavy-duty lever arch mechanism with wire compressor bar',
      'Holds 500+ documents with eco-friendly footprint'
    ],
    image: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=800&q=80',
    sizes: ['FC / Legal (LA413F)'],
    colours: ['Natural Kraft Earth'],
    ringType: 'Lever Arch (70mm)',
    packaging: '2-12-36 Pcs Master Carton',
    specifications: {
      'SKU Code': 'LA413F (FC)',
      'Material': '100% Recycled Sturdy Kraft Board',
      'Spine': '70mm',
      'Catalogue Reference': 'Worldone Catalogue Page 17'
    },
    catalogue: 'Worldone Catalogue',
    cataloguePage: 17,
    tags: ['Kraft Lever File', 'Eco Friendly', 'LA413F', 'Recycled']
  },
  {
    id: 'wo-vb-project',
    sku: 'TRB400V / RB410V / RB414V',
    name: 'Worldone View Binder & Project Binder (Front & Full View)',
    brand: 'Worldone',
    collection: 'Worldone Heavy-Duty Filing',
    category: 'business-stationery',
    categoryName: 'Business Stationery',
    subcategory: 'ring-binders',
    description: 'Customizable corporate view binder with clear transparent non-glare overlay pockets on front, spine, and back for company branding, project titles, and annual reports.',
    features: [
      'Clear transparent overlay pocket for inserting custom printed cover designs',
      'Available in Front View Pocket and Full View 3-Sided Wrap Pocket',
      '2-D Ring mechanism in 25mm, 40mm, and 50mm ring capacities',
      'Holds 100, 200, or 250 sheets with clean corporate appearance'
    ],
    image: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=800&q=80',
    sizes: ['A4 (25mm, 40mm, 50mm Capacities)'],
    colours: ['Executive White (WT)', 'Blue', 'Black', 'Grey'],
    ringType: '2-D Ring / 4-D Ring (25mm to 50mm)',
    packaging: '2-20-60 Pcs Master Carton',
    specifications: {
      'SKU Code': 'TRB400V / RB410V / RB411V / RB414V / RB416V',
      'Overlay': 'Clear Ultrasonic Welded View Pocket',
      'Ring Sizes': '25mm (100 sh), 40mm (200 sh), 50mm (250 sh)',
      'Catalogue Reference': 'Worldone Catalogue Page 18'
    },
    catalogue: 'Worldone Catalogue',
    cataloguePage: 18,
    tags: ['View Binder', 'Project Binder', 'Annual Report File', 'Worldone']
  },
  {
    id: 'wo-sp-a4-100',
    sku: 'LF003 / LF004 / LF005',
    name: 'Worldone Universal Punched Sheet Protectors',
    brand: 'Worldone',
    collection: 'Worldone Heavy-Duty Filing',
    category: 'business-stationery',
    categoryName: 'Business Stationery',
    subcategory: 'sheet-protectors',
    description: 'Top-loading ultrasonic punched sheet protectors made from 100% virgin copysafe polypropylene. Universal 11-hole punch strip fits all 2-D, 3-D, and 4-D binders.',
    features: [
      'Universal punch strip fits all European & Indian ring binder formats',
      'Copysafe anti-static film prevents photocopier toner transfer',
      'Available in standard (LF003) and extra thick (LF004 / LF005) gauges',
      'Acid-free archival grade prevents document degradation over decades'
    ],
    image: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=800&q=80',
    sizes: ['A4 (LF003)', 'FC (LF003F)', 'A3 (LF003A)', 'B4 (LF003B)', 'A2 (LF005A2)'],
    colours: ['Transparent Clear (TNA)'],
    packaging: '50-3000 Pcs Master Packing (50 Pcs / Pack)',
    specifications: {
      'SKU Code': 'LF003 (A4) / LF003F (FC) / LF004 (Thick A4) / LF005A (A3)',
      'Punching': 'Universal 11-Hole Mylar Reinforced Strip',
      'Material': '100% Virgin Anti-Static Copysafe Polypropylene',
      'Catalogue Reference': 'Worldone Catalogue Page 19'
    },
    catalogue: 'Worldone Catalogue',
    cataloguePage: 19,
    tags: ['Sheet Protectors', 'Punched Pockets', 'LF003', 'Copysafe', 'A4']
  },
  {
    id: 'wo-sep-div',
    sku: 'DV15 / DV110 / DV121 / DV131',
    name: 'Worldone Polypropylene Index Dividers & Separators',
    brand: 'Worldone',
    collection: 'Worldone Heavy-Duty Filing',
    category: 'business-stationery',
    categoryName: 'Business Stationery',
    subcategory: 'sheet-protectors',
    description: 'Tear-proof polypropylene divider sets with vibrant color-coded tabs. Available in 1-5, 1-10, 1-12, 1-15, 1-20, 1-31 (Day), and A-Z alphabetical configurations.',
    features: [
      'Indestructible 0.18mm flexible virgin polypropylene dividers',
      'Universal 11-hole punched margin fits all standard binders',
      'Includes write-on index title sheet for project sections',
      'Waterproof, oil-proof, and tear-resistant tabs'
    ],
    image: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=800&q=80',
    sizes: ['A4 Format'],
    colours: ['Multi-Colour Tabs (COL)', 'White (WT)'],
    packaging: '1-50-250 Sets Master Packing',
    specifications: {
      'Configurations': 'DV15 (1-5), DV110 (1-10), DV112 (1-12), DV121 (A-Z), DV131 (1-31)',
      'Material': 'Tear-Proof 0.18mm Polypropylene',
      'Punching': 'Universal 11-Hole Strip',
      'Catalogue Reference': 'Worldone Catalogue Page 19'
    },
    catalogue: 'Worldone Catalogue',
    cataloguePage: 19,
    tags: ['Dividers', 'Separators', 'A-Z Index', '1-10 Tabs', 'Worldone']
  },
  {
    id: 'wo-db-series',
    sku: 'CB500 / DB500 to DB507',
    name: 'Worldone Clear Books & Display Books (10 to 100 Pockets with Case)',
    brand: 'Worldone',
    collection: 'Worldone Ultra-Clear Display Books',
    category: 'business-stationery',
    categoryName: 'Business Stationery',
    subcategory: 'display-books',
    description: 'Professional presentation display books with permanently welded ultrasonic clear pockets. Sized from 10 pockets (20 views) up to 100 pockets with protective slipcase.',
    features: [
      'Copysafe anti-static clear pockets prevent toner ink lifting',
      'Spine insert wrap-around pocket for project labelling',
      '80 and 100 pocket editions include heavy protective slipcase box',
      'Available in A4, FC, and A5 formats'
    ],
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80',
    sizes: ['A4 (10, 20, 30, 40, 50, 60, 80, 100 Pockets)', 'FC (10 to 100 Pockets)', 'A5 (20 Pockets)'],
    colours: ['Blue (BL)', 'Black (BK)', 'Grey (GY)', 'Red (RD)'],
    packaging: '1-12-120 Pcs Master Packing (Varies by pocket count)',
    specifications: {
      'SKU Code': 'DB500 (10P), DB501 (20P), DB502 (30P), DB503 (40P), DB507 (100P with case)',
      'Capacity': '20 to 200 Viewable Documents',
      'Cover': 'Rigid Grain Textured PP',
      'Catalogue Reference': 'Worldone Catalogue Page 20-21'
    },
    catalogue: 'Worldone Catalogue',
    cataloguePage: 20,
    tags: ['Display Book', 'Clear Book', 'Presentation Album', 'Worldone', 'DB507'],
    isFeatured: true
  },
  {
    id: 'wo-info-sys',
    sku: 'IF901 / IF902 / IF903',
    name: 'Worldone Information Display System (Wall & Magnetic 5/10 Panels)',
    brand: 'Worldone',
    collection: 'Worldone Heavy-Duty Filing',
    category: 'business-stationery',
    categoryName: 'Business Stationery',
    subcategory: 'info-display',
    description: 'Industrial pivoting flip-panel information display organizer for factory SOPs, quality assurance charts, telephone lists, and ISO documentation.',
    features: [
      'Pivoting double-sided wire-framed PP display panels',
      'Heavy steel base plate for wall mounting or magnetic machine mounting',
      'Includes snap-on index tabs for instant document identification',
      'Available in 5-panel (10 views) and 10-panel (20 views) configurations'
    ],
    image: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=800&q=80',
    sizes: ['A4 Size (IF901 / IF902 / IF903)', 'A3 Size (IF904 / IF905)'],
    colours: ['Assorted Frame Borders (Blue, Red, Yellow, Green, Black)'],
    packaging: '1-18 / 1-20 Units Master Packing',
    specifications: {
      'SKU Code': 'IF902 (5 Holders A4) / IF903 (10 Holders A4) / IF915 (Magnetic Data Holder)',
      'Mounting': 'Powder Coated Metal Wall Bracket or Magnetic Strip',
      'Catalogue Reference': 'Worldone Catalogue Page 23'
    },
    catalogue: 'Worldone Catalogue',
    cataloguePage: 23,
    tags: ['Info Display', 'SOP Holder', 'Flip Panels', 'Industrial Filing', 'IF903']
  },
  {
    id: 'wo-rf-spring-kobra',
    sku: 'RF007 / RF012 / SRF007',
    name: 'Worldone Spring Clip & Sandy Kobra Clip Files',
    brand: 'Worldone',
    collection: 'Worldone Heavy-Duty Filing',
    category: 'business-stationery',
    categoryName: 'Business Stationery',
    subcategory: 'clip-files',
    description: 'Punched and punchless document filing with heavy spring clips and Kobra flexible wire mechanisms. Includes internal paper pocket and clear spine label.',
    features: [
      'Single hand clip operation with heavy spring tension clamp',
      'Sandy textured scratch-resistant polypropylene cover',
      'Cobra spring mechanism securely locks punched documents without tearing'
    ],
    image: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=800&q=80',
    sizes: ['A4', 'FC'],
    colours: ['Blue (BL)', 'Black (BK)', 'Grey (GY)', 'Transparent Blue (TBL)'],
    packaging: '1-12-120 Pcs Master Packing',
    specifications: {
      'SKU Code': 'RF007 (Spring Clip) / RF012 (Spring Kobra) / SRF007',
      'Mechanism': 'Steel Spring Clamp / Kobra Flexible Wire',
      'Catalogue Reference': 'Worldone Catalogue Page 24-25'
    },
    catalogue: 'Worldone Catalogue',
    cataloguePage: 25,
    tags: ['Spring File', 'Kobra File', 'Clip File', 'Worldone', 'RF012']
  },
  {
    id: 'wo-cf-executive-wlc',
    sku: 'WLC1523 / WLC1525 / WLC1509',
    name: 'Worldone Premium Executive Multi-Purpose Conference Folder',
    brand: 'Worldone',
    collection: 'Worldone Heavy-Duty Filing',
    category: 'business-stationery',
    categoryName: 'Business Stationery',
    subcategory: 'conference-folders',
    description: 'Deluxe leatherette corporate portfolio folder equipped with writing notepad, business card slots, pen holder, calculator pocket, and optional ring mechanism with 5 sheet protectors.',
    features: [
      'Cushioned dual-tone PU leatherette with perimeter stitching',
      'Includes refillable A4 writing pad and multi-tier organizer pockets',
      'Available with retractable handles (WLC1509) or ring binder mechanism (WLC1525)',
      'Ideal for corporate board meetings, conferences, and AGM delegates'
    ],
    image: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=800&q=80',
    sizes: ['A4 Executive Format'],
    colours: ['Black (BK)', 'Tan Brown (TN)', 'Espresso Brown (BR)'],
    packaging: '1-24 Pcs Master Packing (Individually Boxed)',
    specifications: {
      'SKU Code': 'WLC1523 (Companion with Pad) / WLC1525 (Ring File with Protectors) / WLC1509 (With Handle)',
      'Material': 'Fine Padded Leatherette with Nylon Lining',
      'Catalogue Reference': 'Worldone Catalogue Page 26-27'
    },
    catalogue: 'Worldone Catalogue',
    cataloguePage: 27,
    tags: ['Conference Folder', 'Executive Portfolio', 'Padfolio', 'Worldone', 'WLC1523'],
    isFeatured: true
  },
  {
    id: 'wo-dc-myclearbag',
    sku: 'DC205 / DC201 / DC202 / DC217',
    name: 'Worldone My Clear Bag & Button Document Wallets',
    brand: 'Worldone',
    collection: 'Worldone Heavy-Duty Filing',
    category: 'business-stationery',
    categoryName: 'Business Stationery',
    subcategory: 'expanding-files',
    description: 'High-clarity polypropylene document envelopes with snap button closure, string button tie, and expandable side gussets. Sized from A6 up to A3 and Foolscap.',
    features: [
      'Snap-lock press button closure preventing document fall-out',
      '0.18mm to 0.30mm heavy-gauge tear-resistant virgin PP',
      'Available in plain clear, floral prints (DC205FP), and expandable gusset versions (DC210F)'
    ],
    image: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=800&q=80',
    sizes: ['FC (DC205)', 'A4 (DC201)', 'A3 (DC205A3)', 'A6 (DC206)'],
    colours: ['Transparent (TNA)', 'Blue (TBL)', 'Red (TRD)', 'Green (TGN)', 'Yellow (TYL)'],
    packaging: '12-120-480 Pcs Master Packing',
    specifications: {
      'SKU Code': 'DC205 (My Clear Bag FC) / DC202 (String Envelope) / DC217 (Flexi Document Bag)',
      'Gauge': '0.18mm to 0.30mm Virgin PP',
      'Catalogue Reference': 'Worldone Catalogue Page 30-31'
    },
    catalogue: 'Worldone Catalogue',
    cataloguePage: 30,
    tags: ['My Clear Bag', 'Button Envelope', 'Document Bag', 'Worldone', 'DC205']
  },
  {
    id: 'wo-jute-bags',
    sku: 'DC271 / DC279 / WLC1511',
    name: 'Worldone Eco-Friendly Jute Document & Laptop Carry Bags',
    brand: 'Worldone',
    collection: 'Worldone Heavy-Duty Filing',
    category: 'business-stationery',
    categoryName: 'Business Stationery',
    subcategory: 'expanding-files',
    description: '100% natural biodegradable jute fiber document bags, corporate laptop totes, and seminar folders with zippered pockets and reinforced cotton webbing handles.',
    features: [
      'Natural eco-friendly golden jute fiber construction',
      'Padded laptop compartment (DC279) and document organizer sleeves',
      'Reinforced shoulder straps and heavy-duty metal zippers',
      'Over 100+ ready stock corporate designs supporting company screen printing'
    ],
    image: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=800&q=80',
    sizes: ['A4 Size', 'FC / Laptop Size (38 x 30 x 8 cm)'],
    colours: ['Natural Jute Shade with Contrast Fabric Accents'],
    packaging: '1-10-30 Pcs Master Packing',
    specifications: {
      'SKU Code': 'DC271 (Document Bag) / DC279 (Laptop Jute Bag) / WLC1511 (Jute File)',
      'Material': '100% Laminated Natural Biodegradable Jute',
      'Catalogue Reference': 'Worldone Catalogue Page 33 & 42'
    },
    catalogue: 'Worldone Catalogue',
    cataloguePage: 33,
    tags: ['Jute Bag', 'Eco Carry Bag', 'Laptop Bag', 'Corporate Gifting', 'Worldone']
  },
  {
    id: 'wo-fl-expanding',
    sku: 'FL01H / FL03 / FL016',
    name: 'Worldone Heavy Expanding Files & Cheque Organizers',
    brand: 'Worldone',
    collection: 'Worldone Heavy-Duty Filing',
    category: 'business-stationery',
    categoryName: 'Business Stationery',
    subcategory: 'expanding-files',
    description: 'Multi-compartment expanding briefcase file with sturdy ergonomic carry handle, snap-lock buckle, and color-coded indexing tabs for 12 to 31 monthly sections.',
    features: [
      '12 to 24 indexed accordion pockets with color insert tabs',
      'Molded ergonomic carry handle and push-lock secure clasp',
      'Cheque expanding folder edition (FL03) for banking and accounts clearing',
      'Resistant to water, tearing, and corner crushing'
    ],
    image: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=800&q=80',
    sizes: ['FC (FL01H)', 'Cheque Size (FL03)', 'A4 (FL09H)'],
    colours: ['Black', 'Blue', 'Grey', 'Pastel Assorted'],
    packaging: '1-12-36 Pcs Master Packing',
    specifications: {
      'SKU Code': 'FL01H (Expanding File with Handle) / FL03 (Cheque Folder) / FL016 (365 Day Portfolio)',
      'Pockets': '12 / 24 Compartments',
      'Closure': 'Briefcase Handle with Snap Buckle Lock',
      'Catalogue Reference': 'Worldone Catalogue Page 34-35'
    },
    catalogue: 'Worldone Catalogue',
    cataloguePage: 34,
    tags: ['Expanding File', 'Accordion Folder', 'Cheque Organizer', 'Worldone', 'FL01H']
  },
  {
    id: 'wo-desk-accessories',
    sku: 'WPS339 / WPS351 / WPS019',
    name: 'Worldone Desk Trays, Pen Holders & Tempered Steel Binder Clips',
    brand: 'Worldone',
    collection: 'Worldone Heavy-Duty Filing',
    category: 'business-stationery',
    categoryName: 'Business Stationery',
    subcategory: 'card-paper-holders',
    description: 'Complete suite of institutional desk accessories: stackable document trays (Set of 2/3), metal mesh pen stands, multi-tier utility desk organizers, and tempered steel binder clips (15mm to 51mm).',
    features: [
      'Stackable 3-tier paper trays with slide-out document access',
      'Tempered rust-resistant spring steel binder clips (15mm, 19mm, 25mm, 32mm, 41mm, 51mm)',
      'Heavy-gauge powder coated metal mesh pen holders and 3-in-1 caddies',
      'High-durability institutional office desk organization'
    ],
    image: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=800&q=80',
    sizes: ['Standard Institutional Sizes'],
    colours: ['Executive Black', 'Blue', 'Grey', 'Ivory'],
    packaging: 'Bulk Master Packing',
    specifications: {
      'SKU Code': 'WPS339 (3-Tray Set) / WPS351 (Desk Set) / WPS019 to WPS051 (Binder Clips)',
      'Clip Sizes': '15mm to 51mm Steel Binder Clips',
      'Catalogue Reference': 'Worldone Catalogue Page 48-49'
    },
    catalogue: 'Worldone Catalogue',
    cataloguePage: 48,
    tags: ['Desk Trays', 'Binder Clips', 'Pen Stand', 'Office Stationery', 'Worldone']
  },

  // =========================================================================
  // 2. JOURNALS & ORGANIZERS (JOURNAL CORPORATE COLLECTION 2026 - 16 PAGES)
  // =========================================================================
  {
    id: 'jrn-fluct-a5',
    sku: 'Code 320335 (FLUCT A5)',
    name: 'FLUCT Executive Hardbound Journal (80 GSM)',
    brand: 'Anupam',
    collection: 'FLUCT',
    category: 'journals',
    categoryName: 'Journals & Organizers',
    subcategory: 'executive-journals',
    description: 'Fine matte finish PVC cover journal with matching elastic closure band. Filled with 160 pages of 80 GSM high-quality pH neutral and acid-free paper. Available in Plain, Square-Grid, Dot-Grid, and Ruled page styles.',
    features: [
      'Fine Matte Finish PVC Cover with rich debossing responsiveness',
      '160 Pages on 80 GSM High-Quality pH Neutral & Acid-Free Paper',
      'Available in Plain, Square-Grid, Dot-Grid, and Ruled with Date header',
      'Matching Color-Coded Elastic Band Closure & Bookmark Ribbon',
      'Available across 6 formats: A4, B5, A5, B6, A6, A7'
    ],
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80',
    sizes: ['A4 (320328)', 'B5 (320304)', 'A5 (320335)', 'B6 (320311)', 'A6 (320342)', 'A7 (324142)'],
    colours: ['Crimson Red', 'Navy Blue', 'Forest Green', 'Charcoal Black', 'Chocolate Brown'],
    gsm: 80,
    pages: 160,
    packaging: '1 Pc / Shrink, 40 Pcs / Master Carton',
    specifications: {
      'Code': '320335 (A5 Ruled) / 325781 (A5 Plain) / 327211 (A5 Dot-Grid) / 332611 (A5 Square)',
      'Pages / GSM': '160 Pages • 80 GSM Acid Free',
      'Cover': 'Fine Matte Finish PVC with Matching Elastic',
      'Formats': 'A4, B5, A5, B6, A6, A7',
      'Catalogue Reference': 'Journal Catalogue 2026 Page 01'
    },
    catalogue: 'Journal Catalogue 2026',
    cataloguePage: 1,
    tags: ['FLUCT', 'Executive Journal', 'A5', '80 GSM', 'Acid Free', 'Anupam'],
    isFeatured: true
  },
  {
    id: 'jrn-eko-a5',
    sku: 'Code 325224 (EKO A5)',
    name: 'EKO 100% Recycled Kraft Cover Journal (80 GSM)',
    brand: 'Anupam',
    collection: 'EKO',
    category: 'journals',
    categoryName: 'Journals & Organizers',
    subcategory: 'eco-natural',
    description: '100% recycled unbleached kraft cover notebook featuring vibrant neon elastic closure and matching binding stitches. 120 pages of 80 GSM pH neutral & acid-free paper.',
    features: [
      '100% Recycled Kraft Cover with neon accent edge stitching',
      '120 Pages of 80 GSM high-quality pH neutral and acid-free paper',
      'Available in Ruled, Plain, Dot-Grid, and Square-Grid options',
      'Vibrant color-matched elastic band closure'
    ],
    image: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=800&q=80',
    sizes: ['A5 (148 x 210 mm)'],
    colours: ['Natural Kraft with Neon Lime / Orange / Cyan Elastic'],
    gsm: 80,
    pages: 120,
    packaging: '1 Pc / Kraft Band, 50 Pcs / Master Carton',
    specifications: {
      'Code': '325224 (A5 Ruled) / 330815 (A5 Plain) / 325736 (A5 Dot-Grid) / 332628 (A5 Square)',
      'Pages / GSM': '120 Pages • 80 GSM Acid Free',
      'Cover': '100% Recycled Kraft Cover with Neon Stitching',
      'Catalogue Reference': 'Journal Catalogue 2026 Page 01'
    },
    catalogue: 'Journal Catalogue 2026',
    cataloguePage: 1,
    tags: ['EKO', 'Eco Friendly', 'Recycled Kraft', 'Neon Elastic', 'Anupam'],
    isFeatured: true
  },
  {
    id: 'jrn-fluct-royal-a5',
    sku: 'Code 331140 (FLUCT ROYAL)',
    name: 'FLUCT ROYAL Custom 4-Colour Printing Luxury Journal',
    brand: 'Anupam',
    collection: 'FLUCT ROYAL',
    category: 'journals',
    categoryName: 'Journals & Organizers',
    subcategory: 'executive-journals',
    description: 'Fine matte finish white PVC cover journal engineered specifically for high-definition 4-color corporate custom printing. 160 pages of 80 GSM acid-free paper with matching white elastic closure.',
    features: [
      'Specially coated white matte PVC cover accepts vibrant full-color printing',
      'Ideal for custom corporate branding, brand logos, and artwork wraps',
      '160 Pages of 80 GSM acid-free paper with date-header ruled lines',
      'Matching elastic band closure and bookmark ribbon'
    ],
    image: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&w=800&q=80',
    sizes: ['A5 (148 x 210 mm)'],
    colours: ['Pure Matte White (Ready for 4-Colour Custom Printing)'],
    gsm: 80,
    pages: 160,
    packaging: '1 Pc / Box, 40 Pcs / Master Carton',
    specifications: {
      'Code': '331140 (A5 Ruled)',
      'Pages / GSM': '160 Pages • 80 GSM Acid Free',
      'Customization': 'Full 4-Colour Dynamic Digital / Screen Printing Ready',
      'Catalogue Reference': 'Journal Catalogue 2026 Page 02'
    },
    catalogue: 'Journal Catalogue 2026',
    cataloguePage: 2,
    tags: ['FLUCT ROYAL', 'Custom Printing', '4-Colour', 'A5', 'Anupam']
  },
  {
    id: 'jrn-hue-a5',
    sku: 'Code 333014 (HUE A5)',
    name: 'HUE Flexible PU Journal with Mood Stickers & Bill Tracker',
    brand: 'Anupam',
    collection: 'HUE',
    category: 'journals',
    categoryName: 'Journals & Organizers',
    subcategory: 'contemporary-design',
    description: 'Fine matte finish flexible PVC cover journal with 192 pages of 80 GSM acid-free paper. Packed with square mood stickers (fill up your year in pixel), 16 extra dot-grid pages, monthly bill tracker, and expandable paper pocket.',
    features: [
      'Square mood stickers for tracking your year in pixel colors',
      '16 extra dot-grid pages for drawings, charts & diagrams',
      'Pre-printed monthly bill tracker for easy expense documenting',
      'Expandable paper document pocket at rear with matching elastic closure'
    ],
    image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=800&q=80',
    sizes: ['A5 (148 x 210 mm)'],
    colours: ['Mandarin Orange', 'Emerald Green', 'Royal Blue', 'Ruby Red', 'Midnight Black'],
    gsm: 80,
    pages: 192,
    packaging: '1 Pc / Shrink, 40 Pcs / Master Carton',
    specifications: {
      'Code': '333014 (A5)',
      'Pages / GSM': '192 Pages • 80 GSM Acid Free',
      'Special Inserts': 'Mood Stickers, 16 Dot-Grid Pages, Bill Tracker, Rear Pocket',
      'Catalogue Reference': 'Journal Catalogue 2026 Page 03'
    },
    catalogue: 'Journal Catalogue 2026',
    cataloguePage: 3,
    tags: ['HUE', 'Mood Tracker', 'Bill Tracker', 'Flexible Journal', 'Anupam']
  },
  {
    id: 'jrn-sway-a5',
    sku: 'Code 332994 / 333281',
    name: 'SWAY Leather Textured PU Journal with Designer Engraving',
    brand: 'Anupam',
    collection: 'SWAY',
    category: 'journals',
    categoryName: 'Journals & Organizers',
    subcategory: 'contemporary-design',
    description: 'Flexible leather-textured PU cover with designer vertical linear engraving and press elastic closure. Includes square mood stickers, 16 dot-grid pages, and monthly expense tracker.',
    features: [
      'Flexible leather textured PU with precision linear designer engraving',
      'Matching press elastic band closure',
      '192 Pages of 80 GSM acid-free paper with date mentioned',
      'Available in A5 and B5 formats'
    ],
    image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80',
    sizes: ['A5 (332994)', 'B5 (333281)'],
    colours: ['Teal Cyan', 'Saddle Brown', 'Olive Green', 'Jet Black', 'Crimson'],
    gsm: 80,
    pages: 192,
    packaging: '1 Pc / Shrink, 40 Pcs / Master Carton',
    specifications: {
      'Code': '332994 (A5) / 333281 (B5)',
      'Pages / GSM': '192 Pages • 80 GSM Acid Free',
      'Cover': 'Flexible Leather Textured PU with Designer Engraving',
      'Catalogue Reference': 'Journal Catalogue 2026 Page 03'
    },
    catalogue: 'Journal Catalogue 2026',
    cataloguePage: 3,
    tags: ['SWAY', 'Designer Engraving', 'Press Elastic', 'B5', 'Anupam']
  },
  {
    id: 'jrn-daily-notes',
    sku: 'Code 334912 (DAILY NOTES)',
    name: 'DAILY NOTES Hardcover Planner with Designer Foiling',
    brand: 'Anupam',
    collection: 'DAILY NOTES',
    category: 'journals',
    categoryName: 'Journals & Organizers',
    subcategory: 'planners-organizers',
    description: 'Fine matte PVC hard cover adorned with elegant designer foiling. Comprehensive 256 pages of 80 GSM paper with detailed personal info page, day-wise monthly planner, and weekly planner layout.',
    features: [
      '256 High-Density Pages on 80 GSM acid-free paper',
      'Detailed personal information and emergency contact page',
      'Day-wise monthly project planner and weekly schedule spreads',
      'Elegant metallic designer foiling on cover with matching elastic closure'
    ],
    image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=800&q=80',
    sizes: ['A5 (148 x 210 mm)'],
    colours: ['Burgundy Wine', 'Forest Emerald', 'Cobalt Blue', 'Obsidian Black'],
    gsm: 80,
    pages: 256,
    packaging: '1 Pc / Shrink, 30 Pcs / Master Carton',
    specifications: {
      'Code': '334912 (A5)',
      'Pages / GSM': '256 Pages • 80 GSM Acid Free',
      'Layout': 'Day-Wise Monthly Planner + Weekly Planner Grid',
      'Catalogue Reference': 'Journal Catalogue 2026 Page 04'
    },
    catalogue: 'Journal Catalogue 2026',
    cataloguePage: 4,
    tags: ['DAILY NOTES', '256 Pages', 'Planner', 'Designer Foiling', 'Anupam']
  },
  {
    id: 'jrn-slik',
    sku: 'Code 334998 (SLIK A5)',
    name: 'SLIK Origami Multi-Pocket Journal (100 GSM Ink-Pen Friendly)',
    brand: 'Anupam',
    collection: 'SLIK',
    category: 'journals',
    categoryName: 'Journals & Organizers',
    subcategory: 'flexible-softcover',
    description: 'Origami-inspired multi-pocket journal crafted from 3 unique PU textured materials (Canvas, Leather & Suede textured PU). 160 pages of 100 GSM fountain pen friendly paper with daily habit tracker and water intake log.',
    features: [
      'Origami-inspired geometric pockets for Mobile, Credit Cards, Passport & Notes',
      'Crafted from 3 distinct PU textures: Canvas, Leather & Suede',
      '160 Pages of 100 GSM Ink-Pen Friendly Paper (Zero feathering/bleed)',
      'Includes daily habit tracker for the year, water tracker, and hourly planner'
    ],
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80',
    sizes: ['A5 (148 x 210 mm)'],
    colours: ['Navy Blue / Tan Suede', 'Burgundy / Mustard Suede', 'Charcoal / Grey Suede'],
    gsm: 100,
    pages: 160,
    packaging: '1 Pc / Gift Box, 30 Pcs / Master Carton',
    specifications: {
      'Code': '334998 (A5)',
      'Pages / GSM': '160 Pages • 100 GSM Ink-Pen Friendly',
      'Pockets': 'Origami Front & Interior Storage Compartments',
      'Catalogue Reference': 'Journal Catalogue 2026 Page 09'
    },
    catalogue: 'Journal Catalogue 2026',
    cataloguePage: 9,
    tags: ['SLIK', '100 GSM', 'Origami Pockets', 'Ink Pen Friendly', 'Anupam'],
    isFeatured: true
  },
  {
    id: 'jrn-envy',
    sku: 'Code 335513 (ENVY A5)',
    name: 'ENVY Classic Envelope Luxury Journal (100 GSM Ink Friendly)',
    brand: 'Anupam',
    collection: 'ENVY',
    category: 'journals',
    categoryName: 'Journals & Organizers',
    subcategory: 'contemporary-design',
    description: 'Designed with a classic envelope flap styling with modern luxury sophistication. Crafted from a combination of 3 different PU materials (White Leather, Leather & Suede) with subtle magnetic closure. 192 pages of 100 GSM ink-friendly paper.',
    features: [
      'Classic envelope flap design with concealed magnetic snap closure',
      'Tri-material PU finish combining White Leather, Tan Leather & Velvet Suede',
      '192 Pages on 100 GSM heavy silky paper (fountain & calligraphy safe)',
      'Includes project/topic index page, bill & yearly tracker, and monthly planner'
    ],
    image: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&w=800&q=80',
    sizes: ['A5 (148 x 210 mm)'],
    colours: ['Black / White / Tan Suede', 'Navy / White / Tan Suede', 'Rust / White / Tan Suede'],
    gsm: 100,
    pages: 192,
    packaging: '1 Pc / Rigid Presentation Box, 25 Pcs / Master Carton',
    specifications: {
      'Code': '335513 (A5)',
      'Pages / GSM': '192 Pages • 100 GSM Ink Pen Friendly',
      'Closure': 'Concealed Magnetic Envelope Flap',
      'Catalogue Reference': 'Journal Catalogue 2026 Page 10'
    },
    catalogue: 'Journal Catalogue 2026',
    cataloguePage: 10,
    tags: ['ENVY', 'Envelope Design', '100 GSM', 'Luxury Journal', 'Anupam']
  },
  {
    id: 'jrn-blook',
    sku: 'Code 335674 (BLOOK Tree-Free)',
    name: 'BLOOK The First Ever Tree-Free Sustainable Book (80 GSM)',
    brand: 'Anupam',
    collection: 'BLOOK',
    category: 'journals',
    categoryName: 'Journals & Organizers',
    subcategory: 'eco-natural',
    description: 'Revolutionary 100% tree-free sustainable journal. Cover made from 150 GSM upcycled denim offcuts; end papers made from 100 GSM banana plant stumps & textile residue; inner pages made from 80 GSM cotton rag paper from textile waste. FSC certified & 100% biodegradable.',
    features: [
      'Cover: 150 GSM Denim Paper made from denim offcuts & pre-consumer waste',
      'End Papers: 100 GSM Cotton Banana Paper from banana plant stumps',
      'Inner Pages: 80 GSM Cotton Rag Paper (160 Pages Ink Pen Friendly)',
      '100% Upcycled, Tree-Free, Biodegradable & Sustainable'
    ],
    image: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=800&q=80',
    sizes: ['A5 (148 x 210 mm)'],
    colours: ['Denim Indigo Blue with Tree-of-Life Screen Print'],
    gsm: 80,
    pages: 160,
    packaging: '1 Pc / Recycled Sleeve, 40 Pcs / Master Carton',
    specifications: {
      'Code': '335674 (A5)',
      'Cover Paper': '150 GSM Upcycled Denim Offcuts',
      'End Papers': '100 GSM Banana Plant Fiber Paper',
      'Body Paper': '80 GSM Cotton Rag Textile Waste (160 Pages)',
      'Certification': 'FSC Certified • 100% Tree-Free',
      'Catalogue Reference': 'Journal Catalogue 2026 Page 12'
    },
    catalogue: 'Journal Catalogue 2026',
    cataloguePage: 12,
    tags: ['BLOOK', 'Tree-Free', 'Denim Paper', 'Banana Paper', 'Cotton Rag', 'Anupam'],
    isFeatured: true
  },
  {
    id: 'jrn-wfo-charging',
    sku: 'Code 335728 (WFO Fast Charging)',
    name: 'WFO Wireless Fast Charging Executive Organizer (15W + 22W)',
    brand: 'Anupam',
    collection: 'WFO & MFO Fast Charging',
    category: 'journals',
    categoryName: 'Journals & Organizers',
    subcategory: 'planners-organizers',
    description: 'State-of-the-art power organizer with integrated 15W wireless fast charging pad and 22W wired fast charging with multi-port compatibility (Type-A, Type-C, and Micro USB). Features premium lined PU cover with elastic cavity for mobile and 120 pages of 100 GSM ink-friendly paper.',
    features: [
      '15W Wireless Qi Fast Charging + 22W High-Speed Wired Charging',
      'Multi-Port Output Cables: Type-A, Type-C, and Micro USB',
      'Elastic grip cavity securely holds smartphones while fast charging on the go',
      '120 Pages of 100 GSM fountain pen friendly paper in ring binder format',
      'Includes deluxe magnetic presentation gift box'
    ],
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80',
    sizes: ['A5 Executive Size (148 x 210 mm)'],
    colours: ['Slate Grey with Navy Lined Texture', 'Executive Black', 'Tan Brown'],
    gsm: 100,
    pages: 120,
    packaging: '1 Pc / Luxury Power Box with Cable Accessories, 15 Pcs / Master Carton',
    specifications: {
      'Code': '335728 (A5)',
      'Wireless Output': '15 Watt Qi Fast Charging',
      'Wired Output': '22 Watt Fast Charging (Type-C / Type-A / Micro-USB)',
      'Paper': '120 Pages • 100 GSM Ink Pen Friendly',
      'Cover Material': 'Premium Lined PU with Dual-Tone Elastic Cavity',
      'Catalogue Reference': 'Journal Catalogue 2026 Page 14'
    },
    catalogue: 'Journal Catalogue 2026',
    cataloguePage: 14,
    tags: ['WFO', 'Fast Charging Organizer', '15W Wireless', 'Power Bank Journal', 'Anupam'],
    isFeatured: true
  },
  {
    id: 'jrn-mfo-charging',
    sku: 'Code 335711 (MFO Magnetic Charging)',
    name: 'MFO Magnetic Fast Charging Executive Organizer (15W + 22W)',
    brand: 'Anupam',
    collection: 'WFO & MFO Fast Charging',
    category: 'journals',
    categoryName: 'Journals & Organizers',
    subcategory: 'planners-organizers',
    description: 'Magnetic snap wireless fast charging organizer with 15W magnetic wireless dock and 22W wired multi-port charging. Features premium lined PU cover, digital LED battery percentage readout, and 120 pages of 100 GSM ink-friendly paper.',
    features: [
      'Magnetic wireless charging dock with digital battery percentage display',
      '15W wireless + 22W wired fast charging with built-in multi-cables',
      'Refillable 6-ring binder spine with 120 pages of 100 GSM ivory paper',
      'Interior card slots, passport sleeve, and pen holder'
    ],
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80',
    sizes: ['A5 Executive Size'],
    colours: ['Charcoal Grey / Tan Dual Tone'],
    gsm: 100,
    pages: 120,
    packaging: '1 Pc / Magnetic Luxury Box, 15 Pcs / Master Carton',
    specifications: {
      'Code': '335711 (A5)',
      'Charging': '15W Magnetic Wireless + 22W Wired',
      'Display': 'Digital LED Power Level Percentage Indicator',
      'Paper': '120 Pages • 100 GSM Ring Bound',
      'Catalogue Reference': 'Journal Catalogue 2026 Page 14'
    },
    catalogue: 'Journal Catalogue 2026',
    cataloguePage: 14,
    tags: ['MFO', 'Magnetic Charging', '15W Wireless', 'Power Bank Organizer', 'Anupam']
  },

  // =========================================================================
  // 3. HOBBY, ART & CRAFT (ANUPAM ART COLLECTION JANUARY 2026 - 24 PAGES)
  // =========================================================================
  {
    id: 'art-sketcho-wireo',
    sku: 'Code 326535 / 333380 (Sketch-O)',
    name: 'Sketch-O Artist Sketchbook (140 GSM Acid-Free Cartridge)',
    brand: 'Anupam',
    collection: 'Sketch-O & Sketch-E Series',
    category: 'art-craft',
    categoryName: 'Hobby, Art & Craft',
    subcategory: 'sketchbooks-wireo',
    description: 'Professional 140 GSM natural shade cartridge paper sketchbook with optimal coarse texture and medium surface. Available in Top Wire-O and Side Wire-O binding from A2 down to A6. 100% recyclable, biodegradable, and acid-free.',
    features: [
      '140 GSM Natural Shade Heavyweight Cartridge Paper',
      'Acid-Free, 100% Recyclable & Biodegradable',
      'Optimal Coarse Textured Medium Surface for Pencil, Charcoal, Crayon, Ink & Light Washes',
      'Heavy-duty backing board for outdoor sketching support',
      'Available in Top Wire-O and Side Wire-O binding'
    ],
    image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80',
    sizes: ['A2 (327075)', 'A3 (326535 / 333380)', 'A4 (312644 / 333366)', 'A5 (327068)', 'A6 (332246)'],
    colours: ['Classic Illustrated Artist Covers'],
    gsm: 140,
    sheets: 50,
    pages: 100,
    packaging: '5 Pcs / Shrink, 40 Pcs / Master Carton',
    specifications: {
      'Code': '326535 (A3 Top Wire-O 50sh) / 312644 (A4 Top Wire-O 50sh) / 333366 (A4 Side Wire-O)',
      'Paper Weight': '140 GSM Acid-Free Natural Shade',
      'Surface': 'Optimal Coarse Textured Medium Tooth',
      'Binding': 'Rust-Free Twin Wire-O (Top & Side options)',
      'Catalogue Reference': 'Art Catalogue 2026 Page 02'
    },
    catalogue: 'Art Catalogue 2026',
    cataloguePage: 2,
    tags: ['Sketch-O', '140 GSM', 'Sketchbook', 'Cartridge Paper', 'Anupam'],
    isFeatured: true
  },
  {
    id: 'art-pro-sketcher-butter',
    sku: 'Code 326238 / 326221 (Pro Sketcher)',
    name: 'Pro Sketcher Book with Protective Butter Sheet (140 GSM)',
    brand: 'Anupam',
    collection: 'Pro Sketcher',
    category: 'art-craft',
    categoryName: 'Hobby, Art & Craft',
    subcategory: 'hardbound-sketch',
    description: 'Artist sketchbook featuring 140 GSM cartridge paper with translucent protective butter paper interleaved between every page to protect graphite, charcoal, and pastel artworks from smudging.',
    features: [
      'Translucent protective butter paper sheet interleaved between every single page',
      'Prevents charcoal, graphite, pastel, and color pencil smearing',
      '140 GSM natural shade acid-free artist cartridge paper (64 Pages)',
      'Twin-wire spiral binding with rigid backing'
    ],
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80',
    sizes: ['A3 (326238)', 'A4 (326221)'],
    colours: ['Artist Fine Landscape Cover Art'],
    gsm: 140,
    pages: 64,
    packaging: '5 Pcs / Pack, 30 Pcs / Master Carton',
    specifications: {
      'Code': '326238 (A3) / 326221 (A4)',
      'Paper / GSM': '140 GSM Cartridge + Interleaved Butter Paper Sheets',
      'Pages': '64 Pages with Protective Sheets',
      'Catalogue Reference': 'Art Catalogue 2026 Page 03'
    },
    catalogue: 'Art Catalogue 2026',
    cataloguePage: 3,
    tags: ['Pro Sketcher', 'Butter Paper', 'Charcoal Sketching', '140 GSM', 'Anupam']
  },
  {
    id: 'art-ash-koehler',
    sku: 'Code 330709 / 330716 / 330723',
    name: 'Ash Black Toned Sketch Book (180 GSM Koehler Paper Germany)',
    brand: 'Anupam',
    collection: 'Toned Specialist Paper (Germany)',
    category: 'art-craft',
    categoryName: 'Hobby, Art & Craft',
    subcategory: 'toned-specialty-paper',
    description: 'Specialist black-toned artist sketchbook manufactured using genuine 180 GSM Koehler Paper imported from Germany. Deep mass-dyed acid-free black cartridge paper for high-contrast white gouache, metallic ink, pastel, and colored pencil art.',
    features: [
      'Genuine 180 GSM Koehler Black Paper imported from Germany',
      'Deep mass-dyed solid pitch black (no white core)',
      'Acid-free archival grade with heavy backboard support',
      'Ideal for metallic gel pens, white inks, pastel chalks, and light acrylic'
    ],
    image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80',
    sizes: ['A3 (330709 - 40 pgs)', 'A4 (330716 - 80 pgs)', 'A5 (330723 - 80 pgs)'],
    colours: ['Solid Carbon Black (Koehler Paper Group Germany)'],
    gsm: 180,
    pages: 80,
    packaging: '10 Pcs / Pack, 40 Pcs / Master Carton',
    specifications: {
      'Code': '330709 (A3) / 330716 (A4) / 330723 (A5)',
      'Paper Origin': 'Koehler Paper Group Germany',
      'Weight / GSM': '180 GSM Solid Mass-Dyed Black',
      'Catalogue Reference': 'Art Catalogue 2026 Page 06'
    },
    catalogue: 'Art Catalogue 2026',
    cataloguePage: 6,
    tags: ['Ash Sketch Book', 'Black Toned', 'Koehler Germany', '180 GSM', 'Anupam'],
    isFeatured: true
  },
  {
    id: 'art-slate-koehler',
    sku: 'Code 326504 / 326498 (Slate)',
    name: 'Slate Black Toned Sketch Book with Elastic Closure (180 GSM Koehler)',
    brand: 'Anupam',
    collection: 'Toned Specialist Paper (Germany)',
    category: 'art-craft',
    categoryName: 'Hobby, Art & Craft',
    subcategory: 'toned-specialty-paper',
    description: 'Black toned matte sketch book with 180 GSM Koehler Paper Germany, side wire-o binding, and matching black elastic closure band in landscape and square formats.',
    features: [
      '180 GSM Koehler Paper Group Germany acid-free black paper',
      'Matching elastic band closure keeping pages firmly enclosed',
      'Available in landscape (A3L, A4L, A5L) and Square (20x20cm) formats'
    ],
    image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80',
    sizes: ['A3L (326504)', 'A4L (326498)', 'Square 20x20cm (328249)', 'A5L (326528)'],
    colours: ['Slate Black Matte with Elastic'],
    gsm: 180,
    pages: 80,
    packaging: '10 Pcs / Pack, 40 Pcs / Master Carton',
    specifications: {
      'Code': '326504 (A3L) / 326498 (A4L) / 328249 (Square)',
      'Paper': '180 GSM Koehler Germany Black Cartridge Paper',
      'Closure': 'Elastic Band Closure Plain Matt',
      'Catalogue Reference': 'Art Catalogue 2026 Page 06'
    },
    catalogue: 'Art Catalogue 2026',
    cataloguePage: 6,
    tags: ['Slate Sketchbook', 'Black Paper', 'Koehler', 'Elastic Closure', 'Anupam']
  },
  {
    id: 'art-watercolour-300',
    sku: 'Code 328669 / 328645 (WC 300 GSM)',
    name: 'Water Colour Wire-O Book (300 GSM Cold Press Natural White)',
    brand: 'Anupam',
    collection: 'Fine Art Media & Watercolour',
    category: 'art-craft',
    categoryName: 'Hobby, Art & Craft',
    subcategory: 'watercolour-paper',
    description: 'Heavyweight 300 GSM natural white cold-press watercolour book with grained surface usable on both sides. Extra thick durable backboard and robust twin-wire wire-o binding. Achieves best water absorption and multi-layer glazing.',
    features: [
      '300 GSM Heavy Cold-Pressed Natural White Paper with Grained Texture',
      'Both sides usable with equal texture and sizing',
      'High water-absorbing capacity resisting buckling and pilling',
      'Extra thick & durable backing board for outdoor plein-air painting'
    ],
    image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=800&q=80',
    sizes: ['A3 (328669)', 'A4 (328645)', 'A5 (328652)'],
    colours: ['Natural White Cold-Pressed Surface'],
    gsm: 300,
    sheets: 12,
    packaging: '10 Pcs / Pack, 40 Pcs / Master Carton',
    specifications: {
      'Code': '328669 (A3) / 328645 (A4) / 328652 (A5)',
      'Weight / GSM': '300 GSM Heavy Cold Press',
      'Surface': 'Grained Surface Usable on Both Sides',
      'Binding': 'Robust Wire-O Bound with Extra Thick Back Board',
      'Catalogue Reference': 'Art Catalogue 2026 Page 11'
    },
    catalogue: 'Art Catalogue 2026',
    cataloguePage: 11,
    tags: ['Watercolour Book', '300 GSM', 'Cold Press', 'Fine Art', 'Anupam'],
    isFeatured: true
  },
  {
    id: 'art-cotton-wc-100',
    sku: 'Code 332413 / 329796 / 329802',
    name: '100% Cotton Rag Watercolour Paper Pack (250 GSM Cold/Hot/Rough)',
    brand: 'Anupam',
    collection: '100% Cotton Watercolour Series',
    category: 'art-craft',
    categoryName: 'Hobby, Art & Craft',
    subcategory: 'watercolour-paper',
    description: 'Museum-grade 100% Cotton rag watercolour paper sheets. Acid-free and pH neutral with both sides usable with differently coarse surfaces. Available in Cold Press, Hot Press, and Rough Grain.',
    features: [
      '100% Cotton Rag Acid-Free & pH Neutral Archival Paper',
      '250 GSM Heavy Surface available in Cold Press, Hot Press & Rough Texture',
      'Both sides usable with differently coarse textures for varied techniques',
      'Superior pigment glow, wet-in-wet blending, and scrubbing tolerance'
    ],
    image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=800&q=80',
    sizes: ['A1 (332413)', 'A3 (329796)', 'A4 (329802)', 'A5 (329819)'],
    colours: ['Natural Cotton White Archival'],
    gsm: 250,
    sheets: 10,
    packaging: '10 Sheets / Pack (50 sh in A1), 25 Packs / Master Carton',
    specifications: {
      'Code': '332413 (A1 50sh) / 329796 (A3 Cold) / 329802 (A4 Cold) / 329888 (A3 Hot) / 329857 (A3 Rough)',
      'Composition': '100% Cotton Rag Fibers',
      'Weight': '250 GSM Acid-Free & pH Neutral',
      'Surfaces': 'Cold Pressed / Hot Pressed / Rough Grain',
      'Catalogue Reference': 'Art Catalogue 2026 Page 17'
    },
    catalogue: 'Art Catalogue 2026',
    cataloguePage: 17,
    tags: ['100% Cotton', 'Watercolour Paper', '250 GSM', 'Cold Press', 'Rough', 'Anupam'],
    isFeatured: true
  },
  {
    id: 'art-acrylic-oil-packs',
    sku: 'Code 335780 / 332451 / 333076',
    name: 'Acrylic & Oil Painting Paper Packs (250 GSM to 350 GSM)',
    brand: 'Anupam',
    collection: 'Fine Art Media & Watercolour',
    category: 'art-craft',
    categoryName: 'Hobby, Art & Craft',
    subcategory: 'acrylic-oil-paper',
    description: 'Heavyweight barrier-treated painting papers engineered specifically for heavy wet acrylic and oil mediums. Available in 350 GSM special acrylic painting paper, 250 GSM linen emboss oil paper, and 350 GSM canvas textured paper.',
    features: [
      '350 GSM Acrylic Paper (pH neutral, acid-free, special primer coating)',
      '250 GSM Oil Painting Paper with Linen Emboss & elemental chlorine free',
      '350 GSM Canvas Textured Paper providing true canvas grain without bulky wooden frames',
      'Prevents oil/acrylic seepage and paper buckle under heavy palette knife work'
    ],
    image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=800&q=80',
    sizes: ['A1', 'A3', 'A4', 'A5'],
    colours: ['Titanium White Linen / Canvas Textured'],
    gsm: 350,
    sheets: 10,
    packaging: '10 Sheets / Pack, 30 Packs / Master Carton',
    specifications: {
      'Code': '335780 (Acrylic 350 GSM) / 332451 (Oil Linen 250 GSM) / 333076 (Oil Canvas 350 GSM)',
      'Texture': 'Linen Emboss & Canvas Textured Gesso Primed',
      'Catalogue Reference': 'Art Catalogue 2026 Page 15-16'
    },
    catalogue: 'Art Catalogue 2026',
    cataloguePage: 15,
    tags: ['Acrylic Paper', 'Oil Painting Paper', '350 GSM', 'Linen Emboss', 'Anupam']
  },
  {
    id: 'art-canvas-board-all',
    sku: 'Code 328706 to 327914 (Canvas Boards)',
    name: 'Anupam 100% Cotton Acrylic Gesso Primed Canvas Boards',
    brand: 'Anupam',
    collection: 'Fine Art Media & Watercolour',
    category: 'art-craft',
    categoryName: 'Hobby, Art & Craft',
    subcategory: 'acrylic-oil-paper',
    description: 'Rigid artist canvas boards triple primed with titanium acrylic gesso. Acid-free MDF core warp-resistant board wrapped with 100% cotton canvas. Available in all standard sizes from 3x3 inches to 18x24 inches.',
    features: [
      '100% Cotton Canvas triple-primed with acid-free acrylic gesso',
      'Rigid high-density warp-resistant MDF backing core',
      'Turned-in edges cleanly sealed on reverse',
      'Available across 14 standard artist sizes from miniature 3x3 in to 18x24 in'
    ],
    image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=800&q=80',
    sizes: ['3x3 in (328706)', '4x4 in (328096)', '6x8 in (328119)', '8x10 in (327860)', '10x12 in (327877)', '12x16 in (327884)', '18x24 in (327914)'],
    colours: ['Titanium White Gesso Primed'],
    packaging: 'Shrink Wrapped Packs, Master Cartons',
    specifications: {
      'Sizes': '3x3, 4x4, 4x6, 5x5, 6x6, 6x8, 8x8, 6x12, 8x10, 9x12, 9x18, 10x12, 12x12, 12x16, 16x20, 18x24 inches',
      'Core': 'Rigid Warp-Free Board with Acrylic Gesso Primer',
      'Catalogue Reference': 'Art Catalogue 2026 Page 20'
    },
    catalogue: 'Art Catalogue 2026',
    cataloguePage: 20,
    tags: ['Canvas Board', 'Gesso Primed', 'Cotton Canvas', 'Art Media', 'Anupam']
  },
  {
    id: 'art-vivid-vibgyor',
    sku: 'Code 327396 / 329246 (Vivid)',
    name: 'Vivid - The VIBGYOR Notebook (256 Pages 8 Vivid Colours)',
    brand: 'Anupam',
    collection: 'Fine Art Media & Watercolour',
    category: 'art-craft',
    categoryName: 'Hobby, Art & Craft',
    subcategory: 'toned-specialty-paper',
    description: '256-page multi-color notebook featuring 8 vivid colored paper sections (VIBGYOR palette). Housed inside a premium black textured cover in Plain and Dot-Grid formats.',
    features: [
      '256 Pages featuring 8 vibrant VIBGYOR colored page sections',
      'Premium black textured stiff cover with vibrant title embossing',
      'Available in A5 Plain and A5 Dot-Grid formats for creative sketching and notes'
    ],
    image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=800&q=80',
    sizes: ['A5 (148 x 210 mm)'],
    colours: ['8 VIBGYOR Rainbow Colored Leaves inside Black Textured Cover'],
    pages: 256,
    packaging: '1 Pc / Shrink, 30 Pcs / Master Carton',
    specifications: {
      'Code': '327396 (A5 Plain) / 329246 (A5 Dot-Grid)',
      'Pages': '256 Pages (8 Vivid Rainbow Colours)',
      'Catalogue Reference': 'Art Catalogue 2026 Page 21'
    },
    catalogue: 'Art Catalogue 2026',
    cataloguePage: 21,
    tags: ['Vivid', 'VIBGYOR', 'Rainbow Paper', 'Dot Grid', 'Creative Notebook', 'Anupam']
  },
  {
    id: 'art-paint-brushes-sets',
    sku: 'Sr. 31 / Sr. 32 (Brushes & Stands)',
    name: 'Anupam Synthetic Paint Brush Sets (Round & Flat) & Display Stands',
    brand: 'Anupam',
    collection: 'Fine Art Media & Watercolour',
    category: 'art-craft',
    categoryName: 'Hobby, Art & Craft',
    subcategory: 'toned-specialty-paper',
    description: 'High-resilience synthetic artist paint brushes with nickel-plated rust-proof golden ferrules and balanced gloss wooden handles. Available in Round (Sr. 31), Flat (Sr. 32), Mixed Sets (4 and 7 brushes), single brush sizes (000 to 12), and retail floor display stands.',
    features: [
      'Resilient & smooth synthetic bristles with great water-carrying capacity',
      'Shape retaining memory after every brush stroke',
      'Nickel-plated rust-proof golden colour ferrule with wooden handle',
      'Available in Set of 4, Set of 7, Mixed Sets, and 4-tier retail floor stands'
    ],
    image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80',
    sizes: ['Set of 4', 'Set of 7', 'Single Sizes 000 to 12', 'Floor Stand'],
    colours: ['Gloss Red Wooden Handle with Golden Ferrule'],
    packaging: 'Blister Packs & Retail Counter Displays',
    specifications: {
      'Sets': 'Sr. 31 Round (Code 334202/334219), Sr. 32 Flat (Code 334226/334233), Mixed (Code 334240/334257)',
      'Singles': 'Size 000 to Size 12 (Code 333939 to 334196)',
      'Catalogue Reference': 'Art Catalogue 2026 Page 22-24'
    },
    catalogue: 'Art Catalogue 2026',
    cataloguePage: 22,
    tags: ['Paint Brushes', 'Synthetic Brushes', 'Round Brushes', 'Flat Brushes', 'Anupam']
  },

  // =========================================================================
  // 4. COMMERCIAL OFFICE RECORDS & STATIONERY (ANUPAM APRIL 2026 - 16 PAGES)
  // =========================================================================
  {
    id: 'ofc-sq-pad-70',
    sku: 'Code 309156 (Squared Grid)',
    name: 'Anupam Squared Paper Pad (A4 70 GSM 5mm Ruled Pre-Punched)',
    brand: 'Anupam',
    collection: 'Office Essentials',
    category: 'office-products',
    categoryName: 'Office Products & Records',
    subcategory: 'notepads-refills',
    description: 'Precision 5mm squared grid paper pad with pre-punched binder holes and easy-to-tear micro-perforations. Both sides feature precision 5mm quadrille squared grid on 70 GSM white bond paper.',
    features: [
      '5mm Precision Ruled Squared Grid on both sides',
      'Pre-punched holes for immediate insertion into 2-D and 4-D ring binders',
      'Easy-to-tear micro-perforated top edge',
      '70 GSM bright white bond paper (50 Sheets)'
    ],
    image: 'https://images.unsplash.com/photo-1583521214690-73421a1829a9?auto=format&fit=crop&w=800&q=80',
    sizes: ['A4 (210 x 297 mm)'],
    colours: ['White Paper with Precision 5mm Blue Grid'],
    gsm: 70,
    sheets: 50,
    packaging: '10 Pads / Pack, 60 Pads / Master Carton',
    specifications: {
      'Code': '309156 (A4 50 Sheets)',
      'Ruling': '5 mm Precision Squared Grid (Both Sides)',
      'Punching': 'Pre-Punched Standard Binder Holes',
      'Paper': '70 GSM Premium White Bond',
      'Catalogue Reference': 'Office Products 2026 Page 02'
    },
    catalogue: 'Office Products 2026',
    cataloguePage: 2,
    tags: ['Squared Paper Pad', 'Grid Pad', 'Pre-Punched', '70 GSM', 'Anupam'],
    isFeatured: true
  },
  {
    id: 'ofc-refill-notepad-a4',
    sku: 'Code 316710 (Refill Notepad)',
    name: 'Anupam Refill Notepad (A4 160 Pages 8mm Ruled 33 Lines)',
    brand: 'Anupam',
    collection: 'Office Essentials',
    category: 'office-products',
    categoryName: 'Office Products & Records',
    subcategory: 'notepads-refills',
    description: 'Standard 160-page executive refill writing pad with 8mm ruling and 33 lines per page. Pre-punched for ring binders with clean easy-to-tear micro-perforations.',
    features: [
      '8mm Ruled with 33 lines per page and header date line',
      'Pre-punched holes for seamless binder archiving',
      '160 Pages with micro-perforated tear-off edge',
      'Stiff backboard support for handheld note-taking'
    ],
    image: 'https://images.unsplash.com/photo-1583521214690-73421a1829a9?auto=format&fit=crop&w=800&q=80',
    sizes: ['A4 (210 x 297 mm)'],
    colours: ['Vibrant Modern Cover Graphics'],
    pages: 160,
    packaging: '10 Pads / Pack, 60 Pads / Master Carton',
    specifications: {
      'Code': '316710 (A4 160 Pages)',
      'Ruling': '8mm Ruled • 33 Lines',
      'Punching': 'Pre-Punched Universal Filing Margin',
      'Catalogue Reference': 'Office Products 2026 Page 02'
    },
    catalogue: 'Office Products 2026',
    cataloguePage: 2,
    tags: ['Refill Notepad', '160 Pages', 'Pre Punched', 'A4', 'Anupam']
  },
  {
    id: 'ofc-victor-account',
    sku: 'Code 335520 to 335575 (Victor)',
    name: 'Victor Account Book & Ledger Registers (80 GSM Ledger Paper)',
    brand: 'Victor',
    collection: 'Commercial Legal & NCR Series',
    category: 'office-products',
    categoryName: 'Office Products & Records',
    subcategory: 'account-registers',
    description: 'Traditional long-size commercial accounting ledger (34 cm x 21 cm) crafted with 80 GSM heavy ledger paper. Available from 1 Quire (72 pages) up to 6 Quires (428 pages) with hardbound textured covers.',
    features: [
      '80 GSM Heavy Archival Ledger Paper (Resists ink bleed & ghosting)',
      'Long-size format (34 x 21 cm) providing ample writing space for financial entries',
      'Section-sewn hardbound cloth-reinforced binding',
      'Available in 1Q (72 pgs), 2Q (144 pgs), 3Q (216 pgs), 4Q (288 pgs), 5Q (356 pgs), and 6Q (428 pgs)'
    ],
    image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80',
    sizes: ['Size 34 x 21 cm (1Q to 6Q)'],
    colours: ['Classic Green / Maroon / Orange Textured Hardbound Covers'],
    gsm: 80,
    pages: 428,
    packaging: '5 Books / Pack, 20 Books / Master Carton',
    specifications: {
      'Code': '335520 (1Q/72), 335537 (2Q/144), 335544 (3Q/216), 335551 (4Q/288), 335568 (5Q/356), 335575 (6Q/428)',
      'Dimensions': '34 cm x 21 cm',
      'Paper': '80 GSM Heavy Ledger Paper',
      'Catalogue Reference': 'Office Products 2026 Page 06'
    },
    catalogue: 'Office Products 2026',
    cataloguePage: 6,
    tags: ['Victor Account Book', 'Ledger', '80 GSM', 'Hardbound', 'Accounting', 'Victor'],
    isFeatured: true
  },
  {
    id: 'ofc-duplicate-triplicate',
    sku: 'Code 308661 / 309200 (NCR Books)',
    name: 'Anupam Carbonless Duplicate & Triplicate Books (100 Sets)',
    brand: 'Anupam',
    collection: 'Commercial Legal & NCR Series',
    category: 'office-products',
    categoryName: 'Office Products & Records',
    subcategory: 'commercial-books',
    description: 'Durable binding 100-set duplicate and triplicate record books with robust back board. Available across size 0, 00, 1, 2, and 4 for commercial order recording, receipts, and invoices.',
    features: [
      '100 Sets per book with crisp carbonless copy transfer',
      'Robust rigid back board for field and counter writing support',
      'Consecutive numbering and perforated top sheets',
      'Available in Duplicate (1+1) and Triplicate (1+2) formats'
    ],
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=80',
    sizes: ['Size 0', 'Size 00', 'Size 1', 'Size 2', 'Size 4'],
    colours: ['Red Hardcover with Machine Numbering'],
    packaging: '10 Books / Pack, 60 Books / Master Carton',
    specifications: {
      'Duplicate Codes': '308661 (Size 0), 308678 (00), 308685 (1), 308692 (2), 308708 (4)',
      'Triplicate Codes': '309200 (Size 0), 309217 (00), 309224 (1), 309231 (2), 309248 (4)',
      'Sets': '100 Sets per book',
      'Catalogue Reference': 'Office Products 2026 Page 04'
    },
    catalogue: 'Office Products 2026',
    cataloguePage: 4,
    tags: ['Duplicate Book', 'Triplicate Book', 'Commercial Records', '100 Sets', 'Anupam']
  },
  {
    id: 'ofc-rangeela-notebook',
    sku: 'Code 312095 to 312125 (Rangeela)',
    name: 'Rangeela Hard Bound Notebook (F/S Size 21x34cm)',
    brand: 'Rangeela',
    collection: 'Rangeela Vibrant Series',
    category: 'office-products',
    categoryName: 'Office Products & Records',
    subcategory: 'subject-college-books',
    description: 'High-brightness premium white paper notebook with rigid hard-bound vibrant graphic cover in Foolscap size (21 x 34 cm). Available in 1Q (72 pgs), 2Q (144 pgs), 3Q (212 pgs), and 4Q (280 pgs).',
    features: [
      'Premium high-brightness white paper with crisp blue ruling',
      'Hard-bound durable cover with water-resistant gloss finish',
      'Foolscap size (21 x 34 cm) ideal for legal, college, and office records'
    ],
    image: 'https://images.unsplash.com/photo-1583521214690-73421a1829a9?auto=format&fit=crop&w=800&q=80',
    sizes: ['F/S Size: 21 x 34 cm (1Q to 4Q)'],
    colours: ['Rangeela Vibrant Geometric Artwork Covers'],
    pages: 280,
    packaging: '10 Books / Pack, 40 Books / Master Carton',
    specifications: {
      'Code': '312095 (1Q/72), 312101 (2Q/144), 312118 (3Q/212), 312125 (4Q/280)',
      'Dimensions': '21 x 34 cm (Foolscap)',
      'Paper': 'Premium White High-Opacity Paper',
      'Catalogue Reference': 'Office Products 2026 Page 05'
    },
    catalogue: 'Office Products 2026',
    cataloguePage: 5,
    tags: ['Rangeela', 'Hard Bound Notebook', 'Foolscap', 'Office Notebook', 'Rangeela']
  },
  {
    id: 'ofc-uth-6sub',
    sku: 'Code 316666 (UTH 6 Subject)',
    name: 'UTH 6 Subject Notebook (22x27cm 300 Pages with Color Separators)',
    brand: 'Anupam',
    collection: 'Office Essentials',
    category: 'office-products',
    categoryName: 'Office Products & Records',
    subcategory: 'subject-college-books',
    description: '300-page multi-subject notebook with 6 distinct color separator dividers and vibrant designer pop-culture titles. Available in Ruled and Plain format.',
    features: [
      '300 Pages with 6 distinct colored subject separators',
      'Vibrant designer youth pop-art covers with high-gloss finish',
      'Smooth white writing paper with margin ruling',
      'Sturdy wire-o spiral binding'
    ],
    image: 'https://images.unsplash.com/photo-1583521214690-73421a1829a9?auto=format&fit=crop&w=800&q=80',
    sizes: ['Size 22 x 27 cm'],
    colours: ['UTH Vibrant Pop-Art Covers (Assorted 6 Designs)'],
    pages: 300,
    packaging: '5 Pcs / Shrink, 30 Pcs / Master Carton',
    specifications: {
      'Code': '316666 (300 Pages)',
      'Dimensions': '22 x 27 cm',
      'Dividers': '6 Subject Colour Separators',
      'Catalogue Reference': 'Office Products 2026 Page 06'
    },
    catalogue: 'Office Products 2026',
    cataloguePage: 6,
    tags: ['UTH', '6 Subject', '300 Pages', 'Colour Separator', 'Spiral', 'Anupam']
  },
  {
    id: 'ofc-duo-exam-board',
    sku: 'Code 331751 (DUO Board)',
    name: 'DUO Exam Board with Dual Functionality (Sunmica MDF 6mm)',
    brand: 'Anupam',
    collection: 'Office Essentials',
    category: 'office-products',
    categoryName: 'Office Products & Records',
    subcategory: 'filing-clipboards',
    description: 'Dual-functionality exam writing board made from 6mm high-density super compressed MDF board with commercial grade Sunmica on both sides. Front side functions as rigid exam pad with premium clip; back side features dry-erase white board.',
    features: [
      'Dual Functionality: Front Side Exam Board + Back Side Dry-Erase White Board',
      'High-Density Super Compressed MDF Board (6mm Thickness)',
      'Commercial Grade Sunmica Laminated on both sides',
      'Premium nickel-plated tension clip with rubber corner grips'
    ],
    image: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=800&q=80',
    sizes: ['Size 24 x 36 cm (6mm Thickness)'],
    colours: ['Natural Beech Sunmica Front / Whiteboard Back'],
    packaging: '10 Boards / Box, 40 Boards / Master Carton',
    specifications: {
      'Code': '331751 (DUO Exam Board)',
      'Thickness': '6mm High-Density Compressed MDF',
      'Surface': 'Dual-Sided Sunmica + Whiteboard Reverse',
      'Dimensions': '24 x 36 cm',
      'Catalogue Reference': 'Office Products 2026 Page 09'
    },
    catalogue: 'Office Products 2026',
    cataloguePage: 9,
    tags: ['DUO Exam Board', 'Sunmica MDF', 'Whiteboard', '6mm Board', 'Anupam'],
    isFeatured: true
  },
  {
    id: 'ofc-crystal-exam-board',
    sku: 'Code 332055 (Crystal Board)',
    name: 'Crystal Unbreakable Translucent Clear Exam Board (5mm)',
    brand: 'Anupam',
    collection: 'Office Essentials',
    category: 'office-products',
    categoryName: 'Office Products & Records',
    subcategory: 'filing-clipboards',
    description: 'Unbreakable 5mm thick translucent clear exam clipboard with heavy-duty clip and smooth rounded corners. Designed for durability in school, university, and field inspection use.',
    features: [
      'Unbreakable 5mm thick heavy translucent polymer material',
      'Heavy-duty spring tension clip holding up to 50 sheets firmly',
      'Scratch-resistant polished surface with attractive color tinting'
    ],
    image: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=800&q=80',
    sizes: ['Size 24 x 36 cm (5mm Thickness)'],
    colours: ['Translucent Clear / Tinted Blue'],
    packaging: '10 Boards / Pack, 50 Boards / Master Carton',
    specifications: {
      'Code': '332055 (Crystal Exam Pad)',
      'Thickness': '5mm Unbreakable Polymer',
      'Dimensions': '24 x 36 cm',
      'Catalogue Reference': 'Office Products 2026 Page 09'
    },
    catalogue: 'Office Products 2026',
    cataloguePage: 9,
    tags: ['Crystal Exam Board', 'Unbreakable', '5mm Pad', 'Clipboard', 'Anupam']
  },
  {
    id: 'ofc-snapy-sylent-pens',
    sku: 'Code 335476 / 335438 (Roller Gel)',
    name: 'Snapy & Sylent Refillable Roller Gel Pens (0.5mm / 0.7mm)',
    brand: 'Anupam',
    collection: 'Office Essentials',
    category: 'office-products',
    categoryName: 'Office Products & Records',
    subcategory: 'desk-accessories',
    description: 'High-precision refillable roller gel pens with waterproof smooth quick-dry dark ink. Sylent series features an innovative silent click mechanism and comfortable ergonomic grip.',
    features: [
      'Waterproof smooth quick-dry dark ink (Blue and Black)',
      'Sylent series: Innovative Silent Click Mechanism (no noisy clicks)',
      'Precision needle tip available in 0.5mm and 0.7mm',
      'Comfortable anti-slip grip with refillable ink reservoirs (Code 335902)'
    ],
    image: 'https://images.unsplash.com/photo-1583521214690-73421a1829a9?auto=format&fit=crop&w=800&q=80',
    sizes: ['0.5mm Precision Tip', '0.7mm Medium Tip'],
    colours: ['Deep Blue Ink', 'Jet Black Ink'],
    packaging: '1 N Blister Pack / 10 Pcs Box, Master Cartons',
    specifications: {
      'Snapy Codes': '335476 (0.5mm Blue), 335483 (0.5mm Black), 335490 (0.7mm Blue), 335506 (0.7mm Black)',
      'Sylent Codes': '335438 (0.5mm Blue), 335445 (0.5mm Black), 335452 (0.7mm Blue), 335469 (0.7mm Black)',
      'Refill Code': '335902 (0.5mm Blue Refill) / 335896 (0.5mm Black Refill)',
      'Catalogue Reference': 'Office Products 2026 Page 16'
    },
    catalogue: 'Office Products 2026',
    cataloguePage: 16,
    tags: ['Snapy', 'Sylent', 'Roller Gel Pen', 'Silent Click', '0.5mm', 'Anupam'],
    isFeatured: true
  }
];
