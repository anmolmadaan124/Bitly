import bitlyLogo from "../assets/bitly-logo-orange.svg";

const Link = ({ children }) => (
  <li className="group relative w-fit cursor-pointer text-white text-[15px]">
    <span>{children}</span>
    <span className="absolute left-0 -bottom-[2px] h-[1px] w-0 bg-white transition-all duration-300 group-hover:w-full"></span>
  </li>
);

export default function Footer() {
  return (
    <footer className="bg-[#071b3a] text-white pt-20 pb-36 relative">

      <div className="max-w-7xl mx-auto px-6">

        {/* TOP LINKS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-10 text-left">

          {/* WHY BITLY */}
          <div>
            <h4 className="text-orange-400 font-bold mb-4">Why Bitly?</h4>
            <ul className="space-y-3">
              <Link>Integrations & API</Link>
              <Link>Enterprise Class</Link>
              <Link>Pricing</Link>
            </ul>
          </div>

          {/* PRODUCTS */}
          <div>
            <h4 className="text-orange-400 font-bold mb-4">Products</h4>
            <ul className="space-y-3">
              <Link>URL Shortener</Link>
              <Link>QR Code Generator</Link>
              <Link>2D Barcodes</Link>
              <Link>Analytics</Link>
              <Link>Pages</Link>

              <li className="pt-4 text-orange-400 font-bold">Features</li>
              <Link>Link-in-bio</Link>
              <Link>Branded Links</Link>
              <Link>Mobile Links</Link>
              <Link>UTM Campaigns</Link>
              <Link>Digital Business Cards</Link>
            </ul>
          </div>

          {/* SOLUTIONS */}
          <div>
            <h4 className="text-orange-400 font-bold mb-4">Solutions</h4>
            <ul className="space-y-3">
              <Link>Retail</Link>
              <Link>Consumer Packaged Goods</Link>
              <Link>Hospitality</Link>
              <Link>Media & Entertainment</Link>
              <Link>Tech Software & Hardware</Link>
              <Link>Healthcare</Link>
              <Link>Insurance</Link>
              <Link>Financial Services</Link>
              <Link>Professional Services</Link>
              <Link>Education</Link>
            </ul>
          </div>

          {/* RESOURCES */}
          <div>
            <h4 className="text-orange-400 font-bold mb-4">Resources</h4>
            <ul className="space-y-3">
              <Link>Blog</Link>
              <Link>Guides & eBooks</Link>
              <Link>Videos & Webinars</Link>
              <Link>Customer Stories</Link>
              <Link>QR Code Inspiration</Link>
              <Link>Gallery</Link>
              <Link>Developers</Link>
              <Link>Apps & Integrations</Link>
              <Link>Help Center</Link>
              <Link>Trust Center</Link>
              <Link>Security Center</Link>
              <Link>Browser Extension</Link>
              <Link>Mobile App</Link>
            </ul>
          </div>

          {/* LEGAL */}
          <div>
            <h4 className="text-orange-400 font-bold mb-4">Legal</h4>
            <ul className="space-y-3">
              <Link>Privacy Policy</Link>
              <Link>Cookie Policy</Link>
              <Link>Terms of Service</Link>
              <Link>Acceptable Use Policy</Link>
              <Link>Code of Conduct</Link>
              <Link>Transparency Report</Link>
            </ul>
          </div>

          {/* COMPANY */}
          <div>
            <h4 className="text-orange-400 font-bold mb-4">Company</h4>
            <ul className="space-y-3">
              <Link>About Bitly</Link>
              <Link>Careers</Link>
              <Link>Inclusion at Bitly</Link>
              <Link>Partners</Link>
              <Link>Press</Link>
              <Link>Contact</Link>
              <Link>Reviews</Link>
              <Link>Accessibility Report</Link>
              <Link>Accessibility Statement</Link>
            </ul>
          </div>

        </div>

        {/* DIVIDER */}
        <div className="border-t border-white/10 my-10" />

        {/* BOTTOM BAR */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-10 md:gap-6 text-center md:text-left">

          {/* LEFT */}
          <div className="flex flex-col md:flex-row items-center gap-4">
            <img src={bitlyLogo} alt="bitly" className="h-10 md:h-12" />
            <span className="text-white text-sm md:text-medium max-w-[280px] md:max-w-none">
              © 2026 Bitly | Handmade in New York City, Berlin, and all over the world.
            </span>
          </div>

          {/* RIGHT */}
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-8">

            {/* SOCIAL ICONS */}
            <div className="flex items-center gap-8 md:gap-6">
              <img src="/x.png" className="w-6 h-6 md:w-8 md:h-8 invert cursor-pointer" />
              <img src="/instagram.png" className="w-6 h-6 md:w-8 md:h-8 invert cursor-pointer" />
              <img src="/facebook.png" className="w-6 h-6 md:w-8 md:h-8 invert cursor-pointer" />
              <img src="/linkedin.png" className="w-6 h-6 md:w-8 md:h-8 invert cursor-pointer" />
            </div>

            {/* COMPLIANCE BADGES */}
            <div className="flex gap-4">
              {[
                { img: "/gdpr.png", title: "GDPR", sub: "COMPLIANT" },
                { img: "/ccpa.png", title: "CCPA", sub: "COMPLIANT" },
                { img: "/soc.png", title: "SOC 2", sub: "TYPE 2" },
              ].map((b) => (
                <div key={b.title} className="bg-[#1e3a5f] rounded-xl px-2 py-2 w-[54px] md:w-[58px] flex flex-col items-center">
                  <img src={b.img} className="h-10 md:h-12 mb-1 object-contain" />
                  <p className="text-[10px] md:text-[11px] font-semibold leading-none">{b.title}</p>
                  <p className="text-[8px] md:text-[9px] text-slate-300 leading-none">{b.sub}</p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </footer>
  );
}
