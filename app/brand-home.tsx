import Image from "next/image";
import Link from "next/link";
import styles from "./(legal)/legal.module.css";

/**
 * Public face of seeradetergent.in for visitors who are not signed in (2026-11-29). Meta reviews the
 * WhatsApp display name "Seera" against this website: it must show the brand, the legal entity
 * behind it and how to reach it. Team members still sign in from here.
 * Legal details: Seera's COMPANY billing profile (seera_billing_profiles).
 */
export const SEERA_LEGAL = {
  brand: "Seera Detergent",
  legalName: "AATMANIRBHAR MANUFACTURES",
  proprietor: "Yash Sethiya",
  gstin: "08GZNPS6419F1ZQ",
  address: "Gangapur, District Bhilwara, Rajasthan 311801, India",
  whatsapp: "+91 82331 11316",
  whatsappLink: "https://wa.me/918233111316",
};

const PRODUCTS = [
  "Seera Blue detergent cake",
  "Seera White detergent cake",
  "Yuva detergent cake",
  "Seera detergent powder",
  "Shine Plus",
  "Aatmanirbhar washing powder",
];

export default function BrandHome() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <Link href="/" className={styles.brandLink}>
          <Image src="/seera logo.png" alt="Seera" width={120} height={93} className={styles.logo} priority />
          <span className={styles.brandName}>Seera Detergent</span>
        </Link>
        <nav className={styles.nav}>
          <a href={SEERA_LEGAL.whatsappLink}>WhatsApp</a>
          <Link href="/login">Team login</Link>
        </nav>
      </header>
      <main className={styles.content}>
        <h1>Seera Detergent</h1>
        <p>
          Seera is a detergent and home-care brand of <strong>{SEERA_LEGAL.legalName}</strong> (Proprietor: {SEERA_LEGAL.proprietor}), made in
          Gangapur, Rajasthan, and sold through super stockists, distributors and retailers across Rajasthan
          and Uttar Pradesh.
        </p>
        <h2>Products</h2>
        <ul>{PRODUCTS.map((p) => <li key={p}>{p}</li>)}</ul>
        <h2>Become a distributor or retailer</h2>
        <p>
          Message us on WhatsApp at <a href={SEERA_LEGAL.whatsappLink}>{SEERA_LEGAL.whatsapp}</a> with your
          name, town and the area you supply. Our team will share the rate list and scheme for your region.
        </p>
        <h2>Contact</h2>
        <p>
          {SEERA_LEGAL.legalName} (brand: {SEERA_LEGAL.brand}), Proprietor: {SEERA_LEGAL.proprietor}<br />
          {SEERA_LEGAL.address}<br />
          WhatsApp: <a href={SEERA_LEGAL.whatsappLink}>{SEERA_LEGAL.whatsapp}</a><br />
          GSTIN: {SEERA_LEGAL.gstin}
        </p>
      </main>
      <footer className={styles.footer}>
        <p>© {new Date().getFullYear()} Seera Detergent, a brand of {SEERA_LEGAL.legalName} (Proprietor: {SEERA_LEGAL.proprietor}).</p>
        <nav className={styles.footerNav}>
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms of Use</Link>
          <Link href="/data-deletion">Data Deletion</Link>
        </nav>
      </footer>
    </div>
  );
}
