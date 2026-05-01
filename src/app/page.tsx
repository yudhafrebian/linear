import CategorySection from "@/components/view/Category";
import CoreSection from "@/components/view/Core";
import HeroSection from "@/components/view/Hero";
import NewArrivalSection from "@/components/view/NewArrival";
import SubscribeSection from "@/components/view/Subscribe";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <CategorySection />
      <NewArrivalSection />
      <CoreSection />
      <SubscribeSection />
    </main>
  );
}
