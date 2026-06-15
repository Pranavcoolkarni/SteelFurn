import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { toggleDrawer, toggleTheme } from '../../store/slices/uiSlice';
import { 
  IconX, IconUserCircle, IconMoon, IconSun, IconShoppingCart, 
  IconHeart, IconPackage, IconWand, IconBuilding, IconInfoCircle, 
  IconMail, IconSettings, IconHelp, IconLayoutDashboard, IconShoppingBag,
  IconChevronRight, IconPhone
} from '@tabler/icons-react';

const Drawer = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const { isDrawerOpen, isDarkMode } = useSelector((state) => state.ui);
  const cartItems = useSelector((state) => state.cart.items);
  
  const cartCount = cartItems.reduce((acc, item) => acc + item.qty, 0);
  const userName = "Guest User"; // Mock user
  
  // Navigation helper
  const navTo = (path) => {
    dispatch(toggleDrawer(false));
    navigate(path);
  };

  return (
    <>
      {/* Overlay */}
      <div 
        className={`fixed inset-0 bg-[#050F23]/60 backdrop-blur-sm z-[399] transition-opacity duration-300 ${isDrawerOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        onClick={() => dispatch(toggleDrawer(false))}
      ></div>

      {/* Drawer */}
      <div className={`fixed top-0 right-0 h-full w-[min(295px,88vw)] bg-sf z-[400] flex flex-col shadow-[-8px_0_40px_rgba(0,0,0,0.22)] transition-transform duration-300 ease-out ${isDrawerOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        
        {/* Drawer Header */}
        <div className="bg-dk p-6 pt-8 pb-4 relative shrink-0">
          <button 
            className="absolute top-3 right-3 bg-white/10 hover:bg-white/20 border-none rounded-lg w-8 h-8 flex items-center justify-center text-white transition-colors"
            onClick={() => dispatch(toggleDrawer(false))}
          >
            <IconX size={18} />
          </button>
          
          <div 
            className="w-14 h-14 rounded-full bg-white/10 border-2 border-white/30 flex items-center justify-center text-[20px] font-extrabold text-white mb-2.5 cursor-pointer hover:bg-white/20 transition-colors"
            onClick={() => navTo('/dashboard')}
          >
            {userName.charAt(0).toUpperCase()}
          </div>
          <div className="text-[16px] font-extrabold text-white mb-0.5">{userName}</div>
          <div 
            className="text-[11.5px] text-white/50 cursor-pointer hover:text-white/80 transition-colors flex items-center gap-1"
            onClick={() => navTo('/dashboard')}
          >
            <IconUserCircle size={14} /> View Profile & Orders
          </div>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 py-2 overflow-y-auto overflow-x-hidden">
          
          {/* Theme Toggle */}
          <button 
            className="w-full bg-transparent border-none flex items-center gap-3 px-4 py-3 cursor-pointer transition-colors hover:bg-bg2 group"
            onClick={() => dispatch(toggleTheme())}
          >
            {isDarkMode ? <IconSun size={20} className="text-tx2 w-6" /> : <IconMoon size={20} className="text-tx2 w-6" />}
            <span className="flex-1 text-[14px] font-semibold text-tx2 text-left">{isDarkMode ? 'Light Mode' : 'Dark Mode'}</span>
            
            {/* Custom Toggle Switch UI */}
            <div className="relative w-10 h-[22px] shrink-0">
              <div className={`block w-10 h-[22px] rounded-full transition-colors ${isDarkMode ? 'bg-ac' : 'bg-br2'}`}></div>
              <div className={`absolute top-[2px] left-[2px] w-[18px] h-[18px] bg-white rounded-full shadow-sm transition-transform ${isDarkMode ? 'translate-x-4' : 'translate-x-0'}`}></div>
            </div>
          </button>

          <div className="h-[1px] bg-br mx-3 my-1.5"></div>
          <div className="text-[10px] font-bold uppercase tracking-widest text-tx3 px-4 pt-3 pb-1">My Account</div>
          
          <button onClick={() => navTo('/cart')} className="w-full bg-transparent border-none flex items-center gap-3 px-4 py-3 text-[14px] font-semibold text-tx2 cursor-pointer transition-colors hover:bg-bg2 hover:text-tx">
            <IconShoppingCart size={20} className="w-6 shrink-0" /> <span className="flex-1 text-left">My Cart</span>
            {cartCount > 0 ? <span className="bg-re text-white text-[10px] font-bold rounded-lg px-2 min-w-[18px] text-center">{cartCount}</span> : <IconChevronRight size={16} className="text-tx3" />}
          </button>

          <button onClick={() => navTo('/dashboard')} className="w-full bg-transparent border-none flex items-center gap-3 px-4 py-3 text-[14px] font-semibold text-tx2 cursor-pointer transition-colors hover:bg-bg2 hover:text-tx">
            <IconPackage size={20} className="w-6 shrink-0" /> <span className="flex-1 text-left">My Orders</span>
            <IconChevronRight size={16} className="text-tx3" />
          </button>

          <div className="h-[1px] bg-br mx-3 my-1.5"></div>
          <div className="text-[10px] font-bold uppercase tracking-widest text-tx3 px-4 pt-3 pb-1">Explore</div>
          
          {[
            { p: '/store', ic: <IconShoppingBag size={20} className="w-6"/>, l: 'Shop All' },
            { p: '/wholesale', ic: <IconBuilding size={20} className="w-6"/>, l: 'Wholesale' },
            { p: '/ai', ic: <IconWand size={20} className="w-6"/>, l: 'AI Builder' },
            { p: '/about', ic: <IconInfoCircle size={20} className="w-6"/>, l: 'About Us' }
          ].map((item) => (
            <button key={item.p} onClick={() => navTo(item.p)} className="w-full bg-transparent border-none flex items-center gap-3 px-4 py-3 text-[14px] font-semibold text-tx2 cursor-pointer transition-colors hover:bg-bg2 hover:text-tx">
              {item.ic} <span className="flex-1 text-left">{item.l}</span>
              <IconChevronRight size={16} className="text-tx3" />
            </button>
          ))}

          <div className="h-[1px] bg-br mx-3 my-1.5"></div>
          <div className="text-[10px] font-bold uppercase tracking-widest text-tx3 px-4 pt-3 pb-1">Settings</div>

          <button onClick={() => navTo('/admin')} className="w-full bg-transparent border-none flex items-center gap-3 px-4 py-3 text-[14px] font-semibold text-tx2 cursor-pointer transition-colors hover:bg-bg2 hover:text-tx">
            <IconLayoutDashboard size={20} className="w-6 shrink-0" /> <span className="flex-1 text-left">Admin Panel</span>
            <span className="bg-ac text-white text-[10px] font-bold px-2 rounded-lg">Admin</span>
          </button>
        </div>

        {/* Drawer Footer */}
        <div className="p-4 border-t border-br bg-sf shrink-0">
          <div className="flex items-center gap-2 text-[12px] text-tx3 mb-1.5">
            <IconPhone size={14} className="text-ac" /> 1800-123-4567
          </div>
          <div className="flex items-center gap-2 text-[12px] text-tx3 mb-1.5">
            <IconMail size={14} className="text-ac" /> sales@steelcraft.in
          </div>
          <div className="text-[10.5px] text-tx3 mt-2 opacity-70">
            SteelCraft v2.3 · Made in India 🇮🇳
          </div>
        </div>
        
      </div>
    </>
  );
};

export default Drawer;