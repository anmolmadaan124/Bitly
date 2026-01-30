import {
  CheckCircle,
  Users,
  Package,
  Printer,
  MousePointer,
  Share2
} from "lucide-react";

export default function SolutionsMenu() {
  return (
    <div className="absolute left-0 top-20 w-screen bg-[#fbf7f3] text-black z-50 border-t">
      
      {/* SCROLL CONTAINER */}
      <div
        className="max-h-[72vh] overflow-y-scroll"
        style={{
          scrollbarWidth: "thin",              // Firefox
          scrollbarColor: "#c9c3bb transparent"
        }}
      >
        <div className="max-w-7xl mx-auto px-10 py-8 grid grid-cols-4 gap-12">

          {/* LEFT SIDE */}
          <div className="col-span-3">

            {/* BY INDUSTRY */}
            <SectionTitle>BY INDUSTRY</SectionTitle>
            <div className="grid grid-cols-2 gap-y-4 gap-x-14 mb-10">
              <MenuLink text="Retail" />
              <MenuLink text="Consumer Packaged Goods" />

              <MenuLink text="Hospitality" />
              <MenuLink text="Media & Entertainment" />

              <MenuLink text="Technology Software & Hardware" />
              <MenuLink text="Healthcare" />

              <MenuLink text="Insurance" />
              <MenuLink text="Financial Services" />

              <MenuLink text="Professional Services" />
              <MenuLink text="Education" />
            </div>

            {/* BOTTOM ROW */}
            <div className="grid grid-cols-2 gap-x-14">

              {/* BY TEAM */}
              <div>
                <SectionTitle>BY TEAM</SectionTitle>
                <div className="space-y-4">
                  <MenuLink text="Developers" />
                  <MenuLink text="Marketing" />
                  <MenuLink text="Customer Service" />
                </div>
              </div>

              {/* BY BUSINESS */}
              <div>
                <SectionTitle>BY BUSINESS</SectionTitle>
                <div className="space-y-4">
                  <MenuLink text="Small Business" />
                  <MenuLink text="Midmarket" />
                  <MenuLink text="Enterprise" />
                </div>
              </div>

            </div>
          </div>

          {/* RIGHT SIDE */}
          <div>
            <SectionTitle>USE CASES</SectionTitle>
            <div className="space-y-4">
              <UseCase icon={<CheckCircle size={18} />} text="Order Confirmation" />
              <UseCase icon={<Users size={18} />} text="Surveys and Feedback" />
              <UseCase icon={<Package size={18} />} text="Product Packaging" />
              <UseCase icon={<Printer size={18} />} text="Print Advertising" />
              <UseCase icon={<MousePointer size={18} />} text="Digital Advertising" />
              <UseCase icon={<Share2 size={18} />} text="Content Sharing" />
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
<h4 className="mb-4 text-[16px] font-semibold tracking-widest text-gray-600 uppercase border-b border-gray-300 pb-2">
      {children}
    </h4>
  );
}

function MenuLink({ text }) {
  return (
    <p
      className="cursor-pointer hover:text-blue-700"
      style={{
        fontFamily:
          '"Bitly Display", "Helvetica Neue", Helvetica, Arial, sans-serif',
        fontSize: "14px",
        lineHeight: "24px",
        fontWeight: 730,
        color: "rgb(29, 31, 33)",
      }}
    >
      {text}
    </p>
  );
}

function UseCase({ icon, text }) {
  return (
    <div
      className="flex items-center gap-3 cursor-pointer hover:text-blue-700"
      style={{
        fontFamily:
          '"Bitly Display", "Helvetica Neue", Helvetica, Arial, sans-serif',
        fontSize: "16px",
        lineHeight: "24px",
        fontWeight: 730,
        color: "rgb(29, 31, 33)",
      }}
    >
      <span className="text-gray-700">{icon}</span>
      <span>{text}</span>
    </div>
  );
}
