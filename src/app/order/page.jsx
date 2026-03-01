"use client";

import Image from "next/image";
import { useState } from "react";
import { FiMinus, FiPlus, FiTrash2 } from "react-icons/fi";

// ডেমো কার্ট প্রোডাক্টস
const initialCartItems = [
  {
    id: 1,
    name: "The Clean Slate Ice Flow Bottle...",
    price: 390,
    quantity: 1,
    image: "https://images.unsplash.com/photo-1532372576444-dda954194ad0?w=200&h=200&fit=crop", // Nightstand
  },
  {
    id: 2,
    name: "Rustic Elegance Jug",
    price: 390,
    quantity: 1,
    image: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=200&h=200&fit=crop", // Table
  },
  {
    id: 3,
    name: "Rustic Elegance Jug",
    price: 390,
    quantity: 1,
    image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=200&h=200&fit=crop", // Jug
  }
];

export default function CheckoutPage() {
  const [cartItems, setCartItems] = useState(initialCartItems);
  const [paymentMethod, setPaymentMethod] = useState("cod");

  // Cart Functions
  const updateQuantity = (id, delta) => {
    setCartItems(items =>
      items.map(item =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  };

  const removeItem = (id) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  // Calculations
  const subTotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryCharge = 140;
  const total = subTotal + deliveryCharge;

  return (
    <div className="max-w-11/12 mx-auto px-4 py-10 font-sans text-gray-800 min-h-screen">
      <div className="flex flex-col lg:flex-row gap-10">
        
        {/* ================= LEFT SECTION: Place Order Form ================= */}
        <div className="lg:w-[60%] border border-gray-100 rounded-2xl p-6 bg-white shadow-sm sticky top-6 flex flex-col gap-8">
          <h1 className="text-2xl font-bold text-gray-900 ">Place order</h1>

          {/* Contact Section */}
          <section>
            <h2 className="text-sm font-bold text-gray-800 mb-4">Contact</h2>
            <input 
              type="text" 
              placeholder="Email or mobile phone number" 
              className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition-colors mb-3"
            />
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500" />
              <span className="text-[13px] text-gray-600 font-medium">Email me with news and offers</span>
            </label>
          </section>

          {/* Delivery Information Section */}
          <section>
            <h2 className="text-sm font-bold text-gray-800 mb-4">Delivery information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <input 
                type="text" 
                placeholder="First name*" 
                className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition-colors"
              />
              <input 
                type="text" 
                placeholder="Last name*" 
                className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition-colors"
              />
              <input 
                type="text" 
                placeholder="Address*" 
                className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition-colors"
              />
              <input 
                type="text" 
                placeholder="Phone number*" 
                className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition-colors"
              />
              <input 
                type="text" 
                placeholder="City*" 
                className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition-colors"
              />
              <input 
                type="text" 
                placeholder="Postal code*" 
                className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>
            <input 
              type="text" 
              placeholder="Apartment, suite, etc. (optional)" 
              className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition-colors mb-4"
            />
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500" />
              <span className="text-[13px] text-gray-600 font-medium">Save this information for next time</span>
            </label>
          </section>

          {/* Payment Options Section */}
          <section>
            <h2 className="text-sm font-bold text-gray-800 mb-4">Payment options</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Option 1: COD */}
              <label 
                className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-all ${
                  paymentMethod === "cod" ? "border-blue-500 bg-blue-50/30" : "border-gray-100 bg-[#F9FAFB] hover:border-gray-300"
                }`}
              >
                <input 
                  type="radio" 
                  name="payment" 
                  value="cod" 
                  checked={paymentMethod === "cod"}
                  onChange={() => setPaymentMethod("cod")}
                  className="mt-1 w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                />
                <div>
                  <div className="text-sm font-bold text-gray-800">Cash on delivery</div>
                  <div className="text-[11px] text-gray-400 mt-1">Pay with cash upon delivery.</div>
                </div>
              </label>

              {/* Option 2: bKash */}
              <label 
                className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-all ${
                  paymentMethod === "bkash" ? "border-blue-500 bg-blue-50/30" : "border-gray-100 bg-[#F9FAFB] hover:border-gray-300"
                }`}
              >
                <input 
                  type="radio" 
                  name="payment" 
                  value="bkash" 
                  checked={paymentMethod === "bkash"}
                  onChange={() => setPaymentMethod("bkash")}
                  className="mt-1 w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                />
                <div>
                  <div className="text-sm font-bold text-gray-800">Payment With bKash</div>
                  <div className="text-[11px] text-gray-400 mt-1">Pay via bKash when ordering.</div>
                </div>
              </label>
            </div>
          </section>

        </div>

        {/* ================= RIGHT SECTION: Cart ================= */}
        <div className="lg:w-[40%]">
          <div className="border border-gray-100 rounded-2xl p-6 bg-white shadow-sm sticky top-6">
            <h2 className="text-lg font-bold text-gray-800 mb-6">Cart</h2>
            
            <div className="mb-4">
              <span className="text-[13px] text-gray-500 font-medium">Selected Items</span>
            </div>

            {/* Cart Items List */}
            <div className="flex flex-col gap-4 mb-6">
              {cartItems.map((item) => (
                <div key={item.id} className="flex gap-4 p-3 rounded-xl bg-[#FAFAFA] border border-gray-50">
                  <div className="relative w-16 h-16 bg-white rounded-lg overflow-hidden border border-gray-100 flex-shrink-0">
                    <Image src={item.image} alt={item.name} fill className="object-cover" unoptimized />
                  </div>
                  
                  <div className="flex-1 flex flex-col justify-between py-1">
                    <div>
                      <h3 className="text-[12px] font-medium text-gray-800 line-clamp-1">{item.name}</h3>
                      <div className="text-sm font-bold text-gray-900 mt-0.5">৳{item.price}</div>
                    </div>
                    
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center bg-white border border-gray-200 rounded-md">
                        <button onClick={() => updateQuantity(item.id, -1)} className="px-2 py-1 text-gray-500 hover:bg-gray-50">
                          <FiMinus size={12} />
                        </button>
                        <span className="text-[13px] w-6 text-center font-medium">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, 1)} className="px-2 py-1 text-gray-500 hover:bg-gray-50">
                          <FiPlus size={12} />
                        </button>
                      </div>
                      
                      <button onClick={() => removeItem(item.id)} className="text-gray-400 hover:text-red-500 transition-colors">
                        <FiTrash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Promo Code */}
            <div className="flex gap-2 mb-6">
              <input 
                type="text" 
                placeholder="Promo Code*" 
                className="flex-1 border border-gray-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-blue-500"
              />
              <button className="bg-gray-400 text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-gray-500 transition-colors">
                Apply
              </button>
            </div>

            {/* Order Summary */}
            <div className="space-y-3 mb-6 border-b border-gray-100 pb-6">
              <div className="flex justify-between text-[13px] text-gray-500">
                <span>Sub Total</span>
                <span className="font-medium text-gray-800">৳{subTotal}</span>
              </div>
              <div className="flex justify-between text-[13px] text-gray-500">
                <span>Vat / Tax (0%)</span>
                <span className="font-medium text-gray-800">৳0</span>
              </div>
              <div className="flex justify-between text-[13px] text-gray-500">
                <span>Delivery Charge</span>
                <span className="font-medium text-gray-800">৳{cartItems.length > 0 ? deliveryCharge : 0}</span>
              </div>
            </div>

            <div className="flex justify-between items-center mb-6">
              <span className="font-bold text-gray-900">Total</span>
              <span className="font-bold text-lg text-gray-900">৳{cartItems.length > 0 ? total : 0}</span>
            </div>

            {/* Confirm Button */}
            <button className="w-full bg-[#2E6BFA] text-white font-medium py-3.5 rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/20">
              Confirm Order
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}