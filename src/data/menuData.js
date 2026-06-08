export const menuItems = [
  {
    id: 1,
    name: "Espresso",
    category: "Coffee",
    price: 25000,
    description: "Rich and intense single shot of espresso made from premium Arabica beans",
    image: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=400",
    available: true,
    addons: ["Extra Shot", "Less Sugar", "Extra Ice"]
  },
  {
    id: 2,
    name: "Cappuccino",
    category: "Coffee",
    price: 35000,
    description: "Classic Italian coffee with espresso, steamed milk, and velvety foam",
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400",
    available: true,
    addons: ["Extra Shot", "Less Sugar", "Extra Ice", "Oat Milk"]
  },
  {
    id: 3,
    name: "Caramel Latte",
    category: "Coffee",
    price: 40000,
    description: "Smooth espresso with steamed milk and sweet caramel syrup",
    image: "https://images.unsplash.com/photo-1599639957043-f3aa5c986398?w=400",
    available: true,
    addons: ["Extra Shot", "Less Sugar", "Extra Ice", "Oat Milk", "Extra Caramel"]
  },
  {
    id: 4,
    name: "Vietnamese Coffee",
    category: "Coffee",
    price: 38000,
    description: "Strong coffee with sweetened condensed milk - a Vietnamese classic",
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400",
    available: true,
    addons: ["Extra Shot", "Less Sugar", "Extra Ice"]
  },
  {
    id: 5,
    name: "Cold Brew",
    category: "Coffee",
    price: 42000,
    description: "Smooth, low-acid coffee steeped for 24 hours - naturally sweet",
    image: "https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=400",
    available: false,
    addons: ["Extra Shot", "Less Sugar", "Extra Ice"]
  },
  {
    id: 6,
    name: "Matcha Latte",
    category: "Non-Coffee",
    price: 38000,
    description: "Premium Japanese matcha powder with creamy steamed milk",
    image: "https://images.unsplash.com/photo-1536013964289-4b2e0a6d2e4f?w=400",
    available: true,
    addons: ["Less Sugar", "Extra Ice", "Oat Milk"]
  },
  {
    id: 7,
    name: "Thai Tea",
    category: "Non-Coffee",
    price: 32000,
    description: "Sweet and creamy Thai tea with condensed milk",
    image: "https://images.unsplash.com/photo-1597481499750-3e6b22637e12?w=400",
    available: true,
    addons: ["Less Sugar", "No Ice", "Extra Ice"]
  },
  {
    id: 8,
    name: "Chocolate Smoothie",
    category: "Non-Coffee",
    price: 40000,
    description: "Rich chocolate blended with milk and ice - perfect for chocolate lovers",
    image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=400",
    available: true,
    addons: ["Less Sugar", "Extra Chocolate"]
  },
  {
    id: 9,
    name: "Lemon Tea",
    category: "Non-Coffee",
    price: 28000,
    description: "Refreshing iced tea with fresh lemon - perfect for hot days",
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400",
    available: true,
    addons: ["Less Sugar", "No Ice", "Extra Ice", "Extra Lemon"]
  },
  {
    id: 10,
    name: "Croissant",
    category: "Food",
    price: 25000,
    description: "Buttery, flaky French croissant - baked fresh daily",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400",
    available: true,
    addons: []
  },
  {
    id: 11,
    name: "Chocolate Cake",
    category: "Food",
    price: 35000,
    description: "Rich, moist chocolate cake with ganache frosting",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400",
    available: true,
    addons: []
  },
  {
    id: 12,
    name: "Chicken Sandwich",
    category: "Food",
    price: 45000,
    description: "Grilled chicken with fresh vegetables on artisan bread",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400",
    available: true,
    addons: ["Extra Cheese", "No Tomato", "Extra Chicken"]
  },
  {
    id: 13,
    name: "Blueberry Muffin",
    category: "Food",
    price: 28000,
    description: "Soft muffin loaded with fresh blueberries",
    image: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=400",
    available: true,
    addons: []
  },
  {
    id: 14,
    name: "Caesar Salad",
    category: "Food",
    price: 48000,
    description: "Fresh romaine lettuce with parmesan, croutons, and Caesar dressing",
    image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400",
    available: false,
    addons: ["Extra Chicken", "No Croutons"]
  }
];

export const addonPrices = {
  "Extra Shot": 8000,
  "Less Sugar": 0,
  "No Ice": 0,
  "Extra Ice": 0,
  "Oat Milk": 5000,
  "Extra Caramel": 5000,
  "Extra Chocolate": 5000,
  "Extra Lemon": 3000,
  "Extra Cheese": 8000,
  "No Tomato": 0,
  "Extra Chicken": 15000,
  "No Croutons": 0
};
