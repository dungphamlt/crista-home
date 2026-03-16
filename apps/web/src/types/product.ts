export interface Product {
  _id: string;
  name: string;
  slug: string;
  price: number;
  compareAtPrice?: number;
  images?: string[];
  isFeatured?: boolean;
  isNew?: boolean;
}
