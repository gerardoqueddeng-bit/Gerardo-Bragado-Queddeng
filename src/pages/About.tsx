export default function About() {
  return (
    <div className="bg-[#F5F5DC] min-h-screen">
      {/* Hero */}
      <div className="bg-[#502314] text-[#F5F5DC] py-20 text-center px-4">
        <h1 className="font-black text-5xl md:text-6xl uppercase tracking-tighter mb-6 text-[#F2A900]">
          Flame-Grilled Since 1954
        </h1>
        <p className="text-xl md:text-2xl max-w-3xl mx-auto font-medium">
          Every day, more than 11 million guests visit Burger King restaurants around the world. 
          And they do so because our restaurants are known for serving high-quality, great-tasting, and affordable food.
        </p>
      </div>

      {/* Content Sections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-20">
        
        {/* Section 1 */}
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <img 
              src="https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80" 
              alt="Burger making" 
              className="rounded-[2rem] shadow-2xl"
            />
          </div>
          <div className="md:w-1/2 space-y-6">
            <h2 className="font-black text-4xl uppercase text-[#502314]">Our Food Quality</h2>
            <p className="text-lg text-[#502314]/80 font-medium leading-relaxed">
              We are committed to serving high-quality, great-tasting food. Our commitment to premium ingredients, 
              signature recipes, and family-friendly dining experiences is what has defined our brand for more than 
              50 successful years.
            </p>
            <button className="bg-[#D62300] hover:bg-[#B51D00] text-white px-8 py-3 rounded-full font-black uppercase tracking-wide transition-colors">
              Learn More
            </button>
          </div>
        </div>

        {/* Section 2 */}
        <div className="flex flex-col md:flex-row-reverse items-center gap-12">
          <div className="md:w-1/2">
            <img 
              src="https://images.unsplash.com/photo-1525648199074-cee30ba79a4a?auto=format&fit=crop&w=800&q=80" 
              alt="Sustainability" 
              className="rounded-[2rem] shadow-2xl"
            />
          </div>
          <div className="md:w-1/2 space-y-6">
            <h2 className="font-black text-4xl uppercase text-[#502314]">Sustainability</h2>
            <p className="text-lg text-[#502314]/80 font-medium leading-relaxed">
              We believe that the delicious, affordable, and convenient meals you love must also be sustainable. 
              We are working to reduce our environmental footprint, source responsibly, and support the communities we serve.
            </p>
            <button className="bg-[#D62300] hover:bg-[#B51D00] text-white px-8 py-3 rounded-full font-black uppercase tracking-wide transition-colors">
              Our Initiatives
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
