const stats = [
  {
    image: "/600k.webp",
    value: "600K+",
    text: "Global paying customers",
  },
  {
    image: "/256M.webp",
    value: "256M",
    text: "Links & QR Codes\ncreated monthly",
  },
  {
    image: "/800+.webp",
    value: "800+",
    text: "App integrations",
  },
  {
    image: "/10B.webp",
    value: "10B",
    text: "Connections (clicks & scans monthly)",
  },
];

const StatsSection = () => {
  return (
    <section className="bg-[#fffdf8] py-24">
      <div className="max-w-7xl mx-auto px-6 text-center">

        {/* Heading */}
        <h2 className="text-[32px] md:text-[50px] font-extrabold text-[#0b1f3b] leading-tight mb-12 md:mb-16">
          Adopted and loved by millions of users for
          <br className="hidden md:block" />
          over a decade
        </h2>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 px-4 md:px-0">

          {stats.map((item, index) => (
            <div
              key={index}
              className="
                bg-[#f1eee7]
                rounded-[28px]
                px-6 py-8 md:px-3 md:py-6
                text-left md:text-left
                transition
                hover:scale-[1.02]
              "
            >
              {/* Image */}
              <div className="mb-2">
                <img
                  src={item.image}
                  alt=""
                  className="w-[80px] h-[80px] md:w-[100px] md:h-[100px]"
                />
              </div>

              {/* Number */}
              <h3
                className="mb-3 text-[56px] md:text-[70px] leading-none"
                style={{
                  fontFamily:
                    '"Helvetica Neue", Helvetica, Arial, sans-serif',
                  fontWeight: 900,
                  color: "rgb(3, 31, 57)",
                }}
              >
                {item.value}
              </h3>

              {/* Description */}
              <p
                className="whitespace-pre-line text-lg md:text-[22px] leading-tight md:leading-[28px]"
                style={{
                  fontFamily:
                    '"Helvetica Neue", Helvetica, Arial, sans-serif',
                  fontWeight: 400,
                  color: "rgb(3, 31, 57)",
                }}
              >
                {item.text}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default StatsSection;
