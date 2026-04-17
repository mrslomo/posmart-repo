# Changelog

All notable changes to POSMART will be documented in this file.

## [1.0.0] — 2025-04

### Added
- `pos-cashier.html` — POS หน้าขาย responsive (PC + iPad + Phone)
  - Login ด้วย PIN แยก User ผู้จัดการ/แคชเชียร์
  - ระบบกะทำงาน (เปิด/ปิด/รายงาน)
  - สแกน EAN-13 Weight barcode อัตโนมัติ
  - ชำระ เงินสด/QR/บัตร/แบ่งจ่าย
  - Numpad คิดเงินทอน + ปุ่มลัด
  - Animation เก๊ะเปิด (Cash Drawer)
  - พิมพ์ใบเสร็จ
- `weigh-station.html` — สถานีชั่งน้ำหนักแบบ Makro
  - Web Serial API (PC/Chrome)
  - WiFi Bridge / WebSocket (iPad)
  - EAN-13 Weight barcode generation
  - พิมพ์สติ๊กเกอร์ + วันหมดอายุ
  - Simulate mode สำหรับทดสอบ
- `admin-dashboard.html` — หลังบ้านครบชุด
  - Dashboard + กราฟยอดขาย
  - จัดการสินค้า (CRUD + รูปภาพ)
  - จัดการสาขา (Multi-branch)
  - โอนสต็อกระหว่างสาขา
  - รายงานวัน/สัปดาห์/เดือน
  - Export CSV (UTF-8 BOM)
  - ออกบาร์โค้ด + Weight label
- `stock-manager.html` — จัดการสต็อก
  - Grid/Table view
  - อัปโหลดรูปสินค้า
  - แจ้งเตือนสต็อกต่ำ/หมด
  - โอนสต็อกระหว่างสาขา
- `scale-connector.html` — เครื่องมือทดสอบเครื่องชั่ง
  - Web Serial settings (Baud/Parity/Stop bits)
  - WebSocket WiFi Bridge
  - Log viewer
  - Simulate mode
- `index.html` — Landing page / App launcher
- `README.md`, `CHANGELOG.md`, docs
