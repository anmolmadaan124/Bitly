// CardsSection.jsx
import ProductCard from "./Card";

const CardsSection = () => {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      <ProductCard
        label="URL Shortener"
        title="Make every click count"
        description="Shorten, customize, and track URLs with powerful analytics."
        imgSrc="/images/url-shortener.png"
      />
      <ProductCard
        label="QR Codes"
        title="Dynamic codes for every use"
        description="Create fully customizable, trackable QR Codes for any campaign."
        imgSrc="/images/qr-codes.png"
      />
      <ProductCard
        label="Landing Pages"
        title="Mobile-first pages in minutes"
        description="Launch optimized link-in-bio style pages without code."
        imgSrc="/images/landing-pages.png"
      />
    </div>
  );
};

export default CardsSection;
