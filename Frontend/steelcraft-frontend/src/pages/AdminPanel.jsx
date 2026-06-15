import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { showNotification } from '../store/slices/uiSlice';
import { PRODS, formatCurrency, getCatIcon, getCatName } from '../data/mockData';
import { 
  IconLayoutDashboard, IconPackage, IconBox, IconBuilding, 
  IconHome, IconChartBar, IconPlus, IconEdit, IconTrash, 
  IconPhone, IconUser 
} from '@tabler/icons-react';

// Mock Data for Admin (Will eventually come from your Spring Boot API)
const INITIAL_ORDERS = [
  { id: "SC24001", date: "Dec 8, 2024", items: 2, total: 17000, status: "Delivered", products: ["3-Door Steel Almirah Pro", "4-Drawer Filing Cabinet"] },
  { id: "SC24002", date: "Dec 15, 2024", items: 1, total: 12000, status: "In Transit", products: ["Executive L-Shape Desk"] },
  { id: "SC24003", date: "Dec 20, 2024", items: 3, total: 9600, status: "Processing", products: ["School Bench-Desk Set", "2-Door Home Almirah"] },
];

const INITIAL_RFQS = [
  { id: 1, co: "ABC Steel Works Pvt Ltd", nm: "Raj Kumar", ph: "9876543210", pr: "Steel Almirahs", qty: 50, ci: "Mumbai", status: "Pending", date: "Dec 18" },
  { id: 2, co: "XYZ School Trust", nm: "Meera Shah", ph: "9876500001", pr: "School Bench Sets", qty: 200, ci: "Pune", status: "Quoted", date: "Dec 20" },
  { id: 3, co: "TechCorp Ltd", nm: "Suresh V", ph: "9876500002", pr: "Office Tables", qty: 25, ci: "Bengaluru", status: "Converted", date: "Dec 22" },
];

const AdminPanel = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [activeTab, setActiveTab] = useState('overview');
  const [orderFilter, setOrderFilter] = useState('All');
  
  // Local state for admin data mutation
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [rfqs, setRfqs] = useState(INITIAL_RFQS);

  // Derived Admin Stats
  const totalRev = orders.reduce((s, o) => s + o.total, 0) + 345800; // Mocked historical revenue
  const pendingRfqs = rfqs.filter(r => r.status === 'Pending').length;

  const getStatusColor = (status) => {
    switch(status) {
      case 'Delivered': case 'Converted': return 'bg-[#DCFCE7] text-[#166534]';
      case 'In Transit': case 'Packed': return 'bg-[#DBEAFE] text-[#1E40AF]';
      case 'Processing': case 'Pending': case 'Quoted': return 'bg-[#FEF3C7] text-[#92610A]';
      case 'Cancelled': case 'Rejected': return 'bg-[#FEE2E2] text-[#991B1B]';
      default: return 'bg-[#FEF3C7] text-[#92610A]';
    }
  };

  const handleUpdateOrderStatus = (id, newStatus) => {
    setOrders(orders.map(o => o.id === id ? { ...o, status: newStatus } : o));
    dispatch(showNotification({ message: `Order #${id} updated to ${newStatus}`, type: 'ok' }));
  };

  const handleUpdateRfqStatus = (id, newStatus) => {
    setRfqs(rfqs.map(r => r.id === id ? { ...r, status: newStatus } : r));
    dispatch(showNotification({ message: `RFQ status updated`, type: 'ok' }));
  };

  const renderContent = () => {
    switch(activeTab) {
      case 'overview':
        return (
          <div className="animate-[up_0.28s_ease]">
            {/* Top Stat Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 mb-4.5">
              {[
                { n: formatCurrency(totalRev), l: "Revenue", ic: <IconChartBar size={20}/>, bg: "bg-[#DCFCE7]", c2: "text-[#166534]" },
                { n: orders.length, l: "Orders", ic: <IconPackage size={20}/>, bg: "bg-[#DBEAFE]", c2: "text-[#1E40AF]" },
                { n: rfqs.length, l: "RFQ Leads", ic: <IconBuilding size={20}/>, bg: "bg-[#FEF3C7]", c2: "text-[#92610A]" },
                { n: PRODS.length, l: "Products", ic: <IconBox size={20}/>, bg: "bg-[#EDE9FE]", c2: "text-[#5B21B6]" }
              ].map((card, idx) => (
                <div key={idx} className="bg-sf border-[1.5px] border-br rounded-[13px] p-4 text-center transition-shadow hover:shadow-s2">
                  <div className={`w-[38px] h-[38px] rounded-xl flex items-center justify-center mx-auto mb-2 ${card.bg} ${card.c2}`}>
                    {card.ic}
                  </div>
                  <div className={`font-black text-tx ${String(card.n).length > 6 ? 'text-[16px]' : 'text-[21px]'}`}>{card.n}</div>
                  <div className="text-[10.5px] text-tx3 mt-0.5">{card.l}</div>
                </div>
              ))}
            </div>

            {/* Quick Status Bars */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 mb-5">
              {[
                ["Processing", orders.filter(o => o.status === "Processing").length],
                ["In Transit", orders.filter(o => o.status === "In Transit").length],
                ["Delivered", orders.filter(o => o.status === "Delivered").length],
                ["Pending RFQs", pendingRfqs]
              ].map(([l, n], idx) => (
                <div key={idx} className="bg-sf border-[1.5px] border-br rounded-xl p-3 flex items-center justify-between">
                  <span className="text-[13px] text-tx2">{l}</span>
                  <span className={`text-[14px] font-extrabold px-3 py-1 rounded-lg ${getStatusColor(l.includes('RFQ') ? 'Pending' : l)}`}>
                    {n}
                  </span>
                </div>
              ))}
            </div>

            {/* Recent Orders Overview */}
            <div className="text-[14px] font-bold text-tx mb-2.5">Recent Orders</div>
            {orders.slice(0, 3).map((o) => (
              <div key={o.id} className="bg-sf border-[1.5px] border-br rounded-[13px] p-3 mb-2">
                <div className="flex justify-between items-center mb-1">
                  <div>
                    <div className="text-[13px] font-bold text-tx">#{o.id}</div>
                    <div className="text-[11px] text-tx3">{o.date}</div>
                  </div>
                  <span className={`text-[10.5px] font-bold px-2 py-0.5 rounded-lg ${getStatusColor(o.status)}`}>{o.status}</span>
                </div>
                <div className="flex justify-between text-[12px]">
                  <span className="text-tx3">{o.items} items</span>
                  <span className="font-bold text-tx">{formatCurrency(o.total)}</span>
                </div>
              </div>
            ))}
          </div>
        );

      case 'orders':
        const filteredOrders = orderFilter === 'All' ? orders : orders.filter(o => o.status === orderFilter);
        return (
          <div className="animate-[up_0.28s_ease]">
            <div className="text-[14px] font-bold text-tx mb-3">All Orders ({orders.length})</div>
            
            <div className="flex gap-2 overflow-x-auto pb-2 mb-3 scrollbar-hide">
              {["All", "Processing", "In Transit", "Delivered", "Cancelled"].map(st => (
                <button 
                  key={st}
                  onClick={() => setOrderFilter(st)}
                  className={`px-3.5 py-1.5 rounded-full border-[1.5px] text-[12px] font-semibold whitespace-nowrap shrink-0 transition-all ${orderFilter === st ? 'bg-dk border-dk text-white' : 'bg-sf border-br text-tx2 hover:border-dk hover:text-dk'}`}
                >
                  {st}
                </button>
              ))}
            </div>

            {filteredOrders.map(o => (
              <div key={o.id} className="bg-sf border-[1.5px] border-br rounded-[13px] p-3.5 mb-2 hover:shadow-s2 transition-shadow">
                <div className="flex justify-between items-center mb-1.5">
                  <div>
                    <div className="text-[13.5px] font-bold text-tx">#{o.id}</div>
                    <div className="text-[11px] text-tx3">{o.date} · {o.items} items</div>
                  </div>
                  {/* Secure select implementation for admin updates */}
                  <select 
                    value={o.status}
                    onChange={(e) => handleUpdateOrderStatus(o.id, e.target.value)}
                    className="bg-bg2 border-[1.5px] border-br rounded-lg px-2.5 py-1 text-[12px] font-semibold text-tx cursor-pointer outline-none focus:border-dk"
                  >
                    {["Processing", "Packed", "In Transit", "Delivered", "Cancelled"].map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div className="text-[12px] text-tx2 mb-1.5 truncate">
                  {o.products.slice(0, 2).join(", ")}{o.products.length > 2 ? ` +${o.products.length - 2} more` : ""}
                </div>
                <div className="text-[15px] font-extrabold text-tx">{formatCurrency(o.total)}</div>
              </div>
            ))}
          </div>
        );

      case 'products':
        return (
          <div className="animate-[up_0.28s_ease]">
            <div className="flex justify-between items-center mb-4">
              <div className="text-[14px] font-bold text-tx">Products ({PRODS.length})</div>
              <button 
                onClick={() => dispatch(showNotification({ message: 'Product editor coming soon!', type: 'info' }))}
                className="bg-dk hover:bg-dk2 text-white border-none rounded-lg px-3.5 py-1.5 text-[12px] font-bold flex items-center gap-1.5 transition-colors"
              >
                <IconPlus size={15} /> Add Product
              </button>
            </div>
            
            {PRODS.map(p => (
              <div key={p.id} className="bg-sf border-[1.5px] border-br rounded-[13px] p-3 mb-2 flex items-center gap-3 hover:shadow-s2 transition-shadow">
                <div className="w-11 h-11 rounded-lg flex items-center justify-center shrink-0" style={{backgroundColor: p.bg}}>
                  <i className={`ti ${getCatIcon(p.cat)} text-[20px] text-white/40`}></i>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[13px] font-bold text-tx truncate">{p.n}</div>
                  <div className="text-[11px] text-tx3 mt-0.5">{getCatName(p.cat)}</div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-[14px] font-extrabold text-tx">{formatCurrency(p.p)}</div>
                  <span className="bg-[#DCFCE7] text-[#166534] text-[10px] font-bold px-2 py-0.5 rounded-lg inline-block mt-0.5">In Stock</span>
                </div>
                <div className="flex gap-1.5 shrink-0 ml-2">
                  <button className="bg-bg2 hover:border-dk hover:text-dk border-[1.5px] border-br rounded-lg p-1.5 text-tx2 transition-all" title="Edit">
                    <IconEdit size={16} />
                  </button>
                  <button className="bg-[#FEE2E2] hover:bg-red-200 border-[1.5px] border-[#FCA5A5] rounded-lg p-1.5 text-re transition-all" title="Delete">
                    <IconTrash size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        );

      case 'wholesale':
        return (
          <div className="animate-[up_0.28s_ease]">
            <div className="text-[14px] font-bold text-tx mb-3">Wholesale Requests ({rfqs.length})</div>
            {rfqs.map(r => (
              <div key={r.id} className="bg-sf border-[1.5px] border-br rounded-[13px] p-3.5 mb-2 hover:shadow-s2 transition-shadow">
                <div className="flex justify-between items-start mb-1.5">
                  <div>
                    <div className="text-[13.5px] font-bold text-tx">{r.co}</div>
                    <div className="text-[11px] text-tx3">{r.date} · {r.ci}</div>
                  </div>
                  <select 
                    value={r.status}
                    onChange={(e) => handleUpdateRfqStatus(r.id, e.target.value)}
                    className="bg-bg2 border-[1.5px] border-br rounded-lg px-2.5 py-1 text-[12px] font-semibold text-tx cursor-pointer outline-none focus:border-dk"
                  >
                    {["Pending", "Quoted", "Converted", "Rejected"].map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div className="text-[12.5px] text-tx2 mb-1.5">
                  {r.pr} · <strong className="text-tx">{r.qty} units</strong>
                </div>
                <div className="flex gap-3 text-[12px] text-tx3">
                  <span className="flex items-center gap-1"><IconPhone size={14}/> {r.ph}</span>
                  <span className="flex items-center gap-1"><IconUser size={14}/> {r.nm}</span>
                </div>
              </div>
            ))}
          </div>
        );

      default: return null;
    }
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-6 animate-[up_0.28s_ease]">
      
      {/* Admin Header */}
      <div className="flex items-center justify-between flex-wrap gap-2.5 mb-5">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-widest text-ac mb-1 flex items-center gap-1">
            <IconLayoutDashboard size={13} /> Admin Panel
          </div>
          <div className="text-2xl md:text-3xl font-extrabold text-tx leading-[1.2]">Dashboard</div>
        </div>
        
        <div className="flex items-center gap-2">
          <span className="bg-ac text-white text-[12px] font-bold px-3 py-1 rounded-full">
            Admin Access
          </span>
          <button 
            onClick={() => navigate('/')}
            className="bg-bg2 hover:border-dk hover:text-dk border-[1.5px] border-br text-tx rounded-lg px-3 py-1.5 text-[12px] font-semibold inline-flex items-center gap-1.5 transition-all"
          >
            <IconHome size={15} /> Exit Admin
          </button>
        </div>
      </div>

      {/* Admin Navigation Tabs */}
      <div className="flex gap-1 overflow-x-auto pb-[1px] scrollbar-hide border-b-[2px] border-br mb-5">
        {[
          { id: 'overview', ic: <IconLayoutDashboard size={15}/>, lb: 'Overview' },
          { id: 'orders', ic: <IconPackage size={15}/>, lb: 'Orders' },
          { id: 'products', ic: <IconBox size={15}/>, lb: 'Products' },
          { id: 'wholesale', ic: <IconBuilding size={15}/>, lb: 'Wholesale' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-3.5 py-2.5 text-[13px] border-b-[2px] -mb-[2px] whitespace-nowrap cursor-pointer transition-all flex items-center gap-1.5
              ${activeTab === tab.id 
                ? 'font-bold text-dk border-dk dark:text-ac2 dark:border-ac' 
                : 'font-semibold text-tx3 border-transparent hover:text-tx'}`}
          >
            {tab.ic} {tab.lb}
          </button>
        ))}
      </div>

      {/* Content Rendering */}
      {renderContent()}
    </div>
  );
};

export default AdminPanel;