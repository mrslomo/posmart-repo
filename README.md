# POSMART — ระบบ POS ครบวงจรสำหรับร้านค้าไทย

> ระบบขายหน้าร้าน + ชั่งน้ำหนัก + จัดการสต็อก + หลังบ้าน  
> แบบเดียวกับ Makro / BigC / Tops — Pure HTML ไม่ต้องติดตั้ง

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![No Dependencies](https://img.shields.io/badge/dependencies-none-green.svg)]()
[![Chrome](https://img.shields.io/badge/browser-Chrome-orange.svg)]()

---

## 📋 ภาพรวมระบบ

```
[สถานีชั่ง] → [สติ๊กเกอร์ EAN-13] → [แคชเชียร์ POS] → [เก๊ะเปิด] → [ใบเสร็จ]
                                              ↕
                                      [Admin Dashboard]
                                      [Stock Manager]
```

---

## 🗂 ไฟล์ทั้งหมด

| ไฟล์ | หน้าที่ | ใครใช้ |
|------|---------|--------|
| `apps/pos-cashier.html` | หน้าขาย + Login + กะ + คิดเงิน + เก๊ะ | แคชเชียร์ |
| `apps/weigh-station.html` | ชั่งน้ำหนัก + พิมพ์สติ๊กเกอร์ | พนักงานแผนกสด |
| `apps/admin-dashboard.html` | หลังบ้าน + รายงาน + บาร์โค้ด | เจ้าของ/ผู้จัดการ |
| `apps/stock-manager.html` | จัดการสต็อกแยกสาขา | ผู้จัดการ |
| `apps/scale-connector.html` | ทดสอบ/ตั้งค่าเครื่องชั่ง | ช่างติดตั้ง |

---

## ⚡ Quick Start

```bash
# 1. Clone
git clone https://github.com/YOUR_USERNAME/posmart.git
cd posmart

# 2. เปิดด้วย Chrome (ไม่ต้อง install อะไร)
open index.html

# หรือใช้ live server
npx serve .
# → http://localhost:3000
```

**PIN ทดสอบ:**
- สมศักดิ์ (ผู้จัดการ): `1234`
- มาลี (แคชเชียร์): `1111`  
- อนุชา (แคชเชียร์): `2222`
- วิภา (แคชเชียร์): `3333`

---

## 🖥 ความต้องการของระบบ

| | ต้องการ | ไม่รองรับ |
|--|---------|----------|
| เบราว์เซอร์ | **Google Chrome / Edge 89+** | Safari, Firefox |
| OS | Windows, macOS, Linux, Android | iOS (บางฟีเจอร์) |
| Internet | ไม่ต้อง (offline ได้) | — |
| Server | ไม่ต้อง | — |
| Node.js | ไม่ต้อง | — |

> ⚠️ **iPad/iPhone**: Web Serial ไม่รองรับ ต้องใช้ WiFi Bridge แทน (ดู [docs/scale-connection.md](docs/scale-connection.md))

---

## ⚖ เชื่อมต่อเครื่องชั่ง

### PC / Windows (ง่ายสุด)
```
เครื่องชั่ง (RS-232) → สาย USB-to-DB9 (~200 บาท) → USB คอมพิวเตอร์ → Chrome
```
1. เสียบสาย
2. เปิด `weigh-station.html` ใน Chrome
3. กด **"เชื่อมต่อ"** → เลือก COM Port → เสร็จ

### iPad / Tablet
```
เครื่องชั่ง (RS-232) → WiFi Bridge (USR-WIFI232-T ~800 บาท) → WiFi Router → iPad
```
1. ตั้งค่า WiFi Bridge ให้ Baud Rate ตรงกับเครื่องชั่ง (ปกติ 9600)
2. เปิด `weigh-station.html` → แท็บ WiFi Bridge
3. ใส่ IP ของ Bridge → กดเชื่อมต่อ

### รองรับเครื่องชั่งยี่ห้อใดบ้าง?
ทุกยี่ห้อที่มีพอร์ต RS-232 และส่งข้อมูลเป็น ASCII:
- TCS600 / TCS-JE Series ✅
- OHAUS Defender / Ranger ✅
- Sartorius Entris / Secura ✅
- A&D FX / FZ Series ✅
- Kern PCB / PLS Series ✅
- ยี่ห้ออื่นๆ ที่ส่ง ASCII 9600-8-N-1 ✅

---

## 🏷 EAN-13 น้ำหนัก (Weight Barcode)

รูปแบบเหมือนมาตรฐานสากล:

```
2 XX PPPPP WWWWW C
│ │  │     │     └─ Check digit
│ │  │     └─────── น้ำหนัก × 1000 (5 หลัก)
│ │  └───────────── ราคา/กก. × 100 (5 หลัก)  
│ └──────────────── รหัสสินค้า (2 หลัก)
└────────────────── Prefix น้ำหนัก (2 = GS1 weight item)

ตัวอย่าง: หมูสามชั้น 1.234 kg @ ฿180/kg
→ 2 01 18000 01234 C
→ 2011800001234[check]
```

---

## 🛒 ระบบ POS (pos-cashier.html)

### ฟีเจอร์หลัก
- **Login ด้วย PIN** — แยก User ผู้จัดการ / แคชเชียร์
- **ระบบกะ** — เปิด/ปิดกะ, นับเงินยกยอด, รายงานกะ
- **สแกนบาร์โค้ดน้ำหนัก** — ถอดรหัส EAN-13 อัตโนมัติ
- **คิดเงิน** — เงินสด / QR / บัตรเครดิต / แบ่งจ่าย
- **เงินทอน** — Numpad + ปุ่มลัด + คำนวณทันที
- **เก๊ะไฟฟ้า** — ส่งสัญญาณ RS-232 หรือ Animation
- **Responsive** — PC, iPad, Android Tablet

---

## ⚖ สถานีชั่ง (weigh-station.html)

### workflow
1. เลือกสินค้าจากรายการ (หมู ไก่ ผัก ผลไม้)
2. วางบนตาชั่ง → รับน้ำหนักอัตโนมัติ
3. จอเปลี่ยนเป็นสีเขียวเมื่อ Stable
4. กด **พิมพ์สติ๊กเกอร์** → window.print()
5. ติดสติ๊กเกอร์บนถุง → แคชเชียร์สแกนได้เลย

---

## 🔧 Admin Dashboard (admin-dashboard.html)

- **Dashboard** — ยอดขาย, สต็อกวิกฤต, กราฟรายวัน
- **สินค้า** — CRUD + อัปโหลดรูป + Grid/Table view
- **สาขา** — เพิ่ม/แก้ไขสาขา, ดูสต็อกแยกสาขา
- **โอนสต็อก** — ระหว่างสาขา + ประวัติการโอน
- **บาร์โค้ด** — พิมพ์บาร์โค้ดสินค้า + Weight label
- **รายงาน** — ยอดขายวัน/สัปดาห์/เดือน
- **Export CSV** — สต็อก, ยอดขาย, บาร์โค้ด (UTF-8 BOM สำหรับ Excel ภาษาไทย)

---

## 🚀 พัฒนาต่อ (Roadmap Ideas)

- [ ] Backend API (Node.js / Python / Go)
- [ ] Database (SQLite / PostgreSQL / MySQL)
- [ ] Real-time sync ระหว่างสาขา (WebSocket)
- [ ] ระบบสมาชิก / แต้ม
- [ ] รองรับภาษีหลายประเภท
- [ ] Thermal printer (ESC/POS)
- [ ] KDS (Kitchen Display System)
- [ ] รายงาน Excel / PDF
- [ ] PWA (ใช้ offline ได้สมบูรณ์)
- [ ] Multi-currency

---

## 🤝 Contributing

Pull Requests ยินดีต้อนรับทุก PR ครับ

```bash
# Fork → Clone → สร้าง branch
git checkout -b feature/your-feature

# แก้ไขโค้ด → Commit
git commit -m "feat: add your feature"

# Push → Pull Request
git push origin feature/your-feature
```

---

## 📄 License

MIT License — ใช้งานเสรี ทั้งส่วนตัวและเชิงพาณิชย์

---

*สร้างด้วย ❤️ สำหรับร้านค้าไทย*
