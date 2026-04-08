import { useState } from 'react';
import { ShoppingBag, CreditCard, MapPin, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Order() {
  const [orderType, setOrderType] = useState<'delivery' | 'pickup'>('delivery');

  return (
    <div className="bg-[#F5F5DC] min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-black text-4xl md:text-5xl uppercase tracking-tighter mb-8 text-[#502314]">Checkout</h1>
        
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main Checkout Flow */}
          <div className="lg:w-2/3 space-y-6">
            
            {/* Order Type Selection */}
            <div className="bg-white rounded-3xl p-6 shadow-md">
              <h2 className="font-black text-2xl uppercase text-[#502314] mb-4">How would you like your order?</h2>
              <div className="flex gap-4">
                <button 
                  onClick={() => setOrderType('delivery')}
                  className={`flex-1 py-4 rounded-2xl font-black uppercase tracking-wide flex flex-col items-center gap-2 border-2 transition-all ${
                    orderType === 'delivery' 
                      ? 'border-[#D62300] bg-[#D62300]/10 text-[#D62300]' 
                      : 'border-transparent bg-[#F5F5DC] text-[#502314] hover:bg-[#E5D5B5]'
                  }`}
                >
                  <MapPin className="w-8 h-8" />
                  Delivery
                </button>
                <button 
                  onClick={() => setOrderType('pickup')}
                  className={`flex-1 py-4 rounded-2xl font-black uppercase tracking-wide flex flex-col items-center gap-2 border-2 transition-all ${
                    orderType === 'pickup' 
                      ? 'border-[#D62300] bg-[#D62300]/10 text-[#D62300]' 
                      : 'border-transparent bg-[#F5F5DC] text-[#502314] hover:bg-[#E5D5B5]'
                  }`}
                >
                  <Clock className="w-8 h-8" />
                  Pickup
                </button>
              </div>
            </div>

            {/* Address / Store Selection */}
            <div className="bg-white rounded-3xl p-6 shadow-md">
              <h2 className="font-black text-2xl uppercase text-[#502314] mb-4">
                {orderType === 'delivery' ? 'Delivery Address' : 'Choose a Store'}
              </h2>
              {orderType === 'delivery' ? (
                <div className="space-y-4">
                  <input 
                    type="text" 
                    placeholder="Enter your street address" 
                    className="w-full bg-[#F5F5DC] border-none rounded-xl px-4 py-3 font-medium text-[#502314] focus:ring-2 focus:ring-[#D62300] outline-none"
                  />
                  <input 
                    type="text" 
                    placeholder="Apt, Suite, Floor (Optional)" 
                    className="w-full bg-[#F5F5DC] border-none rounded-xl px-4 py-3 font-medium text-[#502314] focus:ring-2 focus:ring-[#D62300] outline-none"
                  />
                </div>
              ) : (
                <div className="bg-[#F5F5DC] p-4 rounded-xl flex items-center justify-between">
                  <div>
                    <h3 className="font-black text-lg text-[#502314]">BK #12345</h3>
                    <p className="text-[#502314]/70 font-medium">123 Burger Lane, Food City</p>
                  </div>
                  <button className="text-[#D62300] font-bold uppercase text-sm">Change</button>
                </div>
              )}
            </div>

            {/* Payment Method */}
            <div className="bg-white rounded-3xl p-6 shadow-md">
              <h2 className="font-black text-2xl uppercase text-[#502314] mb-4">Payment Method</h2>
              <div className="space-y-4">
                <label className="flex items-center gap-4 p-4 border-2 border-[#D62300] rounded-xl bg-[#D62300]/5 cursor-pointer">
                  <input type="radio" name="payment" defaultChecked className="w-5 h-5 text-[#D62300] focus:ring-[#D62300]" />
                  <CreditCard className="w-6 h-6 text-[#502314]" />
                  <span className="font-bold text-[#502314]">Credit or Debit Card</span>
                </label>
                <label className="flex items-center gap-4 p-4 border-2 border-transparent bg-[#F5F5DC] rounded-xl cursor-pointer hover:bg-[#E5D5B5] transition-colors">
                  <input type="radio" name="payment" className="w-5 h-5 text-[#D62300] focus:ring-[#D62300]" />
                  <span className="font-bold text-[#502314]">Google Pay</span>
                </label>
              </div>
            </div>

          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:w-1/3">
            <div className="bg-white rounded-3xl p-6 shadow-xl sticky top-24">
              <h2 className="font-black text-2xl uppercase text-[#502314] mb-6 flex items-center gap-2">
                <ShoppingBag className="w-6 h-6" />
                Your Order
              </h2>
              
              {/* Mock Cart Items */}
              <div className="space-y-4 mb-6 border-b border-[#F5F5DC] pb-6">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-bold text-[#502314]">1x Whopper Meal</h4>
                    <p className="text-sm text-[#502314]/60">Medium Fries, Medium Coke</p>
                  </div>
                  <span className="font-bold text-[#502314]">$8.99</span>
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-bold text-[#502314]">1x 10 pc. Chicken Nuggets</h4>
                    <p className="text-sm text-[#502314]/60">BBQ Sauce</p>
                  </div>
                  <span className="font-bold text-[#502314]">$3.49</span>
                </div>
              </div>

              {/* Totals */}
              <div className="space-y-2 mb-6 font-medium text-[#502314]">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>$12.48</span>
                </div>
                <div className="flex justify-between">
                  <span>Taxes & Fees</span>
                  <span>$1.50</span>
                </div>
                {orderType === 'delivery' && (
                  <div className="flex justify-between text-[#D62300]">
                    <span>Delivery Fee</span>
                    <span>$2.99</span>
                  </div>
                )}
                <div className="flex justify-between font-black text-2xl uppercase mt-4 pt-4 border-t border-[#F5F5DC]">
                  <span>Total</span>
                  <span>${orderType === 'delivery' ? '16.97' : '13.98'}</span>
                </div>
              </div>

              <button className="w-full bg-[#D62300] hover:bg-[#B51D00] text-white py-4 rounded-full font-black uppercase tracking-wide text-lg transition-transform hover:scale-105 shadow-lg">
                Place Order
              </button>
              
              <div className="mt-4 text-center">
                <Link to="/menu" className="text-[#502314] font-bold underline hover:text-[#D62300]">
                  Add more items
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
