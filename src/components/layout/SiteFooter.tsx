import BackToTop from "./BackToTop";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import FooterSocials from "./FooterSocials";
import { emailLink } from "@/data/contactTopics";
import { email, networks, openToWork } from "@/data/availability";
import { footerLinks } from "@/data/footer";
import "./site-footer.css";

const groups = [
  { heading: "Portfolio", links: footerLinks.filter(link => link.href !== "#blog" && link.href !== "#contact") },
  { heading: "More", links: footerLinks.filter(link => link.href === "#blog" || link.href === "#contact") },
];

export default function SiteFooter({ name }: { name: string }) {
  const profiles = new Map(networks.map(({ title, url }) => [title, url] as const));
  if (!profiles.has("Kaggle")) profiles.set("Kaggle", "https://www.kaggle.com/himanshujaiswal078");
  const mail = emailLink(email, "Portfolio enquiry");
  if (mail) profiles.set("Email", mail);
  const links = Array.from(profiles, ([title, url]) => ({ title, url }));
  return (
    <>
      <footer className="hj-site-footer">
        <div className="container-custom">
          <div className="hj-footer-inner">
            <div className="hj-footer-panel">
              <div className="hj-footer-intro">
                <p className="hj-footer-label" data-open={openToWork}>
                  {openToWork ? "Open to internships" : "AI & ML developer"}
                </p>
                <p className="font-heading">Python, computer vision<br />and local AI.</p>
              </div>
              <nav aria-label="Footer">
                {groups.map(({ heading, links }) => (
                  <div key={heading}>
                    <h2 className="hj-footer-label">{heading}</h2>
                    {links.map(({ label, href }) => (
                      <a key={href} href={href}>
                        {label}<ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                ))}
              </nav>
            </div>
            <FooterSocials links={links} />
            <p className="hj-wordmark font-heading" aria-hidden="true">{name}</p>
            <div className="hj-footer-base">
              <small>© 2026 {name}</small>
              <a href="#top">Back to top <ArrowUp size={17} aria-hidden="true" /></a>
            </div>
          </div>
        </div>
      </footer>
      <BackToTop />
    </>
  );
}
