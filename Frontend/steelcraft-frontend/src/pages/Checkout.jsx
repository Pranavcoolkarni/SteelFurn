import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { clearCart } from '../store/slices/cartSlice';
import { showNotification } from '../store/slices/uiSlice';
import { formatCurrency, getCatIcon } from '../data/mockData';
import { 
  IconShoppingCartOff, IconArrowLeft, IconMapPin, IconArrowRight, 
  IconTruck, IconCreditCard, IconTag, IconCheck, IconCircleCheck,
  IconPackage, IconHome
} from '@tabler/icons-react';

const Checkout = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const cartItems = useSelector((state) => state.cart.items);
  const [step, setStep] = useState(1);
  const [orderId, setOrderId] = useState(null);

  // Form State
  const [formData, setFormData] = useState({
    cnm: '', cph: '', cem: '', ca1: '', ca2: '', city: '', state: '', pin: '',
    shipping: 'standard',
    payment: 'cod',
    coupon: ''
  });

  // Derived Totals
  const subtotal = cartItems.reduce((acc, item) => acc + item.p * item.qty, 0);
  const gst = Math.round(subtotal * 0.18);
  const shippingCost = formData.shipping === 'standard' ? (subtotal >= 10000 ? 0 : 599) : formData.shipping === 'express' ? 299 : 599;
  const discount = formData.coupon === 'STEEL10' ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal + gst + shippingCost - discount;

  // Protect the route if cart is empty (and not on success page)
  useEffect(() => {
    if (cartItems.length === 0 && step !== 5) {
      navigate('/store');
    }
  }, [cartItems, step, navigate]);

  if (cartItems.length === 0 && step !== 5) return null;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const validateAddress = () => {
    if (!formData.cnm || !formData.cph || !formData.ca1 || !formData.city || !formData.pin) {
      dispatch(showNotification({ message: 'Please fill all required fields (*)', type: 'info' }));
      return false;
    }
    setStep(2);
  };

  const placeOrder = () => {
    const newOrderId = "SC" + Date.now().toString().slice(-5);
    setOrderId(newOrderId);
    dispatch(clearCart());
    setStep(5);
  };

  const stepsList = ['Address', 'Shipping', 'Payment', 'Review'];

  return (
    <div className="max-w-[660px] mx-auto px-4 md:px-6 py-6 animate-[up_0.28s_ease]">
      
      {/* Progress Stepper */}
      <div className="flex items-center mb-8">
        {stepsList.map((label, idx) => {
          const num = idx + 1;
          const isDone = num < step && step < 5;
          const isActive = num === step && step < 5;
          return (
            <div key={label} className="flex items-center flex-1 last:flex-none">
              <div className="flex items-center gap-1.5 shrink-0">
                <div className={`w-[26px] h-[26px] rounded-full border-2 flex items-center justify-center text-[11.5px] font-bold transition-colors
                  ${isDone || step === 5 ? 'bg-gr border-gr text-white' : isActive ? 'bg-dk border-dk text-white' : 'bg-bg3 border-br text-tx3'}`}
                >
                  {isDone || step === 5 ? <IconCheck size={14} /> : num}
                </div>
                <span className={`text-[11px] font-semibold hidden md:block whitespace-nowrap ${isActive ? 'text-dk font-bold' : 'text-tx3'}`}>
                  {label}
                </span>
              </div>
              {idx < stepsList.length - 1 && (
                <div className={`h-[2px] mx-2 flex-1 transition-colors ${isDone || step === 5 ? 'bg-gr' : 'bg-br'}`}></div>
              )}
            </div>
          );
        })}
      </div>

      {/* Step 1: Address */}
      {step === 1 && (
        <div className="animate-[ni_0.2s_ease]">
          <div className="text-[17px] font-extrabold text-tx mb-4 flex items-center gap-2">
            <IconMapPin size={20} className="text-ac" /> Delivery Address
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-[12.5px] font-bold text-tx mb-1">Full Name *</label>
              <input name="cnm" value={formData.cnm} onChange={handleInputChange} type="text" placeholder="Your full name" className="w-full px-3 py-2.5 border-[1.5px] border-br rounded-lg text-[13.5px] bg-sf text-tx outline-none focus:border-dk transition-colors" />
            </div>
            <div>
              <label className="block text-[12.5px] font-bold text-tx mb-1">Phone *</label>
              <input name="cph" value={formData.cph} onChange={handleInputChange} type="tel" placeholder="10-digit mobile" className="w-full px-3 py-2.5 border-[1.5px] border-br rounded-lg text-[13.5px] bg-sf text-tx outline-none focus:border-dk transition-colors" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-[12.5px] font-bold text-tx mb-1">Email</label>
              <input name="cem" value={formData.cem} onChange={handleInputChange} type="email" placeholder="For order updates" className="w-full px-3 py-2.5 border-[1.5px] border-br rounded-lg text-[13.5px] bg-sf text-tx outline-none focus:border-dk transition-colors" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-[12.5px] font-bold text-tx mb-1">Address Line 1 *</label>
              <input name="ca1" value={formData.ca1} onChange={handleInputChange} type="text" placeholder="House/Flat, Street" className="w-full px-3 py-2.5 border-[1.5px] border-br rounded-lg text-[13.5px] bg-sf text-tx outline-none focus:border-dk transition-colors" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-[12.5px] font-bold text-tx mb-1">Address Line 2</label>
              <input name="ca2" value={formData.ca2} onChange={handleInputChange} type="text" placeholder="Landmark (optional)" className="w-full px-3 py-2.5 border-[1.5px] border-br rounded-lg text-[13.5px] bg-sf text-tx outline-none focus:border-dk transition-colors" />
            </div>
            <div>
              <label className="block text-[12.5px] font-bold text-tx mb-1">City *</label>
              <input name="city" value={formData.city} onChange={handleInputChange} type="text" placeholder="Your city" className="w-full px-3 py-2.5 border-[1.5px] border-br rounded-lg text-[13.5px] bg-sf text-tx outline-none focus:border-dk transition-colors" />
            </div>
            <div>
              <label className="block text-[12.5px] font-bold text-tx mb-1">PIN Code *</label>
              <input name="pin" value={formData.pin} onChange={handleInputChange} type="text" maxLength="6" placeholder="6-digit PIN" className="w-full px-3 py-2.5 border-[1.5px] border-br rounded-lg text-[13.5px] bg-sf text-tx outline-none focus:border-dk transition-colors" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-[12.5px] font-bold text-tx mb-1">State</label>
              <select name="state" value={formData.state} onChange={handleInputChange} className="w-full px-3 py-2.5 border-[1.5px] border-br rounded-lg text-[13.5px] bg-sf text-tx outline-none focus:border-dk transition-colors">
                <option value="">-- Select --</option>
                {["Telangana", "Maharashtra", "Karnataka", "Tamil Nadu", "Gujarat", "Delhi"].map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>
          <button onClick={validateAddress} className="w-full mt-5 bg-dk hover:bg-dk2 text-white border-none rounded-xl p-3 text-[14.5px] font-bold flex items-center justify-center gap-2 transition-colors">
            Continue to Shipping <IconArrowRight size={18} />
          </button>
        </div>
      )}

      {/* Step 2: Shipping */}
      {step === 2 && (
        <div className="animate-[ni_0.2s_ease]">
          <div className="text-[17px] font-extrabold text-tx mb-4 flex items-center gap-2">
            <IconTruck size={20} className="text-ac" /> Shipping Method
          </div>
          {[
            { id: 'standard', ic: <IconPackage size={19}/>, nm: 'Standard Delivery', tm: '5–7 business days', cost: subtotal >= 10000 ? 'FREE' : '₹599' },
            { id: 'express', ic: <IconTruck size={19}/>, nm: 'Express Delivery', tm: '2–3 business days', cost: '₹299' },
            { id: 'sameday', ic: <IconMapPin size={19}/>, nm: 'Same Day', tm: 'Today by 9 PM', cost: '₹599' }
          ].map((opt) => (
            <div 
              key={opt.id} 
              onClick={() => setFormData(p => ({ ...p, shipping: opt.id }))}
              className={`flex items-center gap-3 p-3.5 border-[1.5px] rounded-xl mb-2 cursor-pointer transition-all
                ${formData.shipping === opt.id ? 'border-dk bg-sf2' : 'border-br bg-transparent hover:border-dk/50'}`}
            >
              <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${formData.shipping === opt.id ? 'border-dk bg-dk' : 'border-br2'}`}>
                {formData.shipping === opt.id && <div className="w-1.5 h-1.5 bg-white rounded-full"></div>}
              </div>
              <div className="w-[38px] h-[38px] rounded-lg bg-bg2 flex items-center justify-center text-dk shrink-0">{opt.ic}</div>
              <div className="flex-1">
                <div className="text-[14px] font-bold text-tx">{opt.nm}</div>
                <div className="text-[12px] text-tx3">{opt.tm}</div>
              </div>
              <div className={`text-[14px] font-extrabold ${opt.cost === 'FREE' ? 'text-gr' : 'text-tx'}`}>{opt.cost}</div>
            </div>
          ))}
          <div className="flex gap-2 mt-5">
            <button onClick={() => setStep(1)} className="flex-1 bg-bg2 hover:border-dk hover:text-tx border-[1.5px] border-br text-tx2 rounded-xl p-3 text-[14.5px] font-bold flex items-center justify-center gap-2 transition-all">
              <IconArrowLeft size={18} /> Back
            </button>
            <button onClick={() => setStep(3)} className="flex-[2] bg-dk hover:bg-dk2 text-white border-none rounded-xl p-3 text-[14.5px] font-bold flex items-center justify-center gap-2 transition-colors">
              Continue to Payment <IconArrowRight size={18} />
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Payment */}
      {step === 3 && (
        <div className="animate-[ni_0.2s_ease]">
          <div className="text-[17px] font-extrabold text-tx mb-4 flex items-center gap-2">
            <IconCreditCard size={20} className="text-ac" /> Payment Method
          </div>
          {[
            { id: 'cod', em: '💵', nm: 'Cash on Delivery', sb: 'Pay when order arrives' },
            { id: 'upi', em: '📱', nm: 'UPI Payment', sb: 'GPay, PhonePe, Paytm' },
            { id: 'card', em: '💳', nm: 'Credit / Debit Card', sb: 'Visa, Mastercard, RuPay' },
            { id: 'emi', em: '📅', nm: 'No-cost EMI', sb: '0% · 3–12 months' }
          ].map((opt) => (
            <div 
              key={opt.id} 
              onClick={() => setFormData(p => ({ ...p, payment: opt.id }))}
              className={`flex items-center gap-3 p-3.5 border-[1.5px] rounded-xl mb-2 cursor-pointer transition-all
                ${formData.payment === opt.id ? 'border-dk bg-sf2' : 'border-br bg-transparent hover:border-dk/50'}`}
            >
              <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${formData.payment === opt.id ? 'border-dk bg-dk' : 'border-br2'}`}>
                {formData.payment === opt.id && <div className="w-1.5 h-1.5 bg-white rounded-full"></div>}
              </div>
              <div className="w-[34px] h-[26px] rounded-lg bg-bg2 flex items-center justify-center text-[16px] shrink-0">{opt.em}</div>
              <div>
                <div className="text-[14px] font-bold text-tx">{opt.nm}</div>
                <div className="text-[11.5px] text-tx3">{opt.sb}</div>
              </div>
            </div>
          ))}
          
          <div className="mt-5">
            <label className="block text-[12.5px] font-bold text-tx mb-1">Coupon Code</label>
            <div className="flex gap-2">
              <input name="coupon" value={formData.coupon} onChange={(e) => handleInputChange({target: {name: 'coupon', value: e.target.value.toUpperCase()}})} type="text" placeholder='Try "STEEL10" for 10% off' className="flex-1 px-3 py-2.5 border-[1.5px] border-br rounded-lg text-[13.5px] bg-sf text-tx outline-none focus:border-dk transition-colors" />
              <button 
                onClick={() => {
                  if(formData.coupon === 'STEEL10') dispatch(showNotification({ message: '10% off applied! 🎉', type: 'ok' }));
                  else dispatch(showNotification({ message: 'Invalid coupon code', type: 'info' }));
                }} 
                className="bg-dk hover:bg-dk2 text-white border-none rounded-lg px-4 font-bold flex items-center gap-1 transition-colors shrink-0"
              >
                <IconTag size={16} /> Apply
              </button>
            </div>
            {discount > 0 && <div className="text-[12.5px] text-gr mt-2 font-semibold flex items-center gap-1"><IconCheck size={14} /> Saving {formatCurrency(discount)}</div>}
          </div>

          <div className="flex gap-2 mt-5">
            <button onClick={() => setStep(2)} className="flex-1 bg-bg2 hover:border-dk hover:text-tx border-[1.5px] border-br text-tx2 rounded-xl p-3 text-[14.5px] font-bold flex items-center justify-center gap-2 transition-all">
              <IconArrowLeft size={18} /> Back
            </button>
            <button onClick={() => setStep(4)} className="flex-[2] bg-dk hover:bg-dk2 text-white border-none rounded-xl p-3 text-[14.5px] font-bold flex items-center justify-center gap-2 transition-colors">
              Review Order <IconArrowRight size={18} />
            </button>
          </div>
        </div>
      )}

      {/* Step 4: Review */}
      {step === 4 && (
        <div className="animate-[ni_0.2s_ease]">
          <div className="text-[17px] font-extrabold text-tx mb-4 flex items-center gap-2">
            <IconCheck size={20} className="text-ac" /> Review & Place Order
          </div>
          
          <div className="bg-sf border-[1.5px] border-br rounded-xl p-4 mb-3">
            <div className="text-[11px] font-bold uppercase text-tx3 mb-3 tracking-wide">Order Items</div>
            {cartItems.map(it => (
              <div key={it.id} className="flex gap-3 items-center py-2 border-b border-br last:border-0">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0" style={{backgroundColor: it.bg}}>
                  <i className={`ti ${getCatIcon(it.cat)} text-[19px] text-white/40`}></i>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[13px] font-bold text-tx truncate">{it.n}</div>
                  <div className="text-[11px] text-tx3">Qty: {it.qty}</div>
                </div>
                <div className="text-[14px] font-extrabold text-tx">{formatCurrency(it.p * it.qty)}</div>
              </div>
            ))}
          </div>

          <div className="bg-sf border-[1.5px] border-br rounded-xl p-4 mb-3">
            <div className="text-[11px] font-bold uppercase text-tx3 mb-2 tracking-wide">Delivery To</div>
            <div className="text-[14px] font-bold text-tx">{formData.cnm || '—'}</div>
            <div className="text-[13px] text-tx2 mt-0.5">{[formData.ca1, formData.ca2, formData.city, formData.state, formData.pin].filter(Boolean).join(", ")}</div>
            <div className="text-[13px] text-tx2 mt-0.5">{formData.cph}</div>
          </div>

          <div className="bg-sf border-[1.5px] border-br rounded-xl p-4 mb-4">
            {[
              ["Payment", {cod:"Cash on Delivery",upi:"UPI",card:"Card",emi:"EMI"}[formData.payment]],
              ["Subtotal", formatCurrency(subtotal)],
              ["GST (18%)", formatCurrency(gst)],
              ["Shipping", shippingCost === 0 ? "Free" : formatCurrency(shippingCost)]
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between mb-2 text-[13px]">
                <span className="text-tx2">{k}</span>
                <span className={`font-semibold ${v === 'Free' ? 'text-gr' : 'text-tx'}`}>{v}</span>
              </div>
            ))}
            {discount > 0 && (
              <div className="flex justify-between mb-2 text-[13px]">
                <span className="text-tx2">Coupon</span>
                <span className="font-semibold text-gr">−{formatCurrency(discount)}</span>
              </div>
            )}
            <div className="border-t-[2px] border-br pt-3 mt-1 flex justify-between items-center">
              <span className="text-[15px] font-extrabold text-tx">Total Payable</span>
              <span className="text-[20px] font-black text-tx">{formatCurrency(total)}</span>
            </div>
          </div>

          <div className="flex gap-2">
            <button onClick={() => setStep(3)} className="flex-1 bg-bg2 hover:border-dk hover:text-tx border-[1.5px] border-br text-tx2 rounded-xl p-3 text-[14.5px] font-bold flex items-center justify-center gap-2 transition-all">
              <IconArrowLeft size={18} /> Back
            </button>
            <button onClick={placeOrder} className="flex-[2] bg-dk hover:bg-dk2 text-white border-none rounded-xl p-3 text-[15px] font-bold flex items-center justify-center gap-2 transition-colors">
              <IconCheck size={18} /> Place Order · {formatCurrency(total)}
            </button>
          </div>
        </div>
      )}

      {/* Step 5: Success State */}
      {step === 5 && (
        <div className="text-center py-6 animate-[up_0.35s_ease]">
          <div className="w-[72px] h-[72px] bg-[#DCFCE7] rounded-2xl flex items-center justify-center mx-auto mb-4">
            <IconCircleCheck size={36} className="text-gr" />
          </div>
          <div className="text-[22px] font-black text-tx mb-1.5">Order Placed! 🎉</div>
          <div className="text-[14px] text-tx2 mb-1">Order <strong className="text-tx">#{orderId}</strong> confirmed.</div>
          <div className="text-[13px] text-tx3 mb-6">Updates sent to {formData.cem || formData.cph || 'your contact'}</div>
          
          <div className="bg-sf border-[1.5px] border-br rounded-xl p-4 mb-6 text-left max-w-[360px] mx-auto">
            {[
              { ic: <IconCheck size={11}/>, s: "Order Confirmed", t: "Just now", done: true },
              { ic: <IconPackage size={11}/>, s: "Being Packed", t: "Within 24 hours", done: false },
              { ic: <IconTruck size={11}/>, s: "Out for Delivery", t: "In 3–5 days", done: false },
              { ic: <IconHome size={11}/>, s: "Delivered", t: "In 5–7 days", done: false }
            ].map((st, idx) => (
              <div key={idx} className="flex items-center gap-3 py-1.5">
                <div className={`w-[22px] h-[22px] rounded-full flex items-center justify-center shrink-0 ${st.done ? 'bg-gr text-white' : 'bg-bg3 text-tx3'}`}>
                  {st.ic}
                </div>
                <div>
                  <div className={`text-[13px] ${st.done ? 'font-bold text-tx' : 'font-medium text-tx3'}`}>{st.s}</div>
                  <div className="text-[11px] text-tx3">{st.t}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex gap-2 justify-center flex-wrap">
            <button onClick={() => navigate('/dashboard')} className="bg-dk hover:bg-dk2 text-white border-none rounded-xl px-5 py-2.5 text-[13.5px] font-bold flex items-center gap-2 transition-colors">
              <IconPackage size={16} /> Track Order
            </button>
            <button onClick={() => navigate('/store')} className="bg-bg2 hover:border-dk hover:text-dk border-[1.5px] border-br text-tx rounded-xl px-5 py-2.5 text-[13.5px] font-semibold flex items-center gap-2 transition-all">
              <IconShoppingCartOff size={16} /> Continue Shopping
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Checkout;