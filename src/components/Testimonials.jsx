import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import TestimonialCard from "./TestimonialCard";

const testimonials = [
  {
    quote:
      "When customers receive a status update from us, they can click on our encrypted link through the Bitly short link and directly view their order without having to log in, which is a smoother user experience and still keeps their information secure.",
    name: "Phil Gergen",
    role: "Chief Information Officer at Koozie Group",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    quote:
      "Bitly allows us to build trust with our customers while tracking engagement across every campaign we run globally.",
    name: "Sarah Johnson",
    role: "Marketing Director",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    quote:
      "Short links and QR codes helped us scale communication across retail, packaging, and SMS marketing.",
    name: "Michael Chen",
    role: "Product Lead",
    image: "https://randomuser.me/api/portraits/men/76.jpg",
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [startX, setStartX] = useState(null);

  const prev = () =>
    setIndex((i) => (i === 0 ? testimonials.length - 1 : i - 1));

  const next = () =>
    setIndex((i) => (i === testimonials.length - 1 ? 0 : i + 1));

  const onPointerDown = (e) => {
    setStartX(e.clientX);
  };

  const onPointerUp = (e) => {
    if (startX === null) return;
    const diff = e.clientX - startX;
    if (diff > 80) prev();
    if (diff < -80) next();
    setStartX(null);
  };

  return (
    <section className="bg-[#ff6a00] py-36 relative overflow-hidden">
      {/* heading */}
      <h2 className="text-center text-4xl md:text-5xl font-extrabold text-[#0b1736] mb-16">
        What our customers are saying
      </h2>

      {/* slider */}
      <div className="relative flex justify-center items-center">

        {/* left faded card */}
        <div className="hidden lg:block absolute left-[16%] scale-90 opacity-30 pointer-events-none">
          <TestimonialCard
            {...testimonials[(index - 1 + testimonials.length) % testimonials.length]}
          />
        </div>

        {/* right faded card */}
        <div className="hidden lg:block absolute right-[16%] scale-90 opacity-30 pointer-events-none">
          <TestimonialCard
            {...testimonials[(index + 1) % testimonials.length]}
          />
        </div>

        {/* main swipeable card */}
        <div
          className="z-10 cursor-grab active:cursor-grabbing select-none"
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              transition={{ duration: 0.35 }}
            >
              <TestimonialCard {...testimonials[index]} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* arrows */}
      <div className="flex justify-center gap-6 mt-12">
        <button
          onClick={prev}
          className="w-12 h-12 rounded-xl border-2 border-black flex items-center justify-center hover:bg-black hover:text-white transition"
        >
          <ArrowLeft />
        </button>

        <button
          onClick={next}
          className="w-12 h-12 rounded-xl border-2 border-black flex items-center justify-center hover:bg-black hover:text-white transition"
        >
          <ArrowRight />
        </button>
      </div>
    </section>
  );
}
