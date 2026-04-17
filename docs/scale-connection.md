# คู่มือเชื่อมต่อเครื่องชั่งน้ำหนัก

## สรุปด่วน

| อุปกรณ์ | วิธีเชื่อม | สิ่งที่ต้องซื้อเพิ่ม | ค่าใช้จ่าย |
|---------|-----------|---------------------|-----------|
| PC / Notebook | Web Serial API | สาย USB-to-RS232 | ~200 บาท |
| Android Tablet | Web Serial (Chrome) | สาย USB OTG + RS232 | ~250 บาท |
| iPad / iPhone | WiFi Bridge | USR-WIFI232-T | ~800-1,200 บาท |

---

## วิธีที่ 1: PC / Windows (Web Serial API)

### สิ่งที่ต้องใช้
- สาย USB-to-RS232 (DB9) ยี่ห้อ CH340 / CP2102 / FTDI (~200 บาท)
- Google Chrome หรือ Edge 89+

### ขั้นตอน
1. เสียบปลาย DB9 เข้าพอร์ต RS-232 ที่เครื่องชั่ง
2. เสียบ USB เข้า PC → Windows ติดตั้ง Driver อัตโนมัติ
3. เปิด `weigh-station.html` ใน Chrome
4. กด **"เชื่อมต่อ"** → เลือก COM Port (ปกติชื่อ CH340 หรือ CP2102)
5. ตั้ง Baud Rate (ค่าเริ่มต้น 9600) → กด OK

### ค่าตั้งต้น (ทำงานกับเครื่องชั่งส่วนใหญ่)
```
Baud Rate : 9600
Data Bits : 8
Stop Bits : 1
Parity    : None
```

### ถ้าไม่ได้ค่า ลองเปลี่ยน
- Baud: 4800, 2400
- Data: 7 bits (บางรุ่น)
- Parity: Even

---

## วิธีที่ 2: iPad / iPhone (WiFi Bridge)

### สิ่งที่ต้องใช้
- อุปกรณ์ RS232→WiFi เช่น **USR-WIFI232-T** (~800-1,200 บาท)
- WiFi Router ที่ทั้ง iPad และ Bridge เชื่อมอยู่

### ขั้นตอน
1. ต่อสาย RS-232 จากเครื่องชั่งเข้า WiFi Bridge
2. เปิด Web Config ของ Bridge (ปกติ http://192.168.4.1)
   - ตั้ง Baud Rate ให้ตรงกับเครื่องชั่ง
   - เปิด TCP Server / WebSocket Mode
   - ตั้ง Port: 8880
3. เชื่อม Bridge เข้า WiFi Router
4. เปิด `weigh-station.html` ใน iPad → แท็บ WiFi Bridge
5. ใส่ IP ของ Bridge → กด **"เชื่อมต่อ"**

### หา IP ของ Bridge
- ดูจากหน้า Admin ของ Router (192.168.1.1 หรือ 192.168.0.1)
- หรือใช้ app Network Scanner บน iPhone

---

## รูปแบบข้อมูลที่รับได้

ระบบรองรับหลาย format อัตโนมัติ:

```
# Ohaus / Sartorius standard
ST,GS,  +5.320 kg\r\n

# Unstable
US,GS,  +5.320 kg\r\n

# Simple numeric
    5.320\r\n

# With unit
5320 g\r\n

# Overload
OL\r\n
```

---

## คำสั่งที่ส่งไปยังเครื่องชั่ง

| คำสั่ง | ความหมาย |
|--------|---------|
| `T\r\n` | TARE — ตั้งศูนย์ |
| `P\r\n` | Print / Request weight |
| `Z\r\n` | Zero |
| `S\r\n` | Stop streaming |
| `R\r\n` | Request (บางรุ่น) |

---

## แก้ปัญหาที่พบบ่อย

### ไม่เห็น COM Port
- ตรวจสอบ Device Manager → Ports
- ลองถอด-เสียบสายใหม่
- ติดตั้ง Driver ด้วยตัวเอง (CH340: ch341ser.exe)

### ค่าน้ำหนักไม่ขึ้น
1. ลอง Baud Rate อื่น (4800, 2400)
2. เช็ค Data Bits (บางรุ่นใช้ 7 bits)
3. ดู Serial Log ใน scale-connector.html

### WiFi Bridge เชื่อมไม่ได้
1. ตรวจว่า iPad และ Bridge อยู่ WiFi เดียวกัน
2. ตรวจ IP ถูกต้อง (ping ใน terminal)
3. ตรวจ Port ว่า Bridge เปิด TCP/WebSocket

### ค่าน้ำหนักติดลบ
- เป็นปกติ เมื่อ Tare แล้วยกของออก
- กด TARE เพื่อรีเซ็ต
