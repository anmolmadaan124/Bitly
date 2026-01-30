import { ArrowRight } from "lucide-react";
import dashboardImg from "../assets/11.png";

export default function MoreThanLink() {
  return (
    <section className="relative bg-[#071b3a] overflow-hidden pt-12 md:pt-16 pb-0 border-b-4 border-orange-500">

      {/* floating stars */}
      <span className="absolute top-24 left-24 text-slate-600 text-2xl">✦</span>
      <span className="absolute top-40 right-40 text-slate-600 text-xl">✦</span>
      <span className="absolute bottom-40 left-[30%] text-slate-600 text-xl">✦</span>

      <div className="max-w-7xl mx-auto px-6 text-center relative z-10">

        {/* heading */}
        <h2 className="text-[32px] md:text-[58px] font-extrabold text-[#FF950A] mb-4 md:mb-6 leading-tight">
          More than a link shortener
        </h2>

        {/* UPDATED TEXT STYLES */}
        <p
          className="
            mx-auto max-w-4xl text-center
            text-[18px] md:text-[25px]
            leading-[24px] md:leading-[32px]
            tracking-[-0.02em]
            font-normal
            text-[rgb(255,253,248)]
            mb-3
          "
          style={{
            fontFamily: `"Helvetica Neue", Helvetica, Arial, sans-serif`,
          }}
        >
          Knowing how your clicks and scans are performing should be as easy as making them. Track, analyze, and optimize all your connections in one place.
        </p>

        {/* CTA */}
        <button
          className="
            mt-6 md:mt-8
            inline-flex items-center gap-2
            border-[2.5px] border-white
            text-white font-semibold text-[16px] md:text-[18px]
            px-6 py-2.5 md:px-7 md:py-3
            rounded-2xl
            hover:bg-white hover:text-[#071b3a]
            transition-all duration-300
          "
        >
          Get started for free
          <ArrowRight size={18} />
        </button>

        {/* IMAGE CONTAINER */}
        <div className="relative mt-10 flex justify-center -mb-[4px]">
          {/* Desktop Image */}
          <img
            src={dashboardImg}
            alt="Bitly dashboard"
            className="
              hidden md:block
              w-[1100px]
              max-w-full
              rounded-2xl
              shadow-2xl
              relative
              z-10
            "
          />
          {/* Mobile Image */}
          <img
            src="/responsiveDash.webp"
            alt="Bitly dashboard mobile"
            className="
              block md:hidden
              w-[1100px]
              max-w-full
              rounded-2xl
              shadow-2xl
              relative
              z-10
            "
          />
        </div>
      </div>
    </section>
  );
}
