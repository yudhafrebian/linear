import { Leaf, Sparkle, Truck } from "lucide-react";

const CoreSection = () => {
  return (
    <section id="core" className="bg-[#f8f8f8] px-4 py-14 sm:px-6 sm:py-16 lg:px-12 lg:py-18 xl:px-20">
      <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
        <div className="text-center">
          <Sparkle className="mx-auto mb-8" size={32} color="grey"/>
          <h2 className="text-2xl font-medium">Premium Quality</h2>
          <p className="font-light mt-2">
            Meticulously crafted using the world&apos;s finest materials and
            manufacturing techniques.
          </p>
        </div>
        <div className="text-center">
          <Leaf className="mx-auto mb-8" size={32} color="grey"/>
          <h2 className="text-2xl font-medium">Sustainable Fabric</h2>
          <p className="font-light mt-2">
            Commitment to the planet through low-impact production and ethically sourced fibers.
          </p>
        </div>
        <div className="text-center">
          <Truck className="mx-auto mb-8" size={32} color="grey"/>
          <h2 className="text-2xl font-medium">Fast Shipping</h2>
          <p className="font-light mt-2">
            Global logistics network ensuring your essentials arrive with speed and care.
          </p>
        </div>
      </div>
    </section>
  );
};

export default CoreSection;
