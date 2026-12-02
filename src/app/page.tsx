import Banner from "../components/Banner";
import HowItWorks from "../components/ChooseAnyOne";
import ExtraSection from "../components/ExtraSection";
import Footer from "../components/Footer";
import PizzaSection from "../components/PizzaSection";
import Newsletter from "../components/Subscribe";


export default function Home() {
  return (
    <div className="bg-red-50">
      <Banner></Banner>
      <PizzaSection></PizzaSection>
      <ExtraSection></ExtraSection>
      <HowItWorks></HowItWorks>
      <Newsletter></Newsletter>
      <Footer></Footer>
    </div>
  );
}
