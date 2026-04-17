/**
 * POSMART — Shared Data
 * ไฟล์นี้รวมข้อมูลร่วมระหว่างทุกแอป
 * เมื่อพัฒนาต่อด้วย Backend ให้แทนที่ด้วย API calls
 *
 * Usage: <script src="../assets/shared-data.js"></script>
 */

'use strict';

/* ═══════════════════════════════════════════
   BRANCHES
═══════════════════════════════════════════ */
const POSMART_BRANCHES = [
  { id: 0, name: 'สำนักงานใหญ่',  addr: 'ถ.พระรามสี่ กรุงเทพฯ',      color: '#4f63f0' },
  { id: 1, name: 'สาขาลาดพร้าว', addr: 'ลาดพร้าว 71 กรุงเทพฯ',       color: '#00b894' },
  { id: 2, name: 'สาขาสุขุมวิท',  addr: 'สุขุมวิท 24 กรุงเทพฯ',       color: '#f09820' },
];

/* ═══════════════════════════════════════════
   USERS
═══════════════════════════════════════════ */
const POSMART_USERS = [
  { id: 1, name: 'สมศักดิ์ มีสุข', short: 'สศ', role: 'ผู้จัดการ',  pin: '1234', color: '#7c3aed', isManager: true  },
  { id: 2, name: 'มาลี รักดี',      short: 'มล', role: 'แคชเชียร์', pin: '1111', color: '#2563eb', isManager: false },
  { id: 3, name: 'อนุชา ทองใส',     short: 'อช', role: 'แคชเชียร์', pin: '2222', color: '#0d9488', isManager: false },
  { id: 4, name: 'วิภา สวัสดี',     short: 'วภ', role: 'แคชเชียร์', pin: '3333', color: '#d97706', isManager: false },
];

/* ═══════════════════════════════════════════
   CATEGORIES
═══════════════════════════════════════════ */
const POSMART_CATS = [
  { id: 'all',   label: 'ทั้งหมด',      icon: '🏪', subs: [] },
  { id: 'fresh', label: 'ของสด',        icon: '🥩', subs: ['เนื้อสัตว์', 'อาหารทะเล', 'ไข่/นม', 'เบเกอรี่'] },
  { id: 'veg',   label: 'ผัก & ผลไม้',  icon: '🥦', subs: ['ผัก', 'ผลไม้', 'สมุนไพร'] },
  { id: 'pack',  label: 'สินค้าแพ็ค',  icon: '📦', subs: ['เครื่องดื่ม', 'บะหมี่/ข้าว', 'ขนม', 'กระป๋อง'] },
  { id: 'bulk',  label: 'ค้าส่ง',       icon: '🧺', subs: ['ข้าวสาร', 'น้ำมัน', 'น้ำตาล/เกลือ', 'แป้ง'] },
  { id: 'daily', label: 'ของใช้',       icon: '🧴', subs: ['ทำความสะอาด', 'ของใช้ส่วนตัว', 'ครัวเรือน'] },
];

/* ═══════════════════════════════════════════
   PRODUCTS
═══════════════════════════════════════════ */
const IMG_BASE = 'https://images.unsplash.com/photo-';
const POSMART_IMGS = {
  pork:       IMG_BASE + '1588168333986-5078d3ae3976?w=240&q=70',
  chicken:    IMG_BASE + '1604503468506-a8da13d82791?w=240&q=70',
  fish:       IMG_BASE + '1544551763-46a013bb70d5?w=240&q=70',
  shrimp:     IMG_BASE + '1565680018093-ebb6b9e17e0f?w=240&q=70',
  milk:       IMG_BASE + '1563636619-e9143da7973b?w=240&q=70',
  egg:        IMG_BASE + '1491524062933-cb0289261700?w=240&q=70',
  bread:      IMG_BASE + '1509440159596-0249088772ff?w=240&q=70',
  spinach:    IMG_BASE + '1576045057995-568f588f82fb?w=240&q=70',
  tomato:     IMG_BASE + '1518977676601-b53f82aba655?w=240&q=70',
  watermelon: IMG_BASE + '1587049352846-4a222e784d38?w=240&q=70',
  apple:      IMG_BASE + '1568702846914-96b305d2aaeb?w=240&q=70',
  mango:      IMG_BASE + '1553279768-865429fa0078?w=240&q=70',
  grapes:     IMG_BASE + '1537640538966-79f369143f8f?w=240&q=70',
  coke:       IMG_BASE + '1622483767028-3f66f32aef97?w=240&q=70',
  water:      IMG_BASE + '1548839140-29a749e1cf4d?w=240&q=70',
  noodle:     IMG_BASE + '1569718212165-3a8278d5f624?w=240&q=70',
  rice:       IMG_BASE + '1536304993881-ff86e0c9f09d?w=240&q=70',
  oil:        IMG_BASE + '1474979266404-7eaacbcd87c5?w=240&q=70',
  toothpaste: IMG_BASE + '1559056199-641a0ac8b55e?w=240&q=70',
};

/**
 * สินค้าทั้งหมด
 * type: 'unit' = สินค้าชิ้น (มีสต็อก)
 * type: 'weight' = สินค้าชั่งน้ำหนัก (price = ราคา/กก., stock = null)
 * code: รหัสสินค้า 2 หลัก สำหรับ EAN-13 weight barcode
 */
const POSMART_PRODUCTS = [
  // ─── ของสด: เนื้อสัตว์ ───
  { id:1,  name:'หมูสามชั้น',       cat:'fresh', sub:'เนื้อสัตว์', type:'weight', price:180, cost:130, bc:'2100001', code:'01', emoji:'🥩', img:POSMART_IMGS.pork,    stock:{0:null,1:null,2:null}, minStock:{0:null,1:null,2:null} },
  { id:2,  name:'อกไก่สด',          cat:'fresh', sub:'เนื้อสัตว์', type:'weight', price:95,  cost:65,  bc:'2100002', code:'02', emoji:'🍗', img:POSMART_IMGS.chicken, stock:{0:null,1:null,2:null}, minStock:{0:null,1:null,2:null} },
  { id:3,  name:'ปลาทับทิม',        cat:'fresh', sub:'อาหารทะเล', type:'weight', price:120, cost:80,  bc:'2100005', code:'05', emoji:'🐟', img:POSMART_IMGS.fish,    stock:{0:null,1:null,2:null}, minStock:{0:null,1:null,2:null} },
  { id:4,  name:'กุ้งแวนนาไม',       cat:'fresh', sub:'อาหารทะเล', type:'weight', price:250, cost:180, bc:'2100006', code:'06', emoji:'🦐', img:POSMART_IMGS.shrimp,  stock:{0:null,1:null,2:null}, minStock:{0:null,1:null,2:null} },
  // ─── ของสด: ไข่/นม ───
  { id:5,  name:'นมสด 1L',          cat:'fresh', sub:'ไข่/นม',    type:'unit',   price:45,  cost:30,  bc:'8850006400021', code:'', emoji:'🥛', img:POSMART_IMGS.milk, stock:{0:15,1:12,2:8},  minStock:{0:8,1:8,2:5}  },
  { id:6,  name:'ไข่ไก่ แผง 30 ฟอง',cat:'fresh', sub:'ไข่/นม',   type:'unit',   price:135, cost:100, bc:'8850001100001', code:'', emoji:'🥚', img:POSMART_IMGS.egg,  stock:{0:20,1:15,2:10}, minStock:{0:5,1:5,2:3}  },
  { id:7,  name:'ขนมปังแซนด์วิช',   cat:'fresh', sub:'เบเกอรี่',  type:'unit',   price:35,  cost:22,  bc:'8850004032017', code:'', emoji:'🍞', img:POSMART_IMGS.bread,stock:{0:3,1:8,2:5},   minStock:{0:5,1:5,2:5}  },
  // ─── ผัก & ผลไม้ ───
  { id:8,  name:'ผักโขมสด',         cat:'veg',   sub:'ผัก',       type:'weight', price:40,  cost:25,  bc:'2200011', code:'11', emoji:'🥬', img:POSMART_IMGS.spinach,    stock:{0:null,1:null,2:null}, minStock:{0:null,1:null,2:null} },
  { id:9,  name:'มะเขือเทศ',        cat:'veg',   sub:'ผัก',       type:'weight', price:50,  cost:30,  bc:'2200012', code:'12', emoji:'🍅', img:POSMART_IMGS.tomato,     stock:{0:null,1:null,2:null}, minStock:{0:null,1:null,2:null} },
  { id:10, name:'แตงโม',            cat:'veg',   sub:'ผลไม้',     type:'weight', price:25,  cost:15,  bc:'2200021', code:'21', emoji:'🍉', img:POSMART_IMGS.watermelon, stock:{0:null,1:null,2:null}, minStock:{0:null,1:null,2:null} },
  { id:11, name:'แอปเปิ้ลฟูจิ',     cat:'veg',   sub:'ผลไม้',     type:'weight', price:80,  cost:50,  bc:'2200022', code:'22', emoji:'🍎', img:POSMART_IMGS.apple,      stock:{0:null,1:null,2:null}, minStock:{0:null,1:null,2:null} },
  { id:12, name:'มะม่วงน้ำดอกไม้',  cat:'veg',   sub:'ผลไม้',     type:'weight', price:90,  cost:55,  bc:'2200023', code:'23', emoji:'🥭', img:POSMART_IMGS.mango,      stock:{0:null,1:null,2:null}, minStock:{0:null,1:null,2:null} },
  { id:13, name:'องุ่นแดง',          cat:'veg',   sub:'ผลไม้',     type:'weight', price:150, cost:100, bc:'2200024', code:'24', emoji:'🍇', img:POSMART_IMGS.grapes,     stock:{0:null,1:null,2:null}, minStock:{0:null,1:null,2:null} },
  // ─── สินค้าแพ็ค ───
  { id:14, name:'โค้ก 325ml',       cat:'pack',  sub:'เครื่องดื่ม',type:'unit',  price:20,  cost:13,  bc:'8901491500055', code:'', emoji:'🥤', img:POSMART_IMGS.coke,  stock:{0:24,1:18,2:6},  minStock:{0:10,1:10,2:8} },
  { id:15, name:'น้ำดื่ม 1.5L',     cat:'pack',  sub:'เครื่องดื่ม',type:'unit',  price:12,  cost:7,   bc:'8850006100024', code:'', emoji:'💧', img:POSMART_IMGS.water, stock:{0:48,1:30,2:0},  minStock:{0:20,1:15,2:10}},
  { id:16, name:'มาม่าต้มยำ',        cat:'pack',  sub:'บะหมี่/ข้าว',type:'unit', price:7,   cost:4,   bc:'8850006532016', code:'', emoji:'🍜', img:POSMART_IMGS.noodle,stock:{0:60,1:45,2:22}, minStock:{0:20,1:20,2:15}},
  { id:17, name:'ยาสีฟันคอลเกต',    cat:'pack',  sub:'ของใช้ส่วนตัว',type:'unit',price:55, cost:38,  bc:'8850005010012', code:'', emoji:'🪥', img:POSMART_IMGS.toothpaste,stock:{0:8,1:15,2:5},minStock:{0:5,1:5,2:3}  },
  // ─── ค้าส่ง ───
  { id:18, name:'ข้าวหอมมะลิ 5kg',  cat:'bulk',  sub:'ข้าวสาร',   type:'unit',  price:150, cost:110, bc:'8850712000019', code:'', emoji:'🌾', img:POSMART_IMGS.rice, stock:{0:20,1:8,2:2},   minStock:{0:5,1:5,2:3}  },
  { id:19, name:'ข้าวหอมมะลิ 10kg', cat:'bulk',  sub:'ข้าวสาร',   type:'unit',  price:290, cost:215, bc:'8850712000020', code:'', emoji:'🌾', img:POSMART_IMGS.rice, stock:{0:8,1:4,2:1},    minStock:{0:3,1:3,2:2}  },
  { id:20, name:'น้ำมันพืช 5L',     cat:'bulk',  sub:'น้ำมัน',    type:'unit',  price:280, cost:220, bc:'8850006700001', code:'', emoji:'🫙', img:POSMART_IMGS.oil,  stock:{0:10,1:6,2:3},   minStock:{0:3,1:3,2:2}  },
  // ─── ของใช้ ───
  { id:21, name:'สบู่ก้อนลักซ์',    cat:'daily', sub:'ของใช้ส่วนตัว',type:'unit',price:35, cost:22,  bc:'8850006200053', code:'', emoji:'🧼', img:null, stock:{0:15,1:12,2:8},  minStock:{0:5,1:5,2:3}  },
];

/* ═══════════════════════════════════════════
   SETTINGS
═══════════════════════════════════════════ */
const POSMART_CONFIG = {
  shopName:    'POSMART',
  vatRate:     0.07,          // 7%
  shelfLife:   3,             // วันหมดอายุ (วัน)
  currency:    '฿',
  locale:      'th-TH',
  version:     '1.0.0',
};

/* ═══════════════════════════════════════════
   UTILITY FUNCTIONS
═══════════════════════════════════════════ */

/** สร้าง EAN-13 น้ำหนัก */
function genWeightBarcode(productCode, pricePerKg, weightKg) {
  const wg  = Math.round(weightKg * 1000);
  const pr  = Math.round(pricePerKg * 100);
  const pc  = String(productCode).padStart(2, '0').slice(-2);
  const base = '2' + pc + String(pr).padStart(5,'0').slice(-5) + String(wg).padStart(5,'0').slice(-5);
  let odd = 0, even = 0;
  for (let i = 0; i < base.length; i++) {
    if ((i + 1) % 2 === 0) even += parseInt(base[i]);
    else odd += parseInt(base[i]);
  }
  return base + (10 - ((odd + even * 3) % 10)) % 10;
}

/** ถอดรหัส EAN-13 น้ำหนัก */
function decodeWeightBarcode(bc) {
  if (!bc || bc.length !== 13 || bc[0] !== '2') return null;
  const code    = bc.slice(1, 3);
  const price   = parseInt(bc.slice(3, 8)) / 100;
  const weightG = parseInt(bc.slice(8, 13));
  const weight  = weightG / 1000;
  if (isNaN(weight) || weight <= 0) return null;
  return { code, price, weight, total: parseFloat((weight * price).toFixed(2)) };
}

/** Parse น้ำหนักจาก Serial output */
function parseScaleOutput(str) {
  if (!str) return null;
  const s = str.trim();
  if (/OL|OVER/i.test(s)) return { overload: true, stable: false, weight: 0 };
  const stable = !/^US/.test(s);
  const m = s.match(/([+-]?\s*\d+\.?\d*)/);
  if (!m) return null;
  const w = parseFloat(m[1].replace(/\s/g, ''));
  const isGrams = /\bg\b/i.test(s) && !/kg/i.test(s);
  return { weight: isGrams ? w / 1000 : w, stable, overload: false };
}

/** Format ราคา */
function formatPrice(amount) {
  return POSMART_CONFIG.currency + amount.toLocaleString('th-TH', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// Export (for module systems)
if (typeof module !== 'undefined') {
  module.exports = {
    POSMART_BRANCHES, POSMART_USERS, POSMART_CATS, POSMART_PRODUCTS,
    POSMART_IMGS, POSMART_CONFIG,
    genWeightBarcode, decodeWeightBarcode, parseScaleOutput, formatPrice,
  };
}
