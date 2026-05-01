import { Button } from "../ui/button";
import { Input } from "../ui/input";

const SubscribeSection= () => {
  return (
    <section className="bg-[#fcf8f8] px-4 py-16 sm:px-6 sm:py-20 lg:px-12 lg:py-24 xl:px-20">
        <div className="mx-auto flex max-w-2xl flex-col items-center justify-center text-center">
            <h2 className="text-3xl font-bold sm:text-4xl">Join our newsletter</h2>
            <p className="mt-2 font-light">Receives updates on new releases and special offers</p>
            <form className="mt-8 flex w-full flex-col gap-2 sm:flex-row">
                <Input className="py-6" type="email" name="email" placeholder="Enter Your Email" aria-label="Email address" />
                <Button size={"xl"}>Subscribe</Button>
            </form>
        </div>
    </section>
  )
};

export default SubscribeSection;
