import { useEffect, useState } from "react";

export default function StartNowBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const feature = document.getElementById("feature-cards");
    if (!feature) return;

    const onScroll = () => {
      const rect = feature.getBoundingClientRect();

      // Visible ONLY when FeatureCards is in viewport or below
      setVisible(rect.top <= 0);
    };

    window.addEventListener("scroll", onScroll);
    onScroll();

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`
        fixed bottom-4 right-4 md:bottom-2 md:right-2 z-[999]
        transition-all duration-500 ease-out
        ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6 pointer-events-none"}
      `}
    >
      <div
        className="
          flex items-center 
          bg-[#ff6a00]
          px-1 py-1.5 md:py-2
          rounded-full md:rounded-[22px]
          border-2 border-black
          shadow-[0_8px_25px_rgba(0,0,0,0.35)]
        "
      >
        {/* Bitly logo */}
        <img
          src="/bitlylogomark.svg"
          alt=""
          className="w-5 h-8 md:w-6 md:h-10 ml-1"
        />

        {/* Text */}
        <span className="hidden sm:inline-block text-black ml-2 font-semibold text-sm md:text-[16px]">
          Start now:
        </span>

        {/* Short Link */}
        <div className="ml-1 md:ml-0">
          <HoverItem icon="/linklogomark.svg" label="Short Link" />
        </div>

        {/* QR Code */}
        <HoverItem icon="/qrlogomark.svg" label="QR Code" />
      </div>
    </div>
  );
}

/* ---------------- Hover Item ---------------- */
function HoverItem({ icon, label }) {
  return (
    <div className="group relative">
      <div
        className="
          flex items-center
          h-[40px]
          rounded-[10px]
          transition-all duration-300
          group-hover:bg-[#031F39]
        "
      >
        {/* ICON */}
        <img
          src={icon}
          alt=""
          className="
            w-[60px] h-[37px]
            object-contain
            transition-all duration-300
            group-hover:invert
          "
        />

        {/* LABEL */}
        <span
          className="
             mr-4
            text-white font-semibold whitespace-nowrap
            max-w-0 overflow-hidden
            transition-all duration-300
            group-hover:max-w-[100px]
          "
        >
          {label}
        </span>
      </div>
    </div>
  );
}
