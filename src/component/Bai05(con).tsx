import React from "react";

type Product = {
  id: number;
  name: string;
  price: number;
  quantity: number;
};

type Props = {
  product: Product;
};

const Bai05Con: React.FC<Props> = ({ product }) => {
  return (
    <div>
      <h1>Dữ liệu trong component con</h1>
      <div>Id: {product.id}</div>
      <div>Product name: {product.name}</div>
      <div>Price: {product.price.toLocaleString()} đ</div>
      <div>Quantity: {product.quantity}</div>
    </div>
  );
};

export default Bai05Con;