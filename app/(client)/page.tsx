import Container from "@/components/Container";
import HomeBanner from "@/components/HomeBanner";
import HomeCategories from "@/components/HomeCategories";
import LatestBlog from "@/components/LatestBlog";
import ProductGrid from "@/components/ProductGrid";
import ShopByBrands from "@/components/ShopByBrands";
import { getProducts } from "@/services";

const Home = async () => {
  const categories: any[] = [];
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
