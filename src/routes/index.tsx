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

/** The AI Call Agent widget mounts inside #ai-call-agent (see AGENTS.md). */
function AgentCard() {
  return (
    <div id="talk-to-agent" className="w-full max-w-md rounded-md border border-gold/40 bg-forest/85 p-6 text-primary-foreground shadow-2xl backdrop-blur-md">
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
  return (
    <div className="bg-background font-sans text-foreground">
      <header className="fixed inset-x-4 top-4 z-30 mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full border border-gold/40 bg-forest/95 px-5 py-3 text-primary-foreground shadow-xl backdrop-blur-md md:inset-x-8 md:px-7">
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
          <Button asChild className="rounded-full bg-gold text-forest hover:bg-gold hover:brightness-110"><a href="#talk-to-agent" title="Talk to our Advisor today"><Phone className="h-4 w-4" /><span>Talk to an adviser</span></a></Button>
        </nav>
      </header>

      <section id="home" className="relative min-h-screen overflow-hidden">
        <img src={HERO} alt="Terra Golf Collection villas on the golf course" className="absolute inset-0 h-full w-full object-cover" fetchPriority="high" />
        <div className="absolute inset-0 bg-linear-to-r from-forest/90 via-forest/60 to-forest/20" />
        <div className="relative mx-auto grid min-h-screen max-w-7xl items-center gap-10 px-6 pb-16 pt-28 md:px-12 lg:grid-cols-[1fr_auto]">
          <div className="max-w-2xl text-primary-foreground">
            <p className="text-sm uppercase tracking-[0.3em] text-gold">Jumeirah Golf Estates · Dubai</p>
            <h1 className="mt-4 font-display text-6xl leading-none md:text-7xl">Taraf Terra Golf Collection</h1>
            <p className="mt-6 text-lg text-primary-foreground/85">A limited collection of 84 exquisite luxury villas and townhouses seamlessly integrated into the lush, rolling greens of the prestigious Jumeirah Golf Estates.</p>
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

      <section id="overview" className="mx-auto max-w-7xl px-6 py-24 md:px-12">
        <p className="text-sm uppercase tracking-[0.3em] text-gold">Overview</p>
        <h2 className="mt-3 max-w-3xl font-display text-5xl">Townhouses & villas in <em>Jumeirah Golf Estates</em></h2>
        <p className="mt-5 max-w-2xl text-muted-foreground">This exclusive residential enclave brings contemporary luxury into harmony with nature. Every residence features views of the sprawling verdant golf course.</p>
        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map(([t, d, img], i) => (
            <article key={t}>
              <img src={img} alt={t} loading="lazy" className="aspect-[4/5] w-full rounded-sm object-cover" />
              <p className="mt-4 font-display text-gold">0{i + 1}</p>
              <h3 className="font-display text-2xl">{t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{d}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="residences" className="bg-forest py-24 text-primary-foreground">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <p className="text-sm uppercase tracking-[0.3em] text-gold">Floor plans & prices</p>
          <h2 className="mt-3 font-display text-5xl">Choose your <em>residence</em></h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {units.map(([t, sq, price, img]) => (
              <article key={t} className="overflow-hidden rounded-sm bg-primary-foreground/5">
                <img src={img} alt={t} loading="lazy" className="aspect-[4/3] w-full object-cover" />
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

      <section id="gallery" className="mx-auto max-w-7xl px-6 py-24 md:px-12">
        <h2 className="font-display text-5xl">Life at <em>Terra Golf Collection</em></h2>
        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {gallery.map((g) => <img key={g} src={g} alt="Terra Golf Collection" loading="lazy" className="aspect-square w-full rounded-sm object-cover" />)}
        </div>
      </section>

      <section id="payment-plan" className="bg-secondary py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 md:px-12 lg:grid-cols-2">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-gold">Payment plan</p>
            <h2 className="mt-3 font-display text-5xl">Secure your residence with <em>just 10% down</em></h2>
            <p className="mt-5 text-muted-foreground">A flexible milestone payment plan designed to provide maximum financial agility throughout construction.</p>
            <div className="mt-8 rounded-sm border border-border bg-background p-6 text-sm">
              {[["6 Bedroom Townhouses from", "AED 7,200,000"], ["DLD registration fee (4%)", "AED 288,000"], ["Price plus DLD fee", "AED 7,488,000"]].map(([k, v]) => (
                <div key={k} className="flex justify-between border-b border-border py-2 last:border-0"><span>{k}</span><strong>{v}</strong></div>
              ))}
            </div>
          </div>
          <ol className="grid gap-4">
            {[["10%", "Down payment", "On booking", "AED 720,000"], ["50%", "During construction", "Until Q2 2027", "AED 3,600,000"], ["40%", "Upon handover", "Q2 2027", "AED 2,880,000"]].map(([p, t, w, a]) => (
              <li key={t} className="flex items-center gap-6 rounded-sm bg-background p-6">
                <span className="font-display text-5xl text-gold">{p}</span>
                <div className="flex-1"><h3 className="font-medium">{t}</h3><p className="text-sm text-muted-foreground">{w}</p></div>
                <span className="font-display text-xl">{a}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="amenities" className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 md:px-12 lg:grid-cols-2">
        <img src={gallery[2]} alt="Terra Golf Collection amenities, artist's impression" loading="lazy" className="aspect-[4/3] w-full rounded-sm object-cover" />
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-gold">Amenities</p>
          <h2 className="mt-3 font-display text-5xl">Resort-inspired leisure</h2>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {amenities.map((a) => <li key={a} className="flex items-center gap-2"><Check className="h-4 w-4 text-gold" />{a}</li>)}
          </ul>
        </div>
      </section>

      <section className="bg-forest py-20 text-center text-primary-foreground">
        <h2 className="font-display text-5xl">Questions? Our adviser is on the line.</h2>
        <p className="mx-auto mt-4 max-w-xl text-primary-foreground/75">Prices, availability, the brochure or a video tour — just ask.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a href="#talk-to-agent" className="inline-flex items-center gap-2 rounded-sm bg-gold px-6 py-3 font-medium text-forest"><Mic className="h-5 w-5" /> Talk to the AI adviser</a>
          <a href="https://wa.me/971508770544?text=Hello%2C%20I%20am%20interested%20in%20Terra%20Golf%20Collection." className="inline-flex items-center gap-2 rounded-sm border border-gold/60 px-6 py-3"><MessageCircle className="h-5 w-5" /> Chat on WhatsApp</a>
          <a href="#talk-to-agent" className="inline-flex items-center gap-2 rounded-sm border border-gold/60 px-6 py-3"><Download className="h-5 w-5" /> Request the brochure</a>
        </div>
        <p className="mt-16 text-xs text-primary-foreground/50">*Golden Visa eligibility subject to UAE regulations. Images are artist's impressions.</p>
      </section>
    </div>
  );
}
