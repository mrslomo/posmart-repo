# API Reference — สำหรับพัฒนาต่อ

ปัจจุบันระบบเป็น Client-side only เมื่อต้องการ Backend ให้เพิ่ม API endpoints ตามนี้

## Data Models

### Product
```typescript
interface Product {
  id: number
  name: string
  category: string
  subcategory: string
  type: 'unit' | 'weight'
  price: number          // ราคาขาย (ต่อชิ้น หรือ ต่อกก.)
  cost: number           // ราคาทุน
  barcode: string        // EAN-13 หรือ Code128
  code: string           // รหัสสินค้า 2 หลัก (สำหรับ weight barcode)
  emoji: string
  imageUrl?: string
  stock: Record<branchId, number | null>   // null = weight item (ไม่นับสต็อก)
  minStock: Record<branchId, number | null>
  createdAt: string
  updatedAt: string
}
```

### Branch
```typescript
interface Branch {
  id: number
  name: string
  address: string
  color: string
  isActive: boolean
}
```

### User
```typescript
interface User {
  id: number
  name: string
  shortName: string      // 2 ตัวอักษรสำหรับ Avatar
  role: 'manager' | 'cashier'
  pin: string            // ควร hash ด้วย bcrypt
  color: string
  branchIds: number[]
  isActive: boolean
}
```

### Shift
```typescript
interface Shift {
  id: string             // SH + timestamp
  userId: number
  branchId: number
  startTime: string
  endTime?: string
  openCash: number       // เงินยกยอด
  closeCash?: number     // เงินนับจริง
  sales: Sale[]
  totalSales: number
  txnCount: number
}
```

### Sale
```typescript
interface Sale {
  id: string             // RCP + timestamp
  shiftId: string
  branchId: number
  cashierId: number
  items: SaleItem[]
  subtotal: number
  discount: number
  discountType: 'amount' | 'percent'
  vat: number
  total: number
  paymentMethod: 'cash' | 'qr' | 'card' | 'split'
  receivedAmount: number
  change: number
  createdAt: string
}

interface SaleItem {
  productId: number
  productName: string
  price: number
  qty: number
  weight?: number        // สำหรับสินค้าชั่งน้ำหนัก
  barcode?: string       // บาร์โค้ดที่สแกน
  total: number
}
```

---

## REST API Endpoints

### Products
```
GET    /api/products              ดูสินค้าทั้งหมด
GET    /api/products/:id          ดูสินค้าเดียว
POST   /api/products              เพิ่มสินค้า
PUT    /api/products/:id          แก้ไขสินค้า
DELETE /api/products/:id          ลบสินค้า
GET    /api/products/barcode/:bc  ค้นหาจากบาร์โค้ด
POST   /api/products/:id/image    อัปโหลดรูป
```

### Inventory
```
GET    /api/stock                        ดูสต็อกทั้งหมด
GET    /api/stock/branch/:branchId       สต็อกตามสาขา
PUT    /api/stock/:productId             อัปเดตสต็อก
POST   /api/stock/transfer               โอนสต็อกระหว่างสาขา
GET    /api/stock/alerts                 รายการสต็อกต่ำ/หมด
```

### Sales
```
GET    /api/sales                 รายการขายทั้งหมด
POST   /api/sales                 บันทึกการขาย
GET    /api/sales/report          รายงานยอดขาย
GET    /api/sales/shift/:shiftId  ยอดขายในกะ
```

### Shifts
```
GET    /api/shifts                ดูกะทั้งหมด
POST   /api/shifts/open           เปิดกะ
PUT    /api/shifts/:id/close      ปิดกะ
GET    /api/shifts/current        กะปัจจุบัน
```

### Branches
```
GET    /api/branches              ดูสาขาทั้งหมด
POST   /api/branches              เพิ่มสาขา
PUT    /api/branches/:id          แก้ไขสาขา
DELETE /api/branches/:id          ลบสาขา
```

---

## WebSocket Events (Scale)

```javascript
// Client → Server
{ type: 'TARE' }
{ type: 'REQUEST_WEIGHT' }
{ type: 'ZERO' }

// Server → Client (จากเครื่องชั่ง)
{ type: 'WEIGHT', weight: 1.234, stable: true, unit: 'kg', raw: 'ST,GS, +1.234 kg' }
{ type: 'UNSTABLE', weight: 1.210, stable: false, raw: 'US,GS, +1.210 kg' }
{ type: 'OVERLOAD', raw: 'OL' }
{ type: 'ZERO', raw: 'ST,GS, +0.000 kg' }
{ type: 'ERROR', message: 'Serial port disconnected' }
```

---

## การอัปเกรดจาก Client-side เป็น Full-stack

### 1. แทนที่ const PRODS ด้วย API call
```javascript
// เดิม (client-side)
const PRODS = [...];

// ใหม่ (API)
async function loadProducts() {
  const res = await fetch('/api/products');
  return res.json();
}
```

### 2. บันทึก Sale ผ่าน API
```javascript
// ใน confirmPay()
async function confirmPay() {
  // ... existing code ...
  
  // เพิ่ม API call
  await fetch('/api/sales', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(saleData)
  });
}
```

### 3. Real-time stock sync (WebSocket)
```javascript
const syncWs = new WebSocket('/ws/sync');

syncWs.onmessage = (e) => {
  const { type, data } = JSON.parse(e.data);
  if (type === 'STOCK_UPDATE') refreshProducts();
  if (type === 'PRICE_UPDATE') refreshPrices();
};
```
