import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

export default function About() {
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
          <h1 className="text-4xl font-bold">About Us</h1>
          <p className="text-[#D4AF37] mt-2">Our Story & Heritage</p>
        </div>
      </header>

      {/* Content */}
      <main className="container py-12">
        <div className="max-w-3xl mx-auto">
          {/* Story Section */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-[#8B4513] mb-4">Our Story</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Le Petit Souk is a traditional Moroccan restaurant located in the heart of Beni Mellal, Morocco. 
              We are dedicated to bringing authentic Moroccan cuisine to our guests, celebrating the rich culinary 
              heritage that has been passed down through generations.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Every dish we prepare tells a story of tradition, craftsmanship, and passion. From our signature 
              tagines to our aromatic mint tea, each element is carefully selected to provide an authentic experience 
              of Moroccan hospitality and flavor.
            </p>
          </section>

          {/* Values Section */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-[#8B4513] mb-6">Our Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-bold text-[#C65D07] mb-3">Authenticity</h3>
                <p className="text-gray-600">
                  We honor traditional Moroccan recipes and cooking methods passed down through generations.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-bold text-[#C65D07] mb-3">Quality</h3>
                <p className="text-gray-600">
                  We source the finest ingredients to ensure every dish meets our high standards.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-bold text-[#C65D07] mb-3">Hospitality</h3>
                <p className="text-gray-600">
                  We welcome every guest with warmth and provide an unforgettable dining experience.
                </p>
              </div>
            </div>
          </section>

          {/* Location Section */}
          <section>
            <h2 className="text-3xl font-bold text-[#8B4513] mb-4">Visit Us</h2>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <p className="text-gray-700 mb-2">
                <strong>Le Petit Souk</strong>
              </p>
              <p className="text-gray-700 mb-2">Beni Mellal, Morocco</p>
              <p className="text-gray-700 mb-4">Experience the warmth of authentic Moroccan traditions</p>
              <Button 
                className="bg-[#C65D07] hover:bg-[#8B4513] text-white"
                onClick={() => navigate("/contact")}
              >
                Get in Touch
              </Button>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
