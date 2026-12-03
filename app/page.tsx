import { Hero } from "@/components/home/Hero";
import { Ticker } from "@/components/home/Ticker";
import { Categories } from "@/components/home/Categories";
import { Featured } from "@/components/home/Featured";
import { Lookbook } from "@/components/home/Lookbook";
import { About } from "@/components/home/About";
import { Store } from "@/components/home/Store";
import { Reviews } from "@/components/home/Reviews";
import { Visit } from "@/components/home/Visit";

export default function HomePage() {
  return (
    <main id="main">
      <Hero />
      <Ticker />
      <Categories />
      <Featured />
      <Lookbook />
      <About />
      <Store />
      <Reviews />
      <Visit />
    </main>
  );
}
