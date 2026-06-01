import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useLocation } from "wouter";

const MENU_ITEMS = [
  {
    id: 1,
    category: "MAIN DISHES",
    name: "Chicken Lemon Tagine",
    description: "Traditional tagine with preserved lemon and olives.",
    price: "55 MAD",
  },
  {
    id: 2,
    category: "MAIN DISHES",
    name: "Royal Couscous",
    description: "Served with seasonal vegetables and tender meat.",
    price: "65 MAD",
  },
  {
    id: 3,
    category: "SOUP & DESSERT",
    name: "Harira with Chebakia",
    description: "Traditional Moroccan soup served with sweet chebakia.",
    price: "20 MAD",
  },
  {
    id: 4,
    category: "STARTERS",
    name: "Pigeon Pastilla",
    description: "Sweet and savory Moroccan pastry.",
    price: "45 MAD",
  },
  {
    id: 5,
    category: "DRINKS",
    name: "Moroccan Mint Tea",
    description: "Traditional mint tea served hot.",
    price: "12 MAD",
  },
  {
    id: 6,
    category: "DRINKS",
    name: "Fresh Orange Juice",
    description: "Freshly squeezed Moroccan oranges.",
    price: "18 MAD",
  },
  {
    id: 7,
    category: "BREAKFAST",
    name: "Msemen with Honey",
    description: "Traditional Moroccan flatbread served with honey.",
    price: "15 MAD",
  },
];

export default function Menu() {
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen bg-[#F8F1E7]">
      {/* Header */}
      <header className="bg-[#8B4513] text-white py-8">
        <div className="container">
          <Button
            variant="ghost"
            className="text-white hover:text-[#D4AF37] mb-4"
            onClick={() => navigate("/")}
          >
            ← Back to Home
          </Button>
          <h1 className="text-4xl font-bold">Today's Menu</h1>
          <p className="text-[#D4AF37] mt-2">Discover our traditional Moroccan dishes</p>
        </div>
      </header>

      {/* Menu Grid */}
      <main className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MENU_ITEMS.map((item) => (
            <Card
              key={item.id}
              className="overflow-hidden hover:shadow-lg transition-shadow bg-white border-0"
            >
              <div className="aspect-video bg-gradient-to-br from-[#8B4513] to-[#C65D07]" />
              <div className="p-4">
                <p className="text-sm font-bold text-[#D4AF37] uppercase mb-2">
                  {item.category}
                </p>
                <h3 className="text-lg font-bold text-[#8B4513] mb-2">{item.name}</h3>
                <p className="text-sm text-gray-600 mb-4">{item.description}</p>
                <p className="text-lg font-bold text-[#C65D07]">{item.price}</p>
              </div>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
