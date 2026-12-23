import { getContent } from "@/lib/content";
import SmoothScroll from "@/components/SmoothScroll";
import Backdrop from "@/components/Backdrop";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Media from "@/components/Media";
import Services from "@/components/Services";
import Pricing from "@/components/Pricing";
import Contact from "@/components/Contact";
import LeadForm from "@/components/LeadForm";
import MobileMenu from "@/components/MobileMenu";

const NAV = [
  ["#about", "про нас"],
  ["#services", "послуги"],
  ["#media", "медіа"],
  ["#price", "ціни"],
  ["#contact", "контакти"],
] as const;

export default async function Home() {
  const c = await getContent();

  return (
    <>
      <SmoothScroll />
      <Backdrop />
      <header className="nav">
        <a href="#top" className="nav__logo">
          {c.brand}
        </a>
        <nav>
          {NAV.map(([href, label]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>
        <a className="nav__lang" href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/ru`}>
          УКР / РУС
        </a>
        <MobileMenu links={NAV} cta={c.cta} phone={c.contacts.phone} />
      </header>

      <main>
        <Hero tagline={c.tagline} cta={c.cta} />
        <Marquee />

        <About about={c.about} />

        <Services items={c.services} />
        <Media media={c.media} />
        <Pricing single={c.singlePrice} groups={c.prices} />
        <Contact c={c.contacts} cta={c.cta} />
      </main>

      <LeadForm services={c.services.map((s) => s.title)} phone={c.contacts.phone} />

      <footer className="footer">© {c.brand}</footer>
    </>
  );
}
