import Header from "@/components/Header";
import NewHero from "@/components/NewHero";
import KeyFeatures from "@/components/KeyFeatures";
import FranchiseSuccess from "@/components/FranchiseSuccess";
import BrandStrength from "@/components/BrandStrength";
import Menu from "@/components/Menu";
import CookingProcess from "@/components/CookingProcess";
import Gallery from "@/components/Gallery";
import FranchiseProcess from "@/components/FranchiseProcess";
import NewFranchise from "@/components/NewFranchise";
import NewLocation from "@/components/NewLocation";
import NewFooter from "@/components/NewFooter";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <NewHero />
        <KeyFeatures />
        <FranchiseSuccess />
        <BrandStrength />
        <Menu />
        <CookingProcess />
        <Gallery />
        <FranchiseProcess />
        <NewFranchise />
        <NewLocation />
      </main>
      <NewFooter />
    </>
  );
}
