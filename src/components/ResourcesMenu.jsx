export default function ResourcesMenu() {
  return (
    <div className="absolute left-0 top-20 w-screen bg-[#fbf7f3] text-black z-50 border-t pb-24">
      <div className="max-w-7xl mx-auto px-10 py-12 grid grid-cols-4 gap-12">

        {/* LEFT SIDE (3 COLUMNS) */}
        <div className="col-span-3 space-y-16">

          {/* TOP ROW */}
          <div className="grid grid-cols-2 gap-x-24">

            {/* LEARN MORE */}
            <div>
              <SectionTitle>LEARN MORE</SectionTitle>
              <div className="space-y-7">
                <TextItem
                  title="Blog"
                  desc="Get the latest trends, tips, and best practices"
                />
                <TextItem
                  title="Guides & eBooks"
                  desc="Dig into in-depth resources and expert insights"
                />
                <TextItem
                  title="Videos & Webinars"
                  desc="Stay ahead with market insights and practical know-how"
                />
              </div>
            </div>

            {/* GET INSPIRED */}
            <div>
              <SectionTitle>GET INSPIRED</SectionTitle>
              <div className="space-y-7">
                <TextItem
                  title="Customer Stories"
                  desc="Explore success stories from Bitly customers"
                />
                <TextItem
                  title="QR Code Inspiration Gallery"
                  desc="Check out QR Code examples for every industry"
                />
              </div>
            </div>

          </div>

          {/* BOTTOM ROW */}
          <div className="grid grid-cols-2 gap-x-24">

            {/* FIND ANSWERS */}
            <div>
              <SectionTitle>FIND ANSWERS</SectionTitle>
              <div className="space-y-5">
                <MenuLink text="Help Center" />
                <MenuLink text="Trust Center" />
              </div>
            </div>

            {/* DEVELOPERS */}
            <div className="pt-8 space-y-5">
              <MenuLink text="Developers" />
              <MenuLink text="Integrations Marketplace" />
            </div>

          </div>
        </div>

        {/* RIGHT SIDE — WHAT’S NEW */}
        <div>
          <SectionTitle>WHAT'S NEW</SectionTitle>

          <div className="rounded-2xl border bg-[#f1ede7] overflow-hidden">
            <img
              src="/10001.webp"
              alt="What's New"
              className="w-full h-48 object-cover"
            />

            <div className="p-6 space-y-4">
              <p className="text-xs font-semibold tracking-wide text-gray-600 uppercase">
                Report
              </p>
              <h3
                style={{
                  fontFamily: `"Helvetica Neue", Helvetica, Arial, sans-serif`,
                  fontWeight: 600,
                  fontSize: "18px",
                  lineHeight: "26px",
                  color: "rgb(29, 31, 33)",
                }}
              >
                From Scans to Strategy: How Marketers Use QR Codes in 2025
              </h3>
              <p className="text-blue-700 font-medium cursor-pointer">
                Read Now →
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

/* ---------------- Components ---------------- */

function SectionTitle({ children }) {
  return (
    <h4
      className="mb-4 border-b-2 pb-2"
      style={{
        fontFamily: `"Helvetica Neue", Helvetica, Arial, sans-serif`,
        fontStyle: "normal",
        fontWeight: 600,
        fontSize: "16px",
        lineHeight: "18px",
        color: "rgb(108, 105, 101)",
      }}
    >
      {children}
    </h4>
  );
}

function TextItem({ title, desc }) {
  return (
    <div className="cursor-pointer">
      <p
        style={{
          fontFamily: `"Helvetica Neue", Helvetica, Arial, sans-serif`,
          fontWeight: 600,
          fontSize: "16px",
          lineHeight: "26px",
          color: "rgb(29, 31, 33)",
        }}
        className="hover:text-blue-700"
      >
        {title}
      </p>
      <p
        style={{
          fontFamily: `"Helvetica Neue", Helvetica, Arial, sans-serif`,
          fontWeight: 400,
          fontSize: "15px",
          lineHeight: "24px",
          color: "rgb(108, 105, 101)",
        }}
      >
        {desc}
      </p>
    </div>
  );
}

function MenuLink({ text }) {
  return (
    <p
      style={{
        fontFamily: `"Helvetica Neue", Helvetica, Arial, sans-serif`,
        fontWeight: 600,
        fontSize: "16px",
        lineHeight: "26px",
        color: "rgb(29, 31, 33)",
      }}
      className="cursor-pointer hover:text-blue-700"
    >
      {text}
    </p>
  );
}
