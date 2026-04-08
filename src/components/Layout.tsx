import { Outlet, Link } from 'react-router-dom';
import { Menu, ShoppingBag, User, MapPin } from 'lucide-react';

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F5F5DC] font-sans text-[#502314]">
      {/* Header */}
      <header className="bg-[#F5F5DC] sticky top-0 z-50 border-b border-[#E5D5B5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link to="/" className="flex-shrink-0 flex items-center gap-2">
              <div className="w-12 h-12 bg-[#D62300] rounded-full flex items-center justify-center text-white font-black text-xl italic border-4 border-[#F2A900] shadow-md">
                BK
              </div>
              <span className="font-black text-2xl tracking-tighter text-[#D62300] uppercase italic">Burger King</span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              <Link to="/menu" className="text-[#502314] hover:text-[#D62300] font-bold uppercase tracking-wide text-lg transition-colors">Menu</Link>
              <Link to="/order" className="text-[#502314] hover:text-[#D62300] font-bold uppercase tracking-wide text-lg transition-colors">Order Online</Link>
              <Link to="/about" className="text-[#502314] hover:text-[#D62300] font-bold uppercase tracking-wide text-lg transition-colors">Promotions</Link>
              <Link to="/locator" className="text-[#502314] hover:text-[#D62300] font-bold uppercase tracking-wide text-lg transition-colors">Find a Store</Link>
            </nav>

            {/* Actions */}
            <div className="flex items-center space-x-4">
              <button className="p-2 text-[#502314] hover:bg-[#E5D5B5] rounded-full transition-colors hidden sm:block">
                <User className="w-6 h-6" />
              </button>
              <Link to="/order" className="bg-[#D62300] hover:bg-[#B51D00] text-white px-6 py-2.5 rounded-full font-bold uppercase tracking-wide flex items-center gap-2 shadow-lg transition-transform hover:scale-105">
                <ShoppingBag className="w-5 h-5" />
                <span className="hidden sm:inline">Order Now</span>
              </Link>
              <button className="md:hidden p-2 text-[#502314]">
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-[#502314] text-[#F5F5DC] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-black text-xl uppercase mb-4 text-[#F2A900]">BK Info</h3>
            <ul className="space-y-2 font-medium">
              <li><Link to="/about" className="hover:text-white transition-colors">About BK</Link></li>
              <li><Link to="#" className="hover:text-white transition-colors">Trademarks</Link></li>
              <li><Link to="#" className="hover:text-white transition-colors">Food Quality</Link></li>
              <li><Link to="#" className="hover:text-white transition-colors">News & Press</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-black text-xl uppercase mb-4 text-[#F2A900]">My BK</h3>
            <ul className="space-y-2 font-medium">
              <li><Link to="#" className="hover:text-white transition-colors">BK App</Link></li>
              <li><Link to="#" className="hover:text-white transition-colors">Gift Cards / Crown Cards</Link></li>
              <li><Link to="#" className="hover:text-white transition-colors">Reload Card</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-black text-xl uppercase mb-4 text-[#F2A900]">Careers</h3>
            <ul className="space-y-2 font-medium">
              <li><Link to="#" className="hover:text-white transition-colors">Careers Home</Link></li>
              <li><Link to="#" className="hover:text-white transition-colors">Opportunities</Link></li>
              <li><Link to="#" className="hover:text-white transition-colors">Apply</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-black text-xl uppercase mb-4 text-[#F2A900]">Policies</h3>
            <ul className="space-y-2 font-medium">
              <li><Link to="#" className="hover:text-white transition-colors">Terms of Service</Link></li>
              <li><Link to="#" className="hover:text-white transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-[#7A3B22] text-center text-sm opacity-80">
          <p>&copy; {new Date().getFullYear()} Burger King Corporation. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}
