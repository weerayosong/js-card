# JS Knowledge Cards (Mini App)

[Live Preview](https://js-card-psi.vercel.app/)

มินิแอปพลิเคชันสำหรับทบทวนความรู้ JavaScript พื้นฐานไปจนถึงระดับสูง ออกแบบมาเพื่อการใช้งานบนโทรศัพท์มือถือและแท็บเล็ตเป็นหลัก (Mobile-First) มาพร้อมกับ UI ธีมสีของ JavaScript (Black/Yellow Theme) และมอบประสบการณ์การใช้งาน (UX) ที่ลื่นไหลผ่านการปัดหน้าจอ (Swipe) ผสมผสานกับการใช้เสียงคลื่นความถี่บำบัดเพื่อเพิ่มสมาธิในการเรียนรู้  
..ที่จริงแล้ว เอาไว้ไถเล่นตอนไม่มีคอมให้โค้ด 🥲

![mini10-ss](https://github.com/weerayosong/weerayosong.github.io/blob/main/images/mini10.png?raw=true)

## ✨ Features (v1.2)

ปัจจุบันมีฐานข้อมูลความรู้ทั้งหมด **240 การ์ด** ครอบคลุมตั้งแต่ระดับ Beginner, Intermediate ไปจนถึง Advance

- 🃏 **3D Card Flip:** แตะที่การ์ดเพื่อพลิกดูคำเฉลยและตัวอย่างโค้ดด้านหลัง พร้อมแอนิเมชัน 3D ที่นุ่มนวล
- 👆 **Swipe-style Navigation:** ปัดการ์ดไปทางซ้ายหรือขวาเพื่อเปลี่ยนข้อถัดไป/ก่อนหน้า พร้อมฟิสิกส์การเอียงการ์ดตามระยะการลาก
- 🎵 **Healing Sound (Web Audio API):** ระบบสังเคราะห์เสียงขันทิเบตแบบ Real-time โดยใช้คลื่นความถี่บำบัด (528Hz สำหรับพลิกการ์ด, 432Hz/396Hz สำหรับปัดซ้ายขวา)
- ✨ **Particle Animations:** เอฟเฟกต์เมื่อผู้ใช้มีปฏิสัมพันธ์กับหน้าจอ (Interaction)
- 🔀 **Study Modes:** รองรับการทบทวนทั้งแบบ "เรียงตามลำดับ" (Sequential) และแบบ "สุ่ม" (Shuffle)
- 🏷️ **Smart Level & Category Filters:** แถบเลือกระดับความยาก (Beginner / Intermediate / Advance) ที่ทำงานเชื่อมโยงกับ Dropdown หมวดหมู่โดยอัตโนมัติ ช่วยให้จัดระเบียบเนื้อหาได้ง่ายขึ้น
- 📋 **One-tap Copy Code:** ปุ่มคัดลอกโค้ดตัวอย่างที่ด้านหลังการ์ดเพื่อนำไปทดลองรันได้ทันทีโดยไม่ต้องคลุมดำข้อความ

## 🛠️ Tech Stack

- **HTML5** (Structure)
- **Vanilla JavaScript** (Logic, DOM Manipulation, Web Audio API, Animations)
- **Tailwind CSS v4** via CDN (Styling, Responsive Design)

## 📁 File Structure

โปรเจกต์นี้ถูกออกแบบมาให้เบาและแก้ไขง่าย โดยแบ่งการทำงานออกเป็น 3 ส่วนหลัก:

```
├── index.html   # โครงสร้างหน้าเว็บ UI และการเรียกใช้ TailwindCSS
├── script.js    # ลอจิกการทำงานทั้งหมด (Swipe, Audio, Particles, Data Handling)
├── data.js      # ฐานข้อมูลชุดการ์ดทั้งหมด 240 ข้อ
└── bgm.mp3      # ไฟล์เสียงดนตรีคลอเบาๆ (Lo-fi / Ambient)
```

## 🚀 How to Run

เนื่องจากโปรเจกต์นี้เขียนด้วย Vanilla JS และ HTML พื้นฐาน คุณสามารถรันแอปพลิเคชันนี้ได้ทันที:

1. Clone repository นี้ลงในเครื่องของคุณ
2. เปิดไฟล์ `index.html` ผ่านเว็บเบราว์เซอร์
3. (แนะนำ) ใช้ Live Server extension ใน VS Code เพื่อประสบการณ์การพัฒนาที่ดีที่สุด

## 🗺️ Roadmap (Future Updates)

- [x] **Phase 1:** สร้างระบบ Core Logic, UI/UX และฐานข้อมูล Beginner (`data.js`)
- [x] **Phase 2:** เพิ่มชุดข้อมูลความรู้ระดับ Intermediate (`data2.js`)
- [x] **Phase 3:** เพิ่มชุดข้อมูลความรู้ระดับ Advanced (`data3.js`) **All done, atm 😅**
- ~~[ ] **Feature:** ระบบ Bookmark/Favorite บันทึกการ์ดที่ชอบไว้ใน LocalStorage~~
- ~~[ ] **Feature:** โหมดตอบคำถาม (Quiz Mode) หรือระบบนับคะแนน~~

---

_Built with passion and pure JavaScript (because I love vanilla)._ 😋❤️🍦
