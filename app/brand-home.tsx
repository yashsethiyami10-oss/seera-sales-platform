import Image from "next/image";
import Link from "next/link";
import s from "./brand-home.module.css";

/**
 * Public face of seeradetergent.in for visitors who are not signed in (redesigned 2026-12-06 on the
 * Founder's instruction: a professional brand page with 3D detergent animation, full details, the
 * customer-care number, and staff / sales logins). Meta reviews the WhatsApp display name "Seera"
 * against this website, so the brand, the legal entity behind it and how to reach it stay on the page
 * (legal line in the footer, once, small). Legal details: Seera's COMPANY billing profile.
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

const PRODUCTS = [
  { name: "Seera Jumbo Blue", hi: "सीरा जंबो ब्लू", kind: "Detergent cake", size: "180 g", mrp: "₹10", tone: "blue", note: "Ziddi daag par bhaari: bharpoor jhaag, hand aur bucket wash" },
  { name: "Seera White", hi: "सीरा व्हाइट", kind: "Detergent cake", size: "160 g", mrp: "₹10", tone: "white", note: "Safed kapdon ki chamak, haath par naram" },
  { name: "Yuva", hi: "युवा", kind: "Detergent cake", size: "170 g", mrp: "₹10", tone: "green", note: "Roz ki dhulai ka bharosemand saathi" },
  { name: "Sarv Shaktiman Powder", hi: "सर्व शक्तिमान पाउडर", kind: "Detergent powder", size: "1 kg", mrp: "₹75", tone: "red", note: "Machine aur bucket, dono ke liye taqatwar safai" },
  { name: "Aatmanirbhar Powder", hi: "आत्मनिर्भर पाउडर", kind: "Washing powder", size: "120 g", mrp: "₹10", tone: "navy", note: "₹10 mein poori dhulai: kirana counter ka best-seller" },
  { name: "Shine Plus", hi: "शाइन प्लस", kind: "Detergent powder", size: "1 · 3 · 5 kg", mrp: "from ₹70", tone: "gold", note: "Family pack: kam daam, zyada dhulai" },
  { name: "Seera Bartan Tub", hi: "सीरा बर्तन टब", kind: "Dishwash bar", size: "300 g", mrp: "₹20", tone: "lime", note: "Chikna pan aur jale daag, ek ragad mein saaf" },
];

const WHY = [
  { icon: "🫧", title: "Bharpoor jhaag", text: "Thode se mein zyada jhaag: har ragad mein asar dikhe." },
  { icon: "💪", title: "Ziddi daag par bhaari", text: "Mitti, tel, chai, haldi: Sarv Shaktiman formula sab par kaam kare." },
  { icon: "₹", title: "₹10 se shuru", text: "Har ghar ki pahunch mein: kirana counter pe tez bikne wale packs." },
  { icon: "🏭", title: "Apni factory, Rajasthan", text: "Gangapur (Bhilwara) mein bana, taaza maal aur steady supply." },
];

const STEPS = [
  { n: "1", title: "Call ya WhatsApp karein", text: "Apna naam, town aur supply area batayein." },
  { n: "2", title: "Rate list + scheme paayein", text: "Aapke area ke liye distributor margin aur har mahine ki scheme." },
  { n: "3", title: "Pehla order, tez delivery", text: "Factory se seedha maal, retailer launch mein poori madad." },
];

const GALLERY = [
  { src: "/whatsapp/seera-04-jumbo-blue.jpg", alt: "Seera Jumbo Blue detergent cake: ziddi daag par bhaari" },
  { src: "/whatsapp/seera-06-range.jpg", alt: "Seera range 2026: cake, powder aur bartan tub" },
  { src: "/whatsapp/seera-05-white.jpg", alt: "Seera White detergent cake" },
  { src: "/whatsapp/seera-07-offer.jpg", alt: "Seera retailer offer" },
];

function Bubbles() {
  return (
    <div className={s.bubbles} aria-hidden>
      {Array.from({ length: 18 }, (_, i) => <span key={i} style={{ ["--i" as string]: i }} />)}
    </div>
  );
}

function Cake3D() {
  return (
    <div className={s.stage} aria-hidden>
      <div className={s.halo} />
      <div className={s.ring} />
      <div className={s.cake}>
        <div className={`${s.face} ${s.front}`}>
          <span className={s.burst}>₹10</span>
          <span className={s.packLogo}>सीरा</span>
          <span className={s.packJumbo}>JUMBO</span>
          <span className={s.packSub}>Detergent Cake · 180 g</span>
        </div>
        <div className={`${s.face} ${s.back}`}><span className={s.packLogo}>सीरा</span><span className={s.packSub}>सर्व शक्तिमान</span></div>
        <div className={`${s.face} ${s.right}`}><span className={s.sideLogo}>सीरा</span></div>
        <div className={`${s.face} ${s.left}`}><span className={s.sideLogo}>सीरा</span></div>
        <div className={`${s.face} ${s.top}`} />
        <div className={`${s.face} ${s.bottom}`} />
      </div>
      <div className={s.pouch}>
        <span className={s.pouchLogo}>सीरा</span>
        <span className={s.pouchName}>सर्व शक्तिमान</span>
        <span className={s.pouchSize}>1 kg</span>
      </div>
      <div className={s.foam}>{Array.from({ length: 14 }, (_, i) => <i key={i} style={{ ["--i" as string]: i }} />)}</div>
      <div className={s.pedestal} />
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
              Detergent cake, powder aur dishwash: ek brand, poori safai. ₹10 se shuru, Rajasthan ki apni factory se,
              super stockist, distributor aur retailer network ke through.
            </p>
            <div className={s.ctaRow}>
              <a className={s.ctaGold} href={WA_DEALER}>Distributor baniye →</a>
              <a className={s.ctaGhost} href={SEERA_LEGAL.careLink}>📞 Customer care: {SEERA_LEGAL.careDisplay}</a>
            </div>
            <ul className={s.chips}>
              <li>🫧 Bharpoor jhaag</li><li>✋ Hand &amp; bucket wash</li><li>₹10 packs</li>
            </ul>
          </div>
          <Cake3D />
        </section>

        <section className={s.strip} aria-label="Seera at a glance">
          <div><b>7</b><span>products in the range</span></div>
          <div><b>₹10</b><span>se shuru</span></div>
          <div><b>RJ + UP</b><span>supply network</span></div>
          <div><b>Har mahine</b><span>trade scheme</span></div>
        </section>

        <section id="products" className={s.section}>
          <p className={s.kicker}>Seera Range 2026</p>
          <h2>Ek brand, <em>poori safai</em></h2>
          <p className={s.sub}>Kirana counter ki poori shelf: cake, powder aur bartan bar.</p>
          <div className={s.grid}>
            {PRODUCTS.map((p) => (
              <article key={p.name} className={`${s.card} ${s[`tone_${p.tone}`]}`}>
                <div className={s.cardArt} aria-hidden>
                  <div className={s.miniPack}><span>{p.hi}</span></div>
                </div>
                <div className={s.cardBody}>
                  <p className={s.cardKind}>{p.kind}</p>
                  <h3>{p.name}</h3>
                  <p className={s.cardNote}>{p.note}</p>
                  <div className={s.cardMeta}><span>{p.size}</span><strong>MRP {p.mrp}</strong></div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="why" className={`${s.section} ${s.why}`}>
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
            <div className={s.shelf}>
              <span className={`${s.box} ${s.b1}`}>सीरा</span>
              <span className={`${s.box} ${s.b2}`}>सर्व शक्तिमान</span>
              <span className={`${s.box} ${s.b3}`}>आत्मनिर्भर</span>
              <span className={`${s.box} ${s.b4}`}>युवा</span>
            </div>
          </div>
        </section>

        <section id="contact" className={`${s.section} ${s.contact}`}>
          <div className={s.contactCard}>
            <h2>Customer care</h2>
            <p>Koi bhi sawaal, order ya shikayat: seedha call karein.</p>
            <a className={s.bigPhone} href={SEERA_LEGAL.careLink}>📞 {SEERA_LEGAL.careDisplay}</a>
            <p className={s.small}>Subah 9 se shaam 7 baje tak</p>
          </div>
          <div className={s.contactCard}>
            <h2>Trade &amp; distributor enquiry</h2>
            <p>WhatsApp par naam, town aur supply area bhejiye.</p>
            <a className={s.waBtn} href={WA_DEALER}>WhatsApp {SEERA_LEGAL.whatsapp}</a>
            <p className={s.small}>Factory: {SEERA_LEGAL.address}</p>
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
