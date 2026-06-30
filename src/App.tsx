/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import {
  Beef,
  Ham,
  Store,
  MapPin,
  Phone,
  Clock,
  Facebook,
  Instagram,
  ChevronRight,
  Award,
  ShieldCheck,
  Truck,
  Users,
  Heart,
  Check,
  Sparkles,
  ChefHat,
  ShoppingBag,
  ArrowRight,
  Quote,
  Star,
  Compass
} from "lucide-react";

export default function App() {
  const [isOpenNow, setIsOpenNow] = useState<boolean | null>(null);

  // Live opening status indicator (Premium optional touch)
  useEffect(() => {
    const checkIfOpen = () => {
      const now = new Date();
      // Adjust to Polish time zone if necessary, but using system local as default
      const day = now.getDay(); // 0 = Sun, 1 = Mon, 2 = Tue, ..., 6 = Sat
      const hours = now.getHours();
      const minutes = now.getMinutes();
      const timeVal = hours + minutes / 60;

      if (day === 0) {
        // Sunday
        setIsOpenNow(false);
      } else if (day === 1) {
        // Monday: 07:00 - 14:00
        setIsOpenNow(timeVal >= 7 && timeVal < 14);
      } else if (day === 6) {
        // Saturday: 07:00 - 13:00
        setIsOpenNow(timeVal >= 7 && timeVal < 13);
      } else {
        // Tuesday - Friday: 07:00 - 15:00
        setIsOpenNow(timeVal >= 7 && timeVal < 15);
      }
    };

    checkIfOpen();
    const interval = setInterval(checkIfOpen, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-brand-bg text-brand-text font-sans selection:bg-brand-accent selection:text-white overflow-x-hidden">
      
      {/* TOP DECORATION LINE */}
      <div className="bg-brand-primary h-2 w-full"></div>

      {/* FLOATING ACTION NAV (STORES & CONTACT) */}
      <header className="sticky top-0 z-50 bg-brand-bg/95 backdrop-blur-md border-b border-brand-accent/20 transition-all duration-300 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20 sm:h-24">
            
            {/* Logo area */}
            <a href="#" className="flex items-center gap-3 group focus:outline-none">
              <div className="flex flex-col">
                <span className="font-decorative text-lg sm:text-xl font-bold tracking-wider text-brand-primary uppercase leading-none">
                  Swojskie Smaki
                </span>
                <span className="font-sans text-xs sm:text-sm text-brand-accent font-medium tracking-widest uppercase mt-1">
                  Damian Sowa
                </span>
              </div>
            </a>

            {/* Nav Menu Desktop */}
            <nav className="hidden md:flex items-center gap-8">
              <a href="#o-nas" className="text-sm font-medium hover:text-brand-accent transition-colors duration-200">
                O Nas
              </a>
              <a href="#oferta" className="text-sm font-medium hover:text-brand-accent transition-colors duration-200">
                Nasza Oferta
              </a>
              <a href="#dlaczego-my" className="text-sm font-medium hover:text-brand-accent transition-colors duration-200">
                Dlaczego My
              </a>
              <a href="#swojskie-smaki" className="text-sm font-medium hover:text-brand-accent transition-colors duration-200">
                Tradycja
              </a>
              <a href="#godziny" className="text-sm font-medium hover:text-brand-accent transition-colors duration-200">
                Godziny Otwarcia
              </a>
              <a href="#lokalizacja" className="text-sm font-medium hover:text-brand-accent transition-colors duration-200">
                Gdzie Jesteśmy
              </a>
            </nav>

            {/* Call to action button */}
            <div className="flex items-center gap-3">
              <a
                href="tel:607407823"
                className="inline-flex items-center gap-2 bg-brand-primary text-white hover:bg-brand-secondary transition-all duration-300 px-4 py-2.5 sm:px-6 sm:py-3 rounded-lg text-sm font-semibold shadow-md hover:shadow-lg hover:-translate-y-0.5 border border-brand-accent/20"
                id="header-call-btn"
              >
                <Phone className="w-4 h-4 text-brand-accent animate-pulse" />
                <span className="hidden sm:inline">Zadzwoń:</span> 607 407 823
              </a>
            </div>

          </div>
        </div>
      </header>

      {/* SEKCJA 1 – HERO */}
      <section className="relative overflow-hidden min-h-[90vh] flex items-center py-12 md:py-24 wood-texture-light border-b border-brand-accent/20">
        
        {/* Abstract background decorative items */}
        <div className="absolute top-10 left-10 w-48 h-48 bg-brand-accent/5 rounded-full filter blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-10 right-10 w-72 h-72 bg-brand-secondary/5 rounded-full filter blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
            
            {/* Badge */}
            <div className="inline-flex items-center justify-center gap-2 mb-6">
              <span className="px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider text-brand-primary bg-brand-section border border-brand-accent/30 shadow-sm uppercase font-display">
                Lokalny sklep • Tradycyjne wyroby • Świeże produkty
              </span>
            </div>

            {/* Heading */}
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-brand-primary leading-tight mb-6">
              Swojskie Smaki <br />
              <span className="text-brand-secondary font-decorative italic font-normal block mt-2">Damian Sowa</span>
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg text-brand-text/90 max-w-xl mb-8 leading-relaxed">
              Świeże mięso, tradycyjne wędliny, regionalne specjały i produkty, którym możesz zaufać. Rodzinny biznes zlokalizowany w sercu Bystrzycy Kłodzkiej, gdzie smak spotyka się z tradycją.
            </p>

            {/* Bullet Advantages Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-8 max-w-lg mb-10 text-left">
              {[
                "Świeże mięso",
                "Tradycyjne wędliny",
                "Wyroby regionalne",
                "Sprawdzeni dostawcy",
                "Profesjonalna obsługa",
                "Lokalny sklep z tradycjami"
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-2.5">
                  <div className="flex-shrink-0 w-5 h-5 rounded-full bg-brand-accent/10 flex items-center justify-center border border-brand-accent/30">
                    <Check className="w-3.5 h-3.5 text-brand-secondary stroke-[3]" />
                  </div>
                  <span className="text-sm sm:text-base font-medium text-brand-primary">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:607407823"
                className="inline-flex items-center justify-center gap-3 bg-brand-primary text-white hover:bg-brand-secondary transition-all duration-300 px-8 py-4 rounded-lg font-bold text-base shadow-lg hover:shadow-xl hover:-translate-y-0.5 border border-brand-accent/30"
                id="hero-call-btn"
              >
                <Phone className="w-5 h-5 text-brand-accent animate-bounce" />
                Zadzwoń teraz
              </a>
              <a
                href="#lokalizacja"
                className="inline-flex items-center justify-center gap-2 bg-white text-brand-primary hover:bg-brand-section transition-all duration-300 px-8 py-4 rounded-lg font-bold text-base border border-brand-accent/40 shadow-sm hover:shadow"
                id="hero-map-btn"
              >
                <MapPin className="w-5 h-5 text-brand-secondary" />
                Jak do nas trafić
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* SEKCJA 2 – O NAS */}
      <section id="o-nas" className="py-20 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Divider Accent */}
          <div className="flex justify-center mb-6">
            <div className="w-24 h-1 bg-brand-accent rounded-full"></div>
          </div>

          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-brand-accent font-display text-xs uppercase font-bold tracking-widest block mb-3">
              Nasza Historia i Filozofia
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-primary leading-tight">
              Jakość, którą czuć od pierwszego zakupu
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Story Text Box */}
            <div className="space-y-6 text-brand-text/90">

              <p className="leading-relaxed">
                Sklep <strong className="text-brand-primary">Swojskie Smaki</strong> powstał z pasji do rzemieślniczej tradycji rzeźnickiej oraz miłości do prawdziwego, swojskiego jedzenia. Dbamy o to, by każda dostawa spełniała rygorystyczne normy jakości. Nasze mięso pochodzi wyłącznie ze sprawdzonych, certyfikowanych, lokalnych gospodarstw.
              </p>

              <p className="leading-relaxed">
                Kluczem do wyjątkowości naszych wędlin są <strong className="text-brand-primary">rodzinne receptury</strong> przekazywane z pokolenia na pokolenie. Nie przyspieszamy procesów – peklowanie odbywa się tradycyjnymi metodami, a wędzenie opiera się na naturalnym dymie z wyselekcjonowanego drewna olchowego, dębowego i bukowego. Dzięki temu nasze wyroby charakteryzują się wyjątkowym aromatem i kruchością.
              </p>

            </div>

            {/* Graphic Badge/Visual Presentation */}
            <div className="relative flex justify-center lg:pl-8">
              <div className="w-full max-w-md relative">
                
                {/* Decorative retro circle background */}
                <div className="absolute inset-0 bg-brand-section rounded-full filter blur-xl opacity-60 pointer-events-none"></div>

                <div className="relative bg-brand-primary text-white p-8 sm:p-10 rounded-2xl shadow-xl border border-brand-accent/40 wood-texture-dark overflow-hidden">
                  
                  {/* Subtle inner decorative lines */}
                  <div className="absolute inset-3 border border-dashed border-brand-accent/30 rounded-xl pointer-events-none"></div>

                  <div className="relative z-10 flex flex-col items-center text-center">
                    
                    <div className="w-16 h-16 rounded-full bg-brand-accent/25 border border-brand-accent flex items-center justify-center mb-6">
                      <ChefHat className="w-8 h-8 text-brand-accent" />
                    </div>

                    <h3 className="font-serif text-2xl font-bold tracking-tight text-white mb-4">
                      Tradycja, której ufasz
                    </h3>
                    
                    <ul className="text-sm space-y-3.5 text-brand-bg/95 text-left w-full max-w-xs mx-auto mb-6">
                      <li className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-brand-accent flex-shrink-0 mt-0.5" />
                        <span>Świeżość potwierdzona codziennymi dostawami bezpośrednio do sklepu.</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-brand-accent flex-shrink-0 mt-0.5" />
                        <span>Tradycyjne receptury bez sztucznych barwników i konserwantów.</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-brand-accent flex-shrink-0 mt-0.5" />
                        <span>Indywidualne podejście oraz fachowe doradztwo kulinarne na miejscu.</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-brand-accent flex-shrink-0 mt-0.5" />
                        <span>Kultywowanie lokalnego dziedzictwa kulinarnego regionu Kłodzkiego.</span>
                      </li>
                    </ul>

                    <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-brand-accent uppercase border border-brand-accent/40 rounded-full px-5 py-2.5 bg-brand-primary">
                      <span>Rzemieślnicza Klasa Premium</span>
                    </div>

                  </div>

                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SEKCJA 3 – NASZA OFERTA */}
      <section id="oferta" className="py-20 bg-brand-section relative wood-texture-light border-y border-brand-accent/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-brand-accent font-display text-xs uppercase font-bold tracking-widest block mb-3">
              Asortyment Delikatesów
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-primary">
              Nasza Oferta Specjałów
            </h2>
            <p className="mt-4 text-brand-text/80 max-w-xl mx-auto text-sm sm:text-base">
              Oferujemy starannie wyselekcjonowane, świeże i pełne smaku produkty spożywcze przygotowywane według najwyższych standardów.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Beef className="w-8 h-8 text-brand-accent" />,
                title: "Świeże mięso",
                desc: "Drób, wieprzowina oraz wołowina najwyższej klasy kulinarnej od zaufanych, lokalnych hodowców. Rozbiór na miejscu gwarantuje absolutną świeżość każdego kawałka.",
                badge: "Codzienne dostawy"
              },
              {
                icon: <Ham className="w-8 h-8 text-brand-accent" />,
                title: "Tradycyjne wędliny",
                desc: "Szynki, kiełbasy, boczki i polędwice przygotowywane tradycyjnymi metodami. Pachnące dymem wędzarniczym z drewna liściastego, bez chemicznych nastrzyków.",
                badge: "Klasyczne receptury"
              },
              {
                icon: <Award className="w-8 h-8 text-brand-accent" />,
                title: "Produkty regionalne",
                desc: "Sery rzemieślnicze, przetwory, miody z sudeckich pasiek oraz specjały, które wyróżniają się autentycznym smakiem charakterystycznym dla Ziemi Kłodzkiej.",
                badge: "Smaki Dolnego Śląska"
              },
              {
                icon: <Sparkles className="w-8 h-8 text-brand-accent" />,
                title: "Wyroby swojskie",
                desc: "Własnoręcznie wyrabiane pasztety, kaszanki, salcesony oraz smalce przygotowywane z pasją według oryginalnych wytycznych mistrza masarstwa Damiana Sowy.",
                badge: "Prawdziwy domowy wyrób"
              },
              {
                icon: <ShoppingBag className="w-8 h-8 text-brand-accent" />,
                title: "Produkty codzienne",
                desc: "Uzupełnij swoje zakupy o niezbędne, świeże towary codziennego użytku o podwyższonej jakości. Pieczywo, nabiał, jajka wiejskie od kur z wolnego wybiegu.",
                badge: "Najwyższa jakość codziennie"
              },
              {
                icon: <Store className="w-8 h-8 text-brand-accent" />,
                title: "Lokalni dostawcy",
                desc: "Współpracujemy wyłącznie z mniejszymi gospodarstwami i rodzinnymi manufakturami z regionu, dbając o krótką drogę produktu z pola i zagrody na Twój stół.",
                badge: "Krótki łańcuch dostaw"
              }
            ].map((item, index) => (
              <div
                key={index}
                className="group relative bg-white p-8 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-brand-accent/20 flex flex-col justify-between overflow-hidden"
              >
                {/* Wood accent on hover */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-brand-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>

                <div>
                  {/* Icon & Badge */}
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-14 h-14 rounded-xl bg-brand-bg flex items-center justify-center border border-brand-accent/30 group-hover:bg-brand-primary group-hover:border-brand-accent transition-colors duration-300">
                      <div className="group-hover:scale-110 transition-transform duration-300">
                        {item.icon}
                      </div>
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-brand-secondary bg-brand-bg px-3 py-1 rounded-full border border-brand-accent/15">
                      {item.badge}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-serif text-xl font-bold text-brand-primary mb-3 group-hover:text-brand-secondary transition-colors duration-200">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-brand-text/85 leading-relaxed mb-6">
                    {item.desc}
                  </p>
                </div>

                {/* Decorative Bottom Link */}
                <div className="pt-2 border-t border-brand-accent/10 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-brand-primary group-hover:text-brand-accent transition-colors duration-200">
                  <span>Zapytaj o dostępność</span>
                  <ChevronRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-200" />
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* SEKCJA 4 – DLACZEGO WARTO NAS ODWIEDZIĆ */}
      <section id="dlaczego-my" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-brand-accent font-display text-xs uppercase font-bold tracking-widest block mb-3">
              Gwarancje i Standardy
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-primary">
              Dlaczego warto nas odwiedzić?
            </h2>
            <p className="mt-4 text-brand-text/80 max-w-xl mx-auto text-sm sm:text-base">
              Wyróżnia nas rzetelność, transparentność i bezkompromisowe dbanie o to, co trafia na talerze Twojej rodziny.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Truck className="w-7 h-7 text-brand-primary" />,
                title: "Świeże dostawy",
                desc: "Towar dostarczany regularnie każdego dnia rano, by zapewnić najwyższe parametry organoleptyczne."
              },
              {
                icon: <Award className="w-7 h-7 text-brand-primary" />,
                title: "Najwyższa jakość",
                desc: "Rygorystyczna selekcja surowców. Sprzedajemy wyłącznie to, co sami z dumą podajemy na naszych stołach."
              },
              {
                icon: <ChefHat className="w-7 h-7 text-brand-primary" />,
                title: "Tradycyjne receptury",
                desc: "Wierność dawnym, sprawdzonym metodom masarskim gwarantuje niepowtarzalny i pełny smak."
              },
              {
                icon: <Compass className="w-7 h-7 text-brand-primary" />,
                title: "Regionalne produkty",
                desc: "Szeroki wybór asortymentu z Dolnego Śląska i Kłodzkiej Kotliny wspierający lokalną społeczność."
              },
              {
                icon: <Users className="w-7 h-7 text-brand-primary" />,
                title: "Profesjonalna obsługa",
                desc: "Nasz zespół zawsze chętnie doradzi, podpowie jak przyrządzić wybrane mięso i pomoże w zakupach."
              },
              {
                icon: <ShieldCheck className="w-7 h-7 text-brand-primary" />,
                title: "Uczciwe ceny",
                desc: "Wysoka jakość rzemieślnicza w rozsądnych stawkach, bez narzutów wielkich sieci handlowcych."
              },
              {
                icon: <Store className="w-7 h-7 text-brand-primary" />,
                title: "Lokalna firma",
                desc: "Kupując u nas, wspierasz małą, lokalną przedsiębiorczość i przyczyniasz się do rozwoju regionu."
              },
              {
                icon: <Sparkles className="w-7 h-7 text-brand-primary" />,
                title: "Wieloletnie doświadczenie",
                desc: "Znamy fach od podszewki. Doświadczenie pozwala nam wychwycić najlepsze wyroby od hodowców."
              }
            ].map((item, index) => (
              <div
                key={index}
                className="p-6 rounded-2xl bg-brand-bg hover:bg-brand-section transition-colors duration-300 border border-brand-accent/15 flex flex-col items-center text-center group"
              >
                <div className="w-12 h-12 rounded-full bg-brand-accent/10 border border-brand-accent/30 flex items-center justify-center mb-5 group-hover:bg-white transition-colors duration-300">
                  {item.icon}
                </div>
                <h3 className="font-serif text-lg font-bold text-brand-primary mb-2">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-brand-text/85 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* SEKCJA 5 – SWOJSKIE SMAKI (EFEKTOWNA SEKCJA WIZUALNA) */}
      <section id="swojskie-smaki" className="py-20 bg-brand-primary text-white wood-texture-dark border-y border-brand-accent/30 relative">
        
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 right-0 h-3 border-ornament opacity-40"></div>
        <div className="absolute bottom-0 left-0 right-0 h-3 border-ornament opacity-40"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-brand-accent font-display text-xs uppercase font-bold tracking-widest block mb-3">
              Kunszt Rzemieślniczy
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Filary Swojskich Smaków
            </h2>
            <p className="mt-4 text-brand-bg/85 max-w-xl mx-auto text-sm sm:text-base">
              Poznaj cztery fundamenty, na których budujemy wyjątkowość naszych delikatesów. Autentyczność, którą czuć w każdym kęsie.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {[
              {
                title: "Tradycyjne wyroby",
                subtitle: "Naturalne wędzarnictwo",
                desc: "Nasze wędliny powstają zgodnie ze staropolską szkołą rzeźnictwa. Szlachetne gatunki drewna uwalniają podczas powolnego spalania czysty, aromatyczny dym, nadając wyrobom mahoniowy odcień i głęboki, tradycyjny smak.",
                svg: (
                  <svg className="w-16 h-16 text-brand-accent" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {/* Log pile and fire smoke icon */}
                    <path d="M20 75 L80 75" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                    <path d="M35 75C35 55 45 40 50 35C55 40 65 55 65 75" fill="currentColor" opacity="0.15" />
                    <path d="M42 75C42 63 47 55 50 50C53 55 58 63 58 75" fill="currentColor" opacity="0.3" />
                    <path d="M45 75C45 68 48 62 50 58C52 62 55 68 55 75" fill="currentColor" />
                    {/* Swirling dym smoke paths */}
                    <path d="M50 30 Q45 20 55 10 Q60 5 50 2" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="2 2" opacity="0.7" />
                    <path d="M38 35 Q30 25 40 15 Q45 10 38 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeDasharray="2 2" opacity="0.5" />
                    <path d="M62 35 Q70 25 60 15 Q55 10 62 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeDasharray="2 2" opacity="0.5" />
                  </svg>
                )
              },
              {
                title: "Świeże mięso",
                subtitle: "Znakomite pochodzenie",
                desc: "Zrównoważony chów i bliskość surowca to gwarancja kruchości i soczystości mięsa. Każda sztuka przechodzi szczegółową ocenę jakościową. Dbamy o właściwy stopień marmurkowatości tłuszczu śródmięśniowego.",
                svg: (
                  <svg className="w-16 h-16 text-brand-accent" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {/* Quality butcher seal */}
                    <circle cx="50" cy="50" r="38" stroke="currentColor" strokeWidth="3" strokeDasharray="4 4" />
                    <circle cx="50" cy="50" r="32" stroke="currentColor" strokeWidth="1.5" />
                    <circle cx="50" cy="50" r="28" fill="currentColor" opacity="0.1" />
                    {/* Crown / Stars inside the seal */}
                    <path d="M35 58 L42 42 L50 50 L58 42 L65 58 Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                    <circle cx="50" cy="38" r="3" fill="currentColor" />
                    <circle cx="38" cy="46" r="2" fill="currentColor" />
                    <circle cx="62" cy="46" r="2" fill="currentColor" />
                    {/* Wheat ears elements around the bottom */}
                    <path d="M25 75 Q35 80 50 80" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    <path d="M75 75 Q65 80 50 80" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                )
              },
              {
                title: "Regionalne produkty",
                subtitle: "Skarby Ziemi Kłodzkiej",
                desc: "Kotlinę Kłodzką charakteryzuje czyste środowisko górskie oraz bogate tradycje pasterskie. Współpracując z tutejszymi rolnikami, dostarczamy na Twoje zakupy autentyczne sery kozie, sery dojrzewające i aromatyczne konfitury owocowe.",
                svg: (
                  <svg className="w-16 h-16 text-brand-accent" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {/* Mountain silhouette and local trees */}
                    <path d="M15 75 L38 35 L55 58 L72 25 L90 75 Z" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
                    <path d="M15 75 L38 35 L55 58" fill="currentColor" opacity="0.15" />
                    <path d="M55 58 L72 25 L90 75" fill="currentColor" opacity="0.25" />
                    {/* Pine tree silhouettes */}
                    <path d="M22 75 V60 M18 68 L22 62 L26 68 Z" stroke="currentColor" strokeWidth="2" />
                    <path d="M82 75 V58 M78 66 L82 59 L86 66 Z" stroke="currentColor" strokeWidth="2" />
                    {/* Sun rising behind peaks */}
                    <circle cx="55" cy="35" r="6" stroke="currentColor" strokeWidth="2" strokeDasharray="2 2" />
                  </svg>
                )
              },
              {
                title: "Rodzinne receptury",
                subtitle: "Dziedzictwo smaku",
                desc: "To, co nas odróżnia, to starannie strzeżone receptury na marynaty ziołowe, tradycyjne solanki i mieszanki przypraw. Stosujemy wyłącznie naturalne przyprawy: czosnek polski, majeranek, kolendrę, jałowiec oraz świeżo mielony pieprz czarny.",
                svg: (
                  <svg className="w-16 h-16 text-brand-accent" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {/* Open antique book and feather quill */}
                    <path d="M15 70 C15 70 30 65 50 70 C70 65 85 70 85 70 V30 C85 30 70 25 50 30 C30 25 15 30 15 30 Z" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
                    <path d="M50 30 V70" stroke="currentColor" strokeWidth="3" />
                    {/* Book pages lines */}
                    <path d="M22 40 H40 M22 48 H40 M22 56 H35" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
                    <path d="M60 40 H78 M60 48 H78 M60 56 H73" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
                    {/* Quill pen */}
                    <path d="M78 20 L55 50" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    <path d="M70 22 Q75 15 80 15 Q82 20 75 27" fill="currentColor" opacity="0.4" />
                  </svg>
                )
              }
            ].map((card, index) => (
              <div
                key={index}
                className="p-8 rounded-2xl bg-white/5 hover:bg-white/10 transition-all duration-300 border border-brand-accent/20 flex flex-col sm:flex-row gap-6 items-start"
              >
                {/* SVG Illustration wrapper */}
                <div className="flex-shrink-0 p-4 rounded-xl bg-brand-primary border border-brand-accent/30 shadow-inner">
                  {card.svg}
                </div>

                {/* Card descriptions */}
                <div className="flex-col">
                  <span className="text-xs font-bold text-brand-accent uppercase tracking-widest block mb-1">
                    {card.subtitle}
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-white mb-3">
                    {card.title}
                  </h3>
                  <p className="text-sm text-brand-bg/90 leading-relaxed">
                    {card.desc}
                  </p>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* SEKCJA 6 – GODZINY OTWARCIA */}
      <section id="godziny" className="py-20 bg-brand-bg relative wood-texture-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-brand-accent font-display text-xs uppercase font-bold tracking-widest block mb-3">
              Planowanie Wizyty
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-primary">
              Kiedy nas odwiedzić?
            </h2>
            <p className="mt-4 text-brand-text/80 max-w-xl mx-auto text-sm sm:text-base">
              Zapraszamy na zakupy od poniedziałku do soboty. Świeże dostawy czekają na Ciebie codziennie z samego rana!
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            
            {/* Hour board wrap */}
            <div className="relative bg-white rounded-2xl shadow-xl border border-brand-accent/30 overflow-hidden">
              
              {/* Top and bottom wood border line */}
              <div className="h-2.5 bg-brand-primary w-full"></div>

              <div className="p-8 sm:p-12 relative">
                
                {/* Decorative background logo watermarks */}
                <div className="absolute inset-0 flex items-center justify-center opacity-[0.02] pointer-events-none">
                  <Store className="w-96 h-96 text-brand-primary" />
                </div>

                {/* Heading inside table */}
                <div className="flex flex-col sm:flex-row items-center justify-between border-b border-brand-accent/20 pb-6 mb-8 gap-4">
                  <div className="flex items-center gap-3">
                    <Clock className="w-6 h-6 text-brand-secondary" />
                    <h3 className="font-serif text-2xl font-bold text-brand-primary">
                      Godziny Otwarcia Sklepu
                    </h3>
                  </div>

                  {/* Smart automated badge */}
                  {isOpenNow !== null && (
                    <div className="flex items-center gap-2">
                      <span className="relative flex h-3.5 w-3.5">
                        <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${isOpenNow ? "bg-green-400" : "bg-red-400"}`}></span>
                        <span className={`relative inline-flex rounded-full h-3.5 w-3.5 ${isOpenNow ? "bg-green-500" : "bg-red-500"}`}></span>
                      </span>
                      <span className={`text-xs font-bold uppercase tracking-widest ${isOpenNow ? "text-green-600" : "text-red-600"}`}>
                        {isOpenNow ? "Sklep jest teraz otwarty" : "Sklep jest teraz zamknięty"}
                      </span>
                    </div>
                  )}
                </div>

                {/* Schedule rows */}
                <div className="space-y-4">
                  {[
                    { day: "Poniedziałek", hours: "07:00 - 14:00", info: "Pierwsza dostawa tygodnia" },
                    { day: "Wtorek", hours: "07:00 - 15:00", info: "Świeży rozbiór" },
                    { day: "Środa", hours: "07:00 - 15:00", info: "Dostawa nabiału i serów" },
                    { day: "Czwartek", hours: "07:00 - 15:00", info: "Ciepłe wędliny prosto z wędzarni" },
                    { day: "Piątek", hours: "07:00 - 15:00", info: "Pełne zaopatrzenie na weekend" },
                    { day: "Sobota", hours: "07:00 - 13:00", info: "Ciepłe wiejskie pieczywo" },
                    { day: "Niedziela", hours: "ZAMKNIĘTE", info: "Odpoczynek rodzinny", isClosed: true }
                  ].map((row, index) => (
                    <div
                      key={index}
                      className={`flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl border transition-colors duration-200 ${
                        row.isClosed
                          ? "bg-brand-section/50 border-brand-accent/10 opacity-70"
                          : "bg-brand-bg/40 border-brand-accent/20 hover:bg-brand-section/40"
                      }`}
                    >
                      <div className="flex items-center gap-3 mb-1.5 sm:mb-0">
                        <div className={`w-2.5 h-2.5 rounded-full ${row.isClosed ? "bg-brand-secondary" : "bg-brand-accent"}`}></div>
                        <span className="font-serif font-bold text-base text-brand-primary">
                          {row.day}
                        </span>
                      </div>

                      <div className="flex flex-col sm:items-end">
                        <span className={`font-mono text-base font-bold tracking-tight ${row.isClosed ? "text-brand-secondary" : "text-brand-primary"}`}>
                          {row.hours}
                        </span>
                        <span className="text-[11px] text-brand-text/70 uppercase tracking-wide font-medium">
                          {row.info}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>



              </div>

            </div>

          </div>

        </div>
      </section>

      {/* SEKCJA 7 – OPINIA O MARCE */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-brand-accent font-display text-xs uppercase font-bold tracking-widest block mb-3">
              Głosy naszych klientów
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-primary">
              Dlaczego klienci wracają?
            </h2>
            <p className="mt-4 text-brand-text/80 max-w-xl mx-auto text-sm sm:text-base">
              Zaufanie buduje się latami, a my każdego dnia dokładamy wszelkich starań, by nie zawieść zaufania, jakim darzą nas mieszkańcy Bystrzycy Kłodzkiej.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                text: "Wędliny od pana Damiana to prawdziwy powrót do czasów mojego dzieciństwa. Cudowny, naturalny aromat wędzenia i idealna kruchość. Kupuję tu co tydzień i nigdy się nie zawiodłam. Szynka swojska nie ma sobie równych!",
                author: "Małgorzata Kowalska",
                rating: 5,
                role: "Stała klientka z Bystrzycy"
              },
              {
                text: "Świeżość mięsa jest tutaj na zupełnie innym poziomie niż w marketach. Kupuję głównie wołowinę i wieprzowinę na niedzielne obiady. Obsługa jest niezwykle miła i profesjonalna – zawsze doradzą, który kawałek sprawdzi się najlepiej.",
                author: "Janusz Wiśniewski",
                rating: 5,
                role: "Mieszkaniec okolicy"
              },
              {
                text: "Cudowne regionalne produkty! Oprócz wybitnej kiełbasy swojskiej, zawsze dobieram u nich lokalne sery i naturalne miody. To świetnie, że mamy w Bystrzycy tak ekskluzywne delikatesy z tradycyjną duszą i uczciwym podejściem.",
                author: "Agnieszka Nowak",
                rating: 5,
                role: "Miłośniczka dobrego smaku"
              }
            ].map((review, index) => (
              <div
                key={index}
                className="p-8 rounded-2xl bg-brand-bg border border-brand-accent/20 shadow-sm relative flex flex-col justify-between"
              >
                {/* Visual quote indicator */}
                <Quote className="absolute top-6 right-6 w-10 h-10 text-brand-accent/10" />

                <div>
                  {/* Stars Rating */}
                  <div className="flex items-center gap-1 mb-6">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-brand-accent fill-brand-accent" />
                    ))}
                  </div>

                  <p className="text-sm sm:text-base text-brand-text/90 italic leading-relaxed mb-8">
                    "{review.text}"
                  </p>
                </div>

                <div className="pt-4 border-t border-brand-accent/15 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-brand-primary text-brand-accent font-serif font-bold flex items-center justify-center text-sm border border-brand-accent/30 shadow-inner">
                    {review.author[0]}
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-sm text-brand-primary leading-none">
                      {review.author}
                    </h4>
                    <span className="text-[11px] text-brand-text/60 font-medium uppercase tracking-wide block mt-1">
                      {review.role}
                    </span>
                  </div>
                </div>

              </div>
            ))}
          </div>

          {/* Social Proof Stats Bar */}
          <div className="mt-16 bg-brand-section rounded-2xl p-8 border border-brand-accent/25 wood-texture-light flex flex-col md:flex-row items-center justify-around text-center gap-8">
            <div>
              <div className="font-serif text-3xl sm:text-4xl font-bold text-brand-primary mb-1">99%</div>
              <div className="text-xs font-bold text-brand-secondary uppercase tracking-wider">Zadowolonych Klientów</div>
            </div>
            <div className="w-px h-12 bg-brand-accent/35 hidden md:block"></div>
            <div>
              <div className="font-serif text-3xl sm:text-4xl font-bold text-brand-primary mb-1">Codziennie</div>
              <div className="text-xs font-bold text-brand-secondary uppercase tracking-wider">Świeże Dostawy Mięsa</div>
            </div>
            <div className="w-px h-12 bg-brand-accent/35 hidden md:block"></div>
            <div>
              <div className="font-serif text-3xl sm:text-4xl font-bold text-brand-primary mb-1">Wielopokoleniowe</div>
              <div className="text-xs font-bold text-brand-secondary uppercase tracking-wider">Sprawdzone Receptury</div>
            </div>
          </div>

        </div>
      </section>

      {/* SEKCJA 8 – LOKALIZACJA */}
      <section id="lokalizacja" className="py-20 bg-brand-section relative wood-texture-light border-y border-brand-accent/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-brand-accent font-display text-xs uppercase font-bold tracking-widest block mb-3">
              Gdzie nas znaleźć
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-primary">
              Zapraszamy do naszego sklepu
            </h2>
            <p className="mt-4 text-brand-text/80 max-w-xl mx-auto text-sm sm:text-base">
              Nasz sklep stacjonarny mieści się w dogodnej lokalizacji w Bystrzycy Kłodzkiej, z łatwym dojazdem i miejscem do zaparkowania.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Left Column Address Info Card */}
            <div className="lg:col-span-5 bg-white rounded-2xl p-8 sm:p-10 shadow-lg border border-brand-accent/30 flex flex-col justify-between">
              
              <div>
                <div className="w-12 h-12 rounded-xl bg-brand-bg border border-brand-accent/25 flex items-center justify-center mb-6">
                  <MapPin className="w-6 h-6 text-brand-secondary" />
                </div>

                <span className="text-xs font-bold text-brand-accent uppercase tracking-widest block mb-2">
                  Adres Stacjonarny
                </span>

                <h3 className="font-serif text-2xl font-bold text-brand-primary mb-4">
                  Swojskie Smaki <br /> Damian Sowa
                </h3>

                {/* Address block */}
                <div className="space-y-4 mb-8">
                  <div className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-accent mt-2"></div>
                    <div>
                      <span className="font-semibold text-brand-primary block text-base">ul. Strażacka 13A</span>
                      <span className="text-brand-text/80 block text-sm">57-500 Bystrzyca Kłodzka</span>
                      <span className="text-brand-text/60 block text-xs mt-0.5">woj. dolnośląskie, Polska</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-brand-bg rounded-xl border border-brand-accent/15 space-y-2 mb-8">
                  <div className="text-xs font-bold text-brand-primary uppercase tracking-wider mb-2">Udogodnienia dla klientów:</div>
                  <div className="flex items-center gap-2.5 text-xs text-brand-text">
                    <Check className="w-4 h-4 text-brand-secondary stroke-[2.5]" />
                    <span>Darmowy parking pod samym sklepem</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs text-brand-text">
                    <Check className="w-4 h-4 text-brand-secondary stroke-[2.5]" />
                    <span>Płatność kartą, telefonem i gotówką</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs text-brand-text font-semibold">
                    <Check className="w-4 h-4 text-brand-secondary stroke-[2.5]" />
                    <span>Miła, sprawna i pomocna obsługa</span>
                  </div>
                </div>
              </div>

              {/* Direction trigger button */}
              <a
                href="https://maps.google.com/?q=Strażacka+13A,+57-500+Bystrzyca+Kłodzka"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-brand-primary text-white hover:bg-brand-secondary transition-all duration-300 py-3.5 rounded-lg text-sm font-bold shadow hover:shadow-md"
                id="maps-direction-btn"
              >
                <Compass className="w-4 h-4 text-brand-accent" />
                Nawiguj w Google Maps
              </a>

            </div>

            {/* Right Column Iframe Map */}
            <div className="lg:col-span-7 h-[400px] lg:h-auto min-h-[350px] rounded-2xl overflow-hidden shadow-lg border border-brand-accent/30 relative bg-brand-bg">
              {/* Unmodified maps iframe (reconstructed exactly for the specified address) */}
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2543.023473489233!2d16.6489379!3d50.2974246!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x470e0f8fdf4f7bbd%3A0xe5a363a03fb45763!2sStra%C5%BCacka%2013A%2C%2057-500%20Bystrzyca%20K%C5%82odzka%2C%20Poland!5e0!3m2!1sen!2spl!4v1719730000000!5m2!1sen!2spl"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Swojskie Smaki Damian Sowa - Mapa"
                className="absolute inset-0 w-full h-full"
              ></iframe>
            </div>

          </div>

        </div>
      </section>

      {/* SEKCJA 9 – KONTAKT */}
      <section id="kontakt" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-brand-accent font-display text-xs uppercase font-bold tracking-widest block mb-3">
              Napisz lub Zadzwoń
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-primary">
              Formy kontaktu z nami
            </h2>
            <p className="mt-4 text-brand-text/80 max-w-xl mx-auto text-sm sm:text-base">
              Masz pytania dotyczące asortymentu? Chcesz złożyć większe zamówienie na święta lub imprezę okolicznościową? Skontaktuj się z nami bezpośrednio!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Phone contact card */}
            <div className="bg-brand-bg rounded-2xl p-8 border border-brand-accent/20 flex flex-col justify-between hover:shadow-md transition-shadow duration-300">
              <div>
                <div className="w-12 h-12 rounded-xl bg-white border border-brand-accent/20 flex items-center justify-center mb-6 shadow-sm">
                  <Phone className="w-5 h-5 text-brand-secondary" />
                </div>
                <h3 className="font-serif text-xl font-bold text-brand-primary mb-2">
                  Zadzwoń do nas
                </h3>
                <p className="text-xs sm:text-sm text-brand-text/80 leading-relaxed mb-6">
                  Odpowiadamy najszybciej jak to możliwe w godzinach otwarcia sklepu. Chętnie doradzimy i przyjmiemy rezerwacje na świeże wyroby.
                </p>
              </div>
              <div>
                <a
                  href="tel:607407823"
                  className="inline-flex items-center gap-2 text-brand-primary hover:text-brand-accent font-bold text-lg focus:outline-none"
                  id="contact-call-link"
                >
                  607 407 823
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Address contact card */}
            <div className="bg-brand-bg rounded-2xl p-8 border border-brand-accent/20 flex flex-col justify-between hover:shadow-md transition-shadow duration-300">
              <div>
                <div className="w-12 h-12 rounded-xl bg-white border border-brand-accent/20 flex items-center justify-center mb-6 shadow-sm">
                  <MapPin className="w-5 h-5 text-brand-secondary" />
                </div>
                <h3 className="font-serif text-xl font-bold text-brand-primary mb-2">
                  Odwiedź nas osobiście
                </h3>
                <p className="text-xs sm:text-sm text-brand-text/80 leading-relaxed mb-6">
                  Czekamy na Ciebie na ulicy Strażackiej 13A w Bystrzycy Kłodzkiej. Sprawdź godziny otwarcia i przyjdź spróbować naszych rzemieślniczych wyrobów.
                </p>
              </div>
              <div>
                <a
                  href="#godziny"
                  className="inline-flex items-center gap-2 text-brand-primary hover:text-brand-accent font-bold text-sm uppercase tracking-wider focus:outline-none"
                >
                  Sprawdź godziny pracy
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Social media contact card */}
            <div className="bg-brand-bg rounded-2xl p-8 border border-brand-accent/20 flex flex-col justify-between hover:shadow-md transition-shadow duration-300">
              <div>
                <div className="w-12 h-12 rounded-xl bg-white border border-brand-accent/20 flex items-center justify-center mb-6 shadow-sm">
                  <Sparkles className="w-5 h-5 text-brand-secondary" />
                </div>
                <h3 className="font-serif text-xl font-bold text-brand-primary mb-2">
                  Social Media
                </h3>
                <p className="text-xs sm:text-sm text-brand-text/80 leading-relaxed mb-6">
                  Śledź nas na bieżąco! Publikujemy tam informacje o świeżych dostawach, wędzeniu, nowościach w ofercie oraz wyjątkowych promocjach świątecznych.
                </p>
              </div>
              <div className="flex items-center gap-4">
                <a
                  href="https://www.facebook.com/profile.php?id=61591055777612"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white border border-brand-accent/25 flex items-center justify-center text-brand-primary hover:bg-brand-primary hover:text-white hover:border-brand-primary transition-all duration-300 shadow-sm"
                  aria-label="Facebook Swojskie Smaki"
                  id="contact-fb-link"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a
                  href="https://www.instagram.com/swojskie_smaki_damian_sowa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white border border-brand-accent/25 flex items-center justify-center text-brand-primary hover:bg-brand-primary hover:text-white hover:border-brand-primary transition-all duration-300 shadow-sm"
                  aria-label="Instagram Swojskie Smaki"
                  id="contact-ig-link"
                >
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* SEKCJA 10 – CTA */}
      <section className="relative overflow-hidden py-24 bg-brand-primary text-white wood-texture-dark border-t border-brand-accent/30">
        
        {/* Ornament borders top & bottom */}
        <div className="absolute top-0 left-0 right-0 h-3 border-ornament opacity-35"></div>
        <div className="absolute bottom-0 left-0 right-0 h-3 border-ornament opacity-35"></div>

        {/* Diagonal glowing ambient */}
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-brand-accent/10 rounded-full filter blur-3xl"></div>
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-brand-secondary/15 rounded-full filter blur-3xl"></div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          
          <span className="text-brand-accent font-display text-sm uppercase font-bold tracking-widest block mb-4">
            Do Zobaczenia W Sklepie
          </span>

          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-white tracking-tight mb-6 leading-tight">
            Zapraszamy na zakupy
          </h2>

          <p className="text-base sm:text-lg text-brand-bg/95 max-w-2xl mx-auto mb-10 leading-relaxed">
            Odwiedź <strong className="text-brand-accent">Swojskie Smaki Damian Sowa</strong> i przekonaj się osobiście, jak smakuje prawdziwa, tradycyjna jakość. Nasze wyroby uświetnią każdy rodzinny stół.
          </p>

          <div className="flex flex-col items-center gap-4">
            <span className="text-xs font-bold text-brand-accent uppercase tracking-widest font-mono">
              Złóż zamówienie telefoniczne lub zarezerwuj towar:
            </span>
            <a
              href="tel:607407823"
              className="group inline-flex items-center gap-4 bg-white hover:bg-brand-section text-brand-primary hover:text-brand-secondary transition-all duration-300 px-8 py-5 rounded-2xl shadow-2xl hover:shadow-xl border-2 border-brand-accent/50 scale-100 hover:scale-102 focus:outline-none"
              id="cta-call-btn"
            >
              <Phone className="w-6 h-6 text-brand-secondary animate-bounce group-hover:scale-110 transition-transform" />
              <span className="font-serif text-2xl sm:text-3xl font-extrabold tracking-tight">
                607 407 823
              </span>
            </a>
          </div>

        </div>
      </section>

      {/* STOPKA */}
      <footer className="bg-[#2d2118] text-brand-bg/90 pt-16 pb-12 border-t border-brand-primary/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-brand-primary">
            
            {/* Column 1: Brand details */}
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-brand-primary flex items-center justify-center border border-brand-accent/30 shadow-md">
                  <svg className="w-6 h-6 text-brand-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-11.314l.707.707m11.314 11.314l.707.707M12 5a7 7 0 00-7 7 7 7 0 007 7 7 7 0 007-7 7 7 0 00-7-7z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-decorative text-base font-bold tracking-wider text-brand-accent uppercase leading-none">
                    Swojskie Smaki
                  </h4>
                  <span className="text-[10px] text-brand-bg/60 font-medium uppercase tracking-widest block mt-0.5">
                    Damian Sowa
                  </span>
                </div>
              </div>
              
              <p className="text-sm text-brand-bg/75 leading-relaxed max-w-sm">
                Swojskie Smaki to miejsce, gdzie znajdziesz świeże mięso, tradycyjne wędliny, wyroby regionalne oraz produkty, którym możesz zaufać. Stawiamy na jakość, świeżość i profesjonalną obsługę.
              </p>
            </div>

            {/* Column 2: Quick Links */}
            <div className="md:col-span-3 space-y-4">
              <h4 className="font-serif text-sm font-bold uppercase tracking-wider text-brand-accent">
                Nawigacja strony
              </h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#o-nas" className="hover:text-brand-accent transition-colors">O Nas</a>
                </li>
                <li>
                  <a href="#oferta" className="hover:text-brand-accent transition-colors">Nasza Oferta</a>
                </li>
                <li>
                  <a href="#dlaczego-my" className="hover:text-brand-accent transition-colors">Dlaczego My</a>
                </li>
                <li>
                  <a href="#godziny" className="hover:text-brand-accent transition-colors">Godziny Otwarcia</a>
                </li>
                <li>
                  <a href="#lokalizacja" className="hover:text-brand-accent transition-colors">Lokalizacja sklepu</a>
                </li>
              </ul>
            </div>

            {/* Column 3: Contact & Socials */}
            <div className="md:col-span-4 space-y-4">
              <h4 className="font-serif text-sm font-bold uppercase tracking-wider text-brand-accent">
                Kontakt stacjonarny
              </h4>
              <ul className="space-y-3 text-sm text-brand-bg/85">
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-brand-accent flex-shrink-0 mt-0.5" />
                  <span>
                    Strażacka 13A, <br />
                    57-500 Bystrzyca Kłodzka
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-brand-accent" />
                  <a href="tel:607407823" className="hover:text-brand-accent transition-colors">607 407 823</a>
                </li>
              </ul>

              {/* Social networks icons bottom */}
              <div className="flex items-center gap-3 pt-2">
                <a
                  href="https://www.facebook.com/profile.php?id=61591055777612"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-brand-bg hover:bg-brand-primary hover:text-white hover:border-brand-primary transition-colors duration-300"
                  aria-label="Facebook link"
                  id="footer-fb-link"
                >
                  <Facebook className="w-4.5 h-4.5" />
                </a>
                <a
                  href="https://www.instagram.com/swojskie_smaki_damian_sowa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-brand-bg hover:bg-brand-primary hover:text-white hover:border-brand-primary transition-colors duration-300"
                  aria-label="Instagram link"
                  id="footer-ig-link"
                >
                  <Instagram className="w-4.5 h-4.5" />
                </a>
              </div>
            </div>

          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-brand-bg/50 gap-4">
            <div>
              &copy; 2026 Swojskie Smaki Damian Sowa. Wszystkie prawa zastrzeżone.
            </div>
            <div className="flex gap-4">
              <span>Bystrzyca Kłodzka, Strażacka 13A</span>
              <span className="hidden sm:inline">|</span>
              <span>Tradycja • Jakość • Świeżość</span>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}
