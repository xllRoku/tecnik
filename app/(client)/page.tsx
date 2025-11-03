import Container from "@/components/Container";
import HomeBanner from "@/components/HomeBanner";
import HomeCategories from "@/components/HomeCategories";
import LatestBlog from "@/components/LatestBlog";
import ProductGrid from "@/components/ProductGrid";
import ShopByBrands from "@/components/ShopByBrands";
import { getCategories } from "@/sanity/queries";
import https from "https";
import axios from "axios";

import React from "react";

let config = {
  method: "get",
  maxBodyLength: Infinity,
  url: "https://sekai.local/wp-json/wc/v3/products",
  headers: {
    Authorization:
      "Basic Y2tfNDNjMDkyZjhhMGYzMTVkZGMxYmNhZGY2Y2Y1YjI5MzZhZjMzY2IwYzpjc18zNDVlYzBhZTA5ODg5NmUwM2JhN2UxYWUxYjViM2FkZDYwOTNiYmVh",
  },
  httpsAgent: new https.Agent({
    rejectUnauthorized: false,
  }),
};

export async function getProducts() {
  return axios
    .request(config)
    .then((response: any) => {
      return response.data;
    })
    .catch((error: any) => {
      console.log(error);
      return [];
    });
}

const Home = async () => {
  const categories = await getCategories();
  const products = await getProducts();

  return (
    <Container className="bg-shop-light-pink">
      <HomeBanner />
      <ProductGrid products={products} />
      <HomeCategories categories={categories} />
      <ShopByBrands />
      <LatestBlog />
    </Container>
  );
};

export default Home;
