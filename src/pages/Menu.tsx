import { useState } from 'react';
import { Plus } from 'lucide-react';

const CATEGORIES = ['Flame Grilled Burgers', 'Chicken & More', 'Sides', 'Drinks', 'Sweets'];

const MOCK_MENU = [
  { id: '1', name: 'Whopper', category: 'Flame Grilled Burgers', price: 5.49, calories: 670, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=400&q=80' },
  { id: '2', name: 'Double Whopper', category: 'Flame Grilled Burgers', price: 6.89, calories: 900, image: 'https://images.unsplash.com/photo-1586816001966-79b736744398?auto=format&fit=crop&w=400&q=80' },
  { id: '3', name: 'Original Chicken Sandwich', category: 'Chicken & More', price: 4.99, calories: 660, image: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=400&q=80' },
  { id: '4', name: 'Chicken Nuggets (10 pc)', category: 'Chicken & More', price: 3.49, calories: 430, image: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=400&q=80' },
  { id: '5', name: 'French Fries (Medium)', category: 'Sides', price: 2.89, calories: 380, image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=400&q=80' },
  { id: '6', name: 'Onion Rings (Medium)', category: 'Sides', price: 2.99, calories: 410, image: 'https://images.unsplash.com/photo-1639024471283-03518883512d?auto=format&fit=crop&w=400&q=80' },
];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState(CATEGORIES[0]);

  const filteredMenu = MOCK_MENU.filter(item => item.category === activeCategory);

  return (
    <div className="bg-[#F5F5DC] min-h-screen pb-20">
      {/* Menu Header */}
      <div className="bg-[#502314] text-[#F5F5DC] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-black text-5xl uppercase tracking-tighter mb-4 text-[#F2A900]">Our Menu</h1>
          <p className="text-xl font-medium">Flame-grilled since 1954.</p>
        </div>
      </div>

      {/* Categories Navigation */}
      <div className="bg-white sticky top-20 z-40 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex overflow-x-auto py-4 gap-4 no-scrollbar">
            {CATEGORIES.map(category => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`whitespace-nowrap px-6 py-2 rounded-full font-black uppercase tracking-wide text-sm transition-colors ${
                  activeCategory === category 
                    ? 'bg-[#D62300] text-white' 
                    : 'bg-[#F5F5DC] text-[#502314] hover:bg-[#E5D5B5]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Menu Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <h2 className="font-black text-3xl uppercase text-[#502314] mb-8">{activeCategory}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredMenu.map(item => (
            <div key={item.id} className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow flex flex-col group">
              <div className="h-48 relative overflow-hidden bg-[#F5F5DC] p-4">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500 mix-blend-multiply"
                />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-black text-2xl uppercase text-[#502314] leading-tight">{item.name}</h3>
                  <span className="font-black text-xl text-[#D62300]">${item.price}</span>
                </div>
                <p className="text-[#502314]/60 font-medium text-sm mb-6">{item.calories} Cal.</p>
                <div className="mt-auto">
                  <button className="w-full bg-[#F5F5DC] hover:bg-[#F2A900] text-[#502314] font-black uppercase tracking-wide py-3 rounded-full flex items-center justify-center gap-2 transition-colors">
                    <Plus className="w-5 h-5" />
                    Add to Order
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
