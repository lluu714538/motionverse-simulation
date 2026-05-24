# MOTIONVERSE: The Kingdom of Motion

เว็บแอปจำลองสถานการณ์การเรียนรู้ฟิสิกส์สำหรับนักเรียนชั้นมัธยมศึกษาปีที่ 5/Grade 11 เรื่องปริมาณที่เกี่ยวข้องกับการเคลื่อนที่

## วิธีใช้งาน

เปิดไฟล์ `index.html` ด้วยเว็บเบราว์เซอร์ได้โดยตรง หรือเสิร์ฟโฟลเดอร์นี้ด้วย static server แล้วเปิดหน้า `index.html`

ตัวอย่าง:

```powershell
python -m http.server 4173 --bind 127.0.0.1
```

แล้วเปิด `http://127.0.0.1:4173/index.html`

## สิ่งที่แอปมี

- Start screen พร้อมข้อมูลผู้เรียนและบทบาทกลุ่ม
- Character Bible โดยใช้ภาพตัวละคร canonical จากไฟล์ต้นฉบับ
- Pretest 6 ข้อพร้อม Misconception Tag
- Mission 1: Distance vs Displacement
- Mission 2: Speed vs Velocity
- Mission 3: Scalar vs Vector
- Mission 4: Acceleration
- Mission 5: Motion Master Challenge
- Posttest 6 ข้อ
- Student Learning Report
- Teacher View สำหรับหลักฐาน PA/คศ.2
- Export JSON และ CSV
- Offline-capable ผ่าน `service-worker.js` เมื่อเปิดผ่าน HTTP/HTTPS

## หลักฐานสำหรับ PA/คศ.2

ควรใช้ร่วมกับ:

- แผนการจัดการเรียนรู้
- แบบทดสอบก่อนเรียน-หลังเรียน
- ใบงาน/บันทึกภารกิจกลุ่ม
- แบบสังเกตพฤติกรรม
- Exit Ticket
- ภาพหน้าจอหรือคลิปการจัดกิจกรรม
- รายงานผลก่อน-หลังเรียนจาก Teacher View
