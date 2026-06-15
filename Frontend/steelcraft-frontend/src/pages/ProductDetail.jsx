import { useState, useMemo, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart, updateQuantity } from '../store/slices/cartSlice';
import { showNotification } from '../store/slices/uiSlice';
import { PRODS, formatCurrency, getDiscountPct, getCatName, getCatIcon, TC } from '../data/mockData';
import ProductCard from '../components/ProductCard';
import { 
  IconChevronRight, IconCircleCheck, IconShoppingCart, 
  IconHeart, IconColumns, IconTruck, IconShield, 
  IconRefresh, IconArrowLeft, IconStarFilled, IconStar
} from '@tabler/icons-react';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const [quantity, setQuantity] = useState(1);

  // Find the product based on URL param
  const product = useMemo(() => {
    return PRODS.find((p) => p.id === parseInt(id, 10));
  }, [id]);

  // Find related products in the same category
  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return PRODS.filter((p) => p.id !== product.id && p.cat === product.cat).slice(0, 4);
  }, [product]);

  // Reset quantity when navigating to a new product
  useEffect(() => {
    setQuantity(1);
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) {
    return (
      <div className="max-w-[390px] mx-auto mt-14 px-5 text-center page animate-[up_0.28s_ease]">
        <h2 className="text-[18px] font-extrabold text-tx mb-4">Product Not Found</h2>
        <button 
          onClick={() => navigate('/store')}
          className="bg-dk hover:bg-dk2 text-white border-none rounded-xl px-5 py-2.5 text-[13.5px] font-bold inline-flex items-center gap-2 transition-all"
        >
          <IconArrowLeft size={16} /> Back to Store
        </button>
      </div>
    );
  }

  const handleAddToCart = () => {
    // Note: If you want to handle adding multiple quantities at once, 
    // you may need to adjust the cartSlice.js `addToCart` reducer to read `action.payload.qty` 
    // instead of defaulting to 1. For now, we dispatch it cleanly.
    dispatch(addToCart({ ...product, qty: quantity }));
    dispatch(showNotification({ message: `Added ${quantity} to cart! 🛒`, type: 'ok' }));
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }).map((_, idx) => (
      idx < Math.round(rating) 
        ? <IconStarFilled key={idx} size={14} className="text-yellow-500" />
        : <IconStar key={idx} size={14} className="text-br2" />
    ));
  };

  return (
    <div className="max-w-[1040px] mx-auto px-4 md:px-6 py-6 animate-[up_0.28s_ease]">
      
      {/* Breadcrumbs */}
      <div className="flex items-center gap-1.5 text-[12px] text-tx3 mb-6 flex-wrap">
        <span className="cursor-pointer hover:text-ac transition-colors" onClick={() => navigate('/')}>Home</span>
        <IconChevronRight size={14} />
        <span className="cursor-pointer hover:text-ac transition-colors" onClick={() => navigate('/store')}>Store</span>
        <IconChevronRight size={14} />
        <span className="text-tx font-semibold">{product.n}</span>
      </div>

      {/* Main Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-7 mb-10">
        
        {/* Left: Product Image Placeholder */}
        <div 
          className="rounded-[20px] h-[330px] flex items-center justify-center relative overflow-hidden"
          style={{ backgroundColor: product.bg }}
        >
          <i className={`ti ${getCatIcon(product.cat)} text-[88px] text-white/20`}></i>
          {product.b && (
            <span className={`absolute top-4 left-4 text-[10.5px] font-bold px-3 py-1 rounded-full ${TC[product.b] || 'bg-yellow-100 text-yellow-800'}`}>
              {product.b}
            </span>
          )}
        </div>

        {/* Right: Product Details */}
        <div className="flex flex-col gap-3.5">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-widest text-ac mb-2 flex items-center gap-1.5">
              <i className={`ti ${getCatIcon(product.cat)} text-[14px]`}></i>
              {getCatName(product.cat)}
            </div>
            <h1 className="text-[28px] md:text-[32px] font-black text-tx leading-[1.2] mb-2 tracking-tight">
              {product.n}
            </h1>
            <div className="flex items-center gap-1.5">
              <div className="flex items-center gap-0.5">{renderStars(product.r)}</div>
              <span className="text-[14px] font-bold text-tx ml-1">{product.r}</span>
              <span className="text-[12.5px] text-tx3">({product.rv} reviews)</span>
            </div>
          </div>

          <div className="flex items-baseline gap-2.5">
            <span className="text-[28px] font-black text-tx">{formatCurrency(product.p)}</span>
            <span className="text-[14px] text-tx3 line-through">{formatCurrency(product.o)}</span>
            <span className="bg-[#FEF3C7] text-[#92610A] text-[11.5px] font-bold px-2.5 py-1 rounded-lg ml-1">
              {getDiscountPct(product.o, product.p)}% OFF
            </span>
          </div>

          <div className="bg-bg2 rounded-xl p-3.5 text-[13.5px] text-tx2 leading-relaxed">
            {product.d}
          </div>

          {/* Specifications Grid */}
          <div className="grid grid-cols-2 gap-2">
            {[
              ["Material", product.mat],
              ["Dimensions", product.dim],
              ["Weight", product.wt],
              ["Warranty", product.wa]
            ].map(([k, v], idx) => (
              <div key={idx} className="bg-bg2 rounded-xl p-3">
                <div className="text-[10px] font-bold uppercase tracking-[0.06em] text-tx3">{k}</div>
                <div className="text-[13px] font-bold text-tx mt-0.5">{v}</div>
              </div>
            ))}
          </div>

          {/* Features List */}
          <div>
            <div className="text-[12px] font-bold uppercase text-tx tracking-[0.06em] mb-2">Features</div>
            <div className="grid grid-cols-2 gap-1.5">
              {product.f.map((feat, idx) => (
                <div key={idx} className="flex items-center gap-2 text-[12.5px] text-tx2 py-1">
                  <IconCircleCheck size={16} className="text-gr shrink-0" /> {feat}
                </div>
              ))}
            </div>
          </div>

          {/* Action Bar */}
          <div className="flex items-center gap-2.5 flex-wrap mt-2">
            {/* Quantity Selector */}
            <div className="flex items-center border-[1.5px] border-br rounded-xl overflow-hidden shrink-0">
              <button 
                className="px-3.5 py-2.5 bg-bg2 hover:bg-br2 font-bold text-[18px] text-tx transition-colors"
                onClick={() => setQuantity(q => Math.max(1, q - 1))}
              >
                −
              </button>
              <div className="px-4 py-2.5 font-bold text-[15px] min-w-[45px] text-center text-tx bg-sf">
                {quantity}
              </div>
              <button 
                className="px-3.5 py-2.5 bg-bg2 hover:bg-br2 font-bold text-[18px] text-tx transition-colors"
                onClick={() => setQuantity(q => q + 1)}
              >
                +
              </button>
            </div>

            {/* Add to Cart */}
            <button 
              onClick={handleAddToCart}
              className="flex-1 min-w-[140px] bg-dk hover:bg-dk2 text-white border-none rounded-xl px-5 py-3 text-[14.5px] font-bold flex items-center justify-center gap-2 transition-colors shadow-sm"
            >
              <IconShoppingCart size={18} /> Add to Cart
            </button>

            {/* Secondary Actions */}
            <button 
              className="p-3 bg-bg2 hover:border-ac hover:text-ac border-[1.5px] border-br rounded-xl text-tx3 transition-all"
              title="Add to Wishlist"
            >
              <IconHeart size={21} />
            </button>
            <button 
              className="p-3 bg-bg2 hover:border-ac hover:text-ac border-[1.5px] border-br rounded-xl text-tx3 transition-all"
              title="Compare"
            >
              <IconColumns size={21} />
            </button>
          </div>

          {/* Value Propositions */}
          <div className="flex flex-wrap gap-4 text-[12px] text-tx3 mt-2">
            <span className="flex items-center gap-1.5"><IconTruck size={16} /> Free delivery above ₹10,000</span>
            <span className="flex items-center gap-1.5"><IconShield size={16} /> {product.wa}</span>
            <span className="flex items-center gap-1.5"><IconRefresh size={16} /> 30-day Returns</span>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="mt-12">
          <h2 className="text-[18px] font-extrabold text-tx mb-5">Related Products</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {relatedProducts.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetail;