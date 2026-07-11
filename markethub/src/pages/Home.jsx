import Hero from "../components/Hero";
import Categories from "../components/Categories";
import LatestProducts from "../components/LatestProducts";
import { Helmet } from "react-helmet-async";

function Home() {
  return (
    <>
      <Helmet>
        <title>MarketHub | Buy & Sell Digital Products</title>

        <meta
          name="description"
          content="MarketHub is the best marketplace to buy and sell digital products including templates, UI Kits, eBooks, graphics, logos and more."
        />

        <meta
          name="keywords"
          content="MarketHub, Digital Products, UI Kits, Templates, Graphics, Logos, Mockups, eBooks"
        />

        <meta property="og:title" content="MarketHub" />

        <meta
          property="og:description"
          content="Buy and sell premium digital products."
        />

        <meta property="og:type" content="website" />
      </Helmet>

      <Hero />

      <Categories />

      <LatestProducts />
    </>
  );
}

export default Home;