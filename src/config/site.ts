// Central brand configuration. Buyers edit this one file to re-brand the template.
export const site = {
  name: "HalvenMotos | Yehia Dev",
  shortName: "HALVEN",
  tagline: "Ride out. Further.",
  description: "HalvenMotos builds precision motorcycles and riding gear for riders who measure life in horizons.",
  url: "https://halvenmotos.example.com",
  currency: { code: "USD", locale: "en-US" },
  announcement: { enabled: true, text: "Free delivery on every motorcycle · Use code HALVEN10 for 10% off gear", href: "/accessories" },
  nav: [
    { label: "Motorcycles", href: "/shop" },
    { label: "Accessories", href: "/accessories" },
    { label: "Compare", href: "/compare" },
    { label: "Journal", href: "/journal" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  footer: {
    shop: [
      { label: "All motorcycles", href: "/shop" }, { label: "Sport bikes", href: "/shop?category=sport" },
      { label: "Adventure bikes", href: "/shop?category=adventure" }, { label: "Accessories", href: "/accessories" },
    ],
    support: [
      { label: "Contact us", href: "/contact" }, { label: "My orders", href: "/account/orders" },
      { label: "Wishlist", href: "/wishlist" }, { label: "Compare", href: "/compare" },
    ],
    legal: [{ label: "Privacy policy", href: "/about#privacy" }, { label: "Terms & conditions", href: "/about#terms" }],
  },
  contact: {
    email: "yehiahossamdev@gmail.com", phone: "+20 1027068227",
    address: "88 Foundry Lane, Turin District, Milan, Italy", hours: "Mon–Sat · 9:00–18:00",
  },
  social: [
    { label: "Instagram", href: "https://www.instagram.com/devtok1?jplx=NWY4ZnJxdm9ncTRq&utm_source=qr" }, { label: "YouTube", href: "https://youtube.com" },
    { label: "X", href: "https://x.com/dev_yehia" }, { label: "Facebook", href: "https://facebook.com" },
  ],
  shipping: { freeOver: 200, flat: 15, bikes: 0 },
  coupons: { HALVEN10: 0.1, RIDE15: 0.15 } as Record<string, number>,
  delivery: "Motorcycles are delivered pre-inspected to your door or any partner dealership in 7–14 days.",
  warranty: "3-year unlimited-mileage factory warranty and 24/7 roadside assistance included.",
};
