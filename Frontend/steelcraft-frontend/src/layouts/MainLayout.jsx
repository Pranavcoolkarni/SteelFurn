// import { Outlet } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { IconBolt, IconShoppingCart, IconHeart, IconMenu2, IconChevronDown } from '@tabler/icons-react';
import { toggleDrawer } from '../store/slices/uiSlice';
import Drawer from '../components/navigation/Drawer';
import BottomNav from '../components/navigation/BottomNav';
import Notification from '../components/ui/Notification';
// A temporary mock top bar for the layout. 
// We will extract this into its own component in the next step.
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
// import { useSelector, useDispatch } from 'react-redux';
// import { IconBolt, IconShoppingCart, IconHeart, IconMenu2, IconChevronDown } from '@tabler/icons-react';
// import { toggleDrawer } from '../store/slices/uiSlice';

const TopBar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  
  const cartItems = useSelector((state) => state.cart.items);
  const cartCount = cartItems.reduce((total, item) => total + item.qty, 0);

  // Define all the top navigation links
  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/store', label: 'Shop' },
    { path: '/wholesale', label: 'Wholesale' },
    { path: '/ai', label: 'AI Builder' },
    { path: '/about', label: 'About' },
    { path: '/contact', label: 'Contact' }
  ];

  return (
    <header className="bg-sf border-b border-br flex items-center gap-2 px-3 md:px-5 h-[60px] shadow-s1 shrink-0 z-50 sticky top-0">
      <div className="flex items-center gap-2 cursor-pointer shrink-0" onClick={() => navigate('/')}>
        <div className="w-8 h-8 bg-dk rounded-lg flex items-center justify-center text-white transition-colors hover:bg-ac">
          <IconBolt size={18} />
        </div>
        <div>
          <span className="text-[16px] font-black text-tx tracking-tight block leading-none">SteelCraft</span>
          <span className="text-[8.5px] font-bold tracking-widest text-tx3 uppercase block mt-0.5">Furniture</span>
        </div>
      </div>

      <div className="hidden md:flex gap-0.5 flex-1 justify-center">
        {navLinks.map((link) => {
          // Highlight 'Shop' if we are on the store or viewing a specific product
          const isActive = location.pathname === link.path || (link.path === '/store' && location.pathname.startsWith('/product'));
          
          return (
            <button
              key={link.path}
              onClick={() => navigate(link.path)}
              className={`bg-transparent border-none text-[13px] px-[11px] py-[6px] rounded-lg transition-colors relative cursor-pointer ${
                isActive 
                  ? 'font-bold text-dk dark:text-ac2' 
                  : 'font-medium text-tx2 hover:text-tx'
              }`}
            >
              {link.label}
              {isActive && (
                <span className="absolute bottom-[3px] left-[11px] right-[11px] h-[2px] bg-ac rounded-full"></span>
              )}
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-1 ml-auto shrink-0">
        <button 
          onClick={() => navigate('/dashboard')}
          className="hidden md:flex items-center gap-2 bg-bg2 border-[1.5px] border-br rounded-full py-1 pr-3 pl-1 cursor-pointer transition-all hover:border-ac"
        >
          <div className="w-[26px] h-[26px] rounded-full bg-dk flex items-center justify-center text-[12px] font-bold text-white shrink-0">G</div>
          <span className="text-[12.5px] font-semibold text-tx max-w-[76px] truncate">Guest</span>
          <IconChevronDown size={13} className="text-tx3" />
        </button>

        <button 
          onClick={() => navigate('/dashboard')} // Defaults to dashboard since wishlist is a tab there
          className="hidden md:flex items-center justify-center p-2 rounded-lg text-tx3 hover:text-ac hover:bg-bg2 transition-colors relative"
        >
          <IconHeart size={21} />
        </button>

        <button 
          onClick={() => navigate('/cart')}
          className="hidden md:flex items-center gap-1.5 bg-dk hover:bg-dk2 text-white border-none rounded-xl py-2 px-3 text-[13px] font-bold transition-colors cursor-pointer"
        >
          <IconShoppingCart size={18} />
          <span>Cart</span>
          {cartCount > 0 && <span className="bg-white/20 rounded-lg px-1.5 py-0.5 text-[11px] font-black">{cartCount}</span>}
        </button>

        {/* Mobile menu toggle */}
        <button 
          className="md:hidden p-2 text-tx relative cursor-pointer"
          onClick={() => dispatch(toggleDrawer(true))}
        >
          <IconMenu2 size={24} />
          {cartCount > 0 && (
            <span className="absolute top-1 right-1 bg-re border-2 border-sf rounded-full w-2.5 h-2.5"></span>
          )}
        </button>
      </div>
    </header>
  );
};

const MainLayout = () => {
  return (
    <div className="flex flex-col min-h-screen relative bg-bg overflow-x-hidden md:h-auto h-[100dvh]">
      <TopBar />
      
      <Notification />

      <main className="flex-1 overflow-y-auto md:overflow-visible touch-pan-y scroll-smooth">
        <Outlet />
      </main>

      <BottomNav />
        <Drawer />
    </div>
  );
};

export default MainLayout;