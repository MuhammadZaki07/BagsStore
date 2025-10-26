import Navbar from "@/components/nav/Navbar";
import Banner from "@/components/sections/Banner";
import Brand from "@/components/sections/Brand";
import CollectionList from "@/components/sections/CollectionList";
import ProductList from "@/components/sections/ProductList";
import RunningTextSection from "@/components/sections/RunningTextSection";
import SupportSection from "@/components/sections/SupportSection";
import Footer from "@/components/ui/Footer";

function LandingPage() {
  return (
    <>
      <Navbar />
      <Banner />
      <Brand />
      <ProductList />
      <SupportSection />
      <RunningTextSection />
      <CollectionList />
      <Footer />
    </>
  );
}

export default LandingPage;
