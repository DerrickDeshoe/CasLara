"use client";

import { useCart } from "./cartContext";

type CartItem = Parameters<
  ReturnType<typeof useCart>["addToCart"]
>[0];

interface AddToCartProps {
  id: CartItem["id"];
  image: CartItem["image"];
  h1: string;
  price: string | number;
  quantity?: number;
  color: CartItem["color"];
  size: CartItem["size"];
}

const AddToCart = ({
  id,
  image,
  h1,
  price,
  quantity = 1,
  color,
  size,
}: AddToCartProps) => {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart({
      id,
      image,
      title: h1,
      price: Number(price),
      quantity,
      color,
      size,
    });
  };

  return (
    <div>
      <button
        onClick={handleAddToCart}
        className="bg-black text-white"
      >
        Add to Cart
      </button>
    </div>
  );
};

export default AddToCart;