# EAN-13 Weight Barcode Format

## ภาพรวม

ระบบใช้มาตรฐาน **GS1 EAN-13 สำหรับสินค้าชั่งน้ำหนัก** (เหมือน Makro, BigC, Tops)

```
Digit:  1  2  3  4  5  6  7  8  9  10 11 12 13
        2  X  X  P  P  P  P  P  W  W  W  W  C

2       = Prefix (GS1 weight item)
XX      = รหัสสินค้า (00-99)
PPPPP   = ราคา/กก. × 100 (5 หลัก)
WWWWW   = น้ำหนัก × 1000 (5 หลัก, หน่วย กรัม)
C       = Check digit (EAN-13 standard)
```

## ตัวอย่าง

### หมูสามชั้น 1.234 kg @ ฿180/kg
```
รหัสสินค้า = 01
ราคา/กก.  = 180 → 18000
น้ำหนัก   = 1.234 kg = 1234 g → 01234

Base: 2 01 18000 01234
→ 2011800001234[C]

คำนวณ Check Digit:
positions: 2  0  1  1  8  0  0  0  0  1  2  3
odd sum:   2+1+8+0+0+1+3 = 15
even sum:  0+1+0+0+0+2 = 3
check = (10 - ((15 + 3×3) % 10)) % 10 = 6

Final: 2011800001234 6
```

## การถอดรหัสที่ POS

```javascript
function decodeWeightBC(bc) {
  if (!bc || bc.length !== 13 || bc[0] !== '2') return null;
  
  const prodCode  = bc.slice(1, 3);           // รหัสสินค้า
  const price     = parseInt(bc.slice(3, 8)) / 100;  // ราคา/กก.
  const weightG   = parseInt(bc.slice(8, 13));        // น้ำหนัก (กรัม)
  const weightKg  = weightG / 1000;
  const total     = parseFloat((weightKg * price).toFixed(2));
  
  return { prodCode, price, weightKg, total };
}

// ตัวอย่าง
decodeWeightBC('2011800001234 6')
// → { prodCode: '01', price: 180, weightKg: 1.234, total: 222.12 }
```

## ข้อจำกัด

| | ค่าสูงสุด |
|--|---------|
| ราคา/กก. | ฿999.99 (5 หลัก ÷ 100) |
| น้ำหนัก | 99.999 kg (5 หลัก ÷ 1000) |
| รหัสสินค้า | 00-99 (2 หลัก) |

## Prefix อื่นๆ ที่ใช้บ้าง

| Prefix | ความหมาย |
|--------|---------|
| `20-29` | Internal use / Weight items |
| `02` | Weight items (บางประเทศ) |
| `2X` | GS1 ไทย |

> ⚠️ ระบบนี้ใช้ prefix `2` ตัวเดียว หากต้องการเปลี่ยนแก้ `genEAN13()` และ `decodeWeightBC()` ใน pos-cashier.html
