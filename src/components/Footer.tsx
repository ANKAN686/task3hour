const footerLinks = [
  {
    title: "For Shoppers",
    links: ["Shop By Curator", "Shop By Circle", "Shop By Brand", "Shop By Category"],
  },
  {
    title: "For Creators",
    links: ["Digital Shops", "Affiliate Links", "Brand Partnerships", "Apply to be a Creator"],
  },
  {
    title: "For Brands",
    links: ["Discover", "Engage", "Track", "Amplify"],
  },
  {
    title: "Explore",
    links: ["Blog", "About Us", "Careers", "Contact Us"],
  },
];

const Footer = () => {
  return (
    <footer className="border-t border-border/30 bg-secondary/30">
      <div className="px-6 md:px-12 lg:px-20 py-16 md:py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-16">
          {footerLinks.map((col) => (
            <div key={col.title}>
              <h4 className="font-body text-sm font-semibold text-foreground mb-4">
                {col.title}
              </h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-border/30 flex flex-col md:flex-row justify-between items-center gap-4">
          <a href="/" className="font-display text-xl font-bold text-foreground">
            curate
          </a>
          <p className="font-body text-xs text-muted-foreground">
            © 2026 Curate, Inc. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
