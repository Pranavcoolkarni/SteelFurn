import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { showNotification } from '../store/slices/uiSlice';
import { 
  IconBuilding, IconDiscount, IconCircleCheck, 
  IconPlus, IconSend 
} from '@tabler/icons-react';

const Wholesale = () => {
  const dispatch = useDispatch();

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    co: '', nm: '', ph: '', em: '', ci: '', pr: '', qty: 10, no: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    // Basic validation
    if (!formData.co || !formData.ph || !formData.em) {
      dispatch(showNotification({ message: 'Please fill Company, Phone, and Email', type: 'info' }));
      return;
    }

    // In a real app, you would dispatch an API call to save the RFQ here.
    setIsSubmitted(true);
    dispatch(showNotification({ message: 'RFQ Submitted Successfully!', type: 'ok' }));
  };

  const resetForm = () => {
    setFormData({ co: '', nm: '', ph: '', em: '', ci: '', pr: '', qty: 10, no: '' });
    setIsSubmitted(false);
  };

  const discountTiers = [
    { q: "10–24", d: "5% OFF", l: "Standard", pop: false },
    { q: "25–49", d: "10% OFF", l: "Dealer", pop: false },
    { q: "50–99", d: "15% OFF", l: "Preferred", pop: true },
    { q: "100+", d: "20% OFF", l: "Distributor", pop: false }
  ];

  return (
    <div className="animate-[up_0.28s_ease]">
      
      {/* Hero Section */}
      <div className="bg-dk px-5 py-11 md:py-16 relative overflow-hidden">
        <div className="max-w-[640px] mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-1.5 bg-ac/15 border border-ac/35 text-ac2 text-[11px] font-bold px-3 py-1 rounded-full tracking-[0.07em] uppercase mb-4">
            <IconBuilding size={12} /> B2B & Institutional
          </div>
          <h1 className="text-[1.8rem] md:text-[2.8rem] font-black text-white leading-[1.1] tracking-tight mb-3">
            Wholesale &<br/><em className="text-ac2 not-italic">Bulk Orders</em>
          </h1>
          <p className="text-white/60 text-[14px] md:text-base leading-relaxed">
            Special pricing for businesses. Minimum order 10 units.
          </p>
        </div>
      </div>

      <div className="max-w-[1040px] mx-auto px-4 md:px-6 py-7">
        
        {/* Discount Tiers Header */}
        <div className="text-center mb-1">
          <div className="text-[11px] font-bold uppercase tracking-widest text-ac mb-1 flex items-center justify-center gap-1.5">
            <IconDiscount size={14} /> Volume Discounts
          </div>
          <div className="text-2xl md:text-3xl font-extrabold text-tx leading-[1.2]">
            Bulk Pricing Tiers
          </div>
        </div>

        {/* Discount Tiers Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 my-5 md:my-9">
          {discountTiers.map((tier, idx) => (
            <div 
              key={idx} 
              className={`border-2 rounded-2xl p-5 text-center relative transition-all hover:-translate-y-1
                ${tier.pop 
                  ? 'bg-dk border-dk shadow-[0_8px_26px_rgba(13,40,71,0.3)]' 
                  : 'bg-sf border-br hover:border-ac hover:shadow-s2'}`}
            >
              {tier.pop && (
                <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-[#FEF3C7] text-[#92610A] text-[10.5px] font-bold px-2.5 py-0.5 rounded-full whitespace-nowrap shadow-sm">
                  ⭐ Popular
                </span>
              )}
              <div className={`text-[24px] font-black leading-tight ${tier.pop ? 'text-white' : 'text-ac'}`}>
                {tier.d}
              </div>
              <div className={`text-[12.5px] font-bold mt-1.5 ${tier.pop ? 'text-white/80' : 'text-tx'}`}>
                {tier.q} units
              </div>
              <div className={`text-[11px] mt-0.5 ${tier.pop ? 'text-white/50' : 'text-tx3'}`}>
                {tier.l}
              </div>
            </div>
          ))}
        </div>

        {/* RFQ Form Section */}
        <div className="bg-sf border-[1.5px] border-br rounded-[18px] p-5 md:p-7 max-w-[630px] mx-auto shadow-sm">
          {isSubmitted ? (
            <div className="text-center py-6">
              <div className="w-14 h-14 bg-[#DCFCE7] rounded-2xl flex items-center justify-center mx-auto mb-3">
                <IconCircleCheck size={28} className="text-gr" />
              </div>
              <div className="text-[19px] font-extrabold text-tx mb-2">Request Submitted!</div>
              <div className="text-[13.5px] text-tx2 mb-5">
                Thank you <strong className="text-tx">{formData.co || formData.nm}</strong>. Our team will contact you within 4 hours.
              </div>
              <button 
                onClick={resetForm}
                className="bg-dk hover:bg-dk2 text-white border-none rounded-xl px-5 py-2.5 text-[13.5px] font-bold inline-flex items-center justify-center gap-2 transition-colors"
              >
                <IconPlus size={16} /> New Request
              </button>
            </div>
          ) : (
            <div>
              <div className="text-[17px] font-extrabold text-tx mb-1">Request for Quotation</div>
              <div className="text-[13px] text-tx2 mb-5">Get a quote within 4 hours</div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {[
                  { label: "Company *", name: "co", type: "text", placeholder: "ABC Traders" },
                  { label: "Contact Person", name: "nm", type: "text", placeholder: "Your name" },
                  { label: "Phone *", name: "ph", type: "tel", placeholder: "10-digit" },
                  { label: "Email *", name: "em", type: "email", placeholder: "biz@email.com" },
                  { label: "City", name: "ci", type: "text", placeholder: "Your city" },
                  { label: "Product", name: "pr", type: "text", placeholder: "Steel Almirahs" }
                ].map((field) => (
                  <div key={field.name}>
                    <label className="block text-[12.5px] font-bold text-tx mb-1">{field.label}</label>
                    <input 
                      type={field.type} 
                      name={field.name} 
                      value={formData[field.name]} 
                      onChange={handleInputChange} 
                      placeholder={field.placeholder} 
                      className="w-full px-3 py-2.5 border-[1.5px] border-br rounded-lg text-[13.5px] bg-sf text-tx outline-none focus:border-dk transition-colors" 
                    />
                  </div>
                ))}
                
                <div>
                  <label className="block text-[12.5px] font-bold text-tx mb-1">Quantity</label>
                  <input 
                    type="number" 
                    name="qty" 
                    min="10" 
                    value={formData.qty} 
                    onChange={handleInputChange} 
                    className="w-full px-3 py-2.5 border-[1.5px] border-br rounded-lg text-[13.5px] bg-sf text-tx outline-none focus:border-dk transition-colors" 
                  />
                </div>
                
                <div className="md:col-span-2">
                  <label className="block text-[12.5px] font-bold text-tx mb-1">Notes</label>
                  <textarea 
                    name="no" 
                    rows="2" 
                    value={formData.no} 
                    onChange={handleInputChange} 
                    placeholder="Requirements..." 
                    className="w-full px-3 py-2.5 border-[1.5px] border-br rounded-lg text-[13.5px] bg-sf text-tx outline-none focus:border-dk transition-colors resize-y"
                  ></textarea>
                </div>
              </div>
              
              <button 
                onClick={handleSubmit}
                className="w-full mt-4 bg-dk hover:bg-dk2 text-white border-none rounded-xl p-3 text-[14.5px] font-bold flex items-center justify-center gap-2 transition-colors"
              >
                <IconSend size={16} /> Submit Request
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Wholesale;