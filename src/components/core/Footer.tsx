import Link from "next/link";

const footerLinks = [
  {
    title: "Shop",
    links: [
      { href: "/#new", label: "New Arrival" },
      { href: "/#category", label: "Categories" },
      { href: "/#core", label: "Essentials" },
    ],
  },
  {
    title: "About",
    links: [
      { href: "/#core", label: "Sustainability" },
      { href: "/#home", label: "Our Story" },
      { href: "/#category", label: "Stores" },
    ],
  },
  {
    title: "Support",
    links: [
      { href: "/#core", label: "Shipping" },
      { href: "/#new", label: "Returns" },
      { href: "/#home", label: "Contact" },
    ],
  },
  {
    title: "Social",
    links: [
      { href: "/#home", label: "Instagram" },
      { href: "/#home", label: "Whatsapp" },
      { href: "/#home", label: "Twitter" },
    ],
  },
];

const Footer = () => {
  return (
    <footer className="px-4 py-10 sm:px-6 lg:px-12 xl:px-20">
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <Link href="/#home" className="text-2xl font-bold">
            LINEAR
          </Link>
          <p className="mt-8 max-w-sm text-muted-foreground lg:mt-16">
            A philosophy of the empty. We design products that serve as a neutral
            foundation for your daily life.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {footerLinks.map((group) => (
            <nav key={group.title} aria-label={`${group.title} links`}>
              <p className="mb-2 font-bold">{group.title}</p>
              <ul className="flex flex-col gap-4 text-muted-foreground">
                {group.links.map((link) => (
                  <li key={`${group.title}-${link.label}`}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      <div>
        <p className="mt-12 text-center text-sm font-light text-muted-foreground lg:mt-16">
          © 2026 Linear. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
