"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Navigation, Pagination } from 'swiper/modules';

import 'swiper/css/navigation';
import 'swiper/css/pagination';



interface MySliderPropsType {
  listOfImage: string[],
  spaceBetween?: number,
  slidesPerView?: number
}

export default function MySlider({ listOfImage, spaceBetween = 100, slidesPerView = 3 }: MySliderPropsType) {
  return (
    <Swiper
      modules={[Navigation, Pagination]}
      spaceBetween={spaceBetween}
      slidesPerView={slidesPerView}
      loop
      navigation
      pagination={{ clickable: true , bulletActiveClass : "bg-red-800! opacity-100! rounded-2xl! w-5!"}}
    //   onSlideChange={() => console.log('slide change')}
    //   onSwiper={(swiper) => console.log(swiper)}
    >


      {listOfImage.map(image => <SwiperSlide><img src={image} className="w-full  h-120 object-cover mt-3" alt="mody" /> </SwiperSlide>)}
    </Swiper>
  );
}
