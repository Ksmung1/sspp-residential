import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import axiosInstance from "../../api";
const HeroCarousel = ({ interval = 5000 }) => {
  const [current, setCurrent] = useState(0);
  const [slideImages, setSlideImages] = useState([])
  const slidesCount = slideImages.length || 1;
  const autoplayRef = useRef();
      useEffect(() => {
    (async () => {
      try {
        const slides = await axiosInstance.get('/api/residential-banners')
        setSlideImages(slides.data.data || slides.data || [])
      } catch (err) {
        console.log(err);
      }
    })();
  }, []);

  useEffect(() => {
    autoplayRef.current = () => {
      setCurrent((prev) => (prev + 1) % slidesCount);
    };
  }, [slidesCount]);

  useEffect(() => {
    if (slidesCount <= 1) return;
    const id = setInterval(() => autoplayRef.current(), interval);
    return () => clearInterval(id);
  }, [interval, slidesCount]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current, slidesCount]);

  const goTo = (i) => {setCurrent((i + slidesCount) % slidesCount);};
  const prev = () => goTo(current - 1);
  const next = () => goTo(current + 1);

  return (
    <section className="relative h-[270px] md:h-[600px] w-full overflow-hidden">
      {/* Slider track */}
      <div
        className="flex transition-transform h-full duration-700 ease-in-out"
        style={{
          width: `${slidesCount * 100}%`,
          transform: `translateX(-${current * (100 / slidesCount)}%)`,
        }}
      >
        {slideImages.map((src, i) => (
          <div
            className=" w-full relative"
            key={i}
            aria-hidden={i !== current}
            role="group"
          >
            <img
              src={src.imageUrl}
              alt={`slide-${src._id}`}
              className="h-full w-full object-cover"
              draggable={false}
            />
          </div>
        ))}
      </div>

      {/* Dark overlay */}
      <div className="absolute h-full inset-0 bg-black/60 pointer-events-none"></div>
      {/* Prev / Next buttons */}
      {slidesCount > 1 && (
        <div className="hidden md:flex">
          <button
            onClick={prev}
            aria-label="Previous slide"
            className="absolute  left-3 top-1/2 -translate-y-1/2 z-20 rounded bg-black/30 hover:bg-black/50 text-white p-2"
          >
            ‹
          </button>
          <button
            onClick={next}
            aria-label="Next slide"
            className="absolute right-3 top-1/2 -translate-y-1/2 z-20 rounded bg-black/30 hover:bg-black/50 text-white p-2"
          >
            ›
          </button>
        </div>
      )}
      {/* Content */}
      <div className=" absolute inset-0 top-13 md:top-25 lg:top-30 mx-auto px-4 sm:px-6 lg:px-20 text-center pointer-events-none">
        <h1 className="text-xl text-start  md:text-3xl lg:text-7xl font-bold mb-2 text-white leading-tight pointer-events-auto">
          Welcome to Siamsinpawlpi <br /> Residential School
        </h1>
        <p className="text-xs max-w-xs md:max-w-7xl  text-start  md:text-xl mb-6 text-gray-100 font-light lg:w-full  pointer-events-auto">
          Nurturing Excellence, Building Character, Shaping Futures
        </p>
        <div className="w-full flex justify-start md:justify-start">
        <Link
          to="/about"
          className="bg-transparent backdrop-blur-xs border border-gray-100 text-white  px-3 md:px-7 lg:px-10 flex py-2  rounded-sm lg:py-3 text-xs lg:text-sm font-medium hover:backdrop-blur-md transition-all duration-500 pointer-events-auto inline-block"
        >
          Learn More →
        </Link>
        </div>

      </div>

      {/* Indicators (dots) */}
      {slidesCount > 1 && (
        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-20">
          {slideImages.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                i === current ? "scale-125 bg-white" : "bg-white/50"
              }`}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default HeroCarousel;
