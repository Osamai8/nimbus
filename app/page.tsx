import { Header } from "./_navigation/Header";
import { Approach } from "@/features/home/components/Approach";
import { ArrivalHero } from "@/features/home/components/ArrivalHero";
import { ChambersSection } from "@/features/home/components/ChambersSection";
import { GroundsSection } from "@/features/home/components/GroundsSection";
import { GatherSection } from "@/features/home/components/GatherSection";
import { ReserveSection } from "@/features/home/components/ReserveSection";
import { ContactSection } from "@/features/home/components/ContactSection";

export default function Page() {
  // const scrollReserve = () => {
  //   document.getElementById("reserve")?.scrollIntoView({ behavior: "smooth" });
  // };

  return (
    <div className="nimbus-site">
      <Header />
      <main>
        <ArrivalHero />
        <Approach />
        <ChambersSection />
        <GroundsSection />
        <GatherSection />
        <ReserveSection />
        <ContactSection />
      </main>
    </div>
  );
}
