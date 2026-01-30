export default function PlatformMenu() {
  return (
    <>
      {/* Inline scrollbar styling */}
      <style>
        {`
          .platform-scroll::-webkit-scrollbar {
            width: 6px;
          }
          .platform-scroll::-webkit-scrollbar-thumb {
            background-color: #cbd5e1;
            border-radius: 10px;
          }
        `}
      </style>

      <div className="absolute left-0 top-20 w-screen bg-[#fbf7f3] text-black z-50 border-t">
        <div className="max-w-7xl mx-auto px-10 py-10 grid grid-cols-[2fr_1.2fr] gap-12">

          {/* LEFT — PRODUCTS + FEATURES */}
          <div className="max-h-[420px] overflow-y-auto pr-6 platform-scroll">

            {/* PRODUCTS */}
            <h4
              className="mb-3"
              style={{
                fontFamily: `"Helvetica Neue", Helvetica, Arial, sans-serif`,
                fontStyle: "normal",
                fontWeight: 600,
                fontSize: "16px",
                lineHeight: "16px",
                color: "rgb(108, 105, 101)",
              }}
            >
              PRODUCTS
            </h4>

            {/* Divider */}
            <div className="h-px bg-[#e6e2dc] mb-6" />

            <div className="grid grid-cols-2 gap-x-12 gap-y-8 mb-10">
              <MenuItem icon="/platformURL.svg" title="URL Shortener" desc="Customize, share and track links" />
              <MenuItem icon="/platformqr.svg" title="QR Code Generator" desc="Dynamic solutions" />
              <MenuItem icon="/platform2D.svg" title="2D Barcodes" desc="GS1 digital links for packaging" />
              <MenuItem icon="/platformpages.svg" title="Pages" desc="No-code landing pages" />
              <MenuItem icon="/platformanalytics.svg" title="Analytics" desc="Track performance" />
            </div>

            {/* FEATURES */}
            <h4
              className="mb-3"
              style={{
                fontFamily: `"Helvetica Neue", Helvetica, Arial, sans-serif`,
                fontStyle: "normal",
                fontWeight: 600,
                fontSize: "16px",
                lineHeight: "16px",
                color: "rgb(108, 105, 101)",
              }}
            >
              FEATURES
            </h4>

            {/* Divider */}
            <div className="h-px bg-[#e6e2dc] mb-6" />

            <div className="grid grid-cols-2 gap-x-12 gap-y-8">
              <MenuItem icon="/platformlinkinbio.svg" title="Link-in-bio" desc="Curate social links" />
              <MenuItem icon="/platformmobile.svg" title="Mobile Links" desc="SMS short links" />
              <MenuItem icon="/platformbranded.svg" title="Branded Links" desc="Custom domains" />
              <MenuItem icon="/platformUTM.svg" title="UTM Campaigns" desc="Campaign tracking" />
              <MenuItem icon="/platformdigital.svg" title="Digital Business Cards" desc="Virtual business cards" />
            </div>

          </div>

          {/* RIGHT — INTEGRATIONS */}
          <div>

            <h4
              className="mb-3"
              style={{
                fontFamily: `"Helvetica Neue", Helvetica, Arial, sans-serif`,
                fontStyle: "normal",
                fontWeight: 600,
                fontSize: "16px",
                lineHeight: "16px",
                color: "rgb(108, 105, 101)",
              }}
            >
              INTEGRATIONS
            </h4>

            {/* Divider */}
            <div className="h-px bg-[#e6e2dc] mb-6" />

            <div className="flex gap-6 mb-4">
              <IntegrationCard img="/shopify.png" label="Bitly Shopify Integration" />
              <IntegrationCard img="/canva.jpg" label="Bitly + Canva Integration" />
            </div>

            <p className="text-blue-600 font-medium cursor-pointer text-sm mb-12">
              See all integrations →
            </p>

            {/* DISCOVER MORE */}
            <h4
              className="mb-3"
              style={{
                fontFamily: `"Helvetica Neue", Helvetica, Arial, sans-serif`,
                fontStyle: "normal",
                fontWeight: 600,
                fontSize: "16px",
                lineHeight: "16px",
                color: "rgb(108, 105, 101)",
              }}
            >
              DISCOVER MORE
            </h4>

            {/* Divider */}
            <div className="h-px bg-[#e6e2dc] mb-6" />

            <div className="space-y-3 text-sm">
              <p className="cursor-pointer hover:text-blue-600">
                API & Documentation →
              </p>
              <p className="cursor-pointer hover:text-blue-600">
                Trust Center →
              </p>
            </div>

          </div>

        </div>
      </div>
    </>
  );
}

/* ---------------- COMPONENTS ---------------- */

function MenuItem({ icon, title, desc }) {
  return (
    <div className="flex gap-4 items-start cursor-pointer group">

      <div className="w-10 h-10 mt-[2px] flex-shrink-0">
        <img src={icon} alt={title} className="w-10 h-10 object-contain" />
      </div>

      <div>
        <p
          style={{
            fontFamily: `"Helvetica Neue", Helvetica, Arial, sans-serif`,
            fontStyle: "normal",
            fontWeight: 750,
            fontSize: "16px",
            lineHeight: "26px",
            color: "rgb(29, 31, 33)",
          }}
        >
          {title}
        </p>
        <p className="text-medium text-gray-600 leading-snug">
          {desc}
        </p>
      </div>

    </div>
  );
}

function IntegrationCard({ img, label }) {
  return (
    <div className="flex flex-col items-center text-center w-44">
      <div className="bg-white rounded-xl border shadow-sm h-28 w-full flex items-center justify-center">
        <img src={img} alt={label} className="h-12 object-contain" />
      </div>
      <p className="mt-3 text-sm font-medium text-slate-800 leading-snug">
        {label}
      </p>
    </div>
  );
}
