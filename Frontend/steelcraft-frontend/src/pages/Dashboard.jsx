import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { formatCurrency, PRODS } from '../data/mockData';
import ProductCard from '../components/ProductCard';
import { 
  IconLayoutDashboard, IconPackage, IconUser, IconHeart, 
  IconWand, IconHeadset, IconShoppingCart, IconEye, IconCheck,
  IconHeartOff, IconPackageOff, IconFileDescription, IconMapPin,
  IconPhone, IconBrandWhatsapp, IconMail, IconMessage, IconHelp
} from '@tabler/icons-react';

// Mock data specific to the user dashboard (will come from API later)
const MOCK_USER = { name: "Guest User", phone: "9876543210", email: "guest@steelcraft.in" };
const MOCK_ORDERS = [
  { id: "SC24001", date: "Dec 8, 2024", items: 2, total: 17000, status: "Delivered", products: ["3-Door Steel Almirah Pro", "4-Drawer Filing Cabinet"] },
  { id: "SC24002", date: "Dec 15, 2024", items: 1, total: 12000, status: "In Transit", products: ["Executive L-Shape Desk"] },
  { id: "SC24003", date: "Dec 20, 2024", items: 3, total: 9600, status: "Processing", products: ["School Bench-Desk Set", "2-Door Home Almirah"] },
];

const Dashboard = () => {
  const navigate = useNavigate();
  const cartItems = useSelector((state) => state.cart.items);
  const cartCount = cartItems.length;
  
  // Local state for tabs
  const [activeTab, setActiveTab] = useState('overview');
  
  // Mock wishlist and AI designs for UI completeness
  const wishItems = PRODS.slice(0, 2); 
  const aiDesignsCount = 0;

  const getStatusColor = (status) => {
    switch(status) {
      case 'Delivered': return 'bg-[#DCFCE7] text-[#166534]';
      case 'In Transit': case 'Packed': return 'bg-[#DBEAFE] text-[#1E40AF]';
      case 'Processing': return 'bg-[#FEF3C7] text-[#92610A]';
      case 'Cancelled': return 'bg-[#FEE2E2] text-[#991B1B]';
      default: return 'bg-[#FEF3C7] text-[#92610A]';
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="animate-[up_0.28s_ease]">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 mb-5">
              {[
                { n: MOCK_ORDERS.length, l: "Orders", ic: <IconPackage size={19}/>, bg: "bg-[#DBEAFE]", c2: "text-[#1E40AF]" },
                { n: wishItems.length, l: "Wishlist", ic: <IconHeart size={19}/>, bg: "bg-[#FEE2E2]", c2: "text-[#991B1B]" },
                { n: cartCount, l: "Cart Items", ic: <IconShoppingCart size={19}/>, bg: "bg-[#DCFCE7]", c2: "text-[#166534]" },
                { n: aiDesignsCount, l: "AI Designs", ic: <IconWand size={19}/>, bg: "bg-[#EDE9FE]", c2: "text-[#5B21B6]" }
              ].map((card, idx) => (
                <div key={idx} className="bg-sf border-[1.5px] border-br rounded-[13px] p-3.5 text-center transition-shadow hover:shadow-s2">
                  <div className={`w-[38px] h-[38px] rounded-xl flex items-center justify-center mx-auto mb-2 ${card.bg} ${card.c2}`}>
                    {card.ic}
                  </div>
                  <div className="text-[21px] font-black text-tx">{card.n}</div>
                  <div className="text-[10.5px] text-tx3 mt-0.5">{card.l}</div>
                </div>
              ))}
            </div>

            <div className="text-[14px] font-bold text-tx mb-3">Recent Orders</div>
            {MOCK_ORDERS.length > 0 ? MOCK_ORDERS.slice(0, 3).map((o) => (
              <div key={o.id} className="bg-sf border-[1.5px] border-br rounded-[13px] p-3.5 mb-2 transition-shadow hover:shadow-s2">
                <div className="flex justify-between items-center mb-1.5">
                  <div>
                    <div className="text-[13.5px] font-bold text-tx">#{o.id}</div>
                    <div className="text-[11px] text-tx3">{o.date}</div>
                  </div>
                  <span className={`text-[10.5px] font-bold px-2 py-0.5 rounded-lg ${getStatusColor(o.status)}`}>
                    {o.status}
                  </span>
                </div>
                <div className="text-[12px] text-tx2 mb-2 truncate">
                  {o.products.slice(0, 2).join(", ")}{o.products.length > 2 ? ` +${o.products.length - 2} more` : ""}
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[15px] font-extrabold text-tx">{formatCurrency(o.total)}</span>
                  <button onClick={() => setActiveTab('orders')} className="bg-bg2 hover:border-dk hover:text-dk border-[1.5px] border-br text-tx rounded-lg px-3.5 py-1.5 text-[12px] font-semibold inline-flex items-center gap-1.5 transition-all">
                    <IconEye size={15} /> View
                  </button>
                </div>
              </div>
            )) : (
              <div className="text-center p-7 text-tx3 text-[14px]">
                No orders yet — <span className="text-ac cursor-pointer font-semibold" onClick={() => navigate('/store')}>start shopping</span>
              </div>
            )}
          </div>
        );

      case 'orders':
        return MOCK_ORDERS.length === 0 ? (
          <div className="max-w-[390px] mx-auto mt-14 px-5 text-center animate-[up_0.28s_ease]">
            <div className="w-[62px] h-[62px] bg-bg2 rounded-2xl flex items-center justify-center mx-auto mb-3 text-tx3">
              <IconPackageOff size={30} />
            </div>
            <h2 className="text-[18px] font-extrabold text-tx mb-1">No Orders Yet</h2>
            <button onClick={() => navigate('/store')} className="mt-4 bg-dk hover:bg-dk2 text-white border-none rounded-xl px-5 py-2.5 text-[13.5px] font-bold inline-flex items-center gap-2 transition-all">
              <IconShoppingCart size={16} /> Start Shopping
            </button>
          </div>
        ) : (
          <div className="animate-[up_0.28s_ease]">
            <div className="text-[14px] font-bold text-tx mb-3">All Orders ({MOCK_ORDERS.length})</div>
            {MOCK_ORDERS.map((o) => (
              <div key={o.id} className="bg-sf border-[1.5px] border-br rounded-[13px] p-3.5 mb-2 transition-shadow hover:shadow-s2">
                <div className="flex justify-between items-center mb-1.5">
                  <div>
                    <div className="text-[13.5px] font-bold text-tx">#{o.id}</div>
                    <div className="text-[11px] text-tx3">{o.date}</div>
                  </div>
                  <span className={`text-[10.5px] font-bold px-2 py-0.5 rounded-lg ${getStatusColor(o.status)}`}>{o.status}</span>
                </div>
                <div className="text-[12px] text-tx2 mb-2">{o.products.join(", ")}</div>
                <div className="flex justify-between items-center flex-wrap gap-2">
                  <span className="text-[15px] font-extrabold text-tx">{formatCurrency(o.total)}</span>
                  <div className="flex gap-2">
                    <button className="bg-bg2 hover:border-dk hover:text-dk border-[1.5px] border-br text-tx rounded-lg px-3.5 py-1.5 text-[12px] font-semibold inline-flex items-center gap-1.5 transition-all">
                      <IconFileDescription size={15} /> Invoice
                    </button>
                    {o.status !== "Delivered" && (
                      <button className="bg-dk hover:bg-dk2 text-white border-none rounded-lg px-3.5 py-1.5 text-[12px] font-bold inline-flex items-center gap-1.5 transition-all">
                        <IconMapPin size={15} /> Track
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        );

      case 'profile':
        return (
          <div className="animate-[up_0.28s_ease]">
            <div className="text-[14px] font-bold text-tx mb-4">Edit Profile</div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div><label className="block text-[12.5px] font-bold text-tx mb-1">Full Name</label><input type="text" defaultValue={MOCK_USER.name} className="w-full px-3 py-2.5 border-[1.5px] border-br rounded-lg text-[13.5px] bg-sf text-tx outline-none focus:border-dk transition-colors" /></div>
              <div><label className="block text-[12.5px] font-bold text-tx mb-1">Mobile</label><input type="tel" defaultValue={MOCK_USER.phone} className="w-full px-3 py-2.5 border-[1.5px] border-br rounded-lg text-[13.5px] bg-sf text-tx outline-none focus:border-dk transition-colors" /></div>
              <div className="md:col-span-2"><label className="block text-[12.5px] font-bold text-tx mb-1">Email</label><input type="email" defaultValue={MOCK_USER.email} className="w-full px-3 py-2.5 border-[1.5px] border-br rounded-lg text-[13.5px] bg-sf text-tx outline-none focus:border-dk transition-colors" /></div>
            </div>
            <button className="w-full mt-4 bg-dk hover:bg-dk2 text-white border-none rounded-xl p-3 text-[14.5px] font-bold flex items-center justify-center gap-2 transition-colors">
              <IconCheck size={18} /> Save Profile
            </button>
          </div>
        );

      case 'wishlist':
        return wishItems.length === 0 ? (
          <div className="max-w-[390px] mx-auto mt-14 px-5 text-center animate-[up_0.28s_ease]">
            <div className="w-[62px] h-[62px] bg-bg2 rounded-2xl flex items-center justify-center mx-auto mb-3 text-tx3"><IconHeartOff size={30} /></div>
            <h2 className="text-[18px] font-extrabold text-tx mb-1">Wishlist Empty</h2>
            <button onClick={() => navigate('/store')} className="mt-4 bg-dk hover:bg-dk2 text-white border-none rounded-xl px-5 py-2.5 text-[13.5px] font-bold inline-flex items-center gap-2 transition-all">
              <IconShoppingCart size={16} /> Browse
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 animate-[up_0.28s_ease]">
            {wishItems.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        );

      case 'support':
        return (
          <div className="animate-[up_0.28s_ease]">
            <div className="text-[14px] font-bold text-tx mb-3">Help & Support</div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 mb-5">
              {[
                { ic: <IconPhone size={18}/>, t: "Call", v: "1800-123-4567", bg: "bg-[#DBEAFE]", c2: "text-[#1E40AF]" },
                { ic: <IconBrandWhatsapp size={18}/>, t: "WhatsApp", v: "Quick chat", bg: "bg-[#DCFCE7]", c2: "text-[#166534]" },
                { ic: <IconMail size={18}/>, t: "Email", v: "24hr reply", bg: "bg-[#EDE9FE]", c2: "text-[#5B21B6]" },
                { ic: <IconMessage size={18}/>, t: "Live Chat", v: "10AM–6PM", bg: "bg-[#FEF3C7]", c2: "text-[#92610A]" }
              ].map((s, idx) => (
                <div key={idx} className="bg-sf border-[1.5px] border-br rounded-[13px] p-3.5 text-center cursor-pointer hover:border-dk transition-all">
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center mx-auto mb-2 ${s.bg} ${s.c2}`}>{s.ic}</div>
                  <div className="text-[13px] font-bold text-tx">{s.t}</div>
                  <div className="text-[11.5px] text-tx2 mt-0.5">{s.v}</div>
                </div>
              ))}
            </div>
            
            {/* FAQ Accordions (Static for now) */}
            {[
              ["How long does delivery take?", "Standard 5–7 days · Express 2–3 days · Same Day in select cities."],
              ["What is your return policy?", "30-day hassle-free returns for all products in original condition."],
              ["Do you offer bulk discounts?", "Yes! 5–20% off on 10–100+ units. Visit our Wholesale page."]
            ].map(([q, a], idx) => (
              <div key={idx} className="border-[1.5px] border-br rounded-xl p-3.5 mb-2 bg-sf">
                <div className="text-[13.5px] font-bold text-tx mb-1.5 flex items-center gap-1.5">
                  <IconHelp size={16} className="text-ac" /> {q}
                </div>
                <div className="text-[12.5px] text-tx2 leading-relaxed pl-6">{a}</div>
              </div>
            ))}
          </div>
        );

      default: return null;
    }
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-6 animate-[up_0.28s_ease]">
      
      {/* Profile Header */}
      <div 
        className="bg-dk rounded-2xl p-5 mb-[18px] flex items-center gap-3.5 cursor-pointer hover:bg-dk2 transition-colors"
        onClick={() => setActiveTab('profile')}
      >
        <div className="w-14 h-14 rounded-full bg-white/10 border-2 border-white/30 flex items-center justify-center text-[22px] font-extrabold text-white shrink-0">
          {MOCK_USER.name.charAt(0).toUpperCase()}
        </div>
        <div>
          <div className="text-[17px] font-extrabold text-white">{MOCK_USER.name}</div>
          <div className="text-[12px] text-white/55 mt-0.5">SteelCraft Member</div>
          <div className="flex gap-1.5 mt-2">
            <span className="bg-white/10 border border-white/20 text-white/80 text-[11px] font-semibold px-2 py-0.5 rounded-full">
              {MOCK_ORDERS.length} orders
            </span>
            <span className="bg-white/10 border border-white/20 text-white/80 text-[11px] font-semibold px-2 py-0.5 rounded-full">
              ✏️ Edit Profile
            </span>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex gap-1 overflow-x-auto pb-[1px] scrollbar-hide border-b-[2px] border-br mb-5">
        {[
          { id: 'overview', ic: <IconLayoutDashboard size={15}/>, lb: 'Overview' },
          { id: 'orders', ic: <IconPackage size={15}/>, lb: 'Orders' },
          { id: 'profile', ic: <IconUser size={15}/>, lb: 'Profile' },
          { id: 'wishlist', ic: <IconHeart size={15}/>, lb: 'Wishlist' },
          { id: 'ai', ic: <IconWand size={15}/>, lb: 'AI Designs' },
          { id: 'support', ic: <IconHeadset size={15}/>, lb: 'Support' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-3.5 py-2.5 text-[13px] border-b-[2px] -mb-[2px] whitespace-nowrap cursor-pointer transition-all flex items-center gap-1.5
              ${activeTab === tab.id 
                ? 'font-bold text-dk border-dk dark:text-ac2 dark:border-ac' 
                : 'font-semibold text-tx3 border-transparent hover:text-tx'}`}
          >
            {tab.ic} {tab.lb}
          </button>
        ))}
      </div>

      {/* Tab Content Rendering */}
      {renderContent()}
    </div>
  );
};

export default Dashboard;