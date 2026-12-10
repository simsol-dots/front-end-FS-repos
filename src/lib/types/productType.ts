export type Product = {
  id: number | string;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
};

export type CartInfer = Product;

export default CartInfer;
