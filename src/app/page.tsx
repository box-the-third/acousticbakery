import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SkipLink } from "@/components/layout/SkipLink";
import { Dock } from "@/components/layout/Dock";
import { Interactions } from "@/components/motion/Interactions";
import { Scene } from "@/components/motion/Scene";
import { SceneNav } from "@/components/motion/SceneNav";
import { OrderProvider } from "@/components/order/OrderProvider";
import { OrderTray } from "@/components/order/OrderTray";
import { Hero } from "@/components/sections/Hero";
import { Showcase } from "@/components/sections/Showcase";
import { Journey } from "@/components/sections/Journey";
import { Intro } from "@/components/sections/Intro";
import { Story } from "@/components/sections/Story";
import { Purpose } from "@/components/sections/Purpose";
import { Offerings } from "@/components/sections/Offerings";
import { Ritual } from "@/components/sections/Ritual";
import { Menu } from "@/components/sections/Menu";
import { PartyBoxes } from "@/components/sections/PartyBoxes";
import { Details } from "@/components/sections/Details";
import { Catering } from "@/components/sections/Catering";
import { Clients } from "@/components/sections/Clients";
import { Visit } from "@/components/sections/Visit";
import { StructuredData } from "@/components/seo/StructuredData";

/**
 * The boxes lead: opening, showcase, shop. The bakery's story follows.
 * Each Scene names the effect its section enters with.
 */
export default function HomePage() {
  return (
    <OrderProvider>
      <StructuredData />
      <SkipLink />
      <Navbar />
      <main id="main" className="overflow-x-clip">
        <Hero />
        <Showcase />
        <Scene effect="equaliser" under="bg-sky">
          <PartyBoxes />
        </Scene>
        <Journey />
        <Scene effect="rise" under="bg-ink">
          <Intro />
        </Scene>
        <Scene effect="wedge" under="bg-shell">
          <Offerings />
        </Scene>
        <Scene effect="fold" under="bg-ink">
          <Menu />
        </Scene>
        <Scene effect="soundhole" under="bg-paper">
          <Ritual />
        </Scene>
        <Scene effect="frame" under="bg-mist">
          <Details />
        </Scene>
        <Scene effect="doors" under="bg-paper">
          <Catering />
        </Scene>
        <Scene effect="slide" under="bg-ink">
          <Story />
        </Scene>
        <Scene effect="lift" under="bg-paper">
          <Purpose />
        </Scene>
        <Scene effect="steps" under="bg-shell">
          <Clients />
        </Scene>
        <Scene effect="wedgeBack" under="bg-paper">
          <Visit />
        </Scene>
      </main>
      <Footer />
      <OrderTray />
      <Dock />
      <SceneNav />
      <Interactions />
    </OrderProvider>
  );
}
