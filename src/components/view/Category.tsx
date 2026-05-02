import Image from "next/image";
import { BlurFade } from "../ui/blur-fade";

interface ICategory {
  id: number;
  name: string;
  image: string;
}

const categories: ICategory[] = [
  {
    id: 1,
    name: "T-Shirt",
    image: "/asset/shirt.jpg",
  },
  {
    id: 2,
    name: "Outer",
    image: "/asset/outer.jpg",
  },
  {
    id: 3,
    name: "Bottom",
    image: "/asset/bottom.jpg",
  },
  {
    id: 4,
    name: "Knitwear",
    image: "/asset/knitwear.jpg",
  },
  {
    id: 5,
    name: "Shoes",
    image: "/asset/shoes.jpg",
  },
  {
    id: 6,
    name: "Accessories",
    image: "/asset/acc.jpg",
  },
];

const CategorySection = () => {
  return (
    <section id="category" className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-12 xl:px-20">
      <h2 className="sr-only">Shop by category</h2>
      <div className="grid grid-cols-2 justify-items-center gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-8">
        {categories.map((category, idx) => (
          <BlurFade
            key={category.id}
            delay={0.25 + idx * 0.05}
            inView
            direction="up"
            className="group relative aspect-4/5 w-full max-w-sm cursor-pointer overflow-hidden"
          >
            <Image
              src={category.image}
              alt={category.name}
              fill
              sizes="(min-width: 1280px) 352px, (min-width: 1024px) 30vw, 45vw"
              quality={70}
              className="object-cover transition duration-300 group-hover:scale-105 group-hover:brightness-75 group-active:scale-105 group-active:brightness-75"
            />
            <p className="absolute inset-0 flex items-center justify-center text-3xl font-bold text-white sm:text-4xl">
              {category.name}
            </p>
          </BlurFade>
        ))}
      </div>
    </section>
  );
};

export default CategorySection;
