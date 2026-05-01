"use client";

import Image from "next/image";
import { Carousel, CarouselContent, CarouselItem } from "../ui/carousel";
import { Button } from "../ui/button";
import Autoplay from "embla-carousel-autoplay";

const HeroSection = () => {
  return (
    <section id="home" className="h-svh w-full bg-black">
      <Carousel
        className="h-full"
        opts={{ loop: true }}
        plugins={[Autoplay({ delay: 5000 })]}
      >
        <CarouselContent>
          <CarouselItem className="relative h-svh">
            <Image
              src="/asset/hero-model-2.jpg"
              alt="Model wearing LINEAR men's formal collection"
              fill
              sizes="100vw"
              preload
              quality={70}
              className="object-cover object-[58%_top] brightness-80 sm:object-top"
            />
            <div className="absolute left-10 top-2/3 md:top-1/3 max-w-[calc(100vw-2rem)] text-white sm:left-10 md:left-16 lg:left-24 xl:left-50">
              <p className="mb-3 text-lg font-extralight sm:mb-4 sm:text-2xl">
                Men Formal 2026
              </p>
              <h1 className="max-w-3xl text-4xl font-bold leading-tight sm:text-5xl md:text-6xl lg:text-7xl">
                New Collection
              </h1>
              <Button
                className="mt-4 text-base sm:text-xl"
                variant={"secondary"}
                size={"xl"}
              >
                Shop Now
              </Button>
            </div>
          </CarouselItem>
          <CarouselItem className="relative h-svh">
            <Image
              src="/asset/hero-model-1.jpg"
              alt="Model wearing LINEAR warm-tech teddy outerwear"
              fill
              sizes="100vw"
              quality={70}
              className="object-cover object-[45%_top] brightness-80 sm:object-top"
            />
            <div className="absolute left-8 top-20 md:top-28 max-w-[calc(100vw-2rem)] sm:left-10 sm:top-1/3 md:left-16 lg:left-24 xl:left-50">
              <h2 className="border-b-4 border-white pb-2 text-2xl font-extrabold text-white sm:text-5xl md:text-6xl lg:text-7xl">
                New <br /> Arrival
              </h2>
              <p className="mt-2 text-xs font-bold sm:text-3xl">
                LINEAR OUTWEAR
              </p>
            </div>
            <div className="absolute bottom-12 left-10 max-w-[calc(100vw-2rem)] text-white sm:left-auto sm:right-10 sm:top-1/2  md:right-16 lg:right-24 xl:right-50">
              <h2 className="text-2xl font-bold sm:text-3xl md:text-4xl">
                Warm-Tech Teddy Outerwear
              </h2>
              <p className="mt-3 text-sm font-extralight sm:text-lg">
                The warmest outerwear for the coldest weather
              </p>
              <p className="mt-4 text-sm font-extralight sm:mt-5 sm:text-lg">
                Ready in size S - XXL in online store
              </p>
              <p className="mt-6 text-3xl font-extrabold text-primary sm:mt-10 sm:text-5xl">
                Rp. 1.499.000
              </p>
            </div>
          </CarouselItem>
        </CarouselContent>
      </Carousel>
    </section>
  );
};

export default HeroSection;
