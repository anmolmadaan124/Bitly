import React from "react";

const TestimonialCard = ({ quote, name, role, image }) => {
  return (
    <div className="bg-[#fffdf8] rounded-[32px] px-14 py-6 max-w-[920px] mx-auto shadow-2xl border border-black/10">
      
      {/* Quote icon */}
      <div className="text-orange-500 text-6xl font-black mb-1 leading-none">
        “
      </div>

      {/* Quote text */}
      <p className="text-[#0b1736] text-2xl leading-[1.6] font-bold mb-10">
        {quote}
      </p>

      {/* User info */}
      <div className="flex items-center gap-5">
        <img
          src={image}
          alt={name}
          className="w-16 h-16 rounded-full object-cover border"
        />

        <div>
          <h4 className="font-bold text-lg text-[#0b1736]">{name}</h4>
          <p className="text-slate-600">{role}</p>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;
