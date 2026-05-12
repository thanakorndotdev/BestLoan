# Vue 3 + Vite

This template should help get you started developing with Vue 3 in Vite. The template uses Vue 3 `<script setup>` SFCs, check out the [script setup docs](https://v3.vuejs.org/api/sfc-script-setup.html#sfc-script-setup) to learn more.

Learn more about IDE Support for Vue in the [Vue Docs Scaling up Guide](https://vuejs.org/guide/scaling-up/tooling.html#ide-support).

# Accessibility Audit Report

การตรวจสอบการเข้าถึงเว็บไซต์ตามมาตรฐาน **WCAG 2.1 — POUR Framework**

---

## POUR Framework

| หลักการ | ความหมาย |
|---|---|
| **P — Perceivable** | ผู้ใช้ต้องรับรู้เนื้อหาได้ทุกรูปแบบ |
| **O — Operable** | ผู้ใช้ต้องสั่งงานได้ทุกวิธี รวมถึงคีย์บอร์ด |
| **U — Understandable** | เนื้อหาและการทำงานต้องเข้าใจได้ |
| **R — Robust** | รองรับ Assistive Technology ได้หลากหลาย |

---

## Workshop #1 — Accessibility Audit

ตรวจสอบปัญหาการเข้าถึงเว็บไซต์ 5 ประเด็น

| # | ปัญหา | WCAG (POUR) | การแก้ไข |
|---|---|---|---|
| 1 | **รูปภาพไม่มีคำอธิบายทางเลือก** — ภาพไม่มีแอตทริบิวต์ `alt` ที่สื่อความหมาย | Perceivable | เติม `alt="คำอธิบาย"` ในทุก `<img>` หรือ `alt=""` สำหรับภาพตกแต่ง |
| 2 | **โครงสร้างหน้าเว็บผิดหลักการ** — ใช้ CSS ขยายตัวหนาแทน Semantic HTML | Perceivable / Understandable | ใช้ `<h1>`–`<h6>` ตามลำดับชั้นโดยไม่ข้ามขั้น |
| 3 | **จุดประสงค์ของลิงก์ไม่ชัดเจน** — ข้อความลิงก์ใช้ "Read more..." ซ้ำๆ | Operable / Understandable | เปลี่ยนเป็น "อ่านเพิ่มเติมเกี่ยวกับ [ชื่อข่าว]" หรือใช้ `aria-label` |
| 4 | **ช่องฟอร์มไม่มีป้ายกำกับ** — ช่องค้นหาไม่มีแท็ก `<label>` | Perceivable / Operable | เพิ่ม `<label for="...">` หรือ `aria-label="ค้นหาข้อมูล"` |
| 5 | **ขาดสถานะ Focus จากคีย์บอร์ด** — ไม่มี Focus indicator เมื่อกด Tab | Operable | ไม่ใช้ `outline: none` หรือเพิ่ม `:focus` style ที่ชัดเจน |

---

## Workshop #2 — Screen Reader Experience

บันทึกประสบการณ์จากการทดลองจำลองการฟังเสียงอ่าน (Screen Reader simulation) 5 ประเด็น

| # | ปัญหา | เหตุผลที่ยากต่อการใช้งาน | การแก้ไข |
|---|---|---|---|
| 1 | **Page Structure** — ไม่มี Landmarks (`<header>`, `<main>`, `<nav>`) | ไม่สามารถ Skip to main content ได้ ต้องฟังเมนูซ้ำทุกครั้ง | ใช้ Semantic HTML กำหนด Landmarks ให้ครบ |
| 2 | **Headings** — Screen reader ไม่ประกาศหัวข้อใดๆ | ไม่สามารถ "กระโดดข้ามหัวข้อ" เพื่อสแกนหาเนื้อหาได้ | เปลี่ยน `<p>` ตัวหนาเป็น `<h2>` / `<h3>` |
| 3 | **Links Out of Context** — ได้ยิน "Read more" ซ้ำๆ | ไม่รู้ว่าลิงก์จะพาไปอ่านเรื่องอะไร | เขียนข้อความลิงก์ให้สื่อจุดหมาย หรือใช้ `aria-label` |
| 4 | **Form Fields** — Screen reader อ่านแค่ "Edit" หรือ "Text box" | ผู้ใช้ไม่ทราบว่าช่องนี้ให้พิมพ์ข้อมูลอะไร | ผูกฟอร์มกับ `<label>` ให้ถูกต้อง |
| 5 | **Buttons** — ปุ่ม "Go" ไม่มีชื่อที่สื่อความหมาย | ผู้ใช้ไม่กล้ากดเพราะไม่รู้ว่าจะเกิดอะไร | เติม `aria-label="ค้นหา"` หรือใช้ข้อความที่ชัดเจน |

---

## กลุ่มผู้ใช้ที่ได้รับผลกระทบ

- **ผู้บกพร่องทางการมองเห็น** — ปัญหาที่ 1, 2, 4, 5 (W1) และทุกประเด็นใน W2
- **Keyboard-only users** — ปัญหาที่ 3, 4, 5 (W1) และประเด็น 3 (W2)
- **ผู้บกพร่องทางสติปัญญา** — ปัญหาที่ 2, 3 (W1)
- **ผู้ใช้อินเทอร์เน็ตช้า** — ปัญหาที่ 1 (W1)

---

## ข้อเสนอแนะเพิ่มเติม

1. **เริ่มจาก Perceivable ก่อน** — alt text และ Semantic HTML แก้ไขง่ายและส่งผลกว้างที่สุด
2. **ทดสอบด้วย Screen Reader จริง** — NVDA (Windows), VoiceOver (macOS/iOS)
3. **ใช้ Automated Tools** — [axe DevTools](https://www.deque.com/axe/) หรือ Lighthouse ใน Chrome DevTools
4. **รวม Accessibility Checklist ใน Sprint** — ป้องกันปัญหาใหม่ตั้งแต่ต้น

---

## ไฟล์ในโฟลเดอร์นี้

| ไฟล์ | คำอธิบาย |
|---|---|
| `accessibility-audit-report.docx` | รายงานฉบับเต็มในรูปแบบ Word Document |
| `README.md` | สรุปเนื้อหารายงานฉบับนี้ |

# การแบ่งงานทีม — BestLoans

## SIWACH SAEOUNG 67130500040 — UI Shell & หน้าแรก

| ไฟล์ | หน้าที่ |
|---|---|
| `src/views/Home.vue` | หน้าแรก (Landing page) |
| `src/components/Navbar.vue` | แถบนำทางด้านบน (ทุกหน้าใช้ร่วมกัน) |
| `src/components/Footer.vue` | ส่วนท้ายหน้าเว็บ (ทุกหน้าใช้ร่วมกัน) |
| `src/App.vue` | โครงสร้างหลักของแอป |
| `src/main.js` | Entry point |
| `src/style.css` | Global styles (Tailwind) |

---

## ATCHARAYU TUNYAKAN 67130500056 - User Flow (สมัครสินเชื่อ & ตรวจสอบสถานะ)


| ไฟล์ | หน้าที่ |
|---|---|
| `src/views/Apply.vue` | หน้าสมัครสินเชื่อ (`/apply`) |
| `src/views/Status.vue` | หน้าตรวจสอบสถานะ (`/status`) |
| `src/views/Home.vue` | หน้าแรก (รับมาจาก Person 1) |

> Person 2 ได้รับไฟล์ Home.vue จาก Person 1 เพื่อให้โปรเจกต์รันได้ครบ

---

## Thanakorn Chareonlertkamol 67130500081 — Dashboard & About

| ไฟล์ | หน้าที่ |
|---|---|
| `src/views/Dashboard.vue` | หน้า Broker Dashboard (`/dashboard`) |
| `src/views/About.vue` | หน้าเกี่ยวกับเรา (`/about`) |
| `src/router/index.js` | จัดการ routing ของแอป |
| `src/composables/useDark.js` | Dark mode logic (ทุกหน้าใช้ร่วมกัน) |

---