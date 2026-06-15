import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { updateQuantity, removeFromCart } from '../store/slices/cartSlice';
import { formatCurrency, getCatIcon, getCatName } from '../data/mockData';
import { 
  IconShoppingCartOff, IconTrash, IconArrowRight, 
  IconShoppingBag, IconShieldCheck 
} from '@tabler/icons-react';

const Cart = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const subtotal = cartItems.reduce((acc, item) => acc + item.p * item.qty, 0);
  const gst = Math.round(subtotal * 0.18);
  const shipping = subtotal >= 10000 ? 0 : 599;
  const total = subtotal + gst + shipping;

  if (cartItems.length === 0) {
    return (
      <div className="max-w-[390px] mx-auto mt-14 px-5 text-center page animate-[up_0.28s_ease]">
        <div className="w-[62px] h-[62px] bg-bg2 rounded-2xl flex items-center justify-center mx-auto mb-3 text-tx3">
          <IconShoppingCartOff size={30} />
        </div>
        <h2 className="text-[18px] font-extrabold text-tx mb-1">Cart is empty</h2>
        <p className="text-[13px] text-tx2 mb-4">Browse our collection and add items.</p>
        <button 
          onClick={() => navigate('/store')}
          className="bg-dk hover:bg-dk2 text-white border-none rounded-xl px-5 py-2.5 text-[13.5px] font-bold inline-flex items-center gap-2 transition-all"
        >
          <IconShoppingBag size={16} /> Browse
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-[1040px] mx-auto px-4 md:px-6 py-6 animate-[up_0.28s_ease]">
      <div className="text-[1.3rem] md:text-[1.7rem] font-extrabold text-tx mb-5">
        Cart <span className="text-[0.6em] text-tx3 font-medium">{cartItems.length} items</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
        {/* Cart Items List */}
        <div className="md:col-span-2 flex flex-col gap-2">
          {cartItems.map((it) => (
            <div key={it.id} className="bg-sf border-[1.5px] border-br rounded-2xl p-3 flex flex-wrap gap-3 items-center transition-shadow hover:shadow-s2">
              <div className="w-[58px] h-[58px] rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: it.bg }}>
                <i className={`ti ${getCatIcon(it.cat)} text-[25px] text-white/40`}></i>
              </div>
              
              <div className="flex-1 min-w-[90px]">
                <div className="text-[10px] font-bold uppercase text-tx3 tracking-wider mb-[1px]">{getCatName(it.cat)}</div>
                <div className="text-[13px] font-bold text-tx mb-[2px]">{it.n}</div>
                <div className="text-[13px] font-bold text-tx">
                  {formatCurrency(it.p)}
                  <span className="text-[11px] text-tx3 line-through ml-1 font-normal">{formatCurrency(it.o)}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <div className="flex items-center border-[1.5px] border-br rounded-xl overflow-hidden shrink-0">
                  <button 
                    className="px-2.5 py-1.5 bg-bg2 hover:bg-br2 font-bold text-[14px] text-tx transition-colors"
                    onClick={() => dispatch(updateQuantity({ id: it.id, amount: -1 }))}
                  >
                    −
                  </button>
                  <div className="px-3 py-1.5 font-bold text-[14px] min-w-[36px] text-center text-tx bg-sf">
                    {it.qty}
                  </div>
                  <button 
                    className="px-2.5 py-1.5 bg-bg2 hover:bg-br2 font-bold text-[14px] text-tx transition-colors"
                    onClick={() => dispatch(updateQuantity({ id: it.id, amount: 1 }))}
                  >
                    +
                  </button>
                </div>
                <span className="font-extrabold text-[14.5px] text-tx min-w-[70px] text-right">
                  {formatCurrency(it.p * it.qty)}
                </span>
                <button 
                  onClick={() => dispatch(removeFromCart(it.id))}
                  className="p-1.5 rounded-lg text-tx3 hover:bg-red-100 hover:text-red-600 transition-colors"
                >
                  <IconTrash size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary Sidebar */}
        <div className="bg-sf border-[1.5px] border-br rounded-2xl p-4 sticky top-[80px]">
          <div className="text-[16px] font-extrabold text-tx mb-4">Order Summary</div>
          
          {[
            ["Subtotal", formatCurrency(subtotal)],
            ["GST (18%)", formatCurrency(gst)],
            ["Shipping", shipping === 0 ? "Free ✓" : formatCurrency(shipping)]
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between items-center mb-2 text-[13.5px]">
              <span className="text-tx2">{k}</span>
              <span className={`font-semibold ${v === 'Free ✓' ? 'text-gr' : 'text-tx'}`}>{v}</span>
            </div>
          ))}

          {shipping > 0 && (
            <div className="bg-[#FEF9EE] border-[1.5px] border-[#FDE68A] rounded-lg p-2 text-[12px] text-[#92610A] mb-2 font-medium">
              Add {formatCurrency(10000 - subtotal)} for free shipping
            </div>
          )}

          <div className="border-t-2 border-br pt-3 my-3 flex justify-between items-center">
            <span className="text-[14.5px] font-extrabold text-tx">Total incl. GST</span>
            <span className="text-[20px] font-black text-tx">{formatCurrency(total)}</span>
          </div>

          <button 
            onClick={() => navigate('/checkout')}
            className="w-full mb-2 bg-dk hover:bg-dk2 text-white border-none rounded-xl p-3 text-[14.5px] font-bold flex items-center justify-center gap-2 transition-colors"
          >
            Proceed to Checkout <IconArrowRight size={16} />
          </button>
          <button 
            onClick={() => navigate('/store')}
            className="w-full bg-bg2 hover:border-dk hover:text-tx border-[1.5px] border-br text-tx2 rounded-xl p-3 text-[14.5px] font-bold flex items-center justify-center gap-2 transition-all"
          >
            <IconShoppingBag size={16} /> Continue Shopping
          </button>

          <div className="text-center mt-3 text-[11.5px] text-tx3 flex items-center justify-center gap-1">
            <IconShieldCheck size={14} /> Secure · GST Invoice included
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;