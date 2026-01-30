// Card.jsx
const ProductCard = ({ label, title, description, imgSrc }) => {
  return (
    <div className="group relative overflow-hidden rounded-xl bg-white shadow-md">
      {/* Image */}
      <img
        src={imgSrc}
        alt={title}
        className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />

      {/* Gradient overlay that slides up */}
      <div
        className="
          absolute inset-x-0 bottom-0
          translate-y-full group-hover:translate-y-0
          transition-transform duration-500
          bg-gradient-to-t from-black/80 via-black/40 to-transparent
          text-white px-4 pb-4 pt-10
        "
      >
        <p className="text-xs font-semibold uppercase tracking-wide opacity-80">
          {label}
        </p>
        <h3 className="mt-1 text-lg font-semibold">
          {title}
        </h3>
        <p className="mt-2 text-sm text-white/80">
          {description}
        </p>
      </div>
    </div>
  );
};

export default ProductCard;
