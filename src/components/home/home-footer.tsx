import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { company } from "@/data/site";
import { FooterSocialLinks } from "@/components/footer";

const links = ["Home", "Products", "Solutions", "Quality", "Projects", "News", "About", "Contact"];

export function HomeFooter() {
  return (
    <footer className="home-footer">
      <Image src="/assets/images/footer-world-map.webp" alt="" fill className="home-footer-map" sizes="100vw" />
      <div className="home-footer-grid">
        <div className="home-footer-brand">
          <Link href="/" aria-label="GRIMM PUMP home"><strong>GRIMM<span>PUMP</span></strong><small>PUMPING A SAFER TOMORROW</small></Link>
        </div>
        <div className="home-footer-links"><h3>Quick Links</h3><nav>{links.map((label) => <Link key={label} href={label === "Home" ? "/" : label === "Solutions" ? "/applications" : label === "Quality" ? "/certificates" : `/${label.toLowerCase()}`}>{label}</Link>)}</nav></div>
        <div className="home-footer-contact"><h3>Contact Us</h3><p><MapPin />{company.address}</p><p><Phone />{company.phone}</p><p><Mail />{company.email}</p><p>◎ {company.website}</p></div>
        <div className="home-footer-social">
          <h3>Follow Us</h3>
          <FooterSocialLinks placement="home_footer_social" />
          <span>A SAFER WORLD<br />THROUGH<br />RELIABLE FIRE PROTECTION</span>
        </div>
      </div>
      <div className="home-footer-bottom"><span>© {new Date().getFullYear()} GRIMM PUMP. All rights reserved.</span><span><Link href="/privacy">Privacy Policy</Link><Link href="/terms">Terms of Use</Link><Link href="/sitemap.xml">Site Map</Link></span></div>
    </footer>
  );
}
