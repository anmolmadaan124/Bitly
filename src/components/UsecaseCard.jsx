export default function UseCaseCard({
  tag,
  title,
  description,
  image,
}) {
  return (
    <div
      className="
        min-w-[280px] md:min-w-[520px]
        max-w-[320px] md:max-w-[520px]
        bg-[#fbf9f4]
        border border-[#dedbd5]
        rounded-2xl
        overflow-hidden
        flex
        flex-col
      "
    >
      {/* TOP CONTENT */}
      <div className="p-5 flex flex-col justify-between h-auto md:h-[325px]">
        <div>
          <span className="text-sm md:text-[16px] font-semibold tracking-widest text-[#6b6b6b]">
            {tag}
          </span>

          <h3 className="mt-2 md:mt-4 text-xl md:text-[29px] leading-tight font-bold text-[#0b1736]">
            {title}
          </h3>

          <p className="mt-2 md:mt-4 text-sm md:text-[16px] leading-relaxed text-[#3f3f46]">
            {description}
          </p>
        </div>

        <button className="mt-4 md:mt-6 flex items-center gap-2 text-base md:text-[17px] font-semibold text-[#0b1736]">
          Read More
          <span className="text-lg">→</span>
        </button>
      </div>

      {/* IMAGE AREA */}
      <div className="bg-[#efede6] h-[180px] md:h-[240px] flex items-center justify-center">
        <img
          src={image}
          alt=""
          className="h-full object-contain"
        />
      </div>
    </div>
  );
}
