import { useState, useEffect, useRef } from "react";
import PlatformMenu from "./PlatformMenu";
import SolutionsMenu from "./SolutionsMenu";
import ResourcesMenu from "./ResourcesMenu";
import bitlyLogo from "../assets/bitly-logo.svg";

/* Bitly-style chevron */
const Chevron = ({ open }) => (
  <svg
    width="12"
    height="12"
    viewBox="0 0 12 12"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}
  >
    <path
      d="M3 4.5L6 7.5L9 4.5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/* Bitly-style globe (inline SVG so color works) */
const GlobeIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="10" />
    <line x1="2" y1="12" x2="22" y2="12" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </svg>
);

export default function Navbar() {
  const [activeMenu, setActiveMenu] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSubMenu, setMobileSubMenu] = useState(null);

  const [langOpen, setLangOpen] = useState(false);
  const [langClicked, setLangClicked] = useState(false);
  const langRef = useRef(null);

  const [mobileLangOpen, setMobileLangOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);

    const handleClickOutside = (e) => {
      if (langRef.current && !langRef.current.contains(e.target)) {
        setLangOpen(false);
        setLangClicked(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setMobileSubMenu(null);
  };

  return (
    <>
      <nav
        onMouseLeave={() => setActiveMenu(null)}
        className={`fixed top-0 w-full z-50 h-[72px] md:h-20 transition-all duration-300 ${scrolled || mobileMenuOpen
          ? "bg-[#F7F4EE] text-[#0b1736] shadow-md"
          : "bg-[#0b1736] text-white"
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between h-full">

          {/* LEFT */}
          <div className="flex items-center lg:gap-20">
            <img
              src={bitlyLogo}
              alt="Bitly"
              className="cursor-pointer h-8 md:h-12 lg:ml-14"
              onClick={closeMobileMenu}
            />

            <div className="hidden lg:flex gap-5 text-[17px] ml-10 font-medium">
              <span
                onMouseEnter={() => setActiveMenu("platform")}
                className="cursor-pointer flex items-center gap-1 ml-5"
              >
                Platform
                <Chevron open={activeMenu === "platform"} />
              </span>
              <span
                onMouseEnter={() => setActiveMenu("solutions")}
                className="cursor-pointer flex items-center gap-1"
              >
                Solutions
                <Chevron open={activeMenu === "solutions"} />
              </span>
              <span className="cursor-pointer">Pricing</span>
              <span
                onMouseEnter={() => setActiveMenu("resources")}
                className="cursor-pointer flex items-center gap-1"
              >
                Resources
                <Chevron open={activeMenu === "resources"} />
              </span>
            </div>
          </div>

          {/* RIGHT (Desktop) */}
          <div className="hidden lg:flex items-center gap-6 text-[13px] font-semibold">
            <div
              ref={langRef}
              className="relative"
              onMouseEnter={() => setLangOpen(true)}
              onMouseLeave={() => {
                if (!langClicked) setLangOpen(false);
              }}
            >
              <span
                onClick={() => {
                  setLangOpen(true);
                  setLangClicked(true);
                }}
                className="cursor-pointer ml-5 text-[14px] flex items-center gap-1 select-none"
              >
                <GlobeIcon />
                EN
                <Chevron open={langOpen} />
              </span>

              {langOpen && (
                <div className="absolute left-0 mt-3 bg-white rounded-xl shadow-xl w-[220px] text-[#0b1736] overflow-hidden z-50">
                  {[
                    ["DE", "German"],
                    ["FR", "French"],
                    ["IT", "Italian"],
                    ["ES", "Spanish"],
                  ].map(([code, name]) => (
                    <div
                      key={code}
                      className="flex items-center gap-4 px-5 py-3 hover:bg-gray-100 cursor-pointer"
                    >
                      <span className="w-8 text-gray-500 font-semibold text-[14px]">
                        {code}
                      </span>
                      <span className="text-[15px] font-medium">
                        {name}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <span className="cursor-pointer ml-2">Log in</span>
            <button
              className={`border-2 px-2 py-1 rounded-lg text-[16px] transition ${scrolled
                ? "border-[#0b1736] text-[#0b1736]"
                : "border-white"
                }`}
            >
              Get a Quote
            </button>
            <button
              className={`px-2 py-1 mr-12 text-[16px] rounded-lg font-bold transition ${scrolled
                ? "bg-[#0b1736] text-white"
                : "bg-white text-[#0b2a4a]"
                }`}
            >
              Sign up Free
            </button>
          </div>

          {/* MOBILE TOGGLE SECTION */}
          <div className="lg:hidden flex items-center gap-4">
            {!mobileMenuOpen && (
              <button className="bg-[#005AE0] text-white px-3 py-1.5 rounded-lg font-bold text-[13px] whitespace-nowrap">
                Sign up Free
              </button>
            )}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1 outline-none"
            >
              {mobileMenuOpen ? (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* MOBILE MENU OVERLAY */}
        <div
          className={`lg:hidden fixed left-0 w-full bg-[#F7F4EE] text-[#0b1736] transition-all duration-300 ease-in-out border-b border-gray-200 overflow-hidden ${mobileMenuOpen ? "top-[72px] h-[calc(100vh-72px)] opacity-100" : "top-[-100%] h-0 opacity-0"
            }`}
        >
          <div className="relative w-full h-full overflow-y-auto">
            {/* MAIN VIEW */}
            <div className={`transition-all duration-300 ${mobileSubMenu ? "-translate-x-full opacity-0 absolute" : "translate-x-0 opacity-100"}`}>
              <div className="flex flex-col p-6 gap-6 font-semibold text-lg">
                <div onClick={() => setMobileSubMenu("platform")} className="flex justify-between items-center py-3 border-b border-gray-100 cursor-pointer">
                  <span>Platform</span>
                  <Chevron open={false} />
                </div>
                <div onClick={() => setMobileSubMenu("solutions")} className="flex justify-between items-center py-3 border-b border-gray-100 cursor-pointer">
                  <span>Solutions</span>
                  <Chevron open={false} />
                </div>
                <div className="py-3 border-b border-gray-100">Pricing</div>
                <div onClick={() => setMobileSubMenu("resources")} className="flex justify-between items-center py-3 border-b border-gray-100 cursor-pointer">
                  <span>Resources</span>
                  <Chevron open={false} />
                </div>

                <div className="mt-4 flex flex-col gap-4">
                  <span className="cursor-pointer text-center py-2">Log in</span>
                  <button className="w-full border-2 border-[#0b1736] px-4 py-3 rounded-xl font-bold">
                    Get a Quote
                  </button>

                  <div className="flex flex-col items-center gap-2">
                    <div
                      onClick={() => setMobileLangOpen(!mobileLangOpen)}
                      className="flex justify-center items-center gap-2 py-4 cursor-pointer"
                    >
                      <GlobeIcon /> <span>EN</span> <Chevron open={mobileLangOpen} />
                    </div>

                    {mobileLangOpen && (
                      <div className="w-full bg-white rounded-xl shadow-inner border border-gray-100 overflow-hidden mb-4">
                        {[
                          ["DE", "German"],
                          ["FR", "French"],
                          ["IT", "Italian"],
                          ["ES", "Spanish"],
                        ].map(([code, name]) => (
                          <div
                            key={code}
                            className="flex items-center gap-4 px-6 py-4 hover:bg-gray-50 border-b border-gray-50 last:border-0"
                          >
                            <span className="w-8 text-gray-500 font-semibold text-[14px]">
                              {code}
                            </span>
                            <span className="text-[15px] font-medium">
                              {name}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* SUBMENU VIEW */}
            <div className={`transition-all duration-300 p-6 ${mobileSubMenu ? "translate-x-0 opacity-100" : "translate-x-full opacity-0 absolute"}`}>
              <button onClick={() => setMobileSubMenu(null)} className="flex items-center gap-2 mb-8 font-bold text-[#0b1736]">
                <Chevron open={false} className="rotate-90" />
                {mobileSubMenu?.charAt(0).toUpperCase() + mobileSubMenu?.slice(1)}
              </button>

              {mobileSubMenu === "platform" && (
                <div className="space-y-6">
                  <p className="text-gray-500 text-sm font-bold tracking-widest uppercase">Products</p>
                  <div className="space-y-6">
                    <MobileSubItem icon="/platformURL.svg" title="URL Shortener" desc="Customize, share and track links" />
                    <MobileSubItem icon="/platformqr.svg" title="QR Code Generator" desc="Dynamic solutions to fit every business need" />
                    <MobileSubItem icon="/platform2D.svg" title="2D Barcodes" desc="GS1 Digital Link to QR Codes" />
                    <MobileSubItem icon="/platformanalytics.svg" title="Analytics" desc="A central place to track and analyze performance" />
                    <MobileSubItem icon="/platformpages.svg" title="Pages" desc="No-code landing pages" />
                  </div>
                  <p className="text-gray-500 text-sm font-bold tracking-widest uppercase pt-4">Features</p>
                  <div className="space-y-6">
                    <MobileSubItem icon="/platformlinkinbio.svg" title="Link-in-bio" desc="Curate social links" />
                    <MobileSubItem icon="/platformmobile.svg" title="Mobile Links" desc="SMS short links" />
                    <MobileSubItem icon="/platformbranded.svg" title="Branded Links" desc="Custom domains" />
                    <MobileSubItem icon="/platformUTM.svg" title="UTM Campaigns" desc="Campaign tracking" />
                  </div>

                  <p className="text-gray-500 text-sm font-bold tracking-widest uppercase pt-4">Integrations</p>
                  <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-none">
                    <div className="flex-shrink-0 w-40 text-center">
                      <div className="bg-white rounded-xl border h-24 flex items-center justify-center p-4">
                        <img src="/shopify.png" alt="Shopify" className="h-10 object-contain" />
                      </div>
                      <p className="mt-2 text-xs font-bold text-[#0b1736]">Bitly Shopify Integration</p>
                    </div>
                    <div className="flex-shrink-0 w-40 text-center">
                      <div className="bg-white rounded-xl border h-24 flex items-center justify-center p-4">
                        <img src="/canva.jpg" alt="Canva" className="h-10 object-contain" />
                      </div>
                      <p className="mt-2 text-xs font-bold text-[#0b1736]">Bitly + Canva Integration</p>
                    </div>
                  </div>
                  <p className="text-blue-600 font-bold text-sm cursor-pointer mt-2">See all integrations →</p>

                  <p className="text-gray-500 text-sm font-bold tracking-widest uppercase pt-4">Discover More</p>
                  <div className="space-y-4">
                    <p className="font-bold text-[#0b1736] cursor-pointer">API & Documentation →</p>
                    <p className="font-bold text-[#0b1736] cursor-pointer">Trust Center →</p>
                  </div>
                </div>
              )}

              {mobileSubMenu === "solutions" && (
                <div className="space-y-6">
                  <p className="text-gray-500 text-sm font-bold tracking-widest uppercase">By Industry</p>
                  <div className="grid grid-cols-1 gap-6">
                    <MobileSubItem title="Retail" desc="Engage customers in-store and online" />
                    <MobileSubItem title="Consumer Packaged Goods" desc="Build brand loyalty with every scan" />
                    <MobileSubItem title="Hospitality" desc="Elevate guest experiences" />
                    <MobileSubItem title="Media & Entertainment" desc="Boost engagement across channels" />
                    <MobileSubItem title="Technology Software & Hardware" desc="Drive adoption and retention" />
                    <MobileSubItem title="Healthcare" desc="Simplify patient journeys" />
                    <MobileSubItem title="Insurance" desc="Streamline claims and communication" />
                    <MobileSubItem title="Financial Services" desc="Securely connect with clients" />
                    <MobileSubItem title="Professional Services" desc="Showcase expertise and results" />
                    <MobileSubItem title="Education" desc="Connect with students and alumni" />
                  </div>
                  <p className="text-gray-500 text-sm font-bold tracking-widest uppercase pt-4">Use Cases</p>
                  <div className="grid grid-cols-1 gap-6">
                    <MobileSubItem title="Order Confirmation" desc="Keep customers updated on status" />
                    <MobileSubItem title="Surveys and Feedback" desc="Gather insights directly" />
                    <MobileSubItem title="Product Packaging" desc="Extend the digital experience" />
                    <MobileSubItem title="Print Advertising" desc="Measure offline campaign success" />
                    <MobileSubItem title="Digital Advertising" desc="Optimize ad performance" />
                    <MobileSubItem title="Content Sharing" desc="Simplify how users share links" />
                  </div>
                </div>
              )}

              {mobileSubMenu === "resources" && (
                <div className="space-y-6 pb-10">
                  <p className="text-gray-500 text-sm font-bold tracking-widest uppercase">Learn More</p>
                  <div className="space-y-6">
                    <MobileSubItem title="Blog" desc="Trends, tips and best practices" />
                    <MobileSubItem title="Guides & eBooks" desc="Expert insights and deep dives" />
                    <MobileSubItem title="Videos & Webinars" desc="Practical know-how and market insights" />
                  </div>
                  <p className="text-gray-500 text-sm font-bold tracking-widest uppercase pt-4">Get Inspired</p>
                  <div className="space-y-6">
                    <MobileSubItem title="Customer Stories" desc="Success stories from Bitly customers" />
                    <MobileSubItem title="QR Code Inspiration Gallery" desc="Examples for every industry" />
                  </div>
                  <p className="text-gray-500 text-sm font-bold tracking-widest uppercase pt-4">Find Answers</p>
                  <div className="space-y-6">
                    <MobileSubItem title="Help Center" desc="Get support and answers" />
                    <MobileSubItem title="Trust Center" desc="Security and privacy information" />
                  </div>
                  <p className="text-gray-500 text-sm font-bold tracking-widest uppercase pt-4">Developers</p>
                  <div className="space-y-6">
                    <MobileSubItem title="Developers" desc="API documentation and tools" />
                    <MobileSubItem title="Integrations Marketplace" desc="Connect with your favorite apps" />
                  </div>

                  <p className="text-gray-500 text-sm font-bold tracking-widest uppercase pt-4">What's New</p>
                  <div className="rounded-2xl border bg-[#f1ede7] overflow-hidden">
                    <img
                      src="/10001.webp"
                      alt="What's New"
                      className="w-full h-40 object-cover"
                    />
                    <div className="p-5 space-y-3">
                      <p className="text-[10px] font-bold tracking-widest text-gray-500 uppercase">Report</p>
                      <h3 className="font-bold text-[16px] text-[#0b1736] leading-snug">
                        From Scans to Strategy: How Marketers Use QR Codes in 2025
                      </h3>
                      <p className="text-blue-600 font-bold text-sm cursor-pointer">Read Now →</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* DESKTOP DROPDOWNS */}
        <div className="hidden lg:block">
          {activeMenu === "platform" && <PlatformMenu />}
          {activeMenu === "solutions" && <SolutionsMenu />}
          {activeMenu === "resources" && <ResourcesMenu />}
        </div>
      </nav>

      <div className="h-[72px] md:h-20" />
    </>
  );
}

function MobileSubItem({ icon, title, desc }) {
  return (
    <div className="flex gap-4 items-start cursor-pointer">
      {icon && <img src={icon} alt="" className="w-8 h-8 object-contain mt-1" />}
      <div className="flex flex-col gap-1">
        <span className="font-bold text-[#0b1736]">{title}</span>
        <span className="text-sm font-normal text-gray-600 leading-snug">{desc}</span>
      </div>
    </div>
  );
}
