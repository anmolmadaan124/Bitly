import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { shortenUrl } from "../api/urlApi";
import qrPreviewImage from "../assets/image.png";

/* ---------------- Sparkle (decorative only) ---------------- */

function Sparkle({ className, size = 26 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
    >
      <path
        d="M12 2C12.6 6.2 13.8 7.4 18 8C13.8 8.6 12.6 9.8 12 14C11.4 9.8 10.2 8.6 6 8C10.2 7.4 11.4 6.2 12 2Z"
        fill="currentColor"
      />
    </svg>
  );
}

/* ---------------- TAB CURVES ---------------- */

function TabCurve({
  side = "left",
  x = -61,
  y = -14,
  width = 116,
  height = 64,
  color = "#fffaf3",
}) {
  return (
    <div
      className="absolute pointer-events-none"
      style={{ bottom: y, [side]: x, zIndex: 0 }}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={width}
        height={height}
        viewBox="0.5 0 91.5 56"
        preserveAspectRatio="none"
        style={side === "right" ? { transform: "scaleX(-1)" } : {}}
      >
        <path
          d="M80.5 0C65.413 0 57.872 0 53.185 3.3 48.5 6.6 48.5 11.8 48.5 22.4c0 15.8 0 23.7-7.029 28.7C34.44 56 23.128 56 .5 56h92z"
          fill={color}
        />
      </svg>
    </div>
  );
}

function TabBridge({
  width = 140,
  height = 30,
  y = -15,
  color = "#fffaf3",
}) {
  return (
    <div
      className="absolute left-1/2 -translate-x-1/2 pointer-events-none"
      style={{
        bottom: y,
        width,
        height,
        backgroundColor: color,
        borderBottomLeftRadius: 14,
        borderBottomRightRadius: 14,
        zIndex: 0,
      }}
    />
  );
}

/* ---------------- HERO ---------------- */

export default function Hero() {
  const [tab, setTab] = useState("link");
  const [linkUrl, setLinkUrl] = useState("");
  const [qrUrl, setQrUrl] = useState("");
  const [loading, setLoading] = useState(false);

  const isLink = tab === "link";

  const handleGenerate = async () => {
    try {
      setLoading(true);
      if (isLink) {
        if (!linkUrl.trim()) return alert("Enter valid URL");
        await shortenUrl(linkUrl);
      } else {
        if (!qrUrl.trim()) return alert("Enter valid URL");
        await shortenUrl(qrUrl);
      }
    } catch {
      alert("Failed to generate");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-[#0b1736] text-white py-12 md:py-16 relative overflow-hidden">

      {/* ---------- MORE RANDOM + VISIBLE SPARKLES ---------- */}
      <Sparkle size={30} className="absolute top-16 left-[10%] text-white/20 rotate-12" />
      <Sparkle size={22} className="absolute top-28 left-[26%] text-white/15 rotate-45" />
      <Sparkle size={26} className="absolute top-44 right-[20%] text-white/20 rotate-6" />
      <Sparkle size={20} className="absolute top-64 right-[34%] text-white/10 rotate-90" />

      <Sparkle size={34} className="absolute bottom-56 left-[14%] text-white/25 rotate-12" />
      <Sparkle size={24} className="absolute bottom-40 left-[30%] text-white/15 rotate-45" />
      <Sparkle size={28} className="absolute bottom-28 right-[18%] text-white/20 rotate-6" />
      <Sparkle size={22} className="absolute bottom-20 right-[32%] text-white/12 rotate-90" />

      <Sparkle size={18} className="absolute top-1/2 left-[6%] text-white/10 rotate-45" />
      <Sparkle size={18} className="absolute top-1/3 right-[6%] text-white/10 rotate-12" />
      {/* --------------------------------------------------- */}

      <div className="max-w-7xl mx-auto px-6 text-center relative z-10">

        <h1 className="text-3xl md:text-5xl font-extrabold mb-6">
          Build stronger digital connections
        </h1>

        <p className="text-base font-light md:text-2xl text-[#FFFDF8] max-w-5xl mx-auto mb-10">
          Use our URL shortener, QR Codes, and landing pages to engage your audience
          and connect them to the right information. Build, edit, and track everything
          inside the Bitly Connections Platform.
        </p>

        {/* BLUE CONTAINER */}
        <div className="relative rounded-[32px] md:rounded-[50px] bg-[#0c2a44] p-3 md:p-5 z-20 mb-16 border border-white/10">

          {/* TABS */}
          <div className="relative flex justify-center z-40 mb-2">
            <div className="relative flex bg-[#0c2a44] p-1 rounded-2xl gap-2 md:gap-3">

              {/* SHORT LINK */}
              <div className="relative">
                <button
                  onClick={() => setTab("link")}
                  className={`relative z-20 flex items-center gap-2 md:gap-3 px-3 md:px-4 py-1 font-bold text-sm md:text-lg rounded-2xl
                    ${isLink
                      ? "bg-[#fffaf3] text-[#0b1736]"
                      : "text-white border-2 border-white hover:bg-[#1b2b52]"}`}
                >
                  <img src="/shortlink.svg" className="h-8 w-8 md:h-14 md:w-14" />
                  Short Link
                </button>

                {isLink && (
                  <div className="hidden md:block">
                    <TabCurve side="left" />
                    <TabCurve side="right" />
                    <TabBridge />
                  </div>
                )}
              </div>

              {/* QR CODE */}
              <div className="relative">
                <button
                  onClick={() => setTab("qr")}
                  className={`relative z-20 flex items-center gap-2 md:gap-3 px-3 md:px-4 py-1 font-bold text-sm md:text-lg rounded-2xl
                    ${!isLink
                      ? "bg-[#fffaf3] text-[#0b1736]"
                      : "text-white border-2 border-white hover:bg-[#1b2b52]"}`}
                >
                  <img src="/qrcode.svg" className="h-8 w-8 md:h-14 md:w-14" />
                  QR Code
                </button>

                {!isLink && (
                  <div className="hidden md:block">
                    <TabCurve side="left" />
                    <TabCurve side="right" />
                    <TabBridge />
                  </div>
                )}
              </div>

            </div>
          </div>

          {/* CARD */}
          <div className="bg-[#fffaf3] rounded-[24px] md:rounded-3xl px-5 md:px-12 py-8 md:py-14 shadow-2xl text-left">

            <h2
              className="mb-1 text-[24px] md:text-[30px] font-bold"
              style={{
                fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
                color: "rgb(29, 31, 33)",
              }}
            >
              {isLink ? "Shorten a long link" : "Create a QR Code"}
            </h2>

            <p className="text-[#0b1736] text-[15px] md:text-base font-medium mb-6">
              No credit card required.
            </p>

            {isLink ? (
              <>
                <label className="block text-[#0b1736] text-[16px] md:text-lg font-semibold mb-2">
                  Paste your long link here
                </label>

                <input
                  value={linkUrl}
                  onChange={(e) => setLinkUrl(e.target.value)}
                  className="w-full border border-[#bfbfbf] text-black rounded-lg px-4 py-3 md:px-5 md:py-4 text-[16px] md:text-lg mb-4 md:mb-8 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="https://example.com/my-long-url"
                />

                <button
                  onClick={handleGenerate}
                  disabled={loading}
                  className="w-full md:w-auto bg-[#005AE0] hover:bg-[#0046b8] text-white font-bold text-[15px] md:text-lg px-4 py-4 md:px-8 md:py-4 rounded-xl inline-flex items-center justify-center gap-3 transition-colors"
                >
                  {loading ? "Generating..." : "Get your link for free"}
                  <ArrowRight size={18} />
                </button>
              </>
            ) : (
              <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">
                <div>
                  <label className="block text-[#0b1736] text-[16px] md:text-lg font-semibold mb-2">
                    Enter your QR Code destination
                  </label>

                  <input
                    value={qrUrl}
                    onChange={(e) => setQrUrl(e.target.value)}
                    className="w-full border border-[#bfbfbf] text-black rounded-lg px-4 py-3 md:px-5 md:py-4 text-[16px] md:text-lg mb-4 md:mb-8 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="https://example.com/my-long-url"
                  />

                  <button
                    onClick={handleGenerate}
                    className="w-full md:w-auto bg-[#005AE0] hover:bg-[#0046b8] text-white font-bold text-[15px] md:text-xl px-4 py-4 md:px-8 md:py-4 rounded-xl inline-flex items-center justify-center gap-3 transition-colors"
                  >
                    Get your QR Code for free
                    <ArrowRight size={18} />
                  </button>
                </div>

                <div className="hidden md:block relative h-[240px]">
                  <img
                    src={qrPreviewImage}
                    alt="QR Preview"
                    className="absolute bottom-0 right-0 max-h-[360px] max-w-[360px] bg-[#eee9e3] rounded-2xl"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* SIGN UP INFO */}
        <div className="relative z-10">
          <h3 className="text-white text-xl md:text-2xl font-bold mb-6">
            Sign up for free. Your free plan includes:
          </h3>

          <div className="flex flex-wrap items-start justify-center gap-x-8 gap-y-4 text-white text-sm md:text-base px-4">
            <div className="flex items-center gap-2">
              <img src="/tick.svg" className="h-5 w-5 md:h-7 md:w-7" />
              5 short links/month
            </div>
            <div className="flex items-center gap-2">
              <img src="/tick.svg" className="h-5 w-5 md:h-7 md:w-7" />
              3 custom back-halves/month
            </div>
            <div className="flex items-center gap-2">
              <img src="/tick.svg" className="h-5 w-5 md:h-7 md:w-7" />
              Unlimited link clicks
            </div>
          </div>
        </div>

        {/* LOGOS */}
        <div className="mt-12 flex flex-wrap justify-center gap-6 md:gap-12 px-6">
          {[
            "/curology.svg",
            "/novasol.svg",
            "/rad-bikes.svg",
            "/marriott.svg",
            "/new-york-times.svg",
            "/smalls.svg",
          ].map((logo) => (
            <img
              key={logo}
              src={logo}
              className="h-8 md:h-14 opacity-70"
              style={{ filter: "grayscale(1) brightness(1.0)" }}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
