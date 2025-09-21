import Hero from "../components/Hero";
import { useProducts } from "../context/ProductContext";
import { isNewProduct } from "../utils/dateUtils";
import ProductGrid from "../components/ProductGrid";
import Spots from "../components/Spots";

const Home = () => {
  const { products } = useProducts();

    const now = new Date();
  const visibleProducts = products.filter(
    (p) => new Date(p.publish_date) <= now
  );

  const sortedProducts = [...visibleProducts].sort(
    (a, b) => new Date(b.publish_date) - new Date(a.publish_date)
  );

  const displayedProducts = sortedProducts.slice(0, 8).map(p => ({
    ...p,
    isNew: isNewProduct(p.publish_date)
  }));

    const spotsData = [
    { image: "/assets/spot1.jpg", text: "Reservdelar", link: "/news" },
    { image: "/assets/spot2.jpg", text: "Motorer", link: "/categories/popular" },
    { image: "/assets/spot3.jpg", text: "Expert hjälp", link: "/offers" },
  ];

  const heroData = {
    title: "Välkommen till Bilhandeln",
    subtitle: "Upptäck nya favoriter och klassiker i vårt stora sortiment",
    image: "/assets/hero.jpg",
    ctaText: "Se nyheter",
    ctaLink: "/news"
  };

  return (
    <>
      <Hero
        title={heroData.title}
        subtitle={heroData.subtitle}
        image={heroData.image}
        ctaText={heroData.ctaText}
        ctaLink={heroData.ctaLink}
      />
      <Spots spots={spotsData} />
      <ProductGrid products={displayedProducts} />
    </>
  );
};

export default Home;
