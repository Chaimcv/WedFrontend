import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/layout/Hero";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      
      {/* Featured Destinations Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-bold mb-4">Popular Destinations</h2>
              <p className="text-gray-600 text-lg">Handpicked locations for your unforgettable day</p>
            </div>
            <button className="text-gold font-semibold flex items-center hover:underline">
              View all
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Destination placeholders */}
            {[1, 2, 3].map((item) => (
              <div key={item} className="group cursor-pointer overflow-hidden rounded-2xl bg-gray-100 h-80 relative">
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent z-10" />
                <div className="absolute bottom-6 left-6 z-20">
                  <h3 className="text-2xl font-bold text-white">Suntan Beach, Bali</h3>
                  <p className="text-white/80">Tropical Paradise</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
