import { useNavigate } from 'react-router-dom';
import { CATS, PRODS, TESTIS } from '../data/mockData';
import ProductCard from '../components/ProductCard';
import { 
  IconCertificate, IconShoppingBag, IconBuilding, IconInfoCircle, 
  IconUsers, IconPackage, IconAward, IconMapPin, IconLayoutGrid,
  IconArrowRight, IconStar, IconShieldCheck, IconTruck, IconBolt,
  IconRefresh, IconHeadset, IconQuote, IconSend
} from '@tabler/icons-react';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="animate-[up_0.28s_ease]">
      {/* Hero Section */}
      <div className="bg-dk px-5 py-12 md:py-20 relative overflow-hidden">
        {/* Decorative circle matching original CSS hero::after */}
        <div className="absolute -top-20 -right-20 w-[360px] h-[360px] bg-ac/5 rounded-full pointer-events-none"></div>
        
        <div className="max-w-[640px] mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-1.5 bg-ac/15 border border-ac/35 text-ac2 text-[11px] font-bold px-3 py-1 rounded-full tracking-[0.07em] uppercase mb-4">
            <IconCertificate size={12} /> India's Trusted Steel Brand
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-white leading-[1.1] tracking-tight mb-3">
            Strong Steel.<br/><em className="text-ac2 not-italic">Lasting Quality.</em>
          </h1>
          <p className="text-white/60 text-sm md:text-base leading-relaxed mb-7">
            Premium furniture for homes, offices, schools & industries. From <strong className="text-white/90 font-semibold">₹3,200</strong>.
          </p>
          <div className="flex flex-wrap justify-center gap-2.5">
            <button 
              onClick={() => navigate('/store')}
              className="bg-ac hover:bg-ac2 hover:-translate-y-[1px] text-white border-none rounded-xl px-6 py-3 text-[14.5px] font-bold inline-flex items-center gap-2 transition-all"
            >
              <IconShoppingBag size={17} /> Shop Now
            </button>
            <button className="bg-transparent hover:bg-white/10 border-[1.5px] border-white/25 hover:border-white/50 text-white rounded-xl px-5 py-2.5 text-[14px] font-semibold inline-flex items-center gap-2 transition-all">
              <IconBuilding size={17} /> Wholesale
            </button>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-sf border-b border-br">
        <div className="max-w-[820px] mx-auto px-4 md:px-6 py-4 grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { ic: <IconUsers size={18} />, n: "10,000+", l: "Customers" },
            { ic: <IconPackage size={18} />, n: "500+", l: "Products" },
            { ic: <IconAward size={18} />, n: "15+", l: "Years" },
            { ic: <IconMapPin size={18} />, n: "50+", l: "Cities" }
          ].map((stat, idx) => (
            <div key={idx} className="text-center">
              <div className="w-9 h-9 bg-bg2 rounded-lg flex items-center justify-center mx-auto mb-1 text-ac">
                {stat.ic}
              </div>
              <div className="text-xl font-black text-tx leading-none">{stat.n}</div>
              <div className="text-[10.5px] text-tx3 mt-0.5">{stat.l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Top Picks Section */}
      <div className="py-10 md:py-16 bg-bg2">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6">
          <div className="flex justify-between items-end flex-wrap gap-2.5 mb-6 md:mb-8">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-widest text-ac mb-1 flex items-center gap-1">
                <IconStar size={12} /> Top Picks
              </div>
              <div className="text-2xl md:text-3xl font-extrabold text-tx leading-[1.2]">Featured Collection</div>
            </div>
            <button 
              onClick={() => navigate('/store')}
              className="bg-bg2 hover:bg-white hover:border-dk hover:text-dk border-[1.5px] border-br text-tx rounded-lg px-4 py-2 text-[13.5px] font-semibold inline-flex items-center gap-1.5 transition-all"
            >
              View All <IconArrowRight size={15} />
            </button>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
            {PRODS.slice(0, 8).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>

      {/* Why SteelCraft */}
      <div className="bg-dk py-10 md:py-16">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6">
          <div className="text-center mb-6 md:mb-8">
            <div className="text-[11px] font-bold uppercase tracking-widest text-ac2 mb-1 flex items-center justify-center gap-1">
              <IconShieldCheck size={12} /> Why SteelCraft
            </div>
            <div className="text-2xl md:text-3xl font-extrabold text-white leading-[1.2]">Built on trust, built to last</div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              { ic: <IconCertificate size={22}/>, t: "ISI/BIS Certified", d: "Meets all standards" },
              { ic: <IconTruck size={22}/>, t: "Free Delivery", d: "Above ₹10,000" },
              { ic: <IconAward size={22}/>, t: "5-Year Warranty", d: "On all steel products" },
              { ic: <IconBolt size={22}/>, t: "Quick Dispatch", d: "To all major cities" },
              { ic: <IconRefresh size={22}/>, t: "30-Day Returns", d: "Hassle-free policy" },
              { ic: <IconHeadset size={22}/>, t: "24/7 Support", d: "Always here to help" }
            ].map((feature, idx) => (
              <div key={idx} className="bg-white/5 border border-white/10 rounded-xl p-4 text-center hover:bg-white/10 transition-colors">
                <div className="w-11 h-11 rounded-xl bg-ac/20 flex items-center justify-center mx-auto mb-2.5 text-ac2">
                  {feature.ic}
                </div>
                <div className="text-[13px] font-bold text-white mb-1">{feature.t}</div>
                <div className="text-[11.5px] text-white/50 leading-relaxed">{feature.d}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Footer Section */}
      <div className="bg-ac py-10 md:py-12 px-5 text-center">
        <h2 className="text-xl md:text-2xl font-black text-white mb-2">Need furniture in bulk? 🏭</h2>
        <p className="text-sm text-white/90 mb-5 max-w-[460px] mx-auto leading-relaxed">
          Special pricing for 10+ units. We respond within 4 hours.
        </p>
        <button className="bg-white hover:bg-white/90 hover:-translate-y-[1px] text-ac border-none rounded-xl px-7 py-3 text-[14.5px] font-extrabold inline-flex items-center gap-2 transition-all shadow-md">
          <IconSend size={17} /> Get Bulk Quote
        </button>
      </div>
    </div>
  );
};

export default Home;