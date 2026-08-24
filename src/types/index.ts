export type ProductCategoryType = 
  | 'business-stationery' 
  | 'journals' 
  | 'art-craft' 
  | 'office-products';

export interface Product {
  id: string;
  sku: string;
  name: string;
  brand: string;
  collection?: string;
  category: ProductCategoryType;
  categoryName: string;
  subcategory: string;
  description: string;
  features: string[];
  image: string;
  additionalImages?: string[];
  sizes: string[];
  colours: string[];
  gsm?: number | string;
  pages?: number | string;
  sheets?: number | string;
  ringType?: string;
  binding?: string;
  mrp?: string | number;
  packaging?: string;
  specifications: Record<string, string>;
  catalogue: 'Worldone Catalogue' | 'Journal Catalogue 2026' | 'Art Catalogue 2026' | 'Office Products 2026';
  cataloguePage?: number;
  tags: string[];
  isFeatured?: boolean;
  isNew?: boolean;
}

export interface Category {
  id: ProductCategoryType;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  catalogueSource: string;
  subcategories: {
    id: string;
    name: string;
    description: string;
  }[];
  iconName: string;
  image: string;
  accentColor: string;
}

export interface Collection {
  id: string;
  name: string;
  category: ProductCategoryType;
  brand: string;
  catalogue: string;
  tagline: string;
  description: string;
  image: string;
  highlights: string[];
  badge?: string;
  specsSummary?: string;
}

export interface CatalogueDoc {
  id: string;
  title: string;
  code: string;
  year: string;
  category: ProductCategoryType;
  sourceFilename: string;
  pageCount: number;
  description: string;
  coverImage: string;
  fileSize: string;
  pdfUrl?: string;
  samplePages?: string[];
  toc: {
    section: string;
    pageRange: string;
    description: string;
  }[];
}

export interface EnquiryItem {
  product: Product;
  quantity: number;
  selectedSize?: string;
  selectedColour?: string;
  notes?: string;
}

export interface EnquirySubmission {
  id: string;
  fullName: string;
  companyName: string;
  businessType: 'Wholesaler / Stockist' | 'Retailer / Store' | 'Corporate Procurement' | 'Educational / Art Institute' | 'Exporter' | 'Government / PSU' | 'Other';
  gstNumber?: string;
  email: string;
  phone: string;
  city: string;
  state?: string;
  deliveryTimeline: string;
  message: string;
  items: EnquiryItem[];
  submittedAt: string;
}

export type ViewRoute = 
  | 'home'
  | 'products'
  | 'product-detail'
  | 'brands'
  | 'catalogues'
  | 'catalogue-viewer'
  | 'solutions'
  | 'about'
  | 'enquiry'
  | 'contact';

export interface FilterState {
  searchQuery: string;
  category?: string;
  subcategory?: string;
  collection?: string;
  catalogue?: string;
  size?: string;
  gsm?: string;
  ringType?: string;
  sortBy: 'featured' | 'name-asc' | 'name-desc' | 'sku' | 'gsm-high' | 'gsm-low';
}
