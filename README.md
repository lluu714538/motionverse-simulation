# Motionverse Simulation

สื่อจำลองสถานการณ์เรื่อง **ปริมาณที่เกี่ยวข้องกับการเคลื่อนที่** สำหรับรายวิชา วิทยาศาสตร์กายภาพ (ฟิสิกส์) ว32101 ระดับชั้นมัธยมศึกษาปีที่ 5

## 1. Project Overview

Motionverse Simulation เป็นเว็บแอปแบบ static สำหรับ GitHub Pages ใช้ HTML, CSS, JavaScript และ Canvas เปิดใช้งานได้บนคอมพิวเตอร์และมือถือโดยไม่ต้องติดตั้งโปรแกรมเพิ่ม

แนวทางออกแบบคือห้องทดลองฟิสิกส์แนว Sci-Fi ที่เน้นการทดลองจริงมากกว่าการท่องจำหรือการตอบคำถามเพียงอย่างเดียว

## 2. Lesson Plan Alignment

- หน่วยการเรียนรู้: แรงและการเคลื่อนที่
- แผนการจัดการเรียนรู้ที่ 3: ปริมาณที่เกี่ยวข้องกับการเคลื่อนที่ (2)
- เวลา: 1 ชั่วโมง หรือ 50-60 นาที
- มาตรฐาน/ตัวชี้วัด: ว 2.2 ม.5/1 วิเคราะห์ และแปลความหมายข้อมูลความเร็วกับเวลาของการเคลื่อนที่ของวัตถุเพื่ออธิบายความเร่งของวัตถุ
- กระบวนการเรียนรู้: Engagement → Exploration → Explanation → Expansion → Evaluation
- ภายในกิจกรรมใช้ PSIR: Predict → Simulation → Interpret → Reflect

## 3. K/P/A Objectives

- K: นักเรียนอธิบายความหมายของระยะทาง การกระจัด อัตราเร็ว ความเร็ว ความเร่ง หน่วย และลดมโนทัศน์คลาดเคลื่อนได้
- P: นักเรียนเลือกปริมาณฟิสิกส์ที่เหมาะสม วิเคราะห์ข้อมูลจาก Simulation และอธิบายเหตุผลโดยใช้หลักฐานได้
- A: นักเรียนแสดงวินัย ความรับผิดชอบ การร่วมมือ และการแสดงความคิดเห็นอย่างมีเหตุผล

## 4. Motion Misconceptions Addressed

- ระยะทางและการกระจัดเหมือนกันเสมอ
- อัตราเร็วและความเร็วเหมือนกัน
- ปริมาณสเกลาร์และเวกเตอร์เป็นเพียงตัวเลขเหมือนกัน
- ความเร่งหมายถึงการเคลื่อนที่เร็วขึ้นเท่านั้น
- วัตถุที่มีความเร็วคงที่ต้องมีความเร่งเสมอ

## 5. Simulation Activities

1. Activity 1: Distance vs Displacement  
   นักเรียนสร้างเส้นทางบนแผนที่ สังเกตระยะทางรวม การกระจัด ลูกศรจากจุดเริ่มถึงจุดสุดท้าย และกราฟ distance-time

2. Activity 2: Speed vs Velocity  
   นักเรียนปรับระยะทาง เวลา ทิศทาง และกรณีไป-กลับจุดเดิม เพื่อเปรียบเทียบ speed = distance / time และ velocity = displacement / time

3. Activity 3: Velocity-Time and Basic Acceleration  
   นักเรียนปรับ v₀, v และ Δt วิเคราะห์กราฟ v-t และความชันของกราฟเพื่ออธิบาย a = Δv / Δt

## 6. How to Use in a 1-Hour Class

1. ครูเปิดหน้า Start และให้นักเรียนกรอกชื่อ ชั้น เลขที่ และกลุ่ม
2. นักเรียนทำ Pretest 6 ข้อเพื่อวินิจฉัยมโนทัศน์
3. นักเรียนทำ Activity 1-3 ตามลำดับ โดยต้อง Predict, ทดลอง, Interpret และ Reflect
4. นักเรียนทำ Posttest
5. นักเรียนกรอก Exit Ticket
6. ครูเปิด Teacher Evidence เพื่อดูสรุปผลและส่งออกหลักฐาน

## 7. Teacher Evidence for PA/คศ.2

ระบบสร้างหลักฐานการเรียนรู้ ได้แก่

- ข้อมูลผู้เรียน
- คะแนน Pretest/Posttest และพัฒนาการ
- มโนทัศน์ที่คลาดเคลื่อนก่อนและหลังเรียน
- กิจกรรม Simulation ที่ทำสำเร็จ
- ค่าตัวแปรล่าสุดจาก Simulation แต่ละกิจกรรม เช่น distanceTotal, displacement, speed, velocity, v₀, Δt, acceleration และ slope ของกราฟ v-t
- คำตอบ Prediction, Interpretation, Reflection
- Exit Ticket
- พื้นที่บันทึก A assessment ของครู ได้แก่ discipline, responsibility, collaboration, reasoning และ teacherNotes
- Export เป็น JSON, CSV และรายงานที่พิมพ์ได้

## 8. GitHub Pages Deployment

โปรเจกต์นี้ไม่ต้อง build และใช้ relative paths ทั้งหมด

1. อัปโหลดไฟล์ทั้งหมดไปยัง repository `motionverse-simulation`
2. เปิด GitHub Pages จาก branch หลัก
3. เข้าใช้งานที่ `https://lluu714538.github.io/motionverse-simulation/`

ไฟล์หลัก:

- `index.html`
- `styles.css`
- `app.js`
- `manifest.webmanifest`
- `service-worker.js`

## 9. Mobile Testing Checklist

- หน้า Start แสดงผลได้เต็มจอ
- เมนูเลื่อนได้บนมือถือ
- Slider แตะและลากได้ง่าย
- Canvas ของกิจกรรม 1-3 ปรับขนาดตามหน้าจอ
- กราฟอ่านค่าได้ ไม่ล้นจอ
- Equation card ไม่ล้นออกนอกหน้าจอ
- ปุ่ม Submit/Save และ Export แตะได้
- ไม่มี horizontal scrolling นอกจากใน equation card

## 10. Known Limitations / Next Steps

- ระบบเก็บข้อมูลด้วย `localStorage` ในเครื่องของผู้ใช้ ไม่มี backend หรือฐานข้อมูลกลาง
- เสียงประกอบใช้ Web Audio แบบเบา ๆ และต้องกดเปิดเองตามนโยบาย browser
- หากมีการอัปเดตไฟล์บน GitHub Pages อาจต้อง refresh หนึ่งครั้งเพื่อให้ service worker ดึงไฟล์ล่าสุด
