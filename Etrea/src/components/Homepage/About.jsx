import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);

const ABOUT_TEXT = [
  "We are not just designers. We",
  "are cultural architects. In a",
  "world drowning in noise, We",
  "craft the signal. We blend",
  "cinematic story telling with",
  "radical design to build",
  "brands that don't just",
  "exist they live, breathe, and",
  "dominate.",
];

const About = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const lines = gsap.utils.toArray(".about-line");

    gsap.fromTo(
      lines,
      { opacity: 0.1, rotate:-10 },
      {
        opacity: 1,
        rotate:0,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%",
          end: "bottom 40%",
          scrub: true,
          // markers: true,
        },
      }
    );
  }, []);

  return (
    <section className="bg-black min-h-screen w-full flex items-center">
      <div
        ref={containerRef}
        className="w-[70%] mx-auto px-6 py-16 flex flex-col gap-12"
      >
        <h2 className="text-red-500 tracking-widest uppercase">
          02. Who We Are
        </h2>

        <div className="flex flex-col">
          {ABOUT_TEXT.map((line, index) => (
            <h1
              key={index}
              className="about-line origin-right text-white font-bold opacity-10 text-[40px] leading-tight"
            >
              {line}
            </h1>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
