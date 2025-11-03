import Shop from "@/components/Shop";
import { getProducts } from "@/services";
import React from "react";

const ShopPage = async () => {
  // const categories = await getCategories();
  // const brands = await getAllBrands();

  const products = await getProducts();

  const categories: any[] = [];
  const brands: any[] = [];

  return (
    <div className="bg-white">
      <Shop categories={categories} brands={brands} products={products} />
    </div>
  );
};

export default ShopPage;
