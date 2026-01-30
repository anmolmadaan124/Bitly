import FeatureCard from "./FeatureCard";

import urlImg from "../assets/url.png";
import qrImg from "../assets/qr-codes.png";
import pageImg from "../assets/landing-pages.png";

export default function FeatureCards() {
  return (
    <>
      <section id="feature-cards" className="bg-[#f7f4ef] py-28">
        <div className="max-w-[1200px] mx-auto px-6">

          {/* HERO CONTENT */}
          <div className="text-center max-w-[900px] mx-auto mb-20">
            <p className="text-sm md:text-lg tracking-wide text-gray-600 mb-4 uppercase">
              GREAT CONNECTIONS START WITH A CLICK OR SCAN
            </p>

            <h2 className="text-[32px] md:text-[52px] font-extrabold text-[#0b1f33] mb-6">
              The Bitly Connections Platform
            </h2>

            <p className="text-[17px] md:text-[23px] text-[#0b1f33] leading-relaxed mb-12">
              All the products you need to build brand connections, manage links and QR Codes,
              and connect with audiences everywhere, in a single unified platform.
            </p>

            {/* CTA BUTTONS */}
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-5 px-4 sm:px-0">
              <button className="w-full sm:w-auto bg-[#0058DD] text-white px-4 sm:px-5 py-3 rounded-[19px] text-[14px] sm:text-[16px] md:text-[19px] font-semibold flex items-center justify-center gap-2 sm:gap-3 hover:bg-[#0b1f33] whitespace-nowrap">
                Get started for free
                <span className="text-xl">→</span>
              </button>

              <button className="w-full sm:w-auto border-2 border-[#0058DD] text-[#0b5cff] px-4 sm:px-5 py-3 rounded-[19px] text-[14px] sm:text-[16px] md:text-[19px] font-semibold flex items-center justify-center gap-2 sm:gap-3 hover:bg-[#0b1f33] hover:border-[#0b1f33] hover:text-white whitespace-nowrap">
                Get a quote
                <span className="text-xl">→</span>
              </button>
            </div>
          </div>

          {/* FEATURE CARDS */}
          <div className="grid md:grid-cols-3 gap-8">

            <FeatureCard
              icon="/url-shortener-icon.webp"
              title="URL Shortener"
              desc="A comprehensive solution to help make every point of connection between your content and your audience more powerful."
              image={urlImg}
              features={[
                "URL shortening at scale",
                "AI-generated customs domains",
                "URL redirects",
                "Advanced analytics and tracking",
              ]}
            />

            <FeatureCard
              icon="/qr-codes-icon.webp"
              title="QR Codes"
              desc="QR Code solutions for every customer, business and brand experience."
              image={qrImg}
              features={[
                "Fully customizable QR codes",
                "Dynamic QR codes",
                "QR code types and destination options",
                "Advanced analytics and tracking",
              ]}
            />

            <FeatureCard
              icon="/landing-pages-icon.webp"
              title="Landing Pages"
              desc="Bitly Pages helps you create engaging, mobile-optimized landing pages in minutes."
              image={pageImg}
              features={[
                "Custom URLs for social media",
                "Customizable landing page",
                "Easy-to-manage links",
                "Link and landing page tracking",
              ]}
            />

          </div>
        </div>
      </section>


    </>
  );
}
