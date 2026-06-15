import { useState, useMemo } from 'react';
import { CATS, PRODS } from '../data/mockData';
import ProductCard from '../components/ProductCard';
import { IconSearch, IconSearchOff } from '@tabler/icons-react';

const Store = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // useMemo ensures we only recalculate the filtered list when the dependencies change
  const filteredProducts = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    return PRODS.filter((product) => {
      const matchesCategory = selectedCategory === 'all' || product.cat === selectedCategory;
      const matchesSearch = product.n.toLowerCase().includes(query) || product.d.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-6 animate-[up_0.28s_ease]">
      
      {/* Page Header */}
      <div className="mb-4">
        <h1 className="text-2xl md:text-3xl font-extrabold text-tx leading-[1.2]">
          Steel Furniture Store
        </h1>
        <div className="text-[0.87rem] text-tx3 mt-1 font-medium">
          {filteredProducts.length} products
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative mb-4">
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-tx3 pointer-events-none">
          <IconSearch size={18} />
        </div>
        <input 
          type="text" 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search furniture, materials, or features..." 
          className="w-full pl-10 pr-4 py-3 border-[1.5px] border-br rounded-xl text-[14px] bg-sf text-tx outline-none transition-colors focus:border-dk placeholder:text-tx3 shadow-sm"
        />
      </div>

      {/* Category Chips (Horizontal Scroll) */}
      <div className="flex gap-2 overflow-x-auto pb-3 mb-4 scrollbar-hide touch-pan-x">
        {CATS.map((cat) => (
          <button 
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`
              inline-flex items-center gap-1.5 px-4 py-2 rounded-full border-[1.5px] text-[12.5px] font-semibold whitespace-nowrap shrink-0 transition-all duration-200
              ${selectedCategory === cat.id 
                ? 'bg-dk border-dk text-white shadow-md' 
                : 'bg-sf border-br text-tx2 hover:border-dk hover:text-dk'
              }
            `}
          >
            <i className={`ti ${cat.ic} text-[14px]`}></i>
            {cat.n}
          </button>
        ))}
      </div>

      {/* Product Grid / Empty State */}
      {filteredProducts.length === 0 ? (
        <div className="max-w-[390px] mx-auto mt-14 px-5 text-center">
          <div className="w-[62px] h-[62px] bg-bg2 rounded-2xl flex items-center justify-center mx-auto mb-3">
            <IconSearchOff size={30} className="text-tx3" />
          </div>
          <h2 className="text-[18px] font-extrabold text-tx mb-1">No results found</h2>
          <p className="text-[13px] text-tx2 mb-4 leading-relaxed">
            We couldn't find anything matching "{searchQuery}". Try adjusting your filters or keyword.
          </p>
          <button 
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('all');
            }}
            className="bg-bg2 hover:border-dk hover:text-dk border-[1.5px] border-br text-tx rounded-lg px-4 py-2 text-[13.5px] font-semibold transition-all inline-flex items-center gap-1.5"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Store;