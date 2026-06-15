import { useNavigate } from 'react-router-dom';
import { 
  IconBuildingFactory2, IconShoppingBag, IconMail, IconCalendar, 
  IconUsers, IconCertificate, IconMapPin, IconInfoCircle, 
  IconHeart, IconLeaf, IconBolt, IconTruck, IconHeadset, IconTimeline 
} from '@tabler/icons-react';

const About = () => {
  const navigate = useNavigate();

  const stats = [
    { ic: <IconCalendar size={18}/>, n: "2009", l: "Founded" },
    { ic: <IconUsers size={18}/>, n: "10,000+", l: "Customers" },
    { ic: <IconCertificate size={18}/>, n: "500+", l: "Products" },
    { ic: <IconMapPin size={18}/>, n: "50+", l: "Cities" }
  ];

  const values = [
    { ic: <IconCertificate size={22}/>, t: "Quality First", d: "Strict quality checks before every shipment." },
    { ic: <IconUsers size={22}/>, t: "Customer Centric", d: "Continuous improvement based on feedback." },
    { ic: <IconLeaf size={22}/>, t: "Sustainable", d: "Eco-friendly powder coatings throughout." },
    { ic: <IconBolt size={22}/>, t: "Made in India", d: "100% manufactured locally." },
    { ic: <IconTruck size={22}/>, t: "Own Logistics", d: "Safe, on-time delivery fleet." },
    { ic: <IconHeadset size={22}/>, t: "After-Sales", d: "Dedicated support 6 days a week." }
  ];

  const milestones = [
    { yr: "2009", ev: "Founded in Hyderabad with 5 employees and a small workshop in Balanagar." },
    { yr: "2012", ev: "Launched wholesale division for schools, hospitals and government bodies." },
    { yr: "2015", ev: "Expanded to 20,000 sq. ft. facility. Reached 10 cities across South India." },
    { yr: "2018", ev: "Launched e-commerce platform and AI Custom Furniture Builder." },
    { yr: "2021", ev: "Crossed 50,000+ units sold. Expanded to 50+ cities nationwide." },
    { yr: "2024", ev: "15-year anniversary. New premium product line and upgraded platform." }
  ];

  return (
    <div className="animate-[up_0.28s_ease]">
      
      {/* Hero Section */}
      <div className="bg-dk px-5 py-11 md:py-16 relative overflow-hidden">
        <div className="max-w-[640px] mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-1.5 bg-ac/15 border border-ac/35 text-ac2 text-[11px] font-bold px-3 py-1 rounded-full tracking-[0.07em] uppercase mb-4">
            <IconBuildingFactory2 size={12} /> About SteelCraft
          </div>
          <h1 className="text-[1.8rem] md:text-[2.8rem] font-black text-white leading-[1.1] tracking-tight mb-3">
            Built on Steel.<br/><em className="text-ac2 not-italic">Driven by Trust.</em>
          </h1>
          <p className="text-white/60 text-[14px] md:text-base leading-relaxed mb-7">
            India's premier steel furniture manufacturer since 2009. Quality for every space.
          </p>
          <div className="flex flex-wrap justify-center gap-2.5">
            <button onClick={() => navigate('/store')} className="bg-ac hover:bg-ac2 hover:-translate-y-[1px] text-white border-none rounded-xl px-6 py-3 text-[14.5px] font-bold inline-flex items-center gap-2 transition-all">
              <IconShoppingBag size={17} /> Shop Now
            </button>
            <button onClick={() => navigate('/contact')} className="bg-transparent hover:bg-white/10 border-[1.5px] border-white/25 hover:border-white/50 text-white rounded-xl px-5 py-2.5 text-[14px] font-semibold inline-flex items-center gap-2 transition-all">
              <IconMail size={17} /> Contact Us
            </button>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-sf border-b border-br">
        <div className="max-w-[820px] mx-auto px-4 md:px-6 py-4 grid grid-cols-2 md:grid-cols-4 gap-3">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center">
              <div className="w-9 h-9 bg-bg2 rounded-lg flex items-center justify-center mx-auto mb-1.5 text-ac">{stat.ic}</div>
              <div className="text-xl font-black text-tx leading-none">{stat.n}</div>
              <div className="text-[10.5px] text-tx3 mt-0.5">{stat.l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Our Story */}
      <div className="bg-bg py-10 md:py-16">
        <div className="max-w-[800px] mx-auto px-4 md:px-6 text-center">
          <div className="text-[11px] font-bold uppercase tracking-widest text-ac mb-1 flex items-center justify-center gap-1.5">
            <IconInfoCircle size={14} /> Our Story
          </div>
          <div className="text-2xl md:text-3xl font-extrabold text-tx leading-[1.2] mb-6 md:mb-8">15 Years of Craftsmanship</div>
          <p className="text-[15px] text-tx2 leading-[1.8] mb-3.5 text-left md:text-center">
            SteelCraft was founded in Hyderabad in 2009 with a simple mission: deliver high-quality, affordable steel furniture to every Indian household and business. From a small workshop with 5 employees, we've grown to a 50,000 sq. ft. facility with 200+ skilled craftsmen.
          </p>
          <p className="text-[15px] text-tx2 leading-[1.8] text-left md:text-center">
            Today we serve retail customers, bulk buyers, schools, hospitals and government institutions across 50+ cities in India. Every product passes strict quality checks before leaving our facility.
          </p>
        </div>
      </div>

      {/* Our Values */}
      <div className="bg-dk py-10 md:py-16">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6">
          <div className="text-center mb-6 md:mb-8">
            <div className="text-[11px] font-bold uppercase tracking-widest text-ac2 mb-1 flex items-center justify-center gap-1.5">
              <IconHeart size={14} /> Our Values
            </div>
            <div className="text-2xl md:text-3xl font-extrabold text-white leading-[1.2]">What we stand for</div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {values.map((val, idx) => (
              <div key={idx} className="bg-white/5 border border-white/10 rounded-xl p-4 text-center hover:bg-white/10 transition-colors">
                <div className="w-11 h-11 rounded-xl bg-ac/20 flex items-center justify-center mx-auto mb-2.5 text-ac2">{val.ic}</div>
                <div className="text-[13px] font-bold text-white mb-1">{val.t}</div>
                <div className="text-[11.5px] text-white/50 leading-relaxed">{val.d}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Journey Timeline */}
      <div className="bg-bg2 py-10 md:py-16">
        <div className="max-w-[800px] mx-auto px-4 md:px-6">
          <div className="text-center mb-6 md:mb-8">
            <div className="text-[11px] font-bold uppercase tracking-widest text-ac mb-1 flex items-center justify-center gap-1.5">
              <IconTimeline size={14} /> Journey
            </div>
            <div className="text-2xl md:text-3xl font-extrabold text-tx leading-[1.2]">Our Milestones</div>
          </div>
          <div className="max-w-[600px] mx-auto">
            {milestones.map((ms, idx) => (
              <div key={idx} className="flex gap-3.5 mb-4 items-start">
                <div className="shrink-0 min-w-[38px] text-right">
                  <span className="text-[13px] font-extrabold text-ac">{ms.yr}</span>
                </div>
                <div className="w-[2px] self-stretch bg-br shrink-0 mt-1 relative">
                  <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full ${idx === milestones.length - 1 ? 'bg-ac' : 'bg-dk'}`}></div>
                </div>
                <p className="text-[14px] text-tx2 leading-[1.65] pb-1.5">{ms.ev}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-ac py-10 md:py-12 px-5 text-center">
        <h2 className="text-xl md:text-2xl font-black text-white mb-2">Ready to work with us?</h2>
        <p className="text-sm text-white/90 mb-5 max-w-[460px] mx-auto leading-relaxed">
          Whether buying for home or ordering in bulk, we've got you covered.
        </p>
        <button onClick={() => navigate('/contact')} className="bg-white hover:bg-white/90 hover:-translate-y-[1px] text-ac border-none rounded-xl px-7 py-3 text-[14.5px] font-extrabold inline-flex items-center gap-2 transition-all shadow-md">
          <IconMail size={17} /> Get in Touch
        </button>
      </div>

    </div>
  );
};

export default About;