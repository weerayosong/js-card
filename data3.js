const jsKnowledgeDataAdvanced = [
    // ****************************************************************
    // ****************************************************************
    // index
    // 1: JS Engine & Execution Context
    // 2: The Event Loop & Async (Deep Dive)
    // 3: Metaprogramming & Advanced Objects
    // 4: Advanced Patterns & Architecture
    // 5: Advanced Browser APIs, Performance & Security
    // 6: Next-Gen ECMAScript & Binary Data
    // 7: Advanced Web APIs & System Integrations
    // 8: WebAssembly, Architecture & Performance
    // ****************************************************************
    // ****************************************************************

    // 1: JS Engine & Execution Context
    {
        cardId: "01AD001",
        category: "JS Engine & Execution",
        topic: "JS Engine Components",
        question:
            "ส่วนประกอบหลัก 2 อย่างใน JavaScript Engine (เช่น V8 Engine) คืออะไร และทำหน้าที่อะไร?",
        answer: "1. Memory Heap: เป็นพื้นที่หน่วยความจำแบบไร้โครงสร้าง เอาไว้จัดสรร (Allocate) พื้นที่สำหรับเก็บตัวแปรประเภท Object และ Function \n2. Call Stack: เป็นโครงสร้างข้อมูลแบบ LIFO (Last In, First Out) เอาไว้เก็บ Execution Context เพื่อติดตามว่าตอนนี้โปรแกรมกำลังรันฟังก์ชันไหนอยู่",
        codeSnippet:
            "// JS Engine จะใช้ Call Stack เพื่ออ่านโค้ดทีละบรรทัด\n// และนำ Object ไปเก็บไว้ใน Memory Heap",
        level: "Advanced",
    },
    {
        cardId: "01AD002",
        category: "JS Engine & Execution",
        topic: "JIT Compilation",
        question: "Just-In-Time (JIT) Compilation ใน JavaScript ทำงานอย่างไร?",
        answer: "เบราว์เซอร์ยุคใหม่ไม่ได้เป็นแค่ Interpreter อย่างเดียว JIT Compiler จะแปลงโค้ด JS ไปเป็น Machine Code ทันทีก่อนรัน (Compile) และในระหว่างที่รัน (Execute) มันจะคอยสังเกต (Profiler) ว่าโค้ดส่วนไหนถูกเรียกบ่อย (Hot code) เพื่อนำไปปรับปรุงให้ทำงานเร็วขึ้น (Optimize) ไปพร้อมๆ กัน",
        codeSnippet:
            "function add(a, b) { return a + b; }\n// ถ้ารัน add(1, 2) ซ้ำๆ 10,000 ครั้ง\n// JIT จะ Optimize โค้ดนี้ให้กลายเป็น Machine Code โดยตรงเพื่อความเร็ว",
        level: "Advanced",
    },
    {
        cardId: "01AD003",
        category: "JS Engine & Execution",
        topic: "Execution Context",
        question: "Execution Context (EC) คืออะไร และแบ่งออกเป็นกี่ประเภทหลัก?",
        answer: "EC คือ 'สภาพแวดล้อม' (Environment) ที่โค้ด JS ของเราถูกประเมินและถูกประมวลผล แบ่งเป็น 2 ประเภทหลักคือ: \n1. Global Execution Context (สร้างขึ้นครั้งแรกตอนเปิดไฟล์) \n2. Function Execution Context (ถูกสร้างขึ้นใหม่ทุกครั้งที่มีการเรียกใช้ฟังก์ชัน)",
        codeSnippet:
            "const name = 'Ong'; // อยู่ใน Global EC\n\nfunction greet() {\n  // เมื่อเรียก greet() จะสร้าง Function EC ใหม่ซ้อนทับขึ้นมา\n}\ngreet();",
        level: "Advanced",
    },
    {
        cardId: "01AD004",
        category: "JS Engine & Execution",
        topic: "Phases of Execution Context",
        question:
            "เมื่อมีการสร้าง Execution Context จะมีกระบวนการ (Phases) 2 ขั้นตอนอะไรบ้าง?",
        answer: "1. Creation Phase (Memory Creation): JS Engine จะสแกนหาตัวแปรและฟังก์ชันทั้งหมด นำไปจองพื้นที่ในหน่วยความจำ (เกิดปรากฏการณ์ Hoisting) \n2. Execution Phase: JS Engine จะเริ่มรันโค้ดทีละบรรทัด กำหนดค่า (Assign value) ให้ตัวแปร และประมวลผลคำสั่งต่างๆ",
        codeSnippet:
            "// Creation Phase: รู้จัก age (เป็น undefined) และฟังก์ชัน show()\n// Execution Phase: กำหนด age = 30 และรัน show()\nlet age = 30;\nfunction show() { }",
        level: "Advanced",
    },
    {
        cardId: "01AD005",
        category: "JS Engine & Execution",
        topic: "Lexical Environment",
        question: "Lexical Environment คืออะไรในบริบทของ Execution Context?",
        answer: "มันคือโครงสร้างข้อมูลภายใน Execution Context ที่เก็บข้อมูล 2 ส่วน: \n1. Environment Record: ที่เก็บชื่อตัวแปรและค่าของมัน (Local variables) \n2. Reference to the outer environment: ตัวชี้ (Pointer) ที่โยงกลับไปยัง Lexical Environment ของ Scope ภายนอกที่ครอบมันอยู่ (Lexical = ตำแหน่งทางกายภาพที่โค้ดถูกเขียนขึ้น)",
        codeSnippet:
            "function outer() {\n  // Lexical Env ของ inner ชี้มาที่ outer\n  function inner() { }\n}",
        level: "Advanced",
    },
    {
        cardId: "01AD006",
        category: "JS Engine & Execution",
        topic: "Scope Chain (Under the hood)",
        question: "Scope Chain เกิดขึ้นได้อย่างไรในระดับ Engine?",
        answer: "เมื่อ JS ค้นหาตัวแปรใน Environment Record ของตัวเองไม่เจอ มันจะเดินตาม 'Reference to the outer environment' (ตัวชี้ Scope ภายนอก) ไปเรื่อยๆ เป็นสายโซ่ จนกว่าจะเจอตัวแปรนั้น หรือจนกว่าจะถึง Global Environment ถ้าไม่เจออีกจะเกิด ReferenceError",
        codeSnippet:
            "const globalVar = 'G';\nfunction a() {\n  function b() {\n    console.log(globalVar); // b -> a -> Global (เจอ!)\n  }\n}",
        level: "Advanced",
    },
    {
        cardId: "01AD007",
        category: "JS Engine & Execution",
        topic: "Hoisting in Creation Phase",
        question:
            "ทำไม var ถึงมีค่าเป็น undefined แต่ let/const ถึงแจ้งเตือน Error เมื่อถูก Hoisted?",
        answer: "ใน Creation Phase ตัวแปรที่ประกาศด้วย 'var' จะถูกจองเมมโมรีและใส่ค่าเริ่มต้นเป็น undefined ทันที แต่ตัวแปร 'let/const' จะถูกจองเมมโมรีแต่ 'ไม่ถูกใส่ค่าเริ่มต้น' (Uninitialized) ทำให้มันตกอยู่ในสภาวะ Temporal Dead Zone (TDZ) จนกว่าจะรันถึงบรรทัดที่ประกาศค่า",
        codeSnippet:
            "console.log(x); // undefined (var hoisted)\nconsole.log(y); // ReferenceError: Cannot access 'y' before initialization\n\nvar x = 1;\nlet y = 2;",
        level: "Advanced",
    },
    {
        cardId: "01AD008",
        category: "JS Engine & Execution",
        topic: "JS Runtime vs JS Engine",
        question:
            "JavaScript Engine (เช่น V8) แตกต่างจาก JavaScript Runtime (เช่น Browser หรือ Node.js) อย่างไร?",
        answer: "JS Engine มีหน้าที่แค่ 'แปลและรัน' โค้ด (มีแค่ Call Stack กับ Heap) แต่ JS Runtime คือ 'สภาพแวดล้อมโดยรวม' ที่นำ Engine มาครอบไว้ พร้อมกับเพิ่มฟีเจอร์อื่นๆ เข้าไปให้ เช่น Web APIs (DOM, fetch, setTimeout), Callback Queue และ Event Loop",
        codeSnippet:
            "// setTimeout ไม่ใช่ของ JS Engine (ไม่มีในสเปค ECMAScript)\n// แต่มันเป็นฟีเจอร์ของ JS Runtime (Browser / Node.js) ที่แถมมาให้\nsetTimeout(() => {}, 1000);",
        level: "Advanced",
    },
    {
        cardId: "01AD009",
        category: "JS Engine & Execution",
        topic: "V8 Optimization (Hidden Classes)",
        question:
            "V8 Engine ใช้เทคนิค 'Hidden Classes' เพื่อ Optimize การเข้าถึง Property ของ Object อย่างไร?",
        answer: "เนื่องจาก JS เป็น Dynamic typing การดึงค่า property มักจะช้า V8 จึงแอบสร้างโครงสร้างคลาสซ่อนไว้เบื้องหลัง (Hidden Classes) หากเราสร้าง Object หลายๆ ก้อนที่มี property ชื่อเดียวกันและลำดับการประกาศเหมือนกันเป๊ะ V8 จะใช้ Hidden Class ตัวเดียวกัน ทำให้ดึงข้อมูลได้เร็วเท่าภาษา C++",
        codeSnippet:
            "// 🚀 V8 ชอบแบบนี้ (ลำดับ property เหมือนกันเป๊ะ)\nconst obj1 = { a: 1, b: 2 };\nconst obj2 = { a: 3, b: 4 };\n\n// 🐢 V8 ไม่ชอบแบบนี้ (ลำดับสลับกัน ทำให้เกิด Hidden Class หลายตัว)\nconst obj3 = { a: 1, b: 2 };\nconst obj4 = { b: 4, a: 3 };",
        level: "Advanced",
    },
    {
        cardId: "01AD010",
        category: "JS Engine & Execution",
        topic: "V8 Optimization (Inline Caching)",
        question:
            "Inline Caching (IC) ทำงานร่วมกับ Hidden Classes อย่างไรเพื่อเร่งความเร็ว?",
        answer: "IC คือเทคนิคที่ V8 จดจำ 'ตำแหน่งหน่วยความจำ' (Memory offset) ของ Property ที่เคยเรียกใช้ หากเราเรียกฟังก์ชันเดิมด้วย Object ที่ใช้ Hidden Class เดิมซ้ำๆ V8 จะข้ามขั้นตอนการค้นหา property แล้วกระโดดไปดึงค่าที่ตำแหน่ง Memory เดิมโดยตรง (เร็วขึ้นมหาศาล)",
        codeSnippet:
            "function getA(obj) {\n  return obj.a;\n}\n// ถ้ารัน getA ด้วย Object โครงสร้างเดิมซ้ำๆ \n// V8 จะทำ Inline Caching ตรง obj.a ทันที",
        level: "Advanced",
    },

    // 2: The Event Loop & Async (Deep Dive)
    {
        cardId: "02AD001",
        category: "The Event Loop",
        topic: "Event Loop Architecture",
        question: "Event Loop คืออะไร และมีบทบาทอย่างไรใน JavaScript Runtime?",
        answer: "Event Loop คือกลไกที่ทำหน้าที่เฝ้าดู Call Stack และ Callback Queue (Task Queue) หาก Call Stack ว่างเปล่า มันจะไปหยิบฟังก์ชันที่รออยู่ใน Queue ดันเข้า Call Stack เพื่อให้ JS Engine ประมวลผลต่อไป ทำให้ JS ทำงานแบบ Asynchronous และ Non-blocking ได้",
        codeSnippet:
            "// กลไกจำลอง:\nwhile (queue.waitForMessage()) {\n  queue.processNextMessage();\n}",
        level: "Advanced",
    },
    {
        cardId: "02AD002",
        category: "The Event Loop",
        topic: "Microtask vs Macrotask",
        question:
            "Microtask Queue กับ Macrotask (Task) Queue แตกต่างกันอย่างไร?",
        answer: "ทั้งคู่ใช้เก็บ Callback ที่รอรัน แต่ Microtask (เช่น Promises, MutationObserver) จะมี 'อภิสิทธิ์ (Priority) สูงกว่า' Macrotask (เช่น setTimeout, setInterval, DOM Events) เสมอ",
        codeSnippet:
            "setTimeout(() => console.log('Macrotask'), 0);\nPromise.resolve().then(() => console.log('Microtask'));\n// ผลลัพธ์: 'Microtask' จะถูกพิมพ์ก่อนเสมอแม้เวลา 0 เท่ากัน",
        level: "Advanced",
    },
    {
        cardId: "02AD003",
        category: "The Event Loop",
        topic: "Microtask Priority Execution",
        question:
            "Event Loop มีลำดับการหยิบงานจาก Microtask และ Macrotask อย่างไรในแต่ละรอบ (Tick)?",
        answer: "เมื่อ Call Stack ว่าง Event Loop จะกวาดงานใน Microtask Queue ให้เสร็จ 'ทั้งหมด' (จนกว่าคิวจะว่าง) ก่อนที่จะไปหยิบงานจาก Macrotask Queue มาทำ 'เพียง 1 งาน' ต่อ 1 รอบ",
        codeSnippet:
            "// 1. Call Stack ว่าง\n// 2. รัน Microtasks ทั้งหมดจนเกลี้ยงคิว\n// 3. Render/Repaint หน้าจอ (ถ้าถึงเวลา)\n// 4. รัน Macrotask 1 งาน\n// 5. วนกลับไปข้อ 1 ใหม่",
        level: "Advanced",
    },
    {
        cardId: "02AD004",
        category: "The Event Loop",
        topic: "Event Loop Starvation",
        question: "ปรากฏการณ์ 'Event Loop Starvation' เกิดขึ้นได้อย่างไร?",
        answer: "เกิดจากการที่ Microtask สร้าง Microtask ใหม่ใส่คิวตัวเองไปเรื่อยๆ (เช่น โค้ดที่เรียก Promise วนลูปไม่สิ้นสุด) ทำให้ Event Loop ติดแหง็กอยู่กับการเคลียร์ Microtask จนไม่ยอมไปทำงานของ Macrotask หรือการเรนเดอร์หน้าจอ ทำให้หน้าเว็บค้าง",
        codeSnippet:
            "function starve() {\n  // ยัดงานลง Microtask วนไปเรื่อยๆ\n  Promise.resolve().then(starve); \n}\nstarve(); \n// หน้าจอเบราว์เซอร์จะค้าง (UI Blocked) ทันที!",
        level: "Advanced",
    },
    {
        cardId: "02AD005",
        category: "The Event Loop",
        topic: "MutationObserver",
        question:
            "MutationObserver ถูกจัดอยู่ในคิวประเภทใด และมีข้อดีอย่างไรต่อ Performance?",
        answer: "จัดอยู่ใน Microtask Queue ข้อดีคือเมื่อ DOM มีการเปลี่ยนแปลง มันจะถูกประมวลผลทันทีในรอบ Event Loop นั้นๆ ก่อนที่หน้าจอจะถูกวาดใหม่ (Repaint) ทำให้ UI ไม่เกิดอาการกระพริบ หรือ Layout Shift",
        codeSnippet:
            "const observer = new MutationObserver(() => {\n  console.log('DOM เปลี่ยนแปลง (รันแบบ Microtask)');\n});\nobserver.observe(document.body, { childList: true });",
        level: "Advanced",
    },
    {
        cardId: "02AD006",
        category: "The Event Loop",
        topic: "requestAnimationFrame (rAF)",
        question:
            "requestAnimationFrame (rAF) ทำงานสัมพันธ์กับ Event Loop อย่างไร?",
        answer: "rAF ไม่ใช่ทั้ง Microtask และ Macrotask แต่เป็นคิวพิเศษ (Render Queue) ที่เบราว์เซอร์จะเรียกใช้งาน 'ก่อนที่จะทำการอัปเดตหน้าจอ (Repaint)' ตาม Refresh Rate ของจอภาพ (เช่น 60fps) เพื่อให้แอนิเมชันสมูธที่สุด",
        codeSnippet:
            "requestAnimationFrame(() => {\n  // โค้ดนี้จะรันก่อนที่เบราว์เซอร์จะวาดหน้าจอในเฟรมถัดไป\n  box.style.transform = 'translateX(100px)';\n});",
        level: "Advanced",
    },
    {
        cardId: "02AD007",
        category: "The Event Loop",
        topic: "Promise.resolve() Timing",
        question:
            "โค้ดในบล็อก .then() ของ Promise.resolve() จะทำงานแบบ Synchronous หรือไม่?",
        answer: "ไม่! ถึงแม้ Promise.resolve() จะสำเร็จ (Resolved) ทันที แต่ Callback ใน .then() จะไม่ถูกรันแบบ Synchronous เด็ดขาด มันจะถูกโยนเข้าไปรอใน Microtask Queue เสมอ เพื่อคงมาตรฐานความเป็น Asynchronous",
        codeSnippet:
            "console.log('1');\nPromise.resolve().then(() => console.log('2'));\nconsole.log('3');\n// ผลลัพธ์: 1 -> 3 -> 2",
        level: "Advanced",
    },
    {
        cardId: "02AD008",
        category: "The Event Loop",
        topic: "async/await Under the Hood",
        question:
            "เบื้องหลังการทำงานของ async/await คือการประกอบร่างของฟีเจอร์ใดใน ES6?",
        answer: "มันคือ Syntactic Sugar ที่สร้างมาจาก Generators (ฟังก์ชันที่มีดอกจัน function* และใช้ yield เพื่อสั่งหยุดพักการทำงาน) ทำงานร่วมกับ Promises เมื่อ Promise ทำงานเสร็จ มันจะส่งผลลัพธ์กลับไปปลุก (resume) Generator ให้ทำงานต่อ",
        codeSnippet:
            "async function fetchUser() {\n  // เบื้องหลังคือการ yield รอ Promise \n  // และปลุกฟังก์ชันให้รันบรรทัดถัดไปเมื่อสำเร็จ\n  const user = await api.getUser(); \n  return user;\n}",
        level: "Advanced",
    },
    {
        cardId: "02AD009",
        category: "The Event Loop",
        topic: "Web Workers Event Loop",
        question:
            "Web Workers ใช้ Event Loop ร่วมกับ Main Thread (หน้าเว็บ) หรือไม่?",
        answer: "ไม่ใช้! Web Workers มี Event Loop, Call Stack และ Memory Heap เป็นของตัวเองแยกต่างหาก (เสมือนเป็น Thread ใหม่) ทำให้มันสามารถคำนวณคณิตศาสตร์หนักๆ ได้โดยไม่ไปแย่งคิว Event Loop ของ Main Thread (หน้าจอจึงไม่ค้าง)",
        codeSnippet:
            "// Main Thread\nconst worker = new Worker('worker.js');\nworker.postMessage('Start Heavy Calculation');\n\n// worker.js (มี Event Loop ของตัวเอง)\nonmessage = (e) => { /* ทำงานหนักโดยไม่กวนหน้าเว็บ */ };",
        level: "Advanced",
    },
    {
        cardId: "02AD010",
        category: "The Event Loop",
        topic: "Node.js (process.nextTick)",
        question:
            "ฟังก์ชัน `process.nextTick()` ใน Node.js มีลำดับความสำคัญอย่างไรเมื่อเทียบกับ Promise?",
        answer: "แม้จะเป็น Microtask เหมือนกัน แต่ `process.nextTick()` มีอภิสิทธิ์สูงสุดใน Microtask Queue ของ Node.js (เปรียบเสมือนบัตร VIP แทรกคิว) มันจะถูกประมวลผลก่อน Promise.then() เสมอ (หมายเหตุ: คำสั่งนี้มีเฉพาะใน Node.js ไม่มีใน Browser)",
        codeSnippet:
            "Promise.resolve().then(() => console.log('Promise'));\nprocess.nextTick(() => console.log('nextTick'));\n\n// ผลลัพธ์ใน Node.js: \n// 1. nextTick\n// 2. Promise",
        level: "Advanced",
    },

    // 3: Metaprogramming & Advanced Objects
    {
        cardId: "03AD001",
        category: "Metaprogramming & Objects",
        topic: "Property Descriptors",
        question:
            "Property Descriptors คืออะไร และใช้ Object.defineProperty() ทำอะไร?",
        answer: "คือการตั้งค่าระดับลึกให้แก่ Property ของ Object นอกเหนือจากแค่การกำหนดค่า (Value) เราสามารถตั้งค่า flag ได้เช่น writable (ให้แก้ไขค่าได้ไหม), enumerable (ให้วนลูป for...in เจอไหม) และ configurable (ให้ลบ property นี้ทิ้งได้ไหม)",
        codeSnippet:
            "const user = {};\nObject.defineProperty(user, 'id', {\n  value: '999',\n  writable: false, // ห้ามแก้ไข\n  enumerable: true\n});\nuser.id = '000'; // จะถูกเพิกเฉย (ใน strict mode จะพัง)",
        level: "Advanced",
    },
    {
        cardId: "03AD002",
        category: "Metaprogramming & Objects",
        topic: "Object.freeze() vs seal()",
        question: "Object.freeze() แตกต่างจาก Object.seal() อย่างไร?",
        answer: "freeze() จะแช่แข็ง Object ขั้นสุด คือห้ามเพิ่ม ห้ามลบ และห้ามแก้ไขค่าเดิมเลย ส่วน seal() จะห้ามเพิ่มและห้ามลบ property แต่ 'ยังอนุญาตให้แก้ไขค่า' ของ property เดิมที่มีอยู่แล้วได้",
        codeSnippet:
            "const obj = { a: 1 };\nObject.seal(obj);\nobj.b = 2; // เพิ่มไม่ได้ (โดนเมิน)\ndelete obj.a; // ลบไม่ได้ (โดนเมิน)\nobj.a = 99; // แต่แก้ค่าเดิมได้! (obj.a กลายเป็น 99)",
        level: "Advanced",
    },
    {
        cardId: "03AD003",
        category: "Metaprogramming & Objects",
        topic: "ES6 Proxies (Concept)",
        question: "Proxy Object ใน ES6 สร้างมาเพื่อแก้ปัญหาอะไร?",
        answer: "Proxy ทำหน้าที่เป็น 'ตัวกลาง (สแตนด์อิน)' ที่เข้าไปคั่นกลางระหว่างการทำธุรกรรมใดๆ กับ Object ต้นฉบับ ทำให้เราสามารถ 'ดักจับ' (Intercept) และปรับแต่งพฤติกรรมพื้นฐานได้ เช่น ดักจับตอนที่มีคนพยายามอ่านค่า หรือแก้ไขค่า (เป็นเทคนิคที่ Vue 3 ใช้ทำ Reactivity)",
        codeSnippet:
            "const target = { name: 'Jedi' };\n// handler คือที่ที่เราจะเขียนตัวดักจับ (Traps)\nconst handler = { }; \nconst proxyUser = new Proxy(target, handler);",
        level: "Advanced",
    },
    {
        cardId: "03AD004",
        category: "Metaprogramming & Objects",
        topic: "Proxy Traps (get & set)",
        question: "Trap ใน Proxy คืออะไร ลองยกตัวอย่างการใช้งาน get และ set?",
        answer: "Trap คือฟังก์ชันที่ใช้ดักจับเหตุการณ์เฉพาะ 'get' เอาไว้ดักตอนที่มีการอ่านค่า property (ใช้ทำ Validation หรือซ่อนข้อมูลได้) ส่วน 'set' เอาไว้ดักตอนที่มีการกำหนดค่าใหม่ (ใช้เช็ก Data Type ก่อนให้เซฟค่าลง Object จริงๆ)",
        codeSnippet:
            "const handler = {\n  set(obj, prop, value) {\n    if (prop === 'age' && value < 0) throw new Error('อายุห้ามติดลบ');\n    obj[prop] = value; // ยอมให้เซฟ\n    return true;\n  }\n};\nconst p = new Proxy({}, handler);",
        level: "Advanced",
    },
    {
        cardId: "03AD005",
        category: "Metaprogramming & Objects",
        topic: "Reflect API",
        question: "Reflect API มีบทบาทอย่างไร และทำไมถึงมักใช้คู่กับ Proxy?",
        answer: "Reflect คือ Global Object ที่รวบรวม Method ที่ทำงานเหมือนการใช้ Operator พื้นฐานของ JS (เช่น การกำหนดค่า, การลบ) แต่มาในรูปแบบของฟังก์ชัน (Functional approach) มักใช้ใน Proxy Trap เพื่อส่งต่อ (Forward) การกระทำนั้นกลับไปยัง Object ต้นฉบับอย่างปลอดภัย",
        codeSnippet:
            "const handler = {\n  get(target, prop, receiver) {\n    console.log(`ดักจับการอ่าน ${prop}`);\n    // แทนที่จะใช้ return target[prop]\n    // สายโปรจะใช้ Reflect เพื่อความเสถียรและกัน this หลุด\n    return Reflect.get(target, prop, receiver);\n  }\n};",
        level: "Advanced",
    },
    {
        cardId: "03AD006",
        category: "Metaprogramming & Objects",
        topic: "Symbols Data Type",
        question:
            "Symbol คืออะไร และคุณสมบัติ 'ความไม่ซ้ำซาก' (Uniqueness) ของมันมีประโยชน์อย่างไร?",
        answer: "Symbol เป็น Primitive Data Type ที่ถูกสร้างขึ้นมาเพื่อเป็น Identifier ที่ไม่มีทางซ้ำกันเด็ดขาด (แม้จะตั้งชื่อเหมือนกัน) ประโยชน์คือเอาไว้ใช้สร้าง 'Hidden Property' ใน Object หรือสร้าง Method ที่จะไม่บังเอิญไปซ้ำกับชื่อ property ของไลบรารีอื่น",
        codeSnippet:
            "const id1 = Symbol('id');\nconst id2 = Symbol('id');\nconsole.log(id1 === id2); // false (มันไม่ซ้ำกัน!)\n\nconst user = { [id1]: 123, name: 'Han' };\n// Symbol จะไม่โผล่ในลูป for...in ปกติ (ซ่อนตัวได้ดี)",
        level: "Advanced",
    },
    {
        cardId: "03AD007",
        category: "Metaprogramming & Objects",
        topic: "Global Symbol Registry",
        question:
            "ถ้าต้องการสร้าง Symbol ให้สามารถแชร์ใช้ร่วมกันได้ข้ามไฟล์ จะต้องทำอย่างไร?",
        answer: "ต้องสร้างผ่าน Global Symbol Registry โดยใช้คำสั่ง `Symbol.for('key')` แทน JS จะไปเช็กในระบบว่ามี Symbol ชื่อนี้ถูกสร้างไว้หรือยัง ถ้ามีแล้วจะดึงของเดิมมาให้ แต่ถ้ายังจะสร้างใหม่ (ต่างจากการใช้ Symbol() เฉยๆ ที่จะสร้างใหม่เสมอ)",
        codeSnippet:
            "// สร้างและแชร์ลง Global Registry\nconst a = Symbol.for('shared_id'); \n// ดึงของเดิมจาก Global Registry\nconst b = Symbol.for('shared_id'); \nconsole.log(a === b); // true",
        level: "Advanced",
    },
    {
        cardId: "03AD008",
        category: "Metaprogramming & Objects",
        topic: "Well-Known Symbols",
        question:
            "Well-Known Symbols อย่าง Symbol.iterator ทำหน้าที่อะไรใน JavaScript?",
        answer: "มันคือ Symbol ที่ฝังตัวมากับ JS Engine เพื่อให้เราสามารถปรับแต่งพฤติกรรมพื้นฐานของภาษาได้ เช่น ถ้าเราใส่ `[Symbol.iterator]` เข้าไปใน Object ธรรมดา เราจะสามารถเอา Object นั้นไปใช้กับลูป `for...of` หรือ Spread Operator ได้เหมือนกับเป็น Array!",
        codeSnippet:
            "const myObj = {\n  // ปรับแต่งให้ Object นี้วนลูป for...of ได้\n  *[Symbol.iterator]() {\n    yield 1; yield 2; yield 3;\n  }\n};\nconsole.log([...myObj]); // [1, 2, 3]",
        level: "Advanced",
    },
    {
        cardId: "03AD009",
        category: "Metaprogramming & Objects",
        topic: "Map vs WeakMap",
        question:
            "WeakMap แตกต่างจาก Map ธรรมดาอย่างไรในเรื่องของการจัดการ Memory?",
        answer: "ใน WeakMap 'Key จะต้องเป็น Object เท่านั้น' และความพิเศษคือการอ้างอิง Object นั้นจะเป็นแบบ 'Weak Reference' (จับหลวมๆ) หาก Object ที่ใช้เป็น Key ไม่มีใครใช้งานแล้วในส่วนอื่นของโปรแกรม Garbage Collector จะลบมันทิ้งให้ทันทีเพื่อกัน Memory Leak",
        codeSnippet:
            "let user = { id: 1 };\nconst wm = new WeakMap();\nwm.set(user, 'ความลับ');\n\nuser = null; \n// Object user ถูกลบทิ้ง และข้อมูลใน WeakMap \n// ก็จะถูก Garbage Collector เคลียร์ทิ้งตามไปด้วยอัตโนมัติ",
        level: "Advanced",
    },
    {
        cardId: "03AD010",
        category: "Metaprogramming & Objects",
        topic: "WeakSet Use Cases",
        question: "สถานการณ์ใดที่เหมาะกับการนำ WeakSet มาใช้งานจริง?",
        answer: "WeakSet เก็บข้อมูลแบบไม่ซ้ำกันเหมือน Set แต่รับเฉพาะ Object และเป็น Weak Reference เหมือนกัน มักใช้ประโยชน์ในการ 'ติดตาม (Track) สถานะของ DOM Element' เช่น ตรวจสอบว่า DOM ตัวนี้เคยถูกเพิ่ม Event หรือประมวลผลไปแล้วหรือยัง พอหน้าจอลบ DOM นั้นทิ้ง Memory ก็จะคืนกลับมาอัตโนมัติ",
        codeSnippet:
            "const processedNodes = new WeakSet();\n\nfunction processNode(node) {\n  if (processedNodes.has(node)) return; // ข้ามถ้าทำแล้ว\n  /* ทำงานบางอย่าง */\n  processedNodes.add(node); // จดจำไว้ว่าทำแล้ว\n}",
        level: "Advanced",
    },

    // 4: Advanced Patterns & Architecture
    {
        cardId: "04AD001",
        category: "Advanced Patterns",
        topic: "Memoization (Caching)",
        question: "Memoization คืออะไร และมีประโยชน์อย่างไรในแง่ Performance?",
        answer: "เป็นเทคนิคการทำ Caching (จดจำ) ผลลัพธ์ของฟังก์ชันที่ใช้เวลาคำนวณนานๆ โดยเก็บไว้ใน Memory (มักใช้ Closure หรือ Object/Map) หากมีการเรียกฟังก์ชันด้วยพารามิเตอร์เดิมซ้ำ มันจะคืนค่าที่จำไว้ออกมาทันทีโดยไม่ต้องเสียเวลาคำนวณใหม่",
        codeSnippet:
            "function memoize(fn) {\n  const cache = {};\n  return function(...args) {\n    const key = JSON.stringify(args);\n    if(cache[key]) return cache[key];\n    return cache[key] = fn(...args);\n  }\n}",
        level: "Advanced",
    },
    {
        cardId: "04AD002",
        category: "Advanced Patterns",
        topic: "Currying vs Partial Application",
        question: "Currying แตกต่างจาก Partial Application อย่างไร?",
        answer: "Currying คือการแปลงฟังก์ชันที่รับหลาย arguments ให้กลายเป็นฟังก์ชันที่รับทีละ 1 argument ซ้อนกันไปเรื่อยๆ ส่วน Partial Application คือการ 'ล็อค' ค่า arguments บางส่วนไว้ล่วงหน้า แล้วคืนค่าเป็นฟังก์ชันใหม่ที่รอรับ arguments ส่วนที่เหลือ",
        codeSnippet:
            "// Currying: f(a)(b)(c)\n// Partial Application:\nconst add = (a, b, c) => a + b + c;\nconst add5 = add.bind(null, 5); // ล็อคค่าแรกเป็น 5\nconsole.log(add5(10, 20)); // ผลลัพธ์: 35",
        level: "Advanced",
    },
    {
        cardId: "04AD003",
        category: "Advanced Patterns",
        topic: "Singleton Pattern",
        question: "Singleton Pattern ใน JavaScript มีคอนเซปต์อย่างไร?",
        answer: "เป็น Design Pattern ที่รับประกันว่า Class หรือ Object นั้นๆ จะถูกสร้าง (Instantiate) ขึ้นมาเพียง 'แค่ครั้งเดียว' (Single Instance) ในระบบ และแชร์กันใช้ทั่วทั้งแอปพลิเคชัน มักใช้กับระบบจัดการ State (เช่น Redux Store) หรือการเชื่อมต่อ Database",
        codeSnippet:
            "let instance;\nclass Database {\n  constructor() {\n    if (instance) return instance; // คืนของเดิมถ้ามี\n    instance = this; // จำของใหม่\n  }\n}\nconst db1 = new Database();\nconst db2 = new Database(); // db1 === db2 (true)",
        level: "Advanced",
    },
    {
        cardId: "04AD004",
        category: "Advanced Patterns",
        topic: "Observer Pattern (Pub/Sub)",
        question: "Observer Pattern (หรือ Publish/Subscribe) คืออะไร?",
        answer: "เป็นรูปแบบการส่งข้อความแบบ One-to-Many โดยมี 'ตัวปล่อยข่าว' (Publisher/Subject) และ 'ผู้ติดตาม' (Subscriber/Observer) เมื่อ Subject มีการเปลี่ยนแปลง มันจะแจ้งเตือน (Notify) ไปยังผู้ติดตามทั้งหมด (รูปแบบนี้ถูกใช้ใน Redux และ Event Listeners อย่างแพร่หลาย)",
        codeSnippet:
            "class EventEmitter {\n  constructor() { this.events = {}; }\n  on(name, fn) { (this.events[name] = this.events[name] || []).push(fn); }\n  emit(name, data) { (this.events[name] || []).forEach(fn => fn(data)); }\n}",
        level: "Advanced",
    },
    {
        cardId: "04AD005",
        category: "Advanced Patterns",
        topic: "Factory Pattern",
        question:
            "Factory Pattern มีข้อดีอย่างไรเมื่อเทียบกับการใช้คำสั่ง new Constructor ตรงๆ?",
        answer: "Factory เป็นฟังก์ชันที่ทำหน้าที่ 'ประกอบและสร้าง Object' คืนกลับมาให้เรา โดยที่เราไม่ต้องใช้คำสั่ง new เอง ช่วยลดความซับซ้อน ซ่อนลอจิกการตั้งค่าเริ่มต้น และทำให้เรายืดหยุ่นในการสลับประเภทคลาสที่จะสร้างตามเงื่อนไขได้ง่ายขึ้น",
        codeSnippet:
            "function createUser(type) {\n  if (type === 'admin') return { role: 'Admin', powers: ['all'] };\n  return { role: 'Guest', powers: ['read'] };\n}\nconst adminUser = createUser('admin');",
        level: "Advanced",
    },
    {
        cardId: "04AD006",
        category: "Advanced Patterns",
        topic: "Mixins (Composition over Inheritance)",
        question:
            "Mixins คืออะไร และช่วยแก้ปัญหาอะไรของ Inheritance (การสืบทอดคลาส)?",
        answer: "การสืบทอดคลาสลูก (Inheritance) มักเจอปัญหาลูกได้รับคุณสมบัติที่ไม่จำเป็นติดมาด้วย Mixins คือเทคนิคการนำ Object เล็กๆ หลายๆ ตัวที่มีฟังก์ชันเฉพาะทาง มาประกอบร่างรวมกัน (Composition) เพื่อสร้าง Object ใหม่ที่เก่งเฉพาะด้านที่ต้องการจริงๆ โดยไม่ต้องสืบทอดสายเลือด",
        codeSnippet:
            "const canFly = { fly() { console.log('บินได้!'); } };\nconst canSwim = { swim() { console.log('ว่ายน้ำได้!'); } };\n\n// ประกอบร่าง (Mixin) คุณสมบัติเข้าด้วยกัน\nconst superDuck = Object.assign({}, canFly, canSwim);",
        level: "Advanced",
    },
    {
        cardId: "04AD007",
        category: "Advanced Patterns",
        topic: "Decorator Pattern",
        question: "Decorator Pattern ทำงานอย่างไรในระดับโครงสร้าง?",
        answer: "เป็นเทคนิคในการ 'ห่อหุ้ม' (Wrap) ฟังก์ชันหรือคลาส เพื่อเพิ่มความสามารถใหม่เข้าไป (เช่น เพิ่มการทำ Logging หรือจับเวลา) โดยไม่ต้องไปแตะต้องหรือแก้ไขโค้ดดั้งเดิมข้างใน สอดคล้องกับหลักการ Open-Closed Principle",
        codeSnippet:
            "// ห่อหุ้มฟังก์ชันเดิมเพื่อเพิ่มความสามารถ\nfunction withLogger(fn) {\n  return function(...args) {\n    console.log('Calling with arguments:', args);\n    return fn(...args);\n  }\n}",
        level: "Advanced",
    },
    {
        cardId: "04AD008",
        category: "Advanced Patterns",
        topic: "Debounce vs Throttle (Under the hood)",
        question:
            "ความแตกต่างของกลไกเบื้องหลังระหว่าง Debounce และ Throttle คืออะไร?",
        answer: "Debounce จะใช้ clearTimeout เพื่อ 'รีเซ็ตเวลาใหม่ทุกครั้ง' ที่มีการเรียกซ้ำ ถ้าเรียกถี่ยิบฟังก์ชันจะไม่รันเลยจนกว่าจะหยุดพัก ส่วน Throttle จะใช้ตัวแปรธง (Flag) เพื่อ 'ล็อก' ไม่ให้ทำงานซ้ำจนกว่าจะพ้นระยะเวลาที่กำหนด (ยังไงก็ต้องรันตามจังหวะที่ตั้งไว้แน่นอน)",
        codeSnippet:
            "// Throttle Flag Concept\nlet isThrottled = false;\nfunction throttle() {\n  if (isThrottled) return;\n  isThrottled = true;\n  setTimeout(() => isThrottled = false, 1000);\n}",
        level: "Advanced",
    },
    {
        cardId: "04AD009",
        category: "Advanced Patterns",
        topic: "Dependency Injection (DI)",
        question:
            "Dependency Injection (DI) เป็นแนวคิดที่ช่วยลดความผูกมัด (Coupling) ของโค้ดได้อย่างไร?",
        answer: "แทนที่คลาสจะไปสร้าง Object ที่ต้องใช้งาน (Dependency) ด้วยตัวเอง เราจะใช้วิธี 'ฉีด' (Inject) Object เหล่านั้นเข้ามาผ่านพารามิเตอร์ของ Constructor แทน ทำให้เราสามารถสลับไปใช้ฐานข้อมูลอื่น หรือส่ง Mock Data มาทดสอบ (Testing) ได้ง่ายขึ้น",
        codeSnippet:
            "// ❌ ผูกมัดแน่น: class App { constructor() { this.db = new MySQL(); } }\n\n// ✅ ยืดหยุ่นด้วย DI:\nclass App {\n  constructor(db) { this.db = db; }\n}\nconst app = new App(new MongoDB());",
        level: "Advanced",
    },
    {
        cardId: "04AD010",
        category: "Advanced Patterns",
        topic: "Revealing Module Pattern",
        question:
            "ก่อนจะมี ES Modules (import/export) นักพัฒนาใช้เทคนิคใดในการสร้าง Private Variables?",
        answer: "ใช้ Revealing Module Pattern ซึ่งเป็นการใช้ประโยชน์จาก IIFE (ฟังก์ชันที่เรียกตัวเองทันที) และ Closure เพื่อซ่อนตัวแปรไว้ข้างใน แล้วเลือก return ออกมาเฉพาะ Methods หรือตัวแปรที่ต้องการเปิดเผยให้ภายนอกใช้งาน (Public) เท่านั้น",
        codeSnippet:
            "const Counter = (() => {\n  let count = 0; // Private ไม่สามารถเข้าถึงจากภายนอกได้\n  return {\n    inc: () => ++count, // Public\n    get: () => count    // Public\n  };\n})();",
        level: "Advanced",
    },

    // 5: Advanced Browser APIs, Performance & Security
    {
        cardId: "05AD001",
        category: "Browser APIs & Performance",
        topic: "IntersectionObserver",
        question:
            "IntersectionObserver มีข้อดีอย่างไรในการทำ Lazy Loading หรือ Infinite Scroll เมื่อเทียบกับการดัก Event 'scroll'?",
        answer: "การใช้ Event 'scroll' จะทำให้ Callback ถูกรันถี่ยิบตามการขยับเมาส์ ซึ่งกินทรัพยากร Main Thread มหาศาล แต่ IntersectionObserver เป็น API ที่ให้เบราว์เซอร์ช่วยคำนวณเบื้องหลัง (Off-main-thread) ว่า Element ตัดผ่านหน้าจอหรือยัง ทำให้แอปทำงานได้ลื่นไหลกว่ามาก",
        codeSnippet:
            "const observer = new IntersectionObserver((entries) => {\n  if (entries[0].isIntersecting) {\n    console.log('มองเห็น Element แล้วโหลดข้อมูลต่อเลย!');\n  }\n});\nobserver.observe(document.querySelector('.lazy-img'));",
        level: "Advanced",
    },
    {
        cardId: "05AD002",
        category: "Browser APIs & Performance",
        topic: "Service Workers",
        question: "Service Worker คืออะไร และเป็นหัวใจสำคัญของเทคโนโลยีใด?",
        answer: "มันคือ Script ที่เบราว์เซอร์รันอยู่เบื้องหลัง (แยกต่างหากจากหน้าเว็บ) หน้าที่หลักคือคอยดักจับ (Intercept) Network Requests เพื่อทำระบบ Caching (เก็บแคช) ทำให้เว็บสามารถใช้งานแบบออฟไลน์ (Offline) ได้ ถือเป็นหัวใจหลักในการทำ PWA (Progressive Web Apps)",
        codeSnippet:
            "navigator.serviceWorker.register('/sw.js').then(reg => {\n  console.log('Service Worker ลงทะเบียนสำเร็จ!', reg.scope);\n});\n\n// ใน sw.js สามารถดักจับ event 'fetch' เพื่อคืนค่าจาก Cache ได้",
        level: "Advanced",
    },
    {
        cardId: "05AD003",
        category: "Browser APIs & Performance",
        topic: "Shadow DOM",
        question:
            "Shadow DOM คืออะไร และช่วยแก้ปัญหาใดในการพัฒนา Web Components?",
        answer: "Shadow DOM คือเทคนิคในการสร้าง DOM Tree ลับซ้อนเข้าไปใน Element ปกติ ข้อดีคือมันจะทำ 'Encapsulation' (แยกส่วนอย่างเด็ดขาด) ทำให้ CSS และ JavaScript ที่อยู่ข้างใน Shadow DOM จะไม่รั่วไหลออกไปกวนหน้าเว็บหลัก และ CSS จากข้างนอกก็ทะลุเข้ามาไม่ได้",
        codeSnippet:
            "const host = document.querySelector('#host');\nconst shadow = host.attachShadow({ mode: 'open' });\n\nshadow.innerHTML = `<style>p { color: red; }</style><p>ความลับ</p>`;\n// <p> ทั่วไปข้างนอกเว็บจะไม่กลายเป็นสีแดง",
        level: "Advanced",
    },
    {
        cardId: "05AD004",
        category: "Browser APIs & Performance",
        topic: "Critical Rendering Path",
        question:
            "Critical Rendering Path (CRP) ประกอบด้วยขั้นตอนอะไรบ้างที่ Browser ใช้แปลง HTML/CSS ให้กลายเป็นพิกเซลบนหน้าจอ?",
        answer: "ประกอบด้วย 5 ขั้นตอนหลัก: 1. สร้าง DOM Tree (จาก HTML) 2. สร้าง CSSOM Tree (จาก CSS) 3. นำทั้งคู่มารวมกันเป็น Render Tree 4. Layout (คำนวณขนาดและตำแหน่งของทุก Element) และ 5. Paint (วาดพิกเซลสีลงบนหน้าจอ)",
        codeSnippet:
            "// การเข้าใจ CRP จะช่วยให้เราหลีกเลี่ยงการเขียน JS \n// ที่ไปกระตุ้นให้เกิด Layout หรือ Paint ซ้ำๆ (Reflow/Repaint) \n// ซึ่งเป็นตัวการที่ทำให้เว็บกระตุก",
        level: "Advanced",
    },
    {
        cardId: "05AD005",
        category: "Browser APIs & Performance",
        topic: "Garbage Collection (GC)",
        question:
            "ระบบ Garbage Collection ของ V8 Engine มักใช้อัลกอริทึมใดในการจัดการล้าง Memory?",
        answer: "ใช้อัลกอริทึม 'Mark-and-Sweep' โดยมันจะเริ่มจากราก (Root/Global) แล้วไต่ไปตาม Reference ต่างๆ เพื่อทำเครื่องหมาย (Mark) สิ่งที่ยังมีคนอ้างอิงถึง ส่วน Object ไหนที่ไม่มีเส้นโยงไปถึง (Unreachable) จะถูกกวาดทิ้ง (Sweep) เพื่อคืนพื้นที่ Memory",
        codeSnippet:
            "let hero = { name: 'Luke' };\nlet clone = hero; // มี 2 ตัวชี้ไปที่ Object เดียวกัน\n\nhero = null; \n// Object ยังไม่ถูกลบ เพราะ clone ยังอ้างอิงถึงอยู่ (Reachable)",
        level: "Advanced",
    },
    {
        cardId: "05AD006",
        category: "Browser APIs & Performance",
        topic: "Memory Leaks",
        question:
            "สาเหตุยอดฮิตที่ทำให้เกิด Memory Leaks (หน่วยความจำรั่วไหล) ใน JavaScript คืออะไร?",
        answer: "1) ประกาศ Global Variables พร่ำเพรื่อ 2) ลืมลบ Event Listeners (โดยเฉพาะใน Single Page Apps) 3) การใช้ Closure แบบไม่ระวัง (เก็บ Reference ข้อมูลขนาดใหญ่ไว้โดยไม่รู้ตัว) และ 4) การเก็บอ้างอิงของ DOM Element ที่ถูกลบออกจากหน้าจอไปแล้วไว้ในตัวแปร",
        codeSnippet:
            "let detachedNodes = [];\nfunction removeElement() {\n  const el = document.getElementById('item');\n  document.body.removeChild(el);\n  // ❌ พลาด! ดันเอา element ไปเก็บใน Array ต่อ ทำให้ GC ลบไม่ได้\n  detachedNodes.push(el); \n}",
        level: "Advanced",
    },
    {
        cardId: "05AD007",
        category: "Web Security",
        topic: "CORS (Cross-Origin Resource Sharing)",
        question: "CORS คืออะไร และมีไว้เพื่อป้องกันอะไร?",
        answer: "CORS เป็นกลไกความปลอดภัยของ Browser ที่ป้องกันไม่ให้เว็บหนึ่ง (เช่น โดเมน A) แอบยิง API ไปดูดข้อมูลจากอีกเว็บหนึ่ง (โดเมน B) โดยพละการ หากจะให้ยิงผ่าน เซิร์ฟเวอร์ของโดเมน B จะต้องแนบ Header (Access-Control-Allow-Origin) เพื่ออนุญาตอย่างชัดเจน",
        codeSnippet:
            "// หากไม่มี CORS Header จากฝั่ง Server \n// Browser จะบล็อกการอ่าน Response ทันทีเพื่อความปลอดภัย\nfetch('https://api.other-domain.com/data')\n  .catch(err => console.error('CORS Error!'));",
        level: "Advanced",
    },
    {
        cardId: "05AD008",
        category: "Web Security",
        topic: "XSS (Cross-Site Scripting)",
        question:
            "การโจมตีแบบ XSS คืออะไร และจะป้องกันใน JavaScript ได้อย่างไร?",
        answer: "XSS คือการที่แฮกเกอร์แอบฝัง Script อันตรายเข้าไปในหน้าเว็บเรา (เช่น พิมพ์แทรกมาในช่องคอมเมนต์) เพื่อขโมย Cookie หรือ Session ของ User คนอื่น การป้องกันหลักๆ คือ 'ต้องหนีอักขระพิเศษเสมอ (Escape/Sanitize)' ก่อนนำข้อความจากผู้ใช้ไปแสดงผลบนจอ",
        codeSnippet:
            "// ❌ อันตรายมาก! ถ้า user.bio คือ <script>โขมยรหัส()</script>\ndocument.getElementById('bio').innerHTML = user.bio;\n\n// ✅ ปลอดภัยกว่า (จะแสดงเป็นแค่ข้อความธรรมดา)\ndocument.getElementById('bio').textContent = user.bio;",
        level: "Advanced",
    },
    {
        cardId: "05AD009",
        category: "Web Security",
        topic: "Content Security Policy (CSP)",
        question:
            "CSP (Content Security Policy) ช่วยเพิ่มความปลอดภัยจาก XSS ได้อย่างไร?",
        answer: "CSP คือการกำหนดกฎ (ผ่าน HTTP Headers หรือ Meta tag) เพื่อบอกเบราว์เซอร์อย่างชัดเจนว่า 'อนุญาตให้โหลด Resource หรือรัน Script จากโดเมนไหนได้บ้าง' ถ้ามีการแอบโหลด Script จากเว็บแปลกปลอม หรือการเขียน Inline Script แทรกเข้ามา เบราว์เซอร์จะบล็อกทิ้งทันที",
        codeSnippet:
            "<!-- ตั้งค่าผ่าน Meta tag (รัน script ได้เฉพาะจากโดเมนตัวเองเท่านั้น) -->\n<meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'self'; script-src 'self'\">",
        level: "Advanced",
    },
    {
        cardId: "05AD010",
        category: "Web Security",
        topic: "CSRF (Cross-Site Request Forgery)",
        question: "การโจมตีแบบ CSRF คืออะไร ต่างจาก XSS อย่างไร?",
        answer: "CSRF คือการหลอกให้เหยื่อที่ล็อกอินค้างอยู่แล้ว กดลิงก์หรือปุ่มซ่อนรูป ซึ่งจะแอบยิง Request ไปทำธุรกรรมแทนเหยื่อ (เช่น โอนเงิน) โดยใช้ Cookie เดิมที่ฝังอยู่ ต่างจาก XSS ตรงที่ไม่ได้พยายามฝังโค้ดในเว็บเรา แต่พยายามอาศัย 'ความน่าเชื่อถือ' ที่ Browser มีต่อเหยื่อ (แก้ได้ด้วยการส่ง CSRF Token ไปกับทุก Request)",
        codeSnippet:
            "// การป้องกันแบบยุคใหม่ (SameSite Cookies)\n// การตั้งค่า SameSite=Lax หรือ Strict จะช่วยกันไม่ให้ Browser \n// แนบ Cookie ไปกับ Request ที่ยิงมาจากโดเมนอื่น (กัน CSRF ได้)\nSet-Cookie: session_id=xyz123; SameSite=Strict; Secure;",
        level: "Advanced",
    },

    // 6: Next-Gen ECMAScript & Binary Data
    {
        cardId: "06AD001",
        category: "Next-Gen JS & Binary",
        topic: "ArrayBuffer",
        question:
            "ArrayBuffer คืออะไร และมีบทบาทอย่างไรในการจัดการข้อมูลความเร็วสูง?",
        answer: "ArrayBuffer คือ Object ที่ใช้เป็นตัวแทนของ 'กล่องหน่วยความจำดิบความยาวคงที่' (Fixed-length raw binary data buffer) เราไม่สามารถเข้าไปแก้ไขหรืออ่านข้อมูลใน ArrayBuffer ตรงๆ ได้ แต่ต้องอ่านผ่านตัวกลางอย่าง TypedArray หรือ DataView มักใช้จัดการไฟล์รูปภาพ, วิดีโอ หรือติดต่อผ่าน WebSockets",
        codeSnippet:
            "// สร้าง Buffer ขนาด 8 ไบต์ (Memory ว่างเปล่า 8 ช่อง)\nconst buffer = new ArrayBuffer(8);\nconsole.log(buffer.byteLength); // 8",
        level: "Advanced",
    },
    {
        cardId: "06AD002",
        category: "Next-Gen JS & Binary",
        topic: "TypedArrays",
        question:
            "TypedArrays (เช่น Uint8Array, Int32Array) คืออะไร และต่างจาก Array ปกติอย่างไร?",
        answer: "TypedArrays ไม่ใช่ Array จริงๆ แต่เป็น 'View' ที่เข้าไปสวมทับ ArrayBuffer เพื่อกำหนดว่าให้มองข้อมูลดิบนั้นเป็นตัวเลขประเภทไหน (เช่น Uint8 = เลขฐานสิบไม่มีเครื่องหมายขนาด 8 บิต) ข้อดีคือมันทำงานได้เร็วระดับใกล้เคียงภาษา C เพราะขนาดข้อมูลคงที่และไม่มี overhead เหมือน Array ปกติ",
        codeSnippet:
            "const buffer = new ArrayBuffer(16);\n// มอง Buffer นี้เป็นชุดตัวเลข 32-bit Integer (ได้ 4 ช่องพอดี)\nconst int32View = new Int32Array(buffer);\nint32View[0] = 42;",
        level: "Advanced",
    },
    {
        cardId: "06AD003",
        category: "Next-Gen JS & Binary",
        topic: "DataView",
        question:
            "DataView มีความยืดหยุ่นกว่า TypedArray ในการอ่านข้อมูลดิบอย่างไร?",
        answer: "TypedArray จะบังคับให้ทั้ง Buffer ใช้ Data Type เดียวกันหมด แต่ DataView อนุญาตให้เรา 'เลือกอ่านและเขียนข้อมูลประเภทใดก็ได้ที่ตำแหน่งใดก็ได้' ใน Buffer เดียวกัน (Heterogeneous data) เหมาะสำหรับการแกะโครงสร้างไฟล์ (File Formats) หรือ Network Protocols ที่มีโครงสร้างซับซ้อน",
        codeSnippet:
            "const buffer = new ArrayBuffer(8);\nconst view = new DataView(buffer);\nview.setUint8(0, 255);  // เขียนเลข 8-bit ที่ตำแหน่งที่ 0\nview.setFloat32(1, 3.14); // เขียนเลขทศนิยม 32-bit ที่ตำแหน่งที่ 1",
        level: "Advanced",
    },
    {
        cardId: "06AD004",
        category: "Next-Gen JS & Binary",
        topic: "SharedArrayBuffer & Atomics",
        question:
            "SharedArrayBuffer ทำงานร่วมกับ Atomics Object เพื่อแก้ปัญหาอะไรในการทำ Multithreading?",
        answer: "SharedArrayBuffer ช่วยให้ Main Thread และ Web Workers สามารถแชร์เนื้อหน่วยความจำก้อนเดียวกันได้โดยตรง แต่การแชร์กันตรงๆ อาจเกิดปัญหาแย่งกันเขียนข้อมูล (Race Conditions) เราจึงต้องใช้ `Atomics` Object เพื่อช่วยล็อกคิวการอ่าน/เขียนให้ปลอดภัยและเป็นระเบียบ (Atomic operations)",
        codeSnippet:
            "const sharedBuffer = new SharedArrayBuffer(1024);\n// ใช้ Atomics เพื่อบวกค่าในหน่วยความจำช่องที่ 0 อย่างปลอดภัย\nAtomics.add(new Int32Array(sharedBuffer), 0, 1);",
        level: "Advanced",
    },
    {
        cardId: "06AD005",
        category: "Next-Gen JS & Binary",
        topic: "Temporal API",
        question:
            "ทำไมถึงมีการพัฒนา Temporal API ขึ้นมาแทนที่ Object `Date` ดั้งเดิม?",
        answer: "เพราะ Object `Date` ดั้งเดิมของ JS มีปัญหาเรื้อรัง เช่น แก้ไขค่าในตัวเองได้ง่าย (Mutable), จัดการเรื่อง Timezone และ Daylight Saving Time (DST) ได้แย่มาก Temporal API จึงถูกสร้างขึ้นมาเพื่อให้เป็นมาตรฐานใหม่ที่ Immutable, แยกประเภทชัดเจน (เช่น วันที่อย่างเดียว, เวลาอย่างเดียว) และฉลาดกว่าเดิมมาก",
        codeSnippet:
            "// ตัวอย่างระบบใหม่ (Immutable & Exact)\nconst today = Temporal.Now.plainDateISO();\nconst nextMonth = today.add({ months: 1 });",
        level: "Advanced",
    },
    {
        cardId: "06AD006",
        category: "Next-Gen JS & Binary",
        topic: "Records and Tuples",
        question: "แนวคิดของ Records และ Tuples ใน JavaScript ยุคใหม่คืออะไร?",
        answer: "เป็นฟีเจอร์ที่เพิ่มโครงสร้างข้อมูลแบบใหม่เข้ามา โดย Record คือ Object ที่เสมือนเป็น Primitive และ Tuple คือ Array ที่เสมือนเป็น Primitive คุณสมบัติเด่นคือพวกมัน 'Immutable' (แก้ไขไม่ได้) และถ้าเนื้อหาข้างในเหมือนกันเป๊ะ เมื่อนำมาเปรียบเทียบด้วยเครื่องหมาย === จะได้ผลลัพธ์เป็น true ทันที",
        codeSnippet:
            "// หมายเหตุ: ใช้สัญลักษณ์ # นำหน้า\nconst rc1 = #{ a: 1, b: 2 };\nconst rc2 = #{ a: 1, b: 2 };\nconsole.log(rc1 === rc2); // true! (ถ้าเป็น Object ปกติจะได้ false)",
        level: "Advanced",
    },
    {
        cardId: "06AD007",
        category: "Next-Gen JS & Binary",
        topic: "ShadowRealm API",
        question:
            "ShadowRealm API ถูกสร้างขึ้นมาเพื่อวัตถุประสงค์ใดในงานระดับสูง?",
        answer: "ShadowRealm ใช้สร้าง 'สภาพแวดล้อมจำลองระดับ Global' (Isolated Global Execution Context) ที่แยกออกจากหน้าเว็บหลักอย่างเด็ดขาด โค้ดที่รันใน ShadowRealm จะไม่สามารถเข้าถึง window, document หรือตัวแปรภายนอกได้เลย เหมาะสำหรับทำระบบ Sandbox รันโค้ดของ Third-party หรือทำระบบ Plugins",
        codeSnippet:
            "const realm = new ShadowRealm();\n// รันโค้ดแยกในโลกส่วนตัว และส่งเฉพาะผลลัพธ์ดิบกลับออกมา\nconst result = realm.evaluate(`function code() { return 42; }; code();`);",
        level: "Advanced",
    },
    {
        cardId: "06AD008",
        category: "Next-Gen JS & Binary",
        topic: "RegExp /v flag",
        question:
            "Flag `/v` ใน Regular Expressions (ES2024) แตกต่างจาก flag `/u` อย่างไร?",
        answer: "Flag `/v` (Unicode Sets) คือร่างพัฒนาขั้นสุดของ `/u` มันช่วยให้เราสามารถทำการคำนวณเซ็ตของตัวอักษรใน Regex ได้ เช่น การหาจุดร่วม (Intersection) หรือการหักลบ (Subtraction) ของกลุ่มตัวอักษร รวมถึงรองรับการจัดการกับอักขระ Emoji ที่ซับซ้อนได้อย่างสมบูรณ์แบบ",
        codeSnippet:
            "// หาเฉพาะตัวอักษรภาษาอังกฤษที่เป็นสระ (ใช้ && ในการหาตัวร่วม)\nconst regex = /[\\p{White_Space}&&[a-z]]/v;",
        level: "Advanced",
    },
    {
        cardId: "06AD009",
        category: "Next-Gen JS & Binary",
        topic: "JS Decorators",
        question:
            "JavaScript Decorators (Standard Stage 3+) มีหลักการทำงานอย่างไร?",
        answer: "Decorators คือฟังก์ชันพิเศษที่ใช้สำหรับ 'ดักจับและปรับแต่ง' พฤติกรรมของ Class, Method, Property หรือ Accessor โดยใช้สัญลักษณ์ `@` นำหน้า ช่วยให้เราสามารถแทรก Logic เช่น การทำ Logging, การเช็กสิทธิ์ (Auth), หรือการทำ Deprecate โค้ดได้โดยไม่ต้องเขียนโค้ดซ้ำซ้อนในคลาส",
        codeSnippet:
            "class Spaceship {\n  @logged // ใช้ Decorator ดักฟังการทำงานของ method\n  fly() {\n    console.log('Sparks flying!');\n  }\n}",
        level: "Advanced",
    },
    {
        cardId: "06AD010",
        category: "Next-Gen JS & Binary",
        topic: "Explicit Resource Management",
        question:
            "คีย์เวิร์ด `using` (Explicit Resource Management) ช่วยจัดการหน่วยความจำได้อย่างไร?",
        answer: "ใช้สำหรับจัดการทรัพยากรที่ต้องการการเคลียร์ทิ้งหลังใช้งาน (เช่น File Handles, DB Connections, WebSockets) เมื่อบล็อกของ Scope ทำงานเสร็จสิ้นลง (ไม่ว่าจะจบปกติหรือพังด้วย Error) ตัวแปรที่ประกาศด้วย `using` จะไปเรียกฟังก์ชันเคลียร์ตัวเอง (`[Symbol.dispose]`) ให้โดยอัตโนมัติทันที ทำให้ไม่ต้องเขียน try/finally ซ้ำๆ",
        codeSnippet:
            "function process() {\n  // เมื่อจบฟังก์ชัน ด้ามจับไฟล์จะปิดตัวเองอัตโนมัติ\n  using file = openFile('log.txt');\n  file.write('Hello Space');\n}",
        level: "Advanced",
    },

    // 7: Advanced Web APIs & System Integrations
    {
        cardId: "07AD001",
        category: "Advanced Web APIs",
        topic: "WebSockets vs SSE",
        question:
            "WebSockets กับ Server-Sent Events (SSE) ต่างกันอย่างไรในการสื่อสารแบบ Real-time?",
        answer: "WebSockets เป็นการสื่อสารแบบ 2 ทาง (Full-duplex) คุยโต้ตอบกันได้ตลอดเวลา ส่วน SSE เป็นการสื่อสารแบบทางเดียว (Uni-directional) ที่ Server เป็นฝ่ายส่งข้อมูลให้ Client ฝ่ายเดียวผ่านโปรโตคอล HTTP ปกติ (เหมาะกับระบบแจ้งเตือนหรือฟีดหุ้น)",
        codeSnippet:
            "// สร้างการเชื่อมต่อ WebSocket\nconst socket = new WebSocket('wss://api.example.com');\nsocket.onmessage = (event) => console.log('รับข้อมูล:', event.data);\nsocket.send('สวัสดี Server!'); // ส่งกลับได้",
        level: "Advanced",
    },
    {
        cardId: "07AD002",
        category: "Advanced Web APIs",
        topic: "WebRTC (Peer-to-Peer)",
        question: "เทคโนโลยี WebRTC แตกต่างจากการสตรีมมิ่งวิดีโอทั่วไปอย่างไร?",
        answer: "WebRTC เป็นการสื่อสารแบบ Peer-to-Peer (P2P) เบราว์เซอร์ของฝั่งผู้ใช้งานทั้งสองฝั่งสามารถส่งข้อมูลภาพ เสียง หรือไฟล์หากันได้ 'โดยตรง' โดยไม่ต้องวิ่งผ่าน Server กลาง (ลด Latency ได้มหาศาล มักใช้ในแอปประชุมสาย)",
        codeSnippet:
            "// สร้าง Peer Connection\nconst peerConnection = new RTCPeerConnection(servers);\n// ดึงกล้องและไมค์มาใส่ใน Connection เพื่อส่งไปให้อีกฝั่ง\npeerConnection.addTrack(videoTrack, localStream);",
        level: "Advanced",
    },
    {
        cardId: "07AD003",
        category: "Advanced Web APIs",
        topic: "IndexedDB vs localStorage",
        question:
            "IndexedDB มีความสามารถที่เหนือกว่า localStorage ในด้านใดบ้าง?",
        answer: "IndexedDB เป็นฐานข้อมูลแบบ NoSQL ภายในเบราว์เซอร์ที่เก็บข้อมูลได้ปริมาณมหาศาล (localStorage เก็บได้แค่ ~5MB) รองรับโครงสร้างข้อมูลที่ซับซ้อนอย่าง Object หรือ File/Blob, ทำงานแบบ Asynchronous (ไม่บล็อก UI), และมีระบบ Transaction",
        codeSnippet:
            "const request = indexedDB.open('AppDB', 1);\nrequest.onsuccess = (event) => {\n  const db = event.target.result;\n  console.log('ฐานข้อมูลพร้อมใช้งาน!');\n};",
        level: "Advanced",
    },
    {
        cardId: "07AD004",
        category: "Advanced Web APIs",
        topic: "Web Crypto API",
        question:
            "Web Crypto API มีไว้ทำอะไร และทำไมถึงควรใช้แทนไลบรารีเข้ารหัสทั่วไป?",
        answer: "เป็น API มาตรฐานของเบราว์เซอร์สำหรับงานเข้ารหัส ถอดรหัส และสร้าง Digital Signatures ทำงานในระดับ Native ของเบราว์เซอร์และสามารถสุ่มตัวเลขได้ปลอดภัยในระดับ Cryptography ซึ่งเร็วกว่าและปลอดภัยจากการถูกแทรกแซงมากกว่าการใช้ไลบรารี JS ภายนอก",
        codeSnippet:
            "// สุ่มตัวเลข 32-bit ให้ปลอดภัยระดับ Cryptography\nconst array = new Uint32Array(1);\nwindow.crypto.getRandomValues(array);\nconsole.log('ตัวเลขลับ:', array[0]);",
        level: "Advanced",
    },
    {
        cardId: "07AD005",
        category: "Advanced Web APIs",
        topic: "Canvas 2D vs WebGL",
        question:
            "เมื่อต้องการวาดกราฟิกบนเบราว์เซอร์ Canvas 2D Context แตกต่างจาก WebGL อย่างไร?",
        answer: "Canvas 2D ใช้สำหรับการวาดภาพ 2 มิติพื้นฐานซึ่งประมวลผลผ่าน CPU ส่วน WebGL เป็น API ที่ใช้คุยกับ GPU (การ์ดจอ) โดยตรงผ่านภาษา GLSL ทำให้สามารถเรนเดอร์กราฟิก 3 มิติ และคำนวณคณิตศาสตร์ขั้นสูงได้อย่างรวดเร็วกว่ามหาศาล",
        codeSnippet:
            "const canvas = document.querySelector('canvas');\nconst ctx2D = canvas.getContext('2d'); // ประมวลผลด้วย CPU\nconst gl = canvas.getContext('webgl'); // โยนงานให้ GPU",
        level: "Advanced",
    },
    {
        cardId: "07AD006",
        category: "Advanced Web APIs",
        topic: "WebGPU (The Future)",
        question: "WebGPU คืออะไร และมาแก้ปัญหาอะไรของ WebGL?",
        answer: "WebGPU เป็นมาตรฐานยุคใหม่ที่จะมาแทนที่ WebGL มันถูกออกแบบมาให้เข้าถึงสถาปัตยกรรมของการ์ดจอยุคใหม่ (เช่น Vulkan, Metal) ได้ลึกกว่า ช่วยให้การเรนเดอร์ภาพ รวมถึงการให้ GPU ช่วยประมวลผลข้อมูลหนักๆ (Compute Shaders) มีประสิทธิภาพสูงขึ้นมาก",
        codeSnippet:
            "// เริ่มต้นใช้งาน WebGPU (ถ้าเบราว์เซอร์รองรับ)\nconst adapter = await navigator.gpu.requestAdapter();\nconst device = await adapter.requestDevice();\nconsole.log('WebGPU พร้อมทำงาน!');",
        level: "Advanced",
    },
    {
        cardId: "07AD007",
        category: "Advanced Web APIs",
        topic: "AudioContext & Nodes",
        question:
            "สถาปัตยกรรมหลักของ Web Audio API (ที่ใช้สังเคราะห์เสียง) ทำงานอย่างไร?",
        answer: "ทำงานผ่านกลไกที่เรียกว่า Audio Routing Graph โดยเราต้องนำ Node ต่างๆ มาต่อกันเหมือนสายไฟ เช่น นำ Source Node (ตัวกำเนิดเสียง) มาต่อเข้ากับ Effect Node (ปรับระดับเสียงหรือ Reverb) และไปจบที่ Destination Node (ลำโพงของเบราว์เซอร์)",
        codeSnippet:
            "const ctx = new AudioContext();\nconst oscillator = ctx.createOscillator(); // กำเนิดเสียง\nconst gainNode = ctx.createGain(); // ปรับเสียง\n\noscillator.connect(gainNode);\ngainNode.connect(ctx.destination); // ต่อเข้าลำโพง\noscillator.start();",
        level: "Advanced",
    },
    {
        cardId: "07AD008",
        category: "Advanced Web APIs",
        topic: "Caching Strategies",
        question:
            "กลยุทธ์ Cache First กับ Network First ใน Service Worker เลือกใช้ต่างกันอย่างไร?",
        answer: "Cache First จะเช็กข้อมูลใน Cache ก่อน ถ้ามีก็ใช้เลย (เน้นความเร็วและออฟไลน์) เหมาะกับไฟล์รูปภาพ หรือ CSS ส่วน Network First จะพยายามดึงข้อมูลใหม่จากเน็ตก่อน ถ้าเน็ตหลุดหรือล่มถึงจะไปงัด Cache มาใช้ เหมาะกับข้อมูล API ที่ต้องการความสดใหม่เสมอ",
        codeSnippet:
            "// ตัวอย่างลอจิก Network First (ใน Service Worker)\nfetch(request).catch(() => caches.match(request));",
        level: "Advanced",
    },
    {
        cardId: "07AD009",
        category: "Advanced Web APIs",
        topic: "Web Bluetooth & WebUSB",
        question:
            "การใช้งาน Web Bluetooth API หรือ WebUSB API มีข้อจำกัดด้านความปลอดภัยที่สำคัญที่สุดคืออะไร?",
        answer: "API เหล่านี้จะทำงานได้ก็ต่อเมื่อ 1) เว็บรันอยู่บนโปรโตคอล HTTPS เท่านั้น และ 2) ต้องเกิดจากการกระทำของผู้ใช้ (User Gesture) เช่น การคลิกปุ่ม สคริปต์จะไม่สามารถแอบสแกนหาอุปกรณ์รอบตัวหรือแอบเชื่อมต่อเองโดยพลการได้",
        codeSnippet:
            "button.addEventListener('click', async () => {\n  // ต้องสั่งงานผ่าน Event การคลิกเท่านั้น\n  const device = await navigator.bluetooth.requestDevice({\n    acceptAllDevices: true\n  });\n});",
        level: "Advanced",
    },
    {
        cardId: "07AD010",
        category: "Advanced Web APIs",
        topic: "navigator.sendBeacon()",
        question:
            "ทำไมคำสั่ง navigator.sendBeacon() ถึงเหมาะกับการส่งข้อมูล Analytics ก่อนผู้ใช้ปิดหน้าเว็บ มากกว่า fetch()?",
        answer: "เมื่อผู้ใช้กดปิดหน้าเว็บหรือเปลี่ยน URL คำสั่ง fetch() แบบปกติมักจะถูกเบราว์เซอร์ยกเลิกทิ้งกลางคัน (Canceled) แต่ sendBeacon() เป็น API ที่เบราว์เซอร์ 'รับประกัน' ว่าจะนำข้อมูลไปส่งให้ Server ต่อจนสำเร็จอยู่เบื้องหลังแม้แท็บนั้นจะถูกปิดไปแล้วก็ตาม",
        codeSnippet:
            "window.addEventListener('unload', () => {\n  const analyticsData = JSON.stringify({ timeSpent: 120 });\n  // ยิงทิ้งไว้ เบราว์เซอร์จะจัดการส่งให้จนจบ\n  navigator.sendBeacon('/log', analyticsData);\n});",
        level: "Advanced",
    },

    // 8: WebAssembly, Architecture & Performance
    {
        cardId: "08AD001",
        category: "Architecture & Wasm",
        topic: "WebAssembly (Wasm)",
        question:
            "WebAssembly (Wasm) คืออะไร และจะถูกนำมาแทนที่ JavaScript หรือไม่?",
        answer: "Wasm เป็นฟอร์แมตไฟล์แบบไบนารี (Binary format) ที่รันบนเบราว์เซอร์ได้ด้วยความเร็วเกือบเท่า Native มันไม่ได้มาเพื่อ 'แทนที่' JS แต่มาเพื่อ 'ทำงานร่วมกัน' โดยให้ Wasm ประมวลผลคณิตศาสตร์หนักๆ (เช่น เกม 3D, ตัดต่อวิดีโอ) และส่งผลลัพธ์กลับมาให้ JS อัปเดตหน้าจอ",
        codeSnippet:
            "// JS สามารถโหลดและเรียกใช้ฟังก์ชันจากไฟล์ Wasm ได้\nWebAssembly.instantiateStreaming(fetch('math.wasm'))\n  .then(obj => {\n    console.log(obj.instance.exports.add(5, 10)); // เร็วทะลุนรก\n  });",
        level: "Advanced",
    },
    {
        cardId: "08AD002",
        category: "Architecture & Wasm",
        topic: "Tree Shaking",
        question:
            "กระบวนการ Tree Shaking ใน Module Bundlers (เช่น Webpack, Vite) คืออะไร?",
        answer: "เป็นกระบวนการตัด 'Dead Code' หรือโค้ดส่วนที่เขียนไว้แต่ไม่มีการถูกเรียกใช้งาน (import) ทิ้งไปตอนที่ทำการ Build โปรเจกต์ เพื่อลดขนาดไฟล์ JS ให้เล็กที่สุดก่อนส่งขึ้น Production (ข้อควรระวัง: จะทำงานได้สมบูรณ์ก็ต่อเมื่อใช้ ES Modules หรือ import/export เท่านั้น)",
        codeSnippet:
            "// ใน utils.js มี 2 ฟังก์ชัน\nexport const add = (a, b) => a + b;\nexport const sub = (a, b) => a - b;\n\n// ถ้าหน้าเว็บ import แค่ add() ตอน build ตัว sub() จะถูกเขย่าทิ้งไป",
        level: "Advanced",
    },
    {
        cardId: "08AD003",
        category: "Architecture & Wasm",
        topic: "SSR vs CSR",
        question:
            "Server-Side Rendering (SSR) แก้ปัญหาอะไรของ Client-Side Rendering (CSR)?",
        answer: "CSR (เช่น React ปกติ) จะส่งไฟล์ JS เปล่าๆ มาให้เบราว์เซอร์วาด UI เอง ทำให้หน้าเว็บโหลดช้าในตอนแรกและ SEO แย่ แต่ SSR (เช่น Next.js) จะประกอบ HTML จากฝั่ง Server ให้เสร็จก่อนแล้วค่อยส่งมา ทำให้ผู้ใช้เห็นเนื้อหาทันที และ Bot ของ Google ก็อ่านข้อมูลได้ครบถ้วน",
        codeSnippet:
            "// SSR มักจะมีฟังก์ชันดึงข้อมูลฝั่ง Server ก่อนเริ่มเรนเดอร์\nexport async function getServerSideProps() {\n  const res = await fetch('https://api.example.com/data');\n  const data = await res.json();\n  return { props: { data } }; // ส่ง HTML พร้อม Data ไปให้ Client\n}",
        level: "Advanced",
    },
    {
        cardId: "08AD004",
        category: "Architecture & Wasm",
        topic: "Hydration",
        question:
            "กระบวนการ Hydration ในเฟรมเวิร์กอย่าง React/Vue ทำหน้าที่อะไร?",
        answer: "เมื่อใช้ SSR เบราว์เซอร์จะได้รับ HTML นิ่งๆ (Static) มาแสดงผลก่อน จากนั้น Hydration คือกระบวนการที่ JavaScript ฝั่ง Client จะเข้าไป 'สวมทับ' โครงสร้าง HTML นั้น เพื่อแอบผูก Event Listeners และ Reactivity เข้าไป ทำให้ปุ่มต่างๆ กลับมากดได้และมีชีวิต (Interactive)",
        codeSnippet:
            "// ReactDOM.hydrate() จะไม่สร้าง DOM ใหม่ทั้งหมด \n// แต่มันจะไปตามหา DOM ที่ Server วาดไว้ แล้วฉีด Event เข้าไปแทน\nimport { hydrateRoot } from 'react-dom/client';\nhydrateRoot(document.getElementById('root'), <App />);",
        level: "Advanced",
    },
    {
        cardId: "08AD005",
        category: "Architecture & Wasm",
        topic: "Micro-Frontends",
        question:
            "สถาปัตยกรรม Micro-Frontends คืออะไร และเหมาะกับโปรเจกต์แบบไหน?",
        answer: "เป็นการนำแนวคิด Microservices ของฝั่ง Backend มาใช้กับ Frontend โดยหั่นหน้าเว็บขนาดใหญ่ออกเป็นส่วนเล็กๆ (เช่น แถบเมนูทีม A ทำด้วย React, ตะกร้าสินค้าทีม B ทำด้วย Vue) แล้วนำมาประกอบร่างกัน เหมาะกับบริษัทใหญ่ที่มีหลายทีมพัฒนา เพื่อลดการเกิด Code Conflict",
        codeSnippet:
            '<!-- คอนเซปต์การประกอบร่างผ่าน HTML -->\n<div id="header-micro-app"></div> <!-- รันด้วย React -->\n<div id="cart-micro-app"></div> <!-- รันด้วย Vue -->\n<script src="https://team-a.com/header.js"></script>',
        level: "Advanced",
    },
    {
        cardId: "08AD006",
        category: "Architecture & Wasm",
        topic: "V8 JIT Compiler",
        question:
            "JIT (Just-In-Time) Compiler ใน V8 Engine ทำให้ JavaScript ทำงานได้เร็วขึ้นได้อย่างไร?",
        answer: "V8 จะไม่ได้แปลง JS เป็น Machine Code ทีเดียวทั้งหมด แต่จะรันผ่าน Interpreter ก่อนเพื่อความรวดเร็ว หาก V8 สังเกตเห็นว่าโค้ดฟังก์ชันไหนถูกเรียกใช้งานซ้ำบ่อยๆ (Hot code) JIT Compiler จะแอบนำฟังก์ชันนั้นไปแปลงเป็น Machine Code และทำการ Optimize เพื่อให้การเรียกครั้งต่อไปเร็วขึ้นมหาศาล",
        codeSnippet:
            "function hotFunction(a, b) {\n  return a + b;\n}\n// ถ้าเราเรียกฟังก์ชันนี้ซ้ำๆ เป็นหมื่นครั้งด้วย Data type เดิม (เช่น Number) \n// V8 จะ Optimize มันให้รันเร็วระดับ Native",
        level: "Advanced",
    },
    {
        cardId: "08AD007",
        category: "Architecture & Wasm",
        topic: "Call Stack vs Memory Heap",
        question:
            "V8 Engine แบ่งการใช้งานระหว่าง Call Stack และ Memory Heap อย่างไร?",
        answer: "Call Stack ใช้เก็บข้อมูลแบบ Primitive (เช่น Number, String) และบริบทการทำงานของฟังก์ชัน (Execution Contexts) ซึ่งจะถูกเคลียร์ทันทีที่ฟังก์ชันรันจบ ส่วน Memory Heap คือพื้นที่ขนาดใหญ่ไร้ระเบียบ เอาไว้เก็บข้อมูลที่มีขนาดเปลี่ยนแปลงได้ (เช่น Object, Array) ซึ่งต้องรอ Garbage Collector มาตามลบ",
        codeSnippet:
            "function assignData() {\n  const age = 30; // เก็บใน Call Stack\n  const user = { name: 'Han' }; // ตัว Object ไปเก็บใน Heap \n  // (ส่วนตัวแปร user ใน Stack จะเก็บแค่ Reference ที่ชี้ไปหา Heap)\n}",
        level: "Advanced",
    },
    {
        cardId: "08AD008",
        category: "Architecture & Wasm",
        topic: "Mocking vs Stubbing",
        question:
            "ในการเขียน Automated Tests การทำ Mock ต่างจากการทำ Stub อย่างไร?",
        answer: "ทั้งคู่คือของปลอม (Test Doubles) แต่ Stub คือการสร้างฟังก์ชันที่ตอบกลับค่า 'ผลลัพธ์ตายตัว' เพื่อให้เทสต์ผ่านไปได้โดยไม่สนพฤติกรรม ส่วน Mock จะเป็นการจำลองพฤติกรรมเพื่อใช้ 'ตรวจสอบ (Verify)' ว่ามันถูกเรียกใช้งานกี่ครั้ง หรือถูกเรียกด้วยพารามิเตอร์อะไรบ้าง",
        codeSnippet:
            "// Stub: บังคับให้คืนค่า success เสมอ\napi.getUser = jest.fn().mockReturnValue('success');\n\n// Mock: ตรวจสอบพฤติกรรมว่าถูกเรียกใช้งานจริงไหม\nexpect(api.getUser).toHaveBeenCalledWith(101);",
        level: "Advanced",
    },
    {
        cardId: "08AD009",
        category: "Architecture & Wasm",
        topic: "Big O: O(n) vs O(1)",
        question:
            "การเข้าถึงข้อมูลใน Array กับ Object (หรือ Map) มี Time Complexity (Big O) ต่างกันอย่างไร?",
        answer: "การค้นหาข้อมูลใน Array (ที่ไม่เรียงลำดับ) ด้วย .find() หรือลูป จะใช้เวลา O(n) ยิ่งข้อมูลเยอะยิ่งหาช้า เพราะต้องเช็กทีละตัว แต่การดึงข้อมูลจาก Object/Map ด้วย Key จะใช้เวลา O(1) (Constant time) คือข้อมูลจะมีหลักล้านตัว ก็สามารถกระโดดไปหยิบเจอได้ในเวลาเท่าเดิมเสมอ",
        codeSnippet:
            "// O(n) - ช้าลงตามจำนวน item\nconst found = array.find(item => item.id === 999);\n\n// O(1) - เร็วคงที่เสมอ (ควรเปลี่ยนข้อมูลเป็น Object หากต้องค้นหาบ่อย)\nconst found = userMap['999'];",
        level: "Advanced",
    },
    {
        cardId: "08AD010",
        category: "Architecture & Wasm",
        topic: "Web Vitals (LCP, FID, CLS)",
        question:
            "Core Web Vitals ที่ Google ใช้เป็นเกณฑ์วัดคุณภาพเว็บประกอบด้วยตัวชี้วัดใดบ้าง?",
        answer: "ประกอบด้วย 3 เสาหลัก: 1) LCP (Largest Contentful Paint) วัดความเร็วในการโหลดชิ้นส่วนที่ใหญ่ที่สุดบนจอ 2) FID (First Input Delay) วัดความหน่วงเวลาผู้ใช้กดปุ่มครั้งแรก และ 3) CLS (Cumulative Layout Shift) วัดความนิ่งของหน้าจอ ว่ามี Layout กระโดดหรือเลื่อนตอนภาพโหลดเสร็จหรือไม่",
        codeSnippet:
            "// การทำความเข้าใจ Web Vitals และการ Optimize JS/CSS \n// คือกุญแจสำคัญสู่การทำ SEO ในยุคปัจจุบัน",
        level: "Advanced",
    },
];
