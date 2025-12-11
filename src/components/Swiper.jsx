import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function ImageSlider({ slideImages }) {
  return (
    <Swiper
      modules={[Navigation, Pagination]}
      navigation
      pagination={{ clickable: true }}
      loop={true}
    >
      {slideImages.map((item, index) => (
        <SwiperSlide key={index}>
          <img
            src={item}
            alt=""
            className="h-72 lg:h-[600px] w-full object-cover"
          />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
