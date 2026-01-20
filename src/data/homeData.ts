export const CATEGORIES = [
  { id: "food", title: "Food", icon: "fast-food-outline" },
  { id: "grocery", title: "Groceries", icon: "cart-outline" },
  { id: "shops", title: "Local Shops", icon: "storefront-outline" },
  { id: "pharmacy", title: "Pharmacy", icon: "medkit-outline" },
];

export const SHOPS: Record<
  string,
  { id: string; name: string; subtitle: string; cuisines: string }[]
> = {
  food: [
    {
      id: "1",
      name: "Bheemas Family Dhaba",
      subtitle: "Biryani • Starters • Tandoori",
      cuisines: "Biryani, Indian",
    },
    {
      id: "2",
      name: "Vempa Raju Gari Vantillu",
      subtitle: "Biryani • Curry",
      cuisines: "Andhra, Home Food",
    },
  ],
  grocery: [
    {
      id: "1",
      name: "Fresh Mart",
      subtitle: "Daily essentials",
      cuisines: "Groceries",
    },
    {
      id: "2",
      name: "Green Basket",
      subtitle: "Fruits & Vegetables",
      cuisines: "Fresh Produce",
    },
  ],
  shops: [
    {
      id: "1",
      name: "City General Store",
      subtitle: "All household items",
      cuisines: "General Store",
    },
  ],
  pharmacy: [
    {
      id: "1",
      name: "Apollo Pharmacy",
      subtitle: "Medicines & healthcare",
      cuisines: "Pharmacy",
    },
  ],
};

export const BANNERS = [
  {
    id: "1",
    title: "50% OFF",
    subtitle: "On your first order",
    icon: "pricetag-outline",
    bg: "#2563EB",
  },
  {
    id: "2",
    title: "Free Delivery",
    subtitle: "Today only",
    icon: "bicycle-outline",
    bg: "#059669",
  },
];
