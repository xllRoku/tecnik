import Shop from "@/components/Shop";
import { getAllBrands, getCategories } from "@/sanity/queries";
import React from "react";
import { getProducts } from "../page";

const ShopPage = async () => {
  const categories = await getCategories();
  const brands = await getAllBrands();

  const products = await getProducts();

  return (
    <div className="bg-white">
      <Shop categories={categories} brands={brands} products={products} />
    </div>
  );
};

export default ShopPage;
