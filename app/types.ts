export type Comment = {
  id: string;         
  productId: string;
  description: string;
  date: string;       
};

export type Product = {
  id: string;
  imageUrl: string;
  name: string;
  count: number;
  size: { width: number; height: number };
  weight: string;     
  comments: Comment[];
};
