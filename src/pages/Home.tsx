import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Banner */}
      <section className="relative bg-[#502314] text-[#F5F5DC] overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1920&q=80" 
            alt="Flame Grilled Burger" 
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#502314] via-[#502314]/80 to-transparent"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-24 md:py-32 lg:py-40">
          <div className="max-w-2xl">
            <h1 className="font-black text-5xl md:text-7xl uppercase tracking-tighter mb-6 leading-none text-white drop-shadow-lg">
              Flame-Grilled Taste,<br/>
              <span className="text-[#F2A900]">Your Way.</span>
            </h1>
            <p className="text-xl md:text-2xl mb-10 font-medium text-[#F5F5DC] drop-shadow-md">
              Get the iconic Whopper® delivered hot and fresh to your door.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/order" className="bg-[#D62300] hover:bg-[#B51D00] text-white px-8 py-4 rounded-full font-black uppercase tracking-wide text-xl text-center transition-transform hover:scale-105 shadow-xl">
                Order Now
              </Link>
              <Link to="/about" className="bg-white text-[#502314] hover:bg-[#F5F5DC] px-8 py-4 rounded-full font-black uppercase tracking-wide text-xl text-center transition-transform hover:scale-105 shadow-xl">
                Join BK Rewards
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="bg-[#F2A900] py-8 border-b-8 border-[#D62300]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <Link to="/menu" className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all hover:-translate-y-1 group">
              <div className="w-16 h-16 mx-auto mb-4 bg-[#F5F5DC] rounded-full flex items-center justify-center group-hover:bg-[#F2A900] transition-colors">
                <span className="text-3xl">🍔</span>
              </div>
              <h3 className="font-black text-xl text-[#502314] uppercase">Menu</h3>
            </Link>
            <Link to="/order" className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all hover:-translate-y-1 group">
              <div className="w-16 h-16 mx-auto mb-4 bg-[#F5F5DC] rounded-full flex items-center justify-center group-hover:bg-[#F2A900] transition-colors">
                <span className="text-3xl">🛵</span>
              </div>
              <h3 className="font-black text-xl text-[#502314] uppercase">Delivery</h3>
            </Link>
            <Link to="/about" className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all hover:-translate-y-1 group">
              <div className="w-16 h-16 mx-auto mb-4 bg-[#F5F5DC] rounded-full flex items-center justify-center group-hover:bg-[#F2A900] transition-colors">
                <span className="text-3xl">🏷️</span>
              </div>
              <h3 className="font-black text-xl text-[#502314] uppercase">Offers</h3>
            </Link>
            <Link to="/locator" className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all hover:-translate-y-1 group">
              <div className="w-16 h-16 mx-auto mb-4 bg-[#F5F5DC] rounded-full flex items-center justify-center group-hover:bg-[#F2A900] transition-colors">
                <span className="text-3xl">📍</span>
              </div>
              <h3 className="font-black text-xl text-[#502314] uppercase">Find Us</h3>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Deals */}
      <section className="py-20 bg-[#F5F5DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-black text-4xl md:text-5xl text-[#502314] uppercase tracking-tighter mb-12 text-center">
            Featured Deals
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Deal 1 */}
            <div className="bg-white rounded-[2rem] overflow-hidden shadow-xl flex flex-col md:flex-row group cursor-pointer hover:shadow-2xl transition-shadow">
              <div className="md:w-1/2 h-64 md:h-auto relative overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1586816001966-79b736744398?auto=format&fit=crop&w=800&q=80" 
                  alt="2 for $5" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-[#D62300] text-white font-black px-4 py-1 rounded-full uppercase text-sm transform -rotate-6">
                  Limited Time
                </div>
              </div>
              <div className="p-8 md:w-1/2 flex flex-col justify-center bg-[#502314] text-[#F5F5DC]">
                <h3 className="font-black text-3xl uppercase mb-2 text-[#F2A900]">2 Whoppers for $5</h3>
                <p className="mb-6 font-medium opacity-90">Grab a friend and enjoy our signature flame-grilled taste for less.</p>
                <button className="bg-white text-[#502314] hover:bg-[#F2A900] px-6 py-3 rounded-full font-black uppercase tracking-wide transition-colors self-start">
                  Get Deal
                </button>
              </div>
            </div>

            {/* Deal 2 */}
            <div className="bg-white rounded-[2rem] overflow-hidden shadow-xl flex flex-col md:flex-row group cursor-pointer hover:shadow-2xl transition-shadow">
              <div className="md:w-1/2 h-64 md:h-auto relative overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=800&q=80" 
                  alt="Free Fries" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-[#D62300] text-white font-black px-4 py-1 rounded-full uppercase text-sm transform -rotate-6">
                  App Exclusive
                </div>
              </div>
              <div className="p-8 md:w-1/2 flex flex-col justify-center bg-[#D62300] text-white">
                <h3 className="font-black text-3xl uppercase mb-2 text-[#F2A900]">Free Large Fries</h3>
                <p className="mb-6 font-medium opacity-90">With any mobile order over $10. Because fries make everything better.</p>
                <button className="bg-white text-[#D62300] hover:bg-[#F2A900] hover:text-[#502314] px-6 py-3 rounded-full font-black uppercase tracking-wide transition-colors self-start">
                  Order Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
