import { useDispatch } from 'react-redux';
import { addToCart } from '../store/slices/cartSlice';
import { showNotification } from '../store/slices/uiSlice';
import { useNavigate } from 'react-router-dom';
import { formatCurrency, getDiscountPct, getCatName, getCatIcon, TC } from '../data/mockData';
import { IconHeart, IconEye, IconShoppingCart, IconColumns, IconStarFilled, IconStar } from '@tabler/icons-react';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleAddToCart = (e) => {
    e.stopPropagation();
    dispatch(addToCart(product));
    dispatch(showNotification({ message: 'Added to cart! 🛒', type: 'ok' }));
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }).map((_, idx) => (
      idx < Math.round(rating) 
        ? <IconStarFilled key={idx} size={12} className="text-yellow-500" />
        : <IconStar key={idx} size={12} className="text-br2" />
    ));
  };

  return (
    <div 
      className="bg-sf border-[1.5px] border-br rounded-2xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-1 hover:shadow-s3 hover:border-ac/40 cursor-pointer group"
      onClick={() => navigate(`/product/${product.id}`)}
    >
      <div 
        className="h-[162px] flex items-center justify-center relative overflow-hidden"
        style={{ backgroundColor: product.bg }}
      >
        <i className={`ti ${getCatIcon(product.cat)} text-[52px] text-white/20 transition-transform duration-300 group-hover:scale-110`}></i>
        
        {product.b && (
          <span className={`absolute top-2.5 left-2.5 text-[10.5px] font-bold px-2.5 py-1 rounded-full ${TC[product.b] || 'bg-yellow-100 text-yellow-800'}`}>
            {product.b}
          </span>
        )}
        
        <button 
          className="absolute top-2 right-2 bg-white/90 border-none rounded-lg w-8 h-8 flex items-center justify-center transition-all hover:bg-red-100 hover:text-red-600 text-gray-400"
          onClick={(e) => { e.stopPropagation(); /* Wishlist logic later */ }}
        >
          <IconHeart size={16} />
        </button>
        
        <span className="absolute bottom-2 right-2 bg-black/45 text-white text-[10.5px] font-bold px-2 py-0.5 rounded-md">
          {getDiscountPct(product.o, product.p)}% OFF
        </span>
      </div>

      <div className="p-3 flex-1 flex flex-col gap-1">
        <div className="text-[10px] font-bold uppercase tracking-[0.06em] text-tx3">
          {getCatName(product.cat)}
        </div>
        <div className="text-[13.5px] font-bold text-tx leading-snug">
          {product.n}
        </div>
        
        <div className="flex items-center gap-0.5">
          {renderStars(product.r)}
          <span className="text-[11px] text-tx3 ml-1">({product.rv})</span>
        </div>
        
        <div className="flex items-baseline gap-1 mt-0.5">
          <span className="text-[17px] font-black text-tx">{formatCurrency(product.p)}</span>
          <span className="text-[11.5px] text-tx3 line-through ml-1">{formatCurrency(product.o)}</span>
        </div>

        <div className="flex gap-1.5 mt-auto pt-2">
          <button className="flex-1 bg-bg2 border-[1.5px] border-br rounded-lg py-1.5 text-[12px] font-semibold text-tx2 flex items-center justify-center gap-1 transition-all hover:border-dk hover:text-dk">
            <IconEye size={14} /> View
          </button>
          <button 
            className="flex-[2] bg-dk border-none rounded-lg py-1.5 text-[12px] font-bold text-white flex items-center justify-center gap-1 transition-colors hover:bg-dk2"
            onClick={handleAddToCart}
          >
            <IconShoppingCart size={14} /> Add
          </button>
          <button 
            className="bg-transparent border-[1.5px] border-br rounded-lg p-1.5 flex items-center transition-all hover:border-ac text-tx3 hover:text-ac"
            onClick={(e) => { e.stopPropagation(); /* Compare logic later */ }}
            title="Compare"
          >
            <IconColumns size={15} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;