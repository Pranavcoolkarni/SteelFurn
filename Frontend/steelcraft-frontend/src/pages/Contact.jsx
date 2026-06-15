import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { showNotification } from '../store/slices/uiSlice';
import { 
  IconPhone, IconBrandWhatsapp, IconMail, 
  IconMapPin, IconSend 
} from '@tabler/icons-react';

const Contact = () => {
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    name: '', phone: '', email: '', subject: 'Product Inquiry', message: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSendMessage = () => {
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      dispatch(showNotification({ message: 'Please fill Name, Email, and Message fields', type: 'info' }));
      return;
    }

    // In production, this connects to your Spring Boot /contact endpoint
    dispatch(showNotification({ message: 'Message sent! We respond within 24 hours ✓', type: 'ok' }));
    
    // Clear form
    setFormData({ name: '', phone: '', email: '', subject: 'Product Inquiry', message: '' });
  };

  const contactMethods = [
    { ic: <IconPhone size={20}/>, t: "Call Us", v: "1800-123-4567", sb: "Mon–Sat 9AM–7PM", bg: "bg-[#DBEAFE]", c: "text-[#1E40AF]", href: "tel:1800123456" },
    { ic: <IconBrandWhatsapp size={20}/>, t: "WhatsApp", v: "9876543210", sb: "Quick response", bg: "bg-[#DCFCE7]", c: "text-[#166534]", href: "https://wa.me/919876543210" },
    { ic: <IconMail size={20}/>, t: "Email", v: "sales@steelcraft.in", sb: "Reply in 24 hrs", bg: "bg-[#EDE9FE]", c: "text-[#5B21B6]", href: "mailto:sales@steelcraft.in" },
    { ic: <IconMapPin size={20}/>, t: "Visit Us", v: "HITEC City, HYD", sb: "Showroom 10–7 PM", bg: "bg-[#FEF3C7]", c: "text-[#92610A]", href: "#" }
  ];

  return (
    <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-6 md:py-8 animate-[up_0.28s_ease]">
      
      {/* Header */}
      <div className="mb-6 md:mb-8 text-center md:text-left">
        <h1 className="text-[1.8rem] md:text-[2.2rem] font-extrabold text-tx leading-tight">Contact Us</h1>
        <div className="text-[0.95rem] text-tx2 mt-1">We'd love to hear from you. Reach us anytime.</div>
      </div>

      {/* Contact Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
        {contactMethods.map((method, idx) => (
          <a 
            key={idx} 
            href={method.href}
            target={method.href.startsWith('http') ? "_blank" : "_self"}
            rel="noreferrer"
            className="bg-sf border-[1.5px] border-br rounded-2xl p-4 text-center no-underline block transition-all hover:border-ac hover:shadow-s2"
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-2.5 ${method.bg} ${method.c}`}>
              {method.ic}
            </div>
            <div className="text-[13px] font-extrabold text-tx">{method.t}</div>
            <div className="text-[12.5px] font-bold text-dk mt-1">{method.v}</div>
            <div className="text-[11px] text-tx3 mt-0.5">{method.sb}</div>
          </a>
        ))}
      </div>

      {/* Message Form */}
      <div className="bg-sf border-[1.5px] border-br rounded-[18px] p-5 md:p-7 max-w-[640px] mx-auto shadow-sm">
        <div className="text-[17px] font-extrabold text-tx mb-1">Send us a Message</div>
        <div className="text-[13px] text-tx2 mb-5">We'll get back within 24 hours</div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          <div>
            <label className="block text-[12.5px] font-bold text-tx mb-1">Your Name *</label>
            <input 
              type="text" name="name" value={formData.name} onChange={handleInputChange} 
              placeholder="Full name" 
              className="w-full px-3 py-2.5 border-[1.5px] border-br rounded-lg text-[13.5px] bg-sf text-tx outline-none focus:border-dk transition-colors" 
            />
          </div>
          <div>
            <label className="block text-[12.5px] font-bold text-tx mb-1">Phone</label>
            <input 
              type="tel" name="phone" value={formData.phone} onChange={handleInputChange} 
              placeholder="10-digit mobile" 
              className="w-full px-3 py-2.5 border-[1.5px] border-br rounded-lg text-[13.5px] bg-sf text-tx outline-none focus:border-dk transition-colors" 
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-[12.5px] font-bold text-tx mb-1">Email *</label>
            <input 
              type="email" name="email" value={formData.email} onChange={handleInputChange} 
              placeholder="your@email.com" 
              className="w-full px-3 py-2.5 border-[1.5px] border-br rounded-lg text-[13.5px] bg-sf text-tx outline-none focus:border-dk transition-colors" 
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-[12.5px] font-bold text-tx mb-1">Subject</label>
            <select 
              name="subject" value={formData.subject} onChange={handleInputChange} 
              className="w-full px-3 py-2.5 border-[1.5px] border-br rounded-lg text-[13.5px] bg-sf text-tx outline-none focus:border-dk transition-colors cursor-pointer"
            >
              {["Product Inquiry", "Bulk Order", "Order Support", "Custom Furniture", "Dealer / Franchise", "Other"].map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>
          <div className="md:col-span-2">
            <label className="block text-[12.5px] font-bold text-tx mb-1">Message *</label>
            <textarea 
              name="message" value={formData.message} onChange={handleInputChange} rows="4" 
              placeholder="Describe your requirement..." 
              className="w-full px-3 py-2.5 border-[1.5px] border-br rounded-lg text-[13.5px] bg-sf text-tx outline-none focus:border-dk transition-colors resize-y"
            ></textarea>
          </div>
        </div>
        
        <button 
          onClick={handleSendMessage}
          className="w-full mt-5 bg-dk hover:bg-dk2 text-white border-none rounded-xl p-3 text-[14.5px] font-bold flex items-center justify-center gap-2 transition-colors"
        >
          <IconSend size={16} /> Send Message
        </button>
      </div>

    </div>
  );
};

export default Contact;