import { useLocation, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { toggleDrawer } from '../../store/slices/uiSlice';
import { 
  IconHome, IconShoppingBag, IconBuilding, 
  IconWand, IconMenu2 
} from '@tabler/icons-react';

const BottomNav = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const { isDrawerOpen } = useSelector((state) => state.ui);
  const cartItems = useSelector((state) => state.cart.items);
  const wishItemsCount = 0; // Update when wishlist slice is added
  const cartCount = cartItems.reduce((acc, item) => acc + item.qty, 0);

  const navItems = [
    { p: '/', ic: <IconHome size={22}/>, lb: 'Home' },
    { p: '/store', ic: <IconShoppingBag size={22}/>, lb: 'Shop' },
    { p: '/wholesale', ic: <IconBuilding size={22}/>, lb: 'B2B' },
    { p: '/ai', ic: <IconWand size={22}/>, lb: 'AI' }
  ];

  return (
    <nav className="md:hidden flex bg-sf border-t border-br shrink-0 shadow-[0_-2px_12px_rgba(0,0,0,.07)] safe-area-pb">
      {navItems.map((item) => {
        const isActive = location.pathname === item.p || (location.pathname.startsWith('/product') && item.p === '/store');
        return (
          <button 
            key={item.p}
            onClick={() => navigate(item.p)}
            className={`flex-1 flex flex-col items-center justify-center py-2 relative transition-colors
              ${isActive ? 'text-ac' : 'text-tx3 hover:bg-bg2'}`}
          >
            {isActive && <div className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-[3px] bg-ac rounded-b-sm"></div>}
            <div className={`transition-transform duration-150 ${isActive ? 'scale-110' : ''}`}>
              {item.ic}
            </div>
            <span className="text-[9.5px] font-semibold mt-1 whitespace-nowrap">{item.lb}</span>
          </button>
        );
      })}

      <button 
        onClick={() => dispatch(toggleDrawer(true))}
        className={`flex-1 flex flex-col items-center justify-center py-2 relative transition-colors
          ${isDrawerOpen ? 'text-ac' : 'text-tx3 hover:bg-bg2'}`}
      >
        <div className={`transition-transform duration-150 ${isDrawerOpen ? 'scale-110' : ''}`}>
          <IconMenu2 size={22} />
        </div>
        <span className="text-[9.5px] font-semibold mt-1 whitespace-nowrap">Menu</span>
        {(cartCount + wishItemsCount) > 0 && (
          <span className="absolute top-1.5 right-[calc(50%-14px)] w-2 h-2 bg-re border-[1.5px] border-sf rounded-full"></span>
        )}
      </button>
    </nav>
  );
};

export default BottomNav;