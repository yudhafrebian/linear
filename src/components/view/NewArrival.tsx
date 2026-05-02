import Link from "next/link";
import { Button } from "../ui/button";
import { newArrival } from "@/lib/data";
import { BlurFade } from "../ui/blur-fade";
import Image from "next/image";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { Toggle } from "../ui/toggle";
import { Heart, Star } from "lucide-react";
import { ScrollArea, ScrollBar } from "../ui/scroll-area";

const NewArrivalSection = () => {
  return (
    <section id="new" className="px-4 py-14 sm:px-6 sm:py-16 lg:px-12 lg:py-20">
      <h2 className="text-2xl font-semibold sm:text-3xl">New Arrival</h2>
      <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-light">Essential pieces for a refined wardobe</p>
        <Link href="/#new" aria-label="View all new arrival products">
          <Button className="px-0 sm:px-2.5" variant={"link"}>
            View All
          </Button>
        </Link>
      </div>
      <div className="mt-8 grid grid-cols-2 gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {newArrival.map((item, idx) => (
          <BlurFade
            key={item.id}
            delay={0.25 + idx * 0.05}
            inView
            direction="up"
            className="w-full cursor-pointer overflow-hidden"
          >
            <div className="relative aspect-4/5 w-full overflow-hidden">
              <Image
                src={item.image}
                alt={item.name}
                fill
                sizes="(min-width: 1536px) 22vw, (min-width: 1024px) 23vw, 45vw"
                quality={70}
                className="object-cover transition duration-300 "
              />
            </div>
            <div className="p-1 md:p-2">
              <div className="flex justify-between  ">
                <ScrollArea className="max-w-2/3 md:max-w-full overflow-hidden [&>div>div]:block!">
                  <RadioGroup
                    defaultValue={item.color[0]?.name}
                    className="flex items-center gap-2 p-2 "
                  >
                    {item.color.map((color) => (
                      <RadioGroupItem
                        key={color.name}
                        value={color.name}
                        aria-label={color.name}
                        title={color.name}
                        className="size-5 border-zinc-400 data-[state=checked]:ring-2 data-[state=checked]:ring-black data-[state=checked]:ring-offset-2 md:size-5 [&_span]:hidden"
                        style={{ backgroundColor: color.hex }}
                      />
                    ))}
                    <ScrollBar orientation="horizontal" className="hidden"/>
                  </RadioGroup>
                </ScrollArea>
                <Toggle
                  variant={"ghost"}
                  size={"lg"}
                  aria-label={`Add ${item.name} to wishlist`}
                >
                  <Heart className="group-data-[state=on]/toggle:fill-foreground" />
                </Toggle>
              </div>

              <p className="mt-1 md:mt-4 text-xs md:text-sm text-muted-foreground">
                {item.sex}, {item.size}
              </p>
              <p className="text-sm md:text-lg my-1">{item.name}</p>
              <p className="text-lg md:text-2xl font-bold">{item.price}</p>
              <div className="flex items-center gap-1 mt-4">
                <Star className="fill-foreground w-3.5 h-3.5 md:w-4.5 md:h-4.5" />
                <p className="text-sm md:text-base">
                  {item.rating}{" "}
                  <span className="text-xs">({item.ratingCount})</span>
                </p>
              </div>
            </div>
          </BlurFade>
        ))}
      </div>
    </section>
  );
};

export default NewArrivalSection;
