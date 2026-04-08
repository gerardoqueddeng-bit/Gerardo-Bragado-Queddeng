import { Search, MapPin, Navigation } from 'lucide-react';

export default function Locator() {
  return (
    <div className="bg-[#F5F5DC] min-h-screen flex flex-col md:flex-row">
      {/* Sidebar */}
      <div className="w-full md:w-1/3 bg-white shadow-2xl z-10 flex flex-col h-[calc(100vh-80px)]">
        <div className="p-6 bg-[#502314] text-[#F5F5DC]">
          <h1 className="font-black text-3xl uppercase tracking-tighter mb-4 text-[#F2A900]">Find a Store</h1>
          <div className="relative">
            <input 
              type="text" 
              placeholder="Enter zip code or city" 
              className="w-full bg-white border-none rounded-full py-3 pl-12 pr-4 text-[#502314] font-medium focus:outline-none focus:ring-2 focus:ring-[#D62300]"
            />
            <Search className="absolute left-4 top-3.5 text-[#502314]/50 w-5 h-5" />
          </div>
          <button className="w-full mt-4 flex items-center justify-center gap-2 text-[#F2A900] font-bold uppercase text-sm hover:text-white transition-colors">
            <Navigation className="w-4 h-4" />
            Use my current location
          </button>
        </div>

        {/* Store List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {[1, 2, 3, 4].map((store) => (
            <div key={store} className="bg-[#F5F5DC] p-4 rounded-2xl border border-[#E5D5B5] hover:border-[#D62300] transition-colors cursor-pointer group">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-black text-lg text-[#502314] uppercase group-hover:text-[#D62300]">BK #{1000 + store}</h3>
                <span className="text-sm font-bold text-[#502314]/60">1.{store} mi</span>
              </div>
              <p className="text-[#502314]/80 font-medium text-sm mb-4">
                123 Burger Lane<br/>
                Food City, FC 12345
              </p>
              <div className="flex gap-2">
                <span className="bg-white text-[#502314] text-xs font-bold px-2 py-1 rounded uppercase border border-[#E5D5B5]">Dine-In</span>
                <span className="bg-white text-[#502314] text-xs font-bold px-2 py-1 rounded uppercase border border-[#E5D5B5]">Drive-Thru</span>
                <span className="bg-white text-[#502314] text-xs font-bold px-2 py-1 rounded uppercase border border-[#E5D5B5]">Delivery</span>
              </div>
              <div className="mt-4 flex gap-2">
                <button className="flex-1 bg-[#D62300] text-white py-2 rounded-full font-bold uppercase text-sm hover:bg-[#B51D00] transition-colors">
                  Order Here
                </button>
                <button className="p-2 bg-white text-[#502314] rounded-full hover:bg-[#E5D5B5] transition-colors border border-[#E5D5B5]">
                  <MapPin className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Map Area (Mock) */}
      <div className="w-full md:w-2/3 bg-[#E5D5B5] relative h-[50vh] md:h-[calc(100vh-80px)]">
        <div className="absolute inset-0 flex items-center justify-center flex-col text-[#502314]/50">
          <MapPin className="w-16 h-16 mb-4 opacity-50" />
          <p className="font-black uppercase text-xl">Interactive Map Area</p>
          <p className="font-medium">Google Maps API Integration Goes Here</p>
        </div>
      </div>
    </div>
  );
}
