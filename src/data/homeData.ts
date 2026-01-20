export const CATEGORIES = [
  { id: "food", title: "Food", icon: "fast-food-outline" },
  { id: "grocery", title: "Groceries", icon: "cart-outline" },
  { id: "shops", title: "Local Shops", icon: "storefront-outline" },
  { id: "pharmacy", title: "Pharmacy", icon: "medkit-outline" },
];

export const SHOPS: Record<
  string,
  { 
    id: string; 
    name: string; 
    subtitle: string; 
    cuisines: string;
    items: {
      id: string;
      name: string;
      price: number;
      image: string;
      description?: string;
    }[];
  }[]
> = {
  food: [
    {
      id: "1",
      name: "Bheemas Family Dhaba",
      subtitle: "Biryani • Starters • Tandoori",
      cuisines: "Biryani, Indian",
      items: [
        {
          id: "1",
          name: "Chicken Biryani",
          price: 299,
          image: "https://picsum.photos/400/300?seed=chicken-biryani",
          description: "Aromatic basmati rice with tender chicken"
        },
        {
          id: "2",
          name: "Mutton Biryani",
          price: 349,
          image: "https://picsum.photos/400/300?seed=mutton-biryani",
          description: "Premium mutton with fragrant spices"
        },
        {
          id: "3",
          name: "Paneer Tikka",
          price: 249,
          image: "https://picsum.photos/400/300?seed=paneer-tikka",
          description: "Grilled cottage cheese with spices"
        },
        {
          id: "4",
          name: "Chicken 65",
          price: 199,
          image: "https://picsum.photos/400/300?seed=chicken-65",
          description: "Spicy fried chicken starter"
        }
      ]
    },
    {
      id: "2",
      name: "Vempa Raju Gari Vantillu",
      subtitle: "Biryani • Curry",
      cuisines: "Andhra, Home Food",
      items: [
        {
          id: "1",
          name: "Andhra Meals",
          price: 180,
          image: "https://picsum.photos/400/300?seed=andhra-meals",
          description: "Traditional Andhra thali"
        },
        {
          id: "2",
          name: "Fish Curry",
          price: 220,
          image: "https://picsum.photos/400/300?seed=fish-curry",
          description: "Spicy coastal fish curry"
        },
        {
          id: "3",
          name: "Gongura Chicken",
          price: 250,
          image: "https://picsum.photos/400/300?seed=gongura-chicken",
          description: "Chicken cooked with sorrel leaves"
        }
      ]
    },
  ],
  grocery: [
    {
      id: "1",
      name: "Fresh Mart",
      subtitle: "Daily essentials",
      cuisines: "Groceries",
      items: [
        {
          id: "1",
          name: "Basmati Rice 5kg",
          price: 450,
          image: "https://picsum.photos/400/300?seed=rice",
          description: "Premium quality basmati rice"
        },
        {
          id: "2",
          name: "Fresh Milk 1L",
          price: 60,
          image: "https://picsum.photos/400/300?seed=milk",
          description: "Farm fresh dairy milk"
        },
        {
          id: "3",
          name: "Bread",
          price: 40,
          image: "https://picsum.photos/400/300?seed=bread",
          description: "Whole wheat bread loaf"
        }
      ]
    },
    {
      id: "2",
      name: "Green Basket",
      subtitle: "Fruits & Vegetables",
      cuisines: "Fresh Produce",
      items: [
        {
          id: "1",
          name: "Tomatoes 1kg",
          price: 50,
          image: "https://picsum.photos/400/300?seed=tomatoes",
          description: "Fresh red tomatoes"
        },
        {
          id: "2",
          name: "Onions 1kg",
          price: 40,
          image: "https://picsum.photos/400/300?seed=onions",
          description: "Fresh onions"
        },
        {
          id: "3",
          name: "Apples 1kg",
          price: 180,
          image: "https://picsum.photos/400/300?seed=apples",
          description: "Fresh red apples"
        }
      ]
    },
  ],
  shops: [
    {
      id: "1",
      name: "City General Store",
      subtitle: "All household items",
      cuisines: "General Store",
      items: [
        {
          id: "1",
          name: "Soap Bar",
          price: 30,
          image: "https://picsum.photos/400/300?seed=soap",
          description: "Bathing soap"
        },
        {
          id: "2",
          name: "Toothpaste",
          price: 75,
          image: "https://picsum.photos/400/300?seed=toothpaste",
          description: "Dental care"
        }
      ]
    },
  ],
  pharmacy: [
    {
      id: "1",
      name: "Apollo Pharmacy",
      subtitle: "Medicines & healthcare",
      cuisines: "Pharmacy",
      items: [
        {
          id: "1",
          name: "Paracetamol",
          price: 25,
          image: "https://picsum.photos/400/300?seed=paracetamol",
          description: "Pain relief tablets"
        },
        {
          id: "2",
          name: "Vitamin C",
          price: 120,
          image: "https://picsum.photos/400/300?seed=vitamin-c",
          description: "Immunity booster"
        },
        {
          id: "3",
          name: "Hand Sanitizer",
          price: 60,
          image: "https://picsum.photos/400/300?seed=sanitizer",
          description: "70% alcohol based"
        }
      ]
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