import { useState } from "react";

export default function FeatureCard({
  icon,
  title,
  desc,
  image,
  features = [],
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      onClick={() => setExpanded(!expanded)}
      className={`group relative bg-[#f1eee7] rounded-[28px] border border-black/10 overflow-hidden transition-all duration-500 ${expanded ? "h-[750px]" : "h-[520px]"
        } md:h-[520px] cursor-pointer md:cursor-default`}
    >

      {/* IMAGE SECTION */}
      <div className="h-[250px] md:h-[300px] p-4">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover rounded-xl transition-transform duration-500 md:group-hover:-translate-y-3"
        />
      </div>

      {/* INNER CARD */}
      <div className={`absolute bottom-0 left-0 w-full bg-[#FFFDF8] rounded-t-[26px] px-7 pt-6 pb-8 transition-all duration-500 ${expanded ? "max-h-[600px]" : "max-h-[140px]"
        } md:max-h-[140px] md:group-hover:max-h-[500px] overflow-hidden`}>

        {/* HEADER */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-4">
            <img src={icon} alt="" className="w-[28px] h-[28px]" />

            <h3
              style={{
                fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
                fontSize: "32px",
                lineHeight: "38px",
                fontWeight: 600,
                color: "rgb(3, 31, 57)",
              }}
            >
              {title}
            </h3>
          </div>

          <img
            src="/cta-arrow-up.svg"
            alt=""
            className={`w-5 h-5 transition-transform duration-500 ${expanded ? "rotate-180" : ""
              } md:group-hover:rotate-180`}
          />
        </div>

        {/* DESCRIPTION */}
        <p className="text-[15px] leading-relaxed text-gray-700 mb-4">
          {desc}
        </p>

        {/* Popular Features Heading */}
        <p
          className={`mb-4 transition duration-300 ${expanded ? "opacity-100" : "opacity-0"
            } md:opacity-0 md:group-hover:opacity-100`}
          style={{
            fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
            fontSize: "18px",
            lineHeight: "26px",
            fontWeight: 600,
            color: "rgb(3, 31, 57)",
          }}
        >
          Popular {title} Features
        </p>

        {/* FEATURES */}
        <ul className={`space-y-4 transition duration-300 ${expanded ? "opacity-100" : "opacity-0"
          } md:opacity-0 md:group-hover:opacity-100`}>
          {features.map((item, index) => (
            <li key={index} className="flex gap-3 items-start">
              <img src="/tick.svg" className="w-5 h-6 mt-[1px]" />

              <span
                style={{
                  fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
                  fontSize: "15px",
                  lineHeight: "26px",
                  fontWeight: 400,
                  color: "rgb(3, 31, 57)",
                }}
              >
                {item}
              </span>
            </li>
          ))}
        </ul>

        {/* BUTTONS */}
        <div className={`mt-6 flex flex-col gap-3 transition duration-300 ${expanded ? "opacity-100" : "opacity-0"
          } md:opacity-0 md:group-hover:opacity-100`}>
          <button className="bg-blue-600 text-white py-2.5 px-2 rounded-lg font-medium text-[14px] md:text-base whitespace-nowrap overflow-hidden text-ellipsis">
            Get started for free
          </button>
          <button className="border border-blue-600 text-blue-600 py-2.5 px-2 rounded-lg font-medium text-[14px] md:text-base">
            Learn more
          </button>
        </div>

      </div>
    </div>
  );
}
