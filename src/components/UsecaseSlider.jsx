import { useRef } from "react";
import UseCaseCard from "./UsecaseCard";

import img1 from "../assets/1.png";
import img2 from "../assets/2.png";
import img3 from "../assets/3.png";
import img4 from "../assets/4.png";
import img5 from "../assets/5.png";

const cards = [
  {
    tag: "RETAIL",
    title: "Attract customers and keep loyal shoppers coming back",
    description:
      "Whether you’re a brick-and-mortar shop or a major department store, Bitly makes it easy to manage and track your in-person and online retail customer connections.",
    image: img1,
  },
  {
    tag: "CONSUMER PACKAGED GOODS",
    title: "Thriving brands start with raving fans and powerful connections",
    description:
      "Give consumers the power to learn about your products and interact directly with your brand.",
    image: img2,
  },
  {
    tag: "HOSPITALITY",
    title: "Delight your guests with seamless digital solutions",
    description:
      "Helping customers access information quickly and easily makes it possible to deliver better guest experiences.",
    image: img3,
  },
  {
    tag: "HEALTHCARE",
    title: "Improve patient engagement and access to care",
    description:
      "Connect patients to the right information at the right time with trusted links and QR Codes.",
    image: img4,
  },
  {
    tag: "EDUCATION",
    title: "Support learning experiences everywhere",
    description:
      "Enable students, parents, and educators to connect to resources with ease.",
    image: img5,
  },
];

export default function UsecaseSlider() {
  const trackRef = useRef(null);

  const scroll = (dir) => {
    const cardWidth = 560;
    trackRef.current.scrollBy({
      left: dir === "right" ? cardWidth : -cardWidth,
      behavior: "smooth",
    });
  };

  return (
    <section className="bg-[#fbf9f4] py-16 md:py-20">
      <div className="max-w-[1440px] mx-auto">

        {/* HEADER */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center px-6 md:px-32 mb-10 md:mb-12 gap-6">
          <h2 className="text-3xl md:text-[42px] font-bold text-[#0b1736] leading-tight">
            See how other businesses use Bitly
          </h2>

          {/* Bitly arrows */}
          <div className="flex gap-4">
            <button
              onClick={() => scroll("left")}
              className="group w-12 h-12 md:w-[54px] md:h-[54px] rounded-xl border-2 border-[#031F39] flex items-center justify-center hover:bg-[#031F39] transition"
            >
              <svg width="20" height="20" md:width="24" md:height="24" viewBox="0 0 24 24">
                <path
                  d="M14.1952 3.66144C12.4247 5.91505 10.4772 8.16867 7.25489 10.1449H22.8v3.675H7.25489C10.44 15.7963 12.4247 18.0846 14.1952 20.3382L11.15 22.8C8.49 19.57 5.62 16.38 1.2 13.88V10.08C5.62 7.58 8.49 4.42 11.15 1.2l3.045 2.46z"
                  className="fill-[#031F39] group-hover:fill-white transition"
                />
              </svg>
            </button>

            <button
              onClick={() => scroll("right")}
              className="group w-12 h-12 md:w-[54px] md:h-[54px] rounded-xl border-2 border-[#031F39] flex items-center justify-center hover:bg-[#031F39] transition"
            >
              <svg width="20" height="20" md:width="24" md:height="24" viewBox="0 0 24 24">
                <path
                  d="M9.8 20.34c1.77-2.25 3.72-4.51 6.94-6.49H1.2V10.18h15.54c-3.19-1.97-5.17-4.26-6.94-6.52L12.85 1.2c2.65 3.22 5.52 6.41 9.95 8.91v3.81c-4.43 2.5-7.3 5.69-9.95 8.91l-3.05-2.46z"
                  className="fill-[#031F39] group-hover:fill-white transition"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* MASK */}
        <div className="overflow-hidden">

          {/* SCROLL TRACK */}
          <div
            ref={trackRef}
            className="flex flex-nowrap gap-4 md:gap-6 px-6 md:px-32 overflow-x-auto scroll-smooth no-scrollbar"
          >
            {cards.map((card, i) => (
              <UseCaseCard key={i} {...card} />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
