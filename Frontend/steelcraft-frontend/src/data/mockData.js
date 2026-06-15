export const CATS = [
  { id: "all", n: "All", ic: "ti-layout-grid" },
  { id: "almirahs", n: "Steel Almirahs", ic: "ti-box", c: 45 },
  { id: "wardrobes", n: "Wardrobes", ic: "ti-layout-columns", c: 32 },
  { id: "otables", n: "Office Tables", ic: "ti-device-desktop", c: 28 },
  { id: "ochairs", n: "Office Chairs", ic: "ti-armchair", c: 24 },
  { id: "racks", n: "Storage Racks", ic: "ti-stack-3", c: 38 },
  { id: "lockers", n: "Lockers", ic: "ti-lock", c: 20 },
  { id: "beds", n: "Steel Beds", ic: "ti-bed", c: 18 },
  { id: "school", n: "School Furniture", ic: "ti-school", c: 35 },
];

export const TC = { "Best Seller": "bg-[#FEF3C7] text-[#92610A]", "New": "bg-[#DCFCE7] text-[#166534]", "Sale": "bg-[#FEE2E2] text-[#991B1B]", "Top Rated": "bg-[#DBEAFE] text-[#1E40AF]", "Premium": "bg-[#EDE9FE] text-[#5B21B6]" };

export const PRODS = [
  { id: 1, n: "3-Door Steel Almirah Pro", cat: "almirahs", bg: "#1B3A5E", p: 8500, o: 10200, r: 4.7, rv: 234, b: "Best Seller", d: "Premium CRCA steel almirah, double lock, 3 adjustable shelves.", mat: "CRCA Steel 0.6mm", dim: '72"×36"×18"', wt: "45 kg", wa: "5 Years", f: ["Powder Coat", "Double Lock", "3 Shelves", "Anti-Rust"] },
  { id: 2, n: "Executive L-Shape Desk", cat: "otables", bg: "#2A1B5E", p: 12000, o: 15000, r: 4.5, rv: 187, b: "New", d: "L-shaped desk with cable tray and scratch-proof surface.", mat: "Steel + MFC Top", dim: '60"×48"×30"', wt: "60 kg", wa: "3 Years", f: ["Cable Tray", "Levelers", "Scratch-proof", "Powder Frame"] },
  { id: 3, n: "5-Tier Industrial Rack", cat: "racks", bg: "#1B3D2E", p: 6500, o: 8000, r: 4.8, rv: 312, b: "Top Rated", d: "Galvanized heavy-duty rack, 500 kg per shelf.", mat: "Galvanized Steel", dim: '72"×36"×14"', wt: "35 kg", wa: "7 Years", f: ["500 kg/shelf", "Tool-free", "Adjustable", "Rust Proof"] },
  { id: 4, n: "4-Door Wardrobe + Mirror", cat: "wardrobes", bg: "#3D2A1B", p: 14500, o: 18000, r: 4.6, rv: 156, b: "Sale", d: "Spacious wardrobe with mirrors, hanging rod and 4 drawers.", mat: "CRCA + Mirror", dim: '84"×60"×20"', wt: "85 kg", wa: "5 Years", f: ["Full Mirror", "Hanging Rod", "4 Drawers", "Premium Finish"] },
  { id: 5, n: "6-Section Staff Locker", cat: "lockers", bg: "#1B3D3D", p: 9800, o: 12000, r: 4.4, rv: 98, b: null, d: "6-compartment locker with individual key locks.", mat: "CRCA Steel 0.8mm", dim: '78"×36"×18"', wt: "55 kg", wa: "5 Years", f: ["6 Keys", "Vented Doors", "Sloping Top", "Powder Coated"] },
  { id: 6, n: "Heavy Duty Steel Bed", cat: "beds", bg: "#3D1B2A", p: 7200, o: 9000, r: 4.3, rv: 76, b: null, d: "Hospital-grade MS pipe bed with adjustable backrest.", mat: 'MS Pipe 1.5"', dim: '75"×36"×35"', wt: "40 kg", wa: "3 Years", f: ["Hospital Grade", "Adjustable Back", "Side Rails", "Easy Clean"] },
  { id: 7, n: "School Bench-Desk Set", cat: "school", bg: "#2A3D1B", p: 3200, o: 4000, r: 4.6, rv: 445, b: "Best Seller", d: "BIS certified 2-seater bench-desk, anti-tip.", mat: "MS Steel + Plywood", dim: '48"×18"×30"', wt: "18 kg", wa: "3 Years", f: ["BIS Certified", "Anti-tip", "Footrest", "Durable"] },
  { id: 8, n: "2-Door Home Almirah", cat: "almirahs", bg: "#1B3A5E", p: 5800, o: 7200, r: 4.5, rv: 203, b: null, d: "Compact 2-door home almirah with key lock.", mat: "CRCA Steel 0.5mm", dim: '66"×30"×16"', wt: "32 kg", wa: "5 Years", f: ["2 Shelves", "Key Lock", "Compact", "Powder Coat"] }
];

export const TESTIS = [
  { n: "Rajesh Kumar", ro: "Facility Manager, Hyderabad", t: "Ordered 50 almirahs for our offices. Perfect quality, on-time delivery. Bulk discount was very fair.", r: 5, a: "R", bg: "#1B3A5E" },
  { n: "Priya Nair", ro: "Interior Designer, Mumbai", t: "My clients love the industrial look. Consistent quality every time and professional service.", r: 5, a: "P", bg: "#3D2A1B" },
  { n: "Suresh Patel", ro: "School Principal, Surat", t: "300 bench-desk sets on schedule. BIS certification gave full confidence. Best pricing.", r: 4, a: "S", bg: "#1B3D2E" },
];

export const formatCurrency = (n) => `₹${n.toLocaleString("en-IN")}`;
export const getDiscountPct = (o, p) => Math.round((1 - p / o) * 100);
export const getCatIcon = (id) => (CATS.find(c => c.id === id) || { ic: "ti-package" }).ic;
export const getCatName = (id) => (CATS.find(c => c.id === id) || { n: id }).n;