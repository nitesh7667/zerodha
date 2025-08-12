import Hero from "./hero";
import LeftImage from "./leftImage";
import RightImage from "./rightImage";
import UniverseOfProduct from "./universe";

function ProductPage() {
  return (
    <>
      <Hero />
      <LeftImage
        imgUrl="products-kite.png"
        Heading="Kite"
        Paragraph=" Our ultra-fast flagship trading platform with streaming market data,
                   advanced charts, an elegant UI, and more.
                   Enjoy the Kite experience seamlessly on your Android and iOS devices."
        tryDemo="https://kite-demo.zerodha.com/dashboard"
        learnMore="https://zerodha.com/products/kite"
        googlePlay="google-play-badge.svg"
        macOS=" appstore-badge.svg"
        imgLink="https://kite.zerodha.com/"
      />
      <RightImage
        imgURL="products-console.png"
        heading="Console"
        paragraph="The central dashboard for your Zerodha account.
         Gain insights into your trades and investments with in-depth
          reports and visualisations."
        learnMore="https://zerodha.com/products/console"
        imgLink="https://console.zerodha.com/"
      />
      <LeftImage
        imgUrl="products-coin.png"
        Heading="Coin"
        Paragraph="Buy direct mutual funds online, commission-free, delivered directly to your Demat account. Enjoy the investment experience on your Android and iOS devices."
        tryDemo="https://coin.zerodha.com/"
        learnMore="https://coin.zerodha.com/"
        googlePlay="google-play-badge.svg"
        macOS=" appstore-badge.svg"
        imgLink="https://coin.zerodha.com/"
      />

      <RightImage
        imgURL="landing.svg"
        heading="Kite Connect API"
        paragraph="Build powerful trading platforms and experiences with our super simple HTTP/JSON APIs. If you are a startup, build your investment app and showcase it to our clientbase."
        learnMore="https://zerodha.com/products/api/"
        imgLink="https://zerodha.com/products/api/"
      />

      <LeftImage
        imgUrl="varsity-products.png"
        Heading="varsity"
        Paragraph=" An easy to grasp, collection of stock market lessons with in-depth coverage and illustrations. Content is broken down into bite-size cards to help you learn on the go.."
        googlePlay="google-play-badge.svg"
        macOS=" appstore-badge.svg"
        imgLink="https://play.google.com/store/apps/details?id=com.zerodha.varsity"
      />

      <UniverseOfProduct />
    </>
  );
}

export default ProductPage;
