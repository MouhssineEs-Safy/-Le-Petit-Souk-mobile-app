import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useLocation } from "wouter";

export default function Home() {
  const [, navigate] = useLocation();

  const featuredDishes = [
    {
      id: 1,
      name: "Chicken Lemon Tagine",
      description: "Traditional tagine with preserved lemon and olives",
      price: "55 MAD",
    },
    {
      id: 2,
      name: "Royal Couscous",
      description: "Served with seasonal vegetables and tender meat",
      price: "65 MAD",
    },
    {
      id: 3,
      name: "Moroccan Mint Tea",
      description: "Traditional mint tea served hot",
      price: "12 MAD",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8F1E7]">
      {/* Navigation */}
      <nav className="bg-[#8B4513] text-white sticky top-0 z-50 shadow-md">
        <div className="container py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-[#D4AF37]">Le Petit Souk</h1>
          <div className="flex gap-4">
            <Button
              variant="ghost"
              className="text-white hover:text-[#D4AF37]"
              onClick={() => navigate("/menu")}
            >
              Menu
            </Button>
            <Button
              variant="ghost"
              className="text-white hover:text-[#D4AF37]"
              onClick={() => navigate("/about")}
            >
              About
            </Button>
            <Button
              variant="ghost"
              className="text-white hover:text-[#D4AF37]"
              onClick={() => navigate("/contact")}
            >
              Contact
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#8B4513] to-[#C65D07] text-white py-20">
        <div className="container text-center">
          <h2 className="text-5xl font-bold mb-4">Le Petit Souk</h2>
          <p className="text-2xl text-[#D4AF37] mb-2">Discover the Authentic Taste of Morocco</p>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Experience traditional Moroccan cuisine crafted with passion and heritage. 
            Welcome to Le Petit Souk, where every meal tells a story.
          </p>
          <Button
            className="bg-[#D4AF37] hover:bg-white text-[#8B4513] font-bold px-8 py-3 text-lg"
            onClick={() => navigate("/menu")}
          >
            View Menu
          </Button>
        </div>
      </section>

      {/* Welcome Section */}
      <section className="py-16">
        <div className="container">
          <h2 className="text-4xl font-bold text-[#8B4513] text-center mb-8">
            Welcome to Our Riad
          </h2>
          <p className="text-center text-gray-700 max-w-3xl mx-auto leading-relaxed mb-8">
            Nestled in the heart of Beni Mellal, Le Petit Souk brings the warmth of authentic Moroccan 
            cuisine to your table. Each dish is a masterpiece, prepared with the finest ingredients and 
            generations of culinary wisdom. From our signature tagines to our aromatic mint tea, 
            every experience celebrates tradition, craftsmanship, and passion.
          </p>
        </div>
      </section>

      {/* Featured Dishes */}
      <section className="py-16 bg-white">
        <div className="container">
          <h2 className="text-4xl font-bold text-[#8B4513] text-center mb-12">
            Featured Dishes
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredDishes.map((dish) => (
              <Card
                key={dish.id}
                className="overflow-hidden hover:shadow-lg transition-shadow bg-[#F8F1E7] border-0"
              >
                <div className="aspect-video bg-gradient-to-br from-[#8B4513] to-[#C65D07]" />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#8B4513] mb-2">{dish.name}</h3>
                  <p className="text-gray-600 mb-4">{dish.description}</p>
                  <p className="text-lg font-bold text-[#C65D07]">{dish.price}</p>
                </div>
              </Card>
            ))}
          </div>
          <div className="text-center mt-8">
            <Button
              className="bg-[#C65D07] hover:bg-[#8B4513] text-white font-bold px-8 py-3"
              onClick={() => navigate("/menu")}
            >
              View Full Menu
            </Button>
          </div>
        </div>
      </section>

      {/* Moroccan Experience Section */}
      <section className="py-16">
        <div className="container">
          <h2 className="text-4xl font-bold text-[#8B4513] text-center mb-12">
            The Ritual of Moroccan Hospitality
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl mb-4">🫖</div>
              <h3 className="text-2xl font-bold text-[#8B4513] mb-3">Mint Tea Ceremony</h3>
              <p className="text-gray-700">
                Experience the traditional Moroccan mint tea ceremony, a symbol of hospitality and warmth.
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">🍲</div>
              <h3 className="text-2xl font-bold text-[#8B4513] mb-3">Authentic Tagines</h3>
              <p className="text-gray-700">
                Slow-cooked perfection in traditional clay pots, infused with aromatic spices.
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">👥</div>
              <h3 className="text-2xl font-bold text-[#8B4513] mb-3">Warm Welcome</h3>
              <p className="text-gray-700">
                Every guest is treated as family in our welcoming Moroccan riad atmosphere.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#8B4513] text-white py-16">
        <div className="container text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Experience Morocco?</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Reserve your table and embark on a culinary journey through authentic Moroccan traditions.
          </p>
          <Button
            className="bg-[#D4AF37] hover:bg-white text-[#8B4513] font-bold px-8 py-3 text-lg"
            onClick={() => navigate("/contact")}
          >
            Make a Reservation
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#2C2C2C] text-white py-8">
        <div className="container text-center">
          <p className="mb-2">© 2026 Le Petit Souk. All rights reserved.</p>
          <p className="text-gray-400">
            Beni Mellal, Morocco • Authentic Moroccan Cuisine
          </p>
        </div>
      </footer>
    </div>
  );
}
