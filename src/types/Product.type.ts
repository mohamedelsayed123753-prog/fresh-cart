export interface productTypes {
  id: string;
  title: string;
  price: number;
  imageCover: string;
  description: string;
  image: string[];
  ratingsAverage: number;
  priceAfterDiscount?: number;

  category: CategoryTypes;
  brand: BrandTypes;
}
 export interface CategoryTypes {
  _id: string;
  name: string;
  slug: string;
  image: string;
}

 export interface BrandTypes {
  _id: string;
  name: string;
  slug: string;
  image: string;
}