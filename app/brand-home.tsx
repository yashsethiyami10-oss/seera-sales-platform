import Image from "next/image";
import Link from "next/link";
import s from "./brand-home.module.css";

/**
 * Public face of seeradetergent.in for visitors who are not signed in (redesigned 2026-12-06 on the
 * Founder's instruction: real product photos, 3D detergent animation, full details, customer care,
 * staff / sales logins). Meta reviews the WhatsApp display name "Seera" against this website, so the
 * brand, the legal entity behind it and how to reach it stay on the page (legal line in the footer,
 * once, small). Product photos and pack sizes / MRP: Seera · MUV Product Catalogue 2026.
 */
export const SEERA_LEGAL = {
  brand: "Seera Detergent",
  legalName: "AATMANIRBHAR MANUFACTURES",
  proprietor: "Yash Sethiya",
  gstin: "08GZNPS6419F1ZQ",
  address: "Gangapur, District Bhilwara, Rajasthan 311801, India",
  whatsapp: "+91 82331 11316",
  whatsappLink: "https://wa.me/918233111316",
  careDisplay: "+91 89053 40449",
  careLink: "tel:+918905340449",
};

const WA_DEALER = `${SEERA_LEGAL.whatsappLink}?text=${encodeURIComponent("Namaste Seera team, mujhe distributor / retailer banna hai. Mera naam aur town: ")}`;

type Product = { name: string; kind: string; sizes: string; note: string; img: string; w: number; h: number; photo?: boolean; tone: string };
const PRODUCTS: Product[] = [
  { name: "Seera Jumbo Blue", kind: "Detergent cake", sizes: "180 g · MRP ₹10", note: "Ziddi daag par bhaari: hand aur bucket wash", img: "/products/seera-jumbo-blue.jpg", w: 558, h: 356, photo: true, tone: "blue" },
  { name: "Seera White", kind: "Detergent cake", sizes: "160 g · MRP ₹10", note: "Safed kapdon ki roz ki chamak", img: "/products/seera-white.jpg", w: 556, h: 356, photo: true, tone: "white" },
  { name: "Yuva", kind: "Detergent cake", sizes: "210 g · MRP ₹10", note: "Sabse bada bar, ₹10 mein", img: "/products/yuva.jpg", w: 556, h: 356, photo: true, tone: "white" },
  { name: "Sarv Shaktiman Powder", kind: "Detergent powder", sizes: "1 kg · MRP ₹75", note: "Machine aur bucket, dono ke liye", img: "/products/sarv-shaktiman-powder.png", w: 402, h: 518, tone: "red" },
  { name: "Aatmanirbhar Powder", kind: "Detergent powder", sizes: "120 g ₹10 · 300 g ₹20", note: "Pocket-friendly roz ke packs", img: "/products/aatmanirbhar-powder.png", w: 468, h: 659, tone: "navy" },
  { name: "Shine Plus", kind: "Washing powder", sizes: "1 kg ₹70 · 3 kg ₹250 · 5 kg ₹450", note: "Whites aur colours, family packs", img: "/products/shine-plus.png", w: 461, h: 725, tone: "sky" },
  { name: "Seera Bartan Tub", kind: "Dishwash tub", sizes: "300 g ₹20 · 500 g ₹35", note: "Chamakte bartan, kam kharche mein", img: "/products/bartan-tub.png", w: 830, h: 371, tone: "lime" },
];

const CAROUSEL = [
  { src: "/products/sarv-shaktiman-powder.png", w: 402, h: 518, alt: "Seera Sarv Shaktiman detergent powder 1 kg" },
  { src: "/products/yuva-cut.png", w: 631, h: 279, alt: "Yuva detergent cake" },
  { src: "/products/shine-plus.png", w: 461, h: 725, alt: "Shine Plus washing powder" },
  { src: "/products/bartan-tub.png", w: 830, h: 371, alt: "Seera Bartan Tub dishwash" },
  { src: "/products/aatmanirbhar-powder.png", w: 468, h: 659, alt: "Aatmanirbhar detergent powder" },
];

const WHY = [
  { icon: "🫧", title: "Bharpoor jhaag", text: "Thode se mein zyada jhaag: har ragad mein asar dikhe." },
  { icon: "💪", title: "Ziddi daag par bhaari", text: "Mitti, tel, chai, haldi: Sarv Shaktiman formula sab par kaam kare." },
  { icon: "₹", title: "₹10 se shuru", text: "Har ghar ki pahunch mein: kirana counter pe tez bikne wale packs." },
  { icon: "🎁", title: "Har mahine scheme", text: "Distributor aur retailer ke liye har mahine naya trade offer." },
];

const STEPS = [
  { n: "1", title: "Call ya WhatsApp karein", text: "Apna naam, town aur supply area batayein." },
  { n: "2", title: "Rate list + scheme paayein", text: "Aapke area ke liye distributor margin aur har mahine ki scheme." },
  { n: "3", title: "Pehla order, tez delivery", text: "Seedha company se maal, retailer launch mein poori madad." },
];

const GALLERY = [
  { src: "/whatsapp/seera-04-jumbo-blue.jpg", alt: "Seera Jumbo Blue detergent cake: ziddi daag par bhaari" },
  { src: "/whatsapp/seera-06-range.jpg", alt: "Seera range 2026: cake, powder aur bartan tub" },
  { src: "/whatsapp/seera-05-white.jpg", alt: "Seera White detergent cake" },
  { src: "/whatsapp/seera-07-offer.jpg", alt: "Seera retailer offer" },
];

const TICKER = ["सीरा", "सर्व शक्तिमान", "₹10 से शुरू", "भरपूर झाग", "ज़िद्दी दाग़ पर भारी", "Seera", "Shine Plus", "आत्मनिर्भर", "युवा"];

function Bubbles() {
  return (
    <div className={s.bubbles} aria-hidden>
      {Array.from({ length: 22 }, (_, i) => <span key={i} style={{ ["--i" as string]: i }} />)}
    </div>
  );
}

/** 3D carousel of the real packs, spinning on a glowing pedestal with foam. */
function Showcase() {
  return (
    <div className={s.stage} aria-hidden>
      <div className={s.halo} />
      <div className={s.ring} />
      <div className={s.carousel}>
        {CAROUSEL.map((c, i) => (
          <div key={c.src} className={s.slot} style={{ ["--n" as string]: i, ["--count" as string]: CAROUSEL.length }}>
            <Image src={c.src} alt="" width={c.w} height={c.h} sizes="260px" priority={i < 2} />
          </div>
        ))}
      </div>
      <div className={s.foam}>{Array.from({ length: 16 }, (_, i) => <i key={i} style={{ ["--i" as string]: i }} />)}</div>
      <div className={s.pedestal} />
      <span className={s.priceBurst}>सिर्फ़<b>₹10</b>से शुरू</span>
    </div>
  );
}

/** Seera's signature: a stained shirt washed clean by a sweeping foam wave, on loop. */
function StainWash() {
  const shirt = "M60 20 L95 8 Q120 26 145 8 L180 20 L215 60 L190 82 L178 72 L178 190 L62 190 L62 72 L50 82 L25 60 Z";
  return (
    <div className={s.wash} aria-hidden>
      <svg viewBox="0 0 240 200" className={s.shirt}>
        <defs><clipPath id="shirtClip"><path d={shirt} /></clipPath></defs>
        <path d={shirt} fill="#ffffff" stroke="#c9d6ff" strokeWidth="3" />
        <g clipPath="url(#shirtClip)" className={s.stains}>
          <ellipse cx="100" cy="95" rx="22" ry="16" fill="#8a5a2b" opacity=".75" />
          <ellipse cx="150" cy="135" rx="18" ry="12" fill="#c58a1a" opacity=".7" />
          <ellipse cx="118" cy="160" rx="12" ry="9" fill="#5b3b1c" opacity=".6" />
          <ellipse cx="160" cy="80" rx="9" ry="7" fill="#9b2c2c" opacity=".55" />
        </g>
        <g clipPath="url(#shirtClip)"><rect className={s.cleanSweep} x="-240" y="0" width="240" height="200" fill="#ffffff" /></g>
        <path d={shirt} fill="none" stroke="#c9d6ff" strokeWidth="3" />
      </svg>
      <div className={s.waveFoam}>{Array.from({ length: 10 }, (_, i) => <i key={i} style={{ ["--i" as string]: i }} />)}</div>
      <span className={s.sparkle} />
    </div>
  );
}

export default function BrandHome() {
  return (
    <div className={s.page}>
      <header className={s.header}>
        <Link href="/" className={s.brandLink} aria-label="Seera home">
          <span className={s.logoChip}><Image src="/brand/seera-wordmark.png" alt="Seera" width={800} height={546} className={s.logo} priority /></span>
          <Image src="/brand/seera-tagline.png" alt="Sarv Shaktiman" width={900} height={175} className={s.tagline} />
        </Link>
        <nav className={s.nav} aria-label="Main">
          <a href="#products">Products</a>
          <a href="#why">Why Seera</a>
          <a href="#partner">Distributor</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className={s.headActions}>
          <a className={s.callPill} href={SEERA_LEGAL.careLink}>📞 <span>{SEERA_LEGAL.careDisplay}</span></a>
          <details className={s.loginMenu}>
            <summary>Login ▾</summary>
            <div className={s.loginList}>
              <Link href="/login?as=staff"><b>Staff login</b><small>Office, accounts, admin</small></Link>
              <Link href="/login?as=sales"><b>Sales team login</b><small>Sales executives &amp; managers</small></Link>
              <Link href="/login?as=partner"><b>Partner login</b><small>Super stockist, distributor, retailer</small></Link>
            </div>
          </details>
        </div>
      </header>

      <main>
        <section className={s.hero}>
          <Bubbles />
          <div className={s.heroCopy}>
            <p className={s.eyebrow}><span />Seera Detergent · Sarv Shaktiman</p>
            <h1>Ziddi daag par <em>bhaari</em>,<br />har ghar ki <em>pehchaan</em>.</h1>
            <p className={s.lead}>
              Detergent cake, powder aur bartan tub: ek brand, poori safai. ₹10 se shuru, super stockist, distributor
              aur retailer network ke through har dukaan tak.
            </p>
            <div className={s.ctaRow}>
              <a className={s.ctaGold} href={WA_DEALER}>Distributor baniye →</a>
              <a className={s.ctaGhost} href={SEERA_LEGAL.careLink}>📞 Customer care: {SEERA_LEGAL.careDisplay}</a>
            </div>
            <ul className={s.chips}>
              <li>🫧 Bharpoor jhaag</li><li>✋ Hand &amp; bucket wash</li><li>₹10 packs</li>
            </ul>
          </div>
          <Showcase />
        </section>

        <div className={s.ticker} aria-hidden>
          <div className={s.tickerTrack}>
            {[...TICKER, ...TICKER, ...TICKER].map((t, i) => <span key={i}>{t}<b>✦</b></span>)}
          </div>
        </div>

        <section className={s.strip} aria-label="Seera at a glance">
          <div><b>7</b><span>products in the range</span></div>
          <div><b>₹10</b><span>se shuru</span></div>
          <div><b>RJ + UP</b><span>supply network</span></div>
          <div><b>Har mahine</b><span>trade scheme</span></div>
        </section>

        <section id="products" className={s.section}>
          <p className={s.kicker}>Seera Range 2026</p>
          <h2>Ek brand, <em>poori safai</em></h2>
          <p className={s.sub}>Kirana counter ki poori shelf: cake, powder aur bartan tub.</p>
          <div className={s.grid}>
            {PRODUCTS.map((p, i) => (
              <article key={p.name} className={`${s.card} ${s[`tone_${p.tone}`]}`} style={{ ["--d" as string]: i }}>
                <div className={`${s.cardArt} ${p.photo ? s.cardPhoto : ""}`}>
                  <Image src={p.img} alt={`${p.name} ${p.kind}`} width={p.w} height={p.h} sizes="(max-width: 600px) 90vw, 300px" />
                </div>
                <div className={s.cardBody}>
                  <p className={s.cardKind}>{p.kind}</p>
                  <h3>{p.name}</h3>
                  <p className={s.cardNote}>{p.note}</p>
                  <div className={s.cardMeta}><strong>{p.sizes}</strong></div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={`${s.section} ${s.washSection}`}>
          <div className={s.washCopy}>
            <p className={s.kicker}>Ek ragad, daag gayab</p>
            <h2>Daag <em>dikhe</em>, Seera <em>mitaye</em></h2>
            <p className={s.sub}>Chai, haldi, mitti ya tel: Seera ka jhaag kapde ke andar tak jaakar daag uthata hai, aur kapda rehta hai chamakdaar.</p>
            <ul className={s.washList}>
              <li><b>01</b>Jhaag daag tak pahunche</li>
              <li><b>02</b>Ziddi daag dheela pade</li>
              <li><b>03</b>Ek ragad, kapda chamke</li>
            </ul>
          </div>
          <StainWash />
        </section>

        <section id="why" className={s.section}>
          <p className={s.kicker}>Kyun Seera</p>
          <h2>Daam kam, <em>asar zyada</em></h2>
          <div className={s.whyGrid}>
            {WHY.map((w) => (
              <div key={w.title} className={s.whyCard}>
                <span className={s.whyIcon} aria-hidden>{w.icon}</span>
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={s.section} aria-label="Seera campaigns">
          <p className={s.kicker}>Dukan se ghar tak</p>
          <h2>Seera <em>har jagah</em></h2>
          <div className={s.gallery}>
            {GALLERY.map((g) => (
              <figure key={g.src}><Image src={g.src} alt={g.alt} width={1600} height={838} sizes="(max-width: 760px) 100vw, 50vw" /></figure>
            ))}
          </div>
        </section>

        <section id="partner" className={`${s.section} ${s.partner}`}>
          <div className={s.partnerCopy}>
            <p className={s.kicker}>Business opportunity</p>
            <h2>Apne town mein <em>Seera distributor</em> baniye</h2>
            <p className={s.sub}>Achha margin, bharosemand supply aur har mahine scheme. Super stockist, distributor aur retailer: sabke liye.</p>
            <ol className={s.steps}>
              {STEPS.map((st) => (
                <li key={st.n}><span>{st.n}</span><div><b>{st.title}</b><small>{st.text}</small></div></li>
              ))}
            </ol>
            <div className={s.ctaRow}>
              <a className={s.ctaGold} href={WA_DEALER}>WhatsApp par enquiry →</a>
              <a className={s.ctaGhost} href={SEERA_LEGAL.careLink}>📞 {SEERA_LEGAL.careDisplay}</a>
            </div>
          </div>
          <div className={s.partnerArt} aria-hidden>
            <Image className={s.pa1} src="/products/shine-plus.png" alt="" width={461} height={725} sizes="200px" />
            <Image className={s.pa2} src="/products/sarv-shaktiman-powder.png" alt="" width={402} height={518} sizes="200px" />
            <Image className={s.pa3} src="/products/aatmanirbhar-powder.png" alt="" width={468} height={659} sizes="200px" />
            <Image className={s.pa4} src="/products/bartan-tub.png" alt="" width={830} height={371} sizes="260px" />
          </div>
        </section>

        <section id="contact" className={`${s.section} ${s.contact}`}>
          <div className={s.contactCard}>
            <h2>Customer care</h2>
            <p>Koi bhi sawaal, order ya shikayat: seedha call karein.</p>
            <a className={s.bigPhone} href={SEERA_LEGAL.careLink}>📞 {SEERA_LEGAL.careDisplay}</a>
          </div>
          <div className={s.contactCard}>
            <h2>Trade &amp; distributor enquiry</h2>
            <p>WhatsApp par naam, town aur supply area bhejiye.</p>
            <a className={s.waBtn} href={WA_DEALER}>WhatsApp {SEERA_LEGAL.whatsapp}</a>
          </div>
          <div className={s.contactCard}>
            <h2>Team login</h2>
            <p>Seera Sales &amp; Distribution OS</p>
            <div className={s.loginBtns}>
              <Link href="/login?as=staff">Staff login</Link>
              <Link href="/login?as=sales">Sales team login</Link>
              <Link href="/login?as=partner">Partner login</Link>
            </div>
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <div className={s.footTop}>
          <Image src="/brand/seera-wordmark.png" alt="Seera" width={800} height={546} className={s.footLogo} />
          <nav aria-label="Legal">
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms of Use</Link>
            <Link href="/data-deletion">Data Deletion</Link>
          </nav>
        </div>
        <p className={s.legal}>
          © {new Date().getFullYear()} Seera Detergent, a brand of {SEERA_LEGAL.legalName} · Prop. {SEERA_LEGAL.proprietor} · GSTIN {SEERA_LEGAL.gstin} · {SEERA_LEGAL.address}
        </p>
      </footer>
      <a className={s.floatCall} href={SEERA_LEGAL.careLink} aria-label={`Call Seera customer care ${SEERA_LEGAL.careDisplay}`}>📞</a>
    </div>
  );
}
