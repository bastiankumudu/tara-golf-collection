import { useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Phone, Mic, Check, MessageCircle, Download, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";

const B = "https://taraf.salescentre.com/_vercel/image?url=";
const wf = (id: string) =>
  `${B}${encodeURIComponent(`https://ijsgdia0icdwad83.public.blob.vercel-storage.com/webflow/6970fa8954f3eb18aa0ae2f2/${id}`)}&w=1080&q=70`;
const HERO = `${B}%2Fimages%2Fprojects%2Fterra-golf-collection%2Fhero.webp&w=1920&q=80`;

const features = [
  ["Prestigious Golf Course Integration", "A limited release of only 84 residences built directly along the fairways of an internationally acclaimed championship course.", wf("6a4f5e6bd6f0d5e098f1c09e_image%20389.jpg")],
  ["Golf Course Views", "Panoramic views across the verdant green landscape of the golf course.", wf("6a4f5e69f6da81ba30f1113f_image%20385.jpg")],
  ["Extensive Residential Footprints", "Standalone villas, twin villas and townhouses from 4,600 to 8,300 sq ft.", wf("6a4f5e67db7848e43a1f6b6a_image%20392.jpg")],
  ["Bespoke Underground Basements", "Customisable basements with provisions for private cinemas, bars and fitness spaces.", wf("6a4f5e69f3911afec0c328d3_image%20379.jpg")],
] as const;

const units = [
  ["6 Bedroom Townhouses", "4,670", "7,200,000", wf("6a4f5e6609e6c069d88f3a41_image%20409.jpg")],
  ["6 Bedroom Twin Villas", "6,433", "10,000,000", wf("6a4f5e66cbca00bee478552c_image%20403.jpg")],
  ["6 Bedroom Standalone Villas", "8,034", "18,800,000", wf("6a4f5e67db7848e43a1f6b6a_image%20392.jpg")],
] as const;

const gallery = ["6a4f5e675f91565e7ea8b3ff_image%20406.jpg", "6a4f5e69acf70447a614285a_image%20394.jpg", "6a4f5e66507b2e205971f6fd_image%20390.jpg", "6a4f5e69c15775d4df1744c7_image%20397.jpg"].map(wf);

const amenities = ["Championship Golf Courses", "Bespoke Private Cinema", "Personal Gym Space", "Panoramic Sky Lounge", "European Tour Performance Institute", "Private Entertainment Bar", "Verdant Private Backyard"];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Terra Golf Collection — Luxury Villas in Jumeirah Golf Estates" },
      { name: "description", content: "84 luxury villas and townhouses from AED 7.2M. 60/40 plan, handover Q2 2027. Talk to our AI sales adviser now." },
      { property: "og:title", content: "Terra Golf Collection — Jumeirah Golf Estates" },
      { property: "og:description", content: "84 luxury villas and townhouses from AED 7.2M. Talk to our AI sales adviser 24/7." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: HERO },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: HERO },
    ],
  }),
  component: Index,
});

function useParallax() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const reset = () => {
      elements.forEach((element) => element.style.setProperty("--parallax-y", "0px"));
    };

    const update = () => {
      frame = 0;
      if (reducedMotion.matches) {
        reset();
        return;
      }

      elements.forEach((element) => {
        const container = element.parentElement;
        if (!container) return;
        const rect = container.getBoundingClientRect();
        if (rect.bottom < -100 || rect.top > window.innerHeight + 100) return;

        const speed = Number(element.dataset["parallaxSpeed"] ?? 0.08);
        const limit = Number(element.dataset["parallaxLimit"] ?? 48);
        const distance = window.innerHeight / 2 - (rect.top + rect.height / 2);
        const offset = Math.max(-limit, Math.min(limit, distance * speed));
        element.style.setProperty("--parallax-y", `${offset.toFixed(2)}px`);
      });
    };

    const requestUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    const handleMotionPreference = () => {
      reset();
      requestUpdate();
    };

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    reducedMotion.addEventListener("change", handleMotionPreference);

    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      reducedMotion.removeEventListener("change", handleMotionPreference);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);
}

function ParallaxImage({ src, alt, className, speed = 0.08 }: { src: string; alt: string; className: string; speed?: number }) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <img src={src} alt={alt} loading="lazy" data-parallax data-parallax-speed={speed} className="parallax-media h-full w-full object-cover" />
    </div>
  );
}

/** The AI Call Agent widget mounts inside #ai-call-agent (see AGENTS.md). */
function AgentCard() {
  return (
    <div id="talk-to-agent" className="w-full max-w-md rounded-xl border border-gold/40 bg-forest/85 p-5 text-primary-foreground shadow-2xl backdrop-blur-md sm:p-6">
      <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-gold">
        <span className="relative flex h-2.5 w-2.5"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-75" /><span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-gold" /></span>
        AI sales adviser · online now
      </div>
      <h2 className="mt-3 font-display text-3xl leading-tight">Talk to our sales adviser — instantly</h2>
      <p className="mt-2 text-sm text-primary-foreground/80">Ask about prices, availability, floor plans or the payment plan. Answers in seconds, 24/7, in your language, and books appointments for you.</p>
      <div id="ai-call-agent" data-testid="ai-call-agent" className="mt-5">
        <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
          <label className="block text-xs uppercase tracking-wider text-primary-foreground/70">Name<input type="text" name="name" autoComplete="name" data-call-name required className="mt-1 w-full rounded-sm border border-gold/40 bg-forest/60 px-3 py-2.5 text-sm text-primary-foreground placeholder:text-primary-foreground/40 focus:border-gold focus:outline-hidden aria-[invalid=true]:border-red-400" /></label>
          <label className="block text-xs uppercase tracking-wider text-primary-foreground/70">Email<input type="email" name="email" autoComplete="email" data-call-email required className="mt-1 w-full rounded-sm border border-gold/40 bg-forest/60 px-3 py-2.5 text-sm text-primary-foreground placeholder:text-primary-foreground/40 focus:border-gold focus:outline-hidden aria-[invalid=true]:border-red-400" /></label>
          <label className="block text-xs uppercase tracking-wider text-primary-foreground/70">Phone<input type="tel" name="phone" autoComplete="tel" placeholder="+971 50 123 4567" data-call-phone required className="mt-1 w-full rounded-sm border border-gold/40 bg-forest/60 px-3 py-2.5 text-sm text-primary-foreground placeholder:text-primary-foreground/40 focus:border-gold focus:outline-hidden aria-[invalid=true]:border-red-400" /></label>
          <Button type="button" data-call-button className="site-control flex h-auto w-full items-center justify-center gap-2 rounded-xl bg-gold px-5 py-3.5 font-medium text-forest transition hover:bg-gold hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50">
            <Mic className="h-5 w-5" /> Call the adviser now
          </Button>
          <p className="text-center text-xs text-primary-foreground/60">Talk in your browser — allow microphone access when asked.</p>
        </form>
      </div>
    </div>
  );
}

function Index() {
  useParallax();

  return (
    <div className="overflow-x-clip bg-background font-sans text-foreground">
      <header className="fixed inset-x-3 top-3 z-30 mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full border border-gold/40 bg-forest/95 px-4 py-3 text-primary-foreground shadow-xl backdrop-blur-md sm:inset-x-4 sm:top-4 sm:px-5 md:inset-x-8 md:px-7">
        <a href="#home" aria-label="Taraf home" className="shrink-0 font-display text-2xl">TARAF</a>
        <nav aria-label="Main menu" className="flex min-w-0 items-center gap-1">
          <details className="relative lg:hidden">
            <summary aria-label="Open navigation menu" title="Navigation menu" className="flex size-9 cursor-pointer list-none items-center justify-center rounded-full text-primary-foreground hover:bg-primary-foreground/10 [&::-webkit-details-marker]:hidden"><Menu className="size-5" /></summary>
            <div className="absolute right-0 top-12 flex w-48 flex-col rounded-md border border-gold/40 bg-forest p-2">
              {[["Overview", "overview"], ["Residences", "residences"], ["Gallery", "gallery"], ["Payment plan", "payment-plan"], ["Amenities", "amenities"]].map(([label, id]) => (
                <Button key={id} asChild variant="ghost" className="justify-start text-primary-foreground hover:bg-primary-foreground/10 hover:text-gold"><a href={`#${id}`} onClick={(event) => { event.currentTarget.closest("details")?.removeAttribute("open"); }}>{label}</a></Button>
              ))}
            </div>
          </details>
          <div className="hidden items-center gap-1 lg:flex">
            {[["Overview", "overview"], ["Residences", "residences"], ["Gallery", "gallery"], ["Payment plan", "payment-plan"], ["Amenities", "amenities"]].map(([label, id]) => (
              <Button key={id} asChild variant="ghost" className="rounded-full text-primary-foreground hover:bg-primary-foreground/10 hover:text-gold"><a href={`#${id}`}>{label}</a></Button>
            ))}
          </div>
          <span className="relative flex shrink-0 items-center">
            <span aria-hidden className="call-ring pointer-events-none absolute inset-0 rounded-full bg-gold/45" />
            <a href="#talk-to-agent" aria-label="Talk to our sales team, available 24/7" title="Talk to our Advisor today" className="call-toggle group relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-full bg-gold text-forest shadow-lg shadow-gold/25 transition-[width,background-color,box-shadow] duration-500 ease-out hover:w-44 hover:brightness-110 focus-visible:w-44 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-gold">
              <Phone className="call-icon h-5 w-5 shrink-0" />
              <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-medium opacity-0 transition-[max-width,opacity,margin] duration-500 ease-out group-hover:ml-2.5 group-hover:max-w-36 group-hover:opacity-100 group-focus-visible:ml-2.5 group-focus-visible:max-w-36 group-focus-visible:opacity-100">Sales Team 24/7</span>
            </a>
          </span>
        </nav>
      </header>

      <section id="home" className="relative min-h-[100svh] overflow-hidden">
        <img src={HERO} alt="Terra Golf Collection villas on the golf course" data-parallax data-parallax-speed="0.14" data-parallax-limit="72" className="parallax-media absolute inset-0 h-full w-full object-cover" fetchPriority="high" />
        <div className="absolute inset-0 bg-linear-to-b from-forest/85 via-forest/55 to-forest/80 sm:bg-linear-to-r sm:from-forest/90 sm:via-forest/60 sm:to-forest/20" />
        <div className="relative mx-auto grid min-h-[100svh] max-w-7xl items-center gap-10 px-5 pb-14 pt-24 sm:px-6 sm:pb-16 sm:pt-28 md:px-12 lg:grid-cols-[minmax(0,1fr)_auto]">
          <div className="min-w-0 max-w-2xl text-primary-foreground">
            <p className="text-xs uppercase tracking-[0.22em] text-gold sm:text-sm sm:tracking-[0.3em]">Jumeirah Golf Estates · Dubai</p>
            <h1 className="mt-4 font-display text-5xl leading-none sm:text-6xl md:text-7xl">Taraf Terra Golf Collection</h1>
            <p className="mt-6 text-base text-primary-foreground/85 sm:text-lg">A limited collection of 84 exquisite luxury villas and townhouses seamlessly integrated into the lush, rolling greens of the prestigious Jumeirah Golf Estates.</p>
            <p className="mt-4 text-gold">From AED 7.2M · 60/40 plan · Handover Q2 2027</p>
            <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-primary-foreground/20 pt-6 sm:grid-cols-4">
              {[["Starting price", "AED 7.2M"], ["Payment plan", "60 / 40"], ["Handover", "Q2 2027"], ["Golden Visa", "Eligible*"]].map(([k, v]) => (
                <div key={k}><dt className="text-xs uppercase tracking-wider text-primary-foreground/60">{k}</dt><dd className="mt-1 font-display text-2xl">{v}</dd></div>
              ))}
            </dl>
          </div>
          <AgentCard />
        </div>
      </section>

      <section id="overview" className="mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-20 md:px-12 md:py-24">
        <p className="text-sm uppercase tracking-[0.3em] text-gold">Overview</p>
        <h2 className="mt-3 max-w-3xl font-display text-4xl sm:text-5xl">Townhouses & villas in <em>Jumeirah Golf Estates</em></h2>
        <p className="mt-5 max-w-2xl text-muted-foreground">This exclusive residential enclave brings contemporary luxury into harmony with nature. Every residence features views of the sprawling verdant golf course.</p>
        <div className="mt-10 grid gap-8 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(([t, d, img], i) => (
            <article key={t} className="min-w-0">
              <ParallaxImage src={img} alt={t} className="aspect-[4/5] w-full rounded-sm" />
              <p className="mt-4 font-display text-gold">0{i + 1}</p>
              <h3 className="font-display text-2xl">{t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{d}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="residences" className="bg-forest py-16 text-primary-foreground sm:py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 md:px-12">
          <p className="text-sm uppercase tracking-[0.3em] text-gold">Floor plans & prices</p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl">Choose your <em>residence</em></h2>
          <div className="mt-10 grid gap-8 sm:mt-12 md:grid-cols-3">
            {units.map(([t, sq, price, img]) => (
              <article key={t} className="min-w-0 overflow-hidden rounded-sm bg-primary-foreground/5">
                <ParallaxImage src={img} alt={t} className="aspect-[4/3] w-full" speed={0.06} />
                <div className="p-6">
                  <span className="text-xs uppercase tracking-wider text-gold">Available</span>
                  <h3 className="mt-2 font-display text-2xl">{t}</h3>
                  <p className="text-sm text-primary-foreground/70">From {sq} sq ft</p>
                  <p className="mt-4 font-display text-3xl">AED {price}</p>
                  <p className="text-xs text-primary-foreground/60">Excl. 4% DLD fee · Golden Visa eligible*</p>
                  <Button asChild variant="link" className="mt-5 h-auto whitespace-normal px-0 text-gold"><a href="#talk-to-agent"><Phone className="h-4 w-4" /> Talk to our Advisor today</a></Button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="gallery" className="mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-20 md:px-12 md:py-24">
        <h2 className="font-display text-4xl sm:text-5xl">Life at <em>Terra Golf Collection</em></h2>
        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
          {gallery.map((g, index) => <ParallaxImage key={g} src={g} alt={`Terra Golf Collection residence view ${index + 1}`} className="aspect-square w-full rounded-sm" speed={0.05} />)}
        </div>
      </section>

      <section id="payment-plan" className="bg-secondary py-16 sm:py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-6 md:px-12 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-gold">Payment plan</p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl">Secure your residence with <em>just 10% down</em></h2>
            <p className="mt-5 text-muted-foreground">A flexible milestone payment plan designed to provide maximum financial agility throughout construction.</p>
            <div className="mt-8 rounded-sm border border-border bg-background p-4 text-sm sm:p-6">
              {[["6 Bedroom Townhouses from", "AED 7,200,000"], ["DLD registration fee (4%)", "AED 288,000"], ["Price plus DLD fee", "AED 7,488,000"]].map(([k, v]) => (
                <div key={k} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-border py-2 last:border-0"><span className="min-w-0">{k}</span><strong className="whitespace-nowrap text-right">{v}</strong></div>
              ))}
            </div>
          </div>
          <ol className="grid gap-4">
            {[["10%", "Down payment", "On booking", "AED 720,000"], ["50%", "During construction", "Until Q2 2027", "AED 3,600,000"], ["40%", "Upon handover", "Q2 2027", "AED 2,880,000"]].map(([p, t, w, a]) => (
              <li key={t} className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 gap-y-1 rounded-sm bg-background p-4 sm:flex sm:gap-6 sm:p-6">
                <span className="row-span-2 font-display text-4xl text-gold sm:text-5xl">{p}</span>
                <div className="min-w-0 sm:flex-1"><h3 className="font-medium">{t}</h3><p className="text-sm text-muted-foreground">{w}</p></div>
                <span className="col-start-2 font-display text-lg sm:col-start-auto sm:text-xl">{a}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="amenities" className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 sm:px-6 sm:py-20 md:px-12 md:py-24 lg:grid-cols-2 lg:gap-12">
        <ParallaxImage src={gallery[2] ?? gallery[0]!} alt="Terra Golf Collection amenities, artist's impression" className="aspect-[4/3] w-full rounded-sm" />
        <div className="min-w-0">
          <p className="text-sm uppercase tracking-[0.3em] text-gold">Amenities</p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl">Resort-inspired leisure</h2>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {amenities.map((a) => <li key={a} className="flex items-center gap-2"><Check className="h-4 w-4 text-gold" />{a}</li>)}
          </ul>
        </div>
      </section>

      <section className="bg-forest px-5 py-16 text-center text-primary-foreground sm:px-6 sm:py-20">
        <h2 className="font-display text-4xl sm:text-5xl">Questions? Our adviser is on the line.</h2>
        <p className="mx-auto mt-4 max-w-xl text-primary-foreground/75">Prices, availability, the brochure or a video tour — just ask.</p>
        <div className="mx-auto mt-8 flex max-w-sm flex-col justify-center gap-3 sm:max-w-none sm:flex-row sm:flex-wrap sm:gap-4">
          <a href="#talk-to-agent" className="inline-flex items-center justify-center gap-2 rounded-xl bg-gold px-6 py-3 font-medium text-forest"><Mic className="h-5 w-5 shrink-0" /> Talk to the AI adviser</a>
          <a href="https://wa.me/971508770544?text=Hello%2C%20I%20am%20interested%20in%20Terra%20Golf%20Collection." className="inline-flex items-center justify-center gap-2 rounded-xl border border-gold/60 px-6 py-3"><MessageCircle className="h-5 w-5 shrink-0" /> Chat on WhatsApp</a>
          <a href="#talk-to-agent" className="inline-flex items-center justify-center gap-2 rounded-xl border border-gold/60 px-6 py-3"><Download className="h-5 w-5 shrink-0" /> Request the brochure</a>
        </div>
        <p className="mx-auto mt-12 max-w-xl text-xs text-primary-foreground/50 sm:mt-16">*Golden Visa eligibility subject to UAE regulations. Images are artist's impressions.</p>
      </section>
    </div>
  );
}
