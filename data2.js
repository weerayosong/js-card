const jsKnowledgeDataIntermediate = [
    // ****************************************************************
    // ****************************************************************
    // index
    // 1: Advanced Scope & Execution Context (Hoisting เชิงลึก, Lexical Environment, Call Stack)
    // 2: Advanced Closures & Currying (การประยุกต์ใช้ Closure, Data Privacy, Currying)
    // 3: The this Keyword & Binding (กฎการเรียกใช้ this, call(), apply(), bind())
    // 4: Object-Oriented JS (OOP) (Prototypes, Prototypal Inheritance, Property Descriptors)
    // 5: Advanced Asynchronous JS (Event Loop, Microtasks/Macrotasks, Promise Combinators เช่น Promise.all)
    // 6: Functional Programming Concepts (Pure Functions, Immutability, Higher-Order Functions)
    // 7: Advanced DOM & Browser APIs (Intersection Observer, Web Workers, Mutation Observer)
    // 8: Error Handling & Modules (Custom Errors, ES Modules, Memory Leaks)
    // ****************************************************************
    // ****************************************************************

    // 1: Advanced Scope & Execution Context (Hoisting เชิงลึก, Lexical Environment, Call Stack)
    {
        cardId: "01LI001",
        category: "Scope & Execution Context",
        topic: "Execution Context",
        question:
            "Execution Context ใน JavaScript คืออะไร และมีกี่ประเภทหลักๆ?",
        answer: "มันคือ 'สภาพแวดล้อม' (Environment) ที่โค้ด JS ถูกประเมินและรัน มี 2 ประเภทหลักคือ Global Execution Context (ถูกสร้างขึ้นทันทีตอนเริ่มรันไฟล์) และ Function Execution Context (ถูกสร้างใหม่ทุกครั้งที่มีการเรียกใช้ฟังก์ชัน)",
        codeSnippet:
            "// เมื่อรันไฟล์ JS จะสร้าง Global Context\nconsole.log('Global Context');\nfunction run() {\n  // เมื่อเรียกใช้ จะสร้าง Function Context ใหม่\n}\nrun();",
        level: "Intermediate",
    },
    {
        cardId: "01LI002",
        category: "Scope & Execution Context",
        topic: "The Call Stack",
        question: "Call Stack ทำงานอย่างไรในการจัดการ Execution Context?",
        answer: "ทำงานแบบ LIFO (Last In, First Out) เมื่อมีการเรียกฟังก์ชัน Context ของฟังก์ชันนั้นจะถูกดัน (Push) ลงใน Stack และเมื่อฟังก์ชันทำงานเสร็จ Context นั้นจะถูกดึง (Pop) ออก เพื่อให้โค้ดทำงานต่อใน Context ก่อนหน้า",
        codeSnippet:
            "function first() { second(); }\nfunction second() { console.log('Top of stack'); }\nfirst(); \n// ลำดับ Stack: [Global] -> [first] -> [second]",
        level: "Intermediate",
    },
    {
        cardId: "01LI003",
        category: "Scope & Execution Context",
        topic: "Creation vs Execution Phase",
        question:
            "Execution Context มีขั้นตอนการทำงาน (Phases) เบื้องหลังอย่างไรบ้าง?",
        answer: "แบ่งเป็น 2 เฟส: 1) Creation Phase (จองหน่วยความจำให้ตัวแปร/ฟังก์ชัน, สร้าง Scope, กำหนดค่า 'this') และ 2) Execution Phase (รันโค้ดทีละบรรทัดและกำหนดค่าจริงให้ตัวแปรที่จองไว้)",
        codeSnippet:
            "// Creation Phase: มองเห็น a เป็น undefined และรู้จัก fn()\n// Execution Phase: กำหนด a = 10 และรันฟังก์ชัน fn\nvar a = 10;\nfunction fn() {}",
        level: "Intermediate",
    },
    {
        cardId: "01LI004",
        category: "Scope & Execution Context",
        topic: "Temporal Dead Zone (TDZ)",
        question: "Temporal Dead Zone (TDZ) คืออะไร เกิดขึ้นตอนไหน?",
        answer: "เป็นช่วงเวลาตั้งแต่ Block Scope เริ่มทำงาน ไปจนกว่าบรรทัดที่ประกาศ let หรือ const จะถูกรัน หากเราพยายามเรียกใช้ตัวแปรในช่วงเวลานี้ (ก่อนบรรทัดประกาศ) จะทำให้เกิด ReferenceError ทันที",
        codeSnippet:
            "{\n  // เริ่มเข้าสู่ TDZ ของตัวแปร x\n  // console.log(x); // ReferenceError พัง!\n  let x = 5; // จบระยะ TDZ ของ x\n  console.log(x); // 5\n}",
        level: "Intermediate",
    },
    {
        cardId: "01LI005",
        category: "Scope & Execution Context",
        topic: "Hoisting (Deep Dive)",
        question:
            "Hoisting ปฏิบัติต่อ Function Declaration กับ ตัวแปร (var) ต่างกันอย่างไรใน Creation Phase?",
        answer: "Function Declaration จะถูกยกขึ้นไปพร้อมกับ 'เนื้อหาฟังก์ชันทั้งหมด' ทำให้เรียกใช้งานก่อนบรรทัดประกาศได้สมบูรณ์ แต่ var จะถูกยกไปแค่ 'ชื่อตัวแปร' และใส่ค่าเริ่มต้นเป็น undefined ให้ ทำให้ถ้าเรียกใช้ก่อนจะได้ค่า undefined",
        codeSnippet:
            "console.log(myVar); // ได้ undefined (ไม่พัง)\nmyFunc(); // ได้ 'Hello' (ทำงานได้จริง)\n\nvar myVar = 10;\nfunction myFunc() { console.log('Hello'); }",
        level: "Intermediate",
    },
    {
        cardId: "01LI006",
        category: "Scope & Execution Context",
        topic: "Lexical Environment",
        question: "Lexical Environment ในระบบ Scope ประกอบด้วยอะไรบ้าง?",
        answer: "ประกอบด้วย 2 ส่วนหลักคือ 1) Environment Record (ฐานข้อมูลที่เก็บตัวแปรและฟังก์ชันใน Scope นั้น) และ 2) Reference to Outer Environment (ตัวชี้ไปยัง Scope ชั้นนอกที่ครอบมันอยู่ เพื่อใช้หาตัวแปรที่ไม่เจอในตัวเอง)",
        codeSnippet:
            "const outer = 'A';\nfunction inner() {\n  // Record มีแค่ innerVar\n  // Outer Reference ชี้ไปหา Global เพื่อหา outer\n  const innerVar = 'B'; \n}",
        level: "Intermediate",
    },
    {
        cardId: "01LI007",
        category: "Scope & Execution Context",
        topic: "The Scope Chain",
        question: "กลไกของ Scope Chain ทำงานอย่างไรเมื่อ JS พยายามหาค่าตัวแปร?",
        answer: "JS Engine จะหาตัวแปรใน Scope ปัจจุบันก่อน ถ้าไม่เจอ มันจะไต่ตาม Outer Reference (Scope Chain) ออกไปหาใน Scope ชั้นนอกทีละชั้นไปเรื่อยๆ จนกว่าจะเจอ หากไปจนถึง Global Scope แล้วยังไม่เจอ จะเกิด ReferenceError",
        codeSnippet:
            "let a = 1;\nfunction f1() {\n  // f2 ไต่หา 'a' จากตัวเอง -> ไป f1 -> ไปโผล่ Global\n  function f2() { console.log(a); } \n  f2();\n}\nf1();",
        level: "Intermediate",
    },
    {
        cardId: "01LI008",
        category: "Scope & Execution Context",
        topic: "Lexical Scoping",
        question: "JavaScript ใช้กลไก Lexical Scoping หมายความว่าอย่างไร?",
        answer: "ขอบเขตของตัวแปรถูกกำหนดโดย 'ตำแหน่งที่มันถูกพิมพ์ในซอร์สโค้ด' (Lexical) ไม่ใช่ตำแหน่งที่มันถูกเรียกใช้งาน (Dynamic) ฟังก์ชันจะจดจำ Scope ภายนอกของมันตั้งแต่ตอนที่ถูกสร้างขึ้นมาเสมอ",
        codeSnippet:
            "const x = 'Global';\nfunction printX() { console.log(x); }\nfunction run() {\n  const x = 'Local';\n  printX(); // พิมพ์ 'Global' ตามตำแหน่งที่ประกาศ printX\n}\nrun();",
        level: "Intermediate",
    },
    {
        cardId: "01LI009",
        category: "Scope & Execution Context",
        topic: "Variable Shadowing",
        question: "Variable Shadowing คืออะไร และมีผลอย่างไร?",
        answer: "คือการประกาศตัวแปรใน Scope ชั้นในให้มีชื่อซ้ำกับตัวแปรใน Scope ชั้นนอก ทำให้ตัวแปรชั้นใน 'บดบัง' (Shadow) ตัวแปรชั้นนอก เวลาอ้างอิงถึงชื่อนี้ JS จะดึงค่าจากชั้นในมาใช้เสมอโดยไม่แก้ค่าตัวนอก",
        codeSnippet:
            "let num = 100;\nfunction shadow() {\n  let num = 50; // Shadow ตัวนอก\n  console.log(num); // 50\n}\nshadow();\nconsole.log(num); // 100 (ตัวนอกยังปลอดภัย)",
        level: "Intermediate",
    },
    {
        cardId: "01LI010",
        category: "Scope & Execution Context",
        topic: "Global Leaks & Strict Mode",
        question:
            "จะเกิดอะไรขึ้นถ้าเรากำหนดค่าให้ตัวแปรที่ยังไม่ได้ประกาศ (ลืมใส่ var/let/const)?",
        answer: "ในโหมดปกติ JS จะสร้างตัวแปรนั้นให้ใหม่ใน Global Scope อัตโนมัติ (เกิด Global Leak ซึ่งเป็นบั๊กที่หาเจอยาก) แต่ถ้าเปิดใช้ 'use strict'; มันจะสกัดกั้นและแจ้งเตือน ReferenceError ทันที",
        codeSnippet:
            "function sloppy() {\n  leak = 'I am global now!'; // รั่วไหลไปสู่ Global\n}\nfunction strict() {\n  'use strict';\n  safe = 'Error!'; // ReferenceError ช่วยเตือนให้\n}",
        level: "Intermediate",
    },

    // 2: Advanced Closures & Currying (การประยุกต์ใช้ Closure, Data Privacy, Currying)
    {
        cardId: "02LI001",
        category: "Advanced Closures",
        topic: "Closures & Memory (Heap)",
        question:
            "Closure เกิดขึ้นได้อย่างไรเมื่อมองในมุมของ Lexical Environment?",
        answer: "เมื่อฟังก์ชันถูกสร้างขึ้น มันจะแอบเก็บตัวชี้ (Reference) ไปยัง Lexical Environment ของ Scope ภายนอกไว้ด้วยเสมอ ทำให้แม้ฟังก์ชันภายนอกจะจบการทำงานและถูก Pop ออกจาก Call Stack ไปแล้ว แต่ตัวแปรที่ถูกอ้างอิงจะยังคงอยู่รอดใน Memory (Heap) ไม่ถูกทำลาย",
        codeSnippet:
            "function makeFunc() {\n  let name = 'JS';\n  // ฟังก์ชันลูกจำ Reference ของ name ไว้\n  return function() { console.log(name); }\n}\nconst myFunc = makeFunc();\nmyFunc(); // 'JS'",
        level: "Intermediate",
    },
    {
        cardId: "02LI002",
        category: "Advanced Closures",
        topic: "Data Privacy (Encapsulation)",
        question:
            "เราสามารถใช้ Closure เพื่อทำ Data Privacy (ซ่อนตัวแปรไม่ให้ถูกแก้จากภายนอก) ได้อย่างไร?",
        answer: "โดยการสร้างตัวแปรไว้ในฟังก์ชันภายนอก และ return เฉพาะฟังก์ชันภายในที่ทำหน้าที่อ่านหรือแก้ไข (Getter/Setter) โค้ดจากภายนอกจะไม่สามารถแตะต้องหรือเรียกใช้ตัวแปรเหล่านั้นได้โดยตรงเลย ช่วยป้องกันการโดนเขียนทับแบบไม่ตั้งใจ",
        codeSnippet:
            "function createCounter() {\n  let count = 0; // ตัวแปรลับ\n  return {\n    inc: () => ++count,\n    get: () => count\n  };\n}\nconst c = createCounter();\nconsole.log(c.count); // undefined (เข้าถึงไม่ได้)",
        level: "Intermediate",
    },
    {
        cardId: "02LI003",
        category: "Advanced Closures",
        topic: "Closures in Loops (The 'var' issue)",
        question:
            "ปัญหาคลาสสิกเวลาใช้ Closure (เช่น setTimeout) ภายในลูป for ที่ประกาศด้วย var คืออะไร และแก้อย่างไร?",
        answer: "var เป็น Function Scope ทำให้ทุกรอบของลูปแชร์ตัวแปรตัวเดียวกัน พอ Callback ทำงานทีหลัง ลูปก็รันจบไปแล้ว ค่าที่ได้จึงเป็นค่าสุดท้ายเสมอ วิธีแก้ที่ง่ายที่สุดและทันสมัยคือเปลี่ยน var เป็น let (Block Scope) เพื่อสร้าง Environment ใหม่ในทุกๆ รอบ",
        codeSnippet:
            "// พิมพ์ 4, 4, 4\nfor (var i = 1; i <= 3; i++) {\n  setTimeout(() => console.log(i), 100);\n}\n// เปลี่ยน var เป็น let จะพิมพ์ 1, 2, 3 ตามที่หวัง",
        level: "Intermediate",
    },
    {
        cardId: "02LI004",
        category: "Advanced Closures",
        topic: "Memoization Pattern",
        question: "Memoization คืออะไร และใช้ Closure มาช่วยสร้างอย่างไร?",
        answer: "Memoization คือเทคนิคการจำ (Cache) ผลลัพธ์ของฟังก์ชันที่คำนวณหนักๆ ไว้ ถ้าเรียกด้วยค่าเดิมจะคืนผลลัพธ์เก่าทันที เราใช้ Closure เพื่อสร้าง Object ไว้เก็บผลลัพธ์ ให้คงอยู่ข้ามการเรียกฟังก์ชันในแต่ละครั้ง",
        codeSnippet:
            "function memoize() {\n  const cache = {};\n  return function(n) {\n    if(n in cache) return cache[n];\n    cache[n] = n * 100; // สมมติว่าคำนวณนานมาก\n    return cache[n];\n  }\n}",
        level: "Intermediate",
    },
    {
        cardId: "02LI005",
        category: "Currying & Composition",
        topic: "Partial Application",
        question: "Partial Application คืออะไรใน JavaScript?",
        answer: "คือการนำฟังก์ชันที่รับหลาย Arguments มากดล็อก (Fix) ค่า Argument บางตัวเอาไว้ล่วงหน้า แล้วได้ฟังก์ชันใหม่ที่รอรับ Argument ที่เหลือ มักใช้ประยุกต์คู่กับฟังก์ชัน .bind()",
        codeSnippet:
            "function multiply(a, b) {\n  return a * b;\n}\n// ล็อก a = 2 เสมอ (null คือ this context)\nconst double = multiply.bind(null, 2);\nconsole.log(double(5)); // 10",
        level: "Intermediate",
    },
    {
        cardId: "02LI006",
        category: "Currying & Composition",
        topic: "Currying Concept",
        question: "Currying แตกต่างจาก Partial Application อย่างไร?",
        answer: "Currying คือการแปลงฟังก์ชันที่รับหลาย Argument พร้อมกัน ให้กลายเป็น 'เชนของฟังก์ชัน' (Nested functions) ที่รับเพียง 1 Argument ต่อครั้ง ซ้อนกันไปเรื่อยๆ จนกว่าจะครบตามจำนวน (เช่น f(a,b,c) กลายเป็น f(a)(b)(c))",
        codeSnippet:
            "// แบบปกติ: add(1, 2, 3)\nfunction curryAdd(a) {\n  return function(b) {\n    return function(c) { return a + b + c; }\n  }\n}\nconsole.log(curryAdd(1)(2)(3)); // 6",
        level: "Intermediate",
    },
    {
        cardId: "02LI007",
        category: "Currying & Composition",
        topic: "Currying (Arrow Functions)",
        question:
            "การเขียนฟังก์ชันแบบ Currying ให้สั้นและคลีนขึ้นด้วย Arrow Function ทำได้อย่างไร?",
        answer: "สามารถใช้ Arrow Function ต่อกันไปเรื่อยๆ เพื่อคืนค่าฟังก์ชันย่อยออกมาได้ทันที (Implicit Return) ทำให้โค้ดที่ดูซับซ้อนสั้นลงเหลือเพียงบรรทัดเดียว",
        codeSnippet:
            "const curryAdd = a => b => c => a + b + c;\n\nconsole.log(curryAdd(10)(20)(30)); // 60",
        level: "Intermediate",
    },
    {
        cardId: "02LI008",
        category: "Currying & Composition",
        topic: "Practical Currying",
        question: "ประโยชน์ของการทำ Currying ในการเขียนโค้ดใช้งานจริงคืออะไร?",
        answer: "ช่วยให้เราสร้างฟังก์ชันที่นำกลับมาใช้ใหม่ได้ง่ายขึ้น (Reusable/Factory) โดยเฉพาะตอนทำ Data Filtering หรือลดความซ้ำซ้อนของการรับพารามิเตอร์เดิมๆ บ่อยๆ",
        codeSnippet:
            "// สร้าง Template กรองข้อมูลล่วงหน้า\nconst filterBy = key => value => array => \n  array.filter(obj => obj[key] === value);\n\n// สร้างฟังก์ชันเฉพาะกิจ\nconst findJedi = filterBy('role')('Jedi');\nconst result = findJedi(charactersArray);",
        level: "Intermediate",
    },
    {
        cardId: "02LI009",
        category: "Currying & Composition",
        topic: "Function Composition",
        question: "Function Composition คืออะไร?",
        answer: "คือแนวคิดการนำผลลัพธ์ของฟังก์ชันหนึ่ง ส่งต่อไปเป็น Argument ให้กับอีกฟังก์ชันหนึ่งเป็นทอดๆ มักจะทำงานจากขวาไปซ้าย (หรือในวงเล็บในสุดออกมานอกสุด) ช่วยลดการสร้างตัวแปรชั่วคราวที่ไม่จำเป็น",
        codeSnippet:
            "const add2 = x => x + 2;\nconst multiply3 = x => x * 3;\n\n// นำผลจากคูณ 3 ไปเข้าฟังก์ชันบวก 2 ต่อ\nconst calc = x => add2(multiply3(x));\nconsole.log(calc(5)); // (5*3)+2 = 17",
        level: "Intermediate",
    },
    {
        cardId: "02LI010",
        category: "Advanced Closures",
        topic: "The Module Pattern (ES5)",
        question:
            "Module Pattern ในยุคก่อนมี ES Modules นิยมใช้ Closure คู่กับ IIFE เพื่อวัตถุประสงค์ใด?",
        answer: "เพื่อสร้าง Public/Private API ภายในไฟล์เดียวกัน โดยใช้ IIFE ครอบเพื่อไม่ให้ตัวแปรรั่วไหล และ return คืนค่าออกมาเฉพาะฟังก์ชันหรือ Object (Public) ที่ยอมให้ภายนอกเรียกใช้ผ่าน Closure ได้เท่านั้น",
        codeSnippet:
            "const AuthModule = (function() {\n  let privateToken = 'xyz_123'; // ภายนอกมองไม่เห็น\n  return {\n    login: () => console.log('Logged in'),\n    getToken: () => privateToken // Public API\n  };\n})();",
        level: "Intermediate",
    },

    //3: The this Keyword & Binding (กฎการเรียกใช้ this, call(), apply(), bind())
    {
        cardId: "03LI001",
        category: "The 'this' Keyword",
        topic: "Default Binding",
        question:
            "กฎ Default Binding ของ 'this' คืออะไร เมื่อเรียกใช้ Regular Function ธรรมดา?",
        answer: "เมื่อเรียกใช้ฟังก์ชันทั่วไป (ไม่ได้เรียกผ่าน Object) ค่า 'this' จะชี้ไปที่ Global Object (เช่น window ในเบราว์เซอร์) แต่ถ้าอยู่ในโหมด 'use strict' ค่า 'this' จะกลายเป็น undefined ทันที",
        codeSnippet:
            "function sayHi() {\n  console.log(this);\n}\nsayHi(); // Window (หรือ undefined ใน strict mode)",
        level: "Intermediate",
    },
    {
        cardId: "03LI002",
        category: "The 'this' Keyword",
        topic: "Implicit Binding",
        question: "กฎ Implicit Binding ทำงานอย่างไรเวลาเรียก Method ใน Object?",
        answer: "เมื่อฟังก์ชันถูกเรียกใช้งานโดยมี Object อยู่ด้านหน้าจุด ( . ) เช่น obj.method() ค่า 'this' ภายในฟังก์ชันนั้นจะชี้ไปหา 'ตัว Object ที่อยู่หน้าจุด' เสมอ",
        codeSnippet:
            "const user = {\n  name: 'Ong',\n  greet() {\n    console.log(`Hi, ${this.name}`);\n  }\n};\nuser.greet(); // 'this' ชี้ไปที่ user -> 'Hi, Ong'",
        level: "Intermediate",
    },
    {
        cardId: "03LI003",
        category: "The 'this' Keyword",
        topic: "Explicit Binding (call / apply)",
        question:
            "คำสั่ง .call() และ .apply() แตกต่างกันอย่างไรในการบังคับ (Explicit) ค่า this?",
        answer: "ทั้งคู่ใช้เพื่อบังคับให้ 'this' ชี้ไปที่ Object ที่เรากำหนด (อาร์กิวเมนต์ตัวแรก) ทันทีที่เรียกฟังก์ชัน ต่างกันที่ .call() จะรับอาร์กิวเมนต์ที่เหลือแบบเรียงตัว (comma-separated) ส่วน .apply() จะรับอาร์กิวเมนต์ที่เหลือเป็น Array",
        codeSnippet:
            "const person = { name: 'Sith' };\nfunction introduce(lang, exp) {\n  console.log(`${this.name} codes ${lang} for ${exp}yrs`);\n}\nintroduce.call(person, 'JS', 14);\nintroduce.apply(person, ['JS', 14]);",
        level: "Intermediate",
    },
    {
        cardId: "03LI004",
        category: "The 'this' Keyword",
        topic: "Hard Binding (bind)",
        question: "คำสั่ง .bind() แตกต่างจาก .call() และ .apply() อย่างไร?",
        answer: ".bind() จะไม่ได้เรียกใช้ฟังก์ชันทันที แต่มันจะ 'สร้างและคืนค่าฟังก์ชันก้อนใหม่' ที่มีการล็อกค่า 'this' เอาไว้อย่างถาวร ไม่ว่าจะนำฟังก์ชันใหม่นี้ไปเรียกใช้ที่ไหนหรือเมื่อไหร่ 'this' ก็จะไม่เปลี่ยน",
        codeSnippet:
            "const module = { x: 42, getX: function() { return this.x; } };\nconst unboundGetX = module.getX;\nconsole.log(unboundGetX()); // undefined (หลุด Scope)\n\nconst boundGetX = unboundGetX.bind(module);\nconsole.log(boundGetX()); // 42",
        level: "Intermediate",
    },
    {
        cardId: "03LI005",
        category: "The 'this' Keyword",
        topic: "new Binding",
        question:
            "เมื่อใช้คีย์เวิร์ด 'new' เรียกฟังก์ชัน (Constructor) ค่า 'this' จะชี้ไปที่ไหน?",
        answer: "เมื่อใช้ 'new' JS จะสร้าง Object ว่างๆ ก้อนใหม่ขึ้นมาเบื้องหลัง และผูกค่า 'this' ภายในฟังก์ชันนั้นให้ชี้ไปที่ Object ก้อนใหม่นั้นทันที จากนั้นจะคืนค่า Object นั้นกลับออกมาเมื่อทำงานเสร็จ",
        codeSnippet:
            "function Developer(name) {\n  this.name = name;\n  this.role = 'Frontend';\n}\nconst dev1 = new Developer('Ong');\nconsole.log(dev1.name); // 'Ong'",
        level: "Intermediate",
    },
    {
        cardId: "03LI006",
        category: "The 'this' Keyword",
        topic: "Lexical 'this' (Arrow Functions)",
        question:
            "ทำไมถึงห้ามใช้ Arrow Function เป็น Method ภายใน Object หากต้องการอ้างอิงถึง 'this' ของ Object นั้น?",
        answer: "เพราะ Arrow Function 'ไม่มี this เป็นของตัวเอง' มันจะข้ามขอบเขตตัวเองและไปดึง (Inherit) ค่า 'this' มาจาก Lexical Scope ภายนอกสุดตอนที่มันถูกสร้างขึ้น (มักจะกลายเป็น Window/Global แทน)",
        codeSnippet:
            "const user = {\n  name: 'Luke',\n  greet: () => {\n    console.log(this.name); // undefined เพราะ this คือ Window\n  }\n};\nuser.greet();",
        level: "Intermediate",
    },
    {
        cardId: "03LI007",
        category: "The 'this' Keyword",
        topic: "Losing 'this' in Callbacks",
        question:
            "ปัญหา 'this' หาย (Losing Context) เมื่อส่ง Method ไปเป็น Callback เช่น ใน setTimeout เกิดจากอะไร?",
        answer: "เกิดจากการที่เราส่งผ่านไปแค่ 'ตัวฟังก์ชันเปล่าๆ' ไม่ได้แนบ Object ต้นทาง (ตัวที่อยู่หน้าจุด) ตามไปด้วย เมื่อ setTimeout นำฟังก์ชันไปเรียกใช้ทีหลัง มันจึงตกอยู่ภายใต้กฎ Default Binding (กลายเป็น Window/undefined)",
        codeSnippet:
            "const timer = {\n  msg: 'Time is up!',\n  show() { console.log(this.msg); }\n};\n// this หาย กลายเป็น undefined\nsetTimeout(timer.show, 1000);",
        level: "Intermediate",
    },
    {
        cardId: "03LI008",
        category: "The 'this' Keyword",
        topic: "Fixing lost 'this'",
        question:
            "เราจะแก้ปัญหา Losing 'this' เวลาโยน Method เข้าไปเป็น Callback ได้อย่างไรบ้าง?",
        answer: "วิธีที่นิยมที่สุดคือ 1) ใช้ .bind(this) ต่อท้ายตอนส่งฟังก์ชัน หรือ 2) ใช้ Arrow Function มาครอบเพื่ออาศัยคุณสมบัติ Lexical 'this' ในการจดจำ Context ของ Scope ภายนอก",
        codeSnippet:
            "// วิธีที่ 1: ใช้ bind\nsetTimeout(timer.show.bind(timer), 1000);\n\n// วิธีที่ 2: ครอบด้วย Arrow Function\nsetTimeout(() => timer.show(), 1000);",
        level: "Intermediate",
    },
    {
        cardId: "03LI009",
        category: "The 'this' Keyword",
        topic: "'this' in Event Listeners",
        question:
            "ใน DOM Event Listeners ค่า 'this' ภายใน Regular Function Callback จะชี้ไปที่ไหน?",
        answer: "ตามมาตรฐานของ DOM ค่า 'this' จะถูกผูก (Bind) ให้ชี้ไปที่ 'HTML Element ที่เป็นคนจุดชนวน Event นั้นขึ้นมา' (มีค่าเท่ากับ e.currentTarget เสมอ) ยกเว้นว่าจะใช้ Arrow Function ซึ่ง this จะหลุดไป Global ทันที",
        codeSnippet:
            "const btn = document.querySelector('button');\nbtn.addEventListener('click', function(e) {\n  console.log(this === e.currentTarget); // true\n  this.style.color = 'red'; // เปลี่ยนสีปุ่มได้เลย\n});",
        level: "Intermediate",
    },
    {
        cardId: "03LI010",
        category: "The 'this' Keyword",
        topic: "Rules of Precedence",
        question:
            "หากมีการใช้กฎของ 'this' ซ้อนทับกันหลายข้อ กฎข้อไหนมีอำนาจสูงสุด (ลำดับความสำคัญ)?",
        answer: "ลำดับความสำคัญจากสูงไปต่ำคือ: \n1. 'new' Binding (สร้าง Object ใหม่เสมอ)\n2. Explicit/Hard Binding (call, apply, bind)\n3. Implicit Binding (เรียกผ่าน Object)\n4. Default Binding (Window/undefined)",
        codeSnippet:
            "function foo() { console.log(this.a); }\nconst obj1 = { a: 2, foo: foo };\nconst obj2 = { a: 3 };\n\n// Explicit ชนะ Implicit\nobj1.foo.call(obj2); // 3 (ไม่ใช่ 2)",
        level: "Intermediate",
    },

    // 4: Object-Oriented JS (OOP) (Prototypes, Prototypal Inheritance, Property Descriptors)
    {
        cardId: "04LI001",
        category: "Object-Oriented JS",
        topic: "What is a Prototype?",
        question:
            "Prototype ใน JavaScript คืออะไร ทำไมถึงเป็นหัวใจหลักของภาษา?",
        answer: "Prototype คือกลไกพื้นฐานของการสืบทอด (Inheritance) ใน JS โดย Object แทบทุกตัวจะมี Object ต้นแบบซ่อนอยู่เบื้องหลังเรียกว่า Prototype ซึ่งเปรียบเสมือน 'คลังฟังก์ชันส่วนกลาง' ที่มันสามารถไปหยิบยืมมาใช้งานได้",
        codeSnippet:
            "const arr = [1, 2, 3];\n// arr สามารถใช้ .map() หรือ .filter() ได้ \n// เพราะมันหยิบยืมมาจาก Array.prototype นั่นเอง",
        level: "Intermediate",
    },
    {
        cardId: "04LI002",
        category: "Object-Oriented JS",
        topic: "__proto__ vs prototype",
        question:
            "ความแตกต่างระหว่าง __proto__ กับ Property ที่ชื่อว่า prototype คืออะไร?",
        answer: "__proto__ (หรือ [[Prototype]]) คือ 'ตัวชี้' ที่อยู่บน Object ทั่วไปเพื่อลิงก์ไปยัง Prototype ของมัน ส่วน 'prototype' เป็น Property พิเศษที่มีเฉพาะบน Constructor Function เพื่อตั้งค่าว่า Object ที่ถูก new ออกมาจะมี __proto__ ชี้ไปที่ไหน",
        codeSnippet:
            "function Jedi() {}\nconst luke = new Jedi();\n\n// ตัวชี้ของ Object ลูก จะชี้ไปหา prototype ของแม่เสมอ\nconsole.log(luke.__proto__ === Jedi.prototype); // true",
        level: "Intermediate",
    },
    {
        cardId: "04LI003",
        category: "Object-Oriented JS",
        topic: "The Prototype Chain",
        question:
            "กลไก Prototype Chain ทำงานอย่างไรเวลาเราพยายามเรียกใช้ Method บน Object?",
        answer: "JS จะหา Method นั้นในตัว Object เองก่อน ถ้าไม่เจอ มันจะวิ่งตามสาย __proto__ ไปหาใน Prototype ชั้นถัดไปเรื่อยๆ จนกว่าจะเจอ หรือจนกว่าจะสุดทางที่ Object.prototype (ถ้ายังไม่เจออีกจะคืนค่า undefined)",
        codeSnippet:
            "const droid = { name: 'R2-D2' };\n// droid ไม่มี method toString() ในตัวเอง\n// แต่มันไต่ Prototype Chain ไปเจอใน Object.prototype\nconsole.log(droid.toString()); // '[object Object]'",
        level: "Intermediate",
    },
    {
        cardId: "04LI004",
        category: "Object-Oriented JS",
        topic: "Object.create()",
        question:
            "คำสั่ง Object.create() ใช้ทำอะไร และดีกว่าการสืบทอดแบบอื่นอย่างไร?",
        answer: "ใช้สำหรับสร้าง Object ใหม่ โดยเราสามารถระบุได้อย่างชัดเจนเลยว่าอยากให้ Object ใหม่นี้มี __proto__ ชี้ไปหา Object ต้นแบบ (Prototype) ตัวไหน เป็นการทำสืบทอด (Inheritance) ที่ตรงไปตรงมาที่สุด",
        codeSnippet:
            "const sithLord = { side: 'Dark', forceChoke() { return 'Choked!'; } };\n// สร้าง vader โดยมี sithLord เป็นต้นแบบ\nconst vader = Object.create(sithLord);\nvader.name = 'Darth Vader';\nconsole.log(vader.forceChoke()); // 'Choked!'",
        level: "Intermediate",
    },
    {
        cardId: "04LI005",
        category: "Object-Oriented JS",
        topic: "ES6 Classes (Under the hood)",
        question:
            "Class ใน ES6 ถือเป็นระบบ OOP แบบใหม่ที่ทิ้งระบบ Prototype ไปเลยหรือไม่?",
        answer: "ไม่ใช่เลย! คีย์เวิร์ด Class ใน JS เป็นเพียง 'Syntactic Sugar' (ไวยากรณ์ที่เขียนให้ดูสวยและง่ายขึ้น) เบื้องหลังการทำงานของมันยังคงใช้ Constructor Function และระบบ Prototypal Inheritance แบบดั้งเดิมทุกประการ",
        codeSnippet:
            "class Starship { fly() {} }\n\n// เบื้องหลังมันยังคงเป็น Function ปกติ\nconsole.log(typeof Starship); // 'function'\nconsole.log(Starship.prototype.fly); // [Function: fly]",
        level: "Intermediate",
    },
    {
        cardId: "04LI006",
        category: "Object-Oriented JS",
        topic: "Property Descriptors",
        question:
            "Property Descriptors คืออะไร และประกอบด้วยการตั้งค่าอะไรบ้าง?",
        answer: "คือตัวกำหนดพฤติกรรมเชิงลึกของแต่ละ Key ใน Object ประกอบด้วย 4 ค่าหลัก: value (ค่าข้อมูล), writable (อนุญาตให้แก้ค่าไหม), enumerable (วนลูป for...in เจอไหม), และ configurable (อนุญาตให้ลบหรือเปลี่ยนการตั้งค่านี้ไหม)",
        codeSnippet:
            "const user = { role: 'Admin' };\nconst desc = Object.getOwnPropertyDescriptor(user, 'role');\nconsole.log(desc);\n// { value: 'Admin', writable: true, enumerable: true, configurable: true }",
        level: "Intermediate",
    },
    {
        cardId: "04LI007",
        category: "Object-Oriented JS",
        topic: "Object.defineProperty()",
        question:
            "เรามักจะใช้ Object.defineProperty() เพื่อวัตถุประสงค์ใดในงานจริง?",
        answer: "ใช้เมื่อต้องการควบคุม Property ของ Object แบบละเอียด เช่น สร้างตัวแปรที่เป็น Read-only (แก้ค่าไม่ได้) หรือต้องการสร้าง Property ลับที่ซ่อนไว้ไม่ให้ใครวนลูปเจอ (enumerable: false)",
        codeSnippet:
            "const config = {};\nObject.defineProperty(config, 'API_KEY', {\n  value: '12345XYZ',\n  writable: false, // ห้ามเปลี่ยนค่า\n  enumerable: false // ซ่อนจากการวนลูป\n});",
        level: "Intermediate",
    },
    {
        cardId: "04LI008",
        category: "Object-Oriented JS",
        topic: "freeze() vs seal()",
        question: "คำสั่ง Object.freeze() แตกต่างจาก Object.seal() อย่างไร?",
        answer: "freeze() จะแช่แข็ง Object ทั้งหมด (ห้ามเพิ่ม, ห้ามลบ, และห้ามแก้ค่าใดๆ เลย) ส่วน seal() จะห้ามเพิ่มหรือลบ Property ใหม่ แต่ 'ยังคงอนุญาตให้แก้ไขค่า' ของ Property เดิมที่มีอยู่แล้วได้",
        codeSnippet:
            "const frozen = { a: 1 }; Object.freeze(frozen);\nfrozen.a = 99; // ไม่เกิดผล (a ยังคงเป็น 1)\n\nconst sealed = { b: 1 }; Object.seal(sealed);\nsealed.b = 99; // ทำได้ (b กลายเป็น 99)\nsealed.c = 2; // เพิ่มใหม่ไม่ได้",
        level: "Intermediate",
    },
    {
        cardId: "04LI009",
        category: "Object-Oriented JS",
        topic: "Static Methods (Classes)",
        question:
            "คีย์เวิร์ด 'static' ใน Class ใช้สำหรับทำอะไร และเรียกใช้งานอย่างไร?",
        answer: "ใช้สร้าง Method หรือ Property ที่ 'ผูกติดกับตัว Class เอง' ไม่ได้ผูกติดกับ Instance (Object ที่ถูกสร้างด้วย new) ดังนั้นจึงต้องเรียกใช้งานผ่านชื่อ Class โดยตรงเท่านั้น (เช่น Math.random())",
        codeSnippet:
            "class MathHelper {\n  static add(a, b) { return a + b; }\n}\n// เรียกใช้ผ่านชื่อ Class ได้เลย โดยไม่ต้อง new\nconsole.log(MathHelper.add(5, 10)); // 15",
        level: "Intermediate",
    },
    {
        cardId: "04LI010",
        category: "Object-Oriented JS",
        topic: "Getters and Setters",
        question:
            "Getters (get) และ Setters (set) ใน Object/Class มีประโยชน์อย่างไร?",
        answer: "ช่วยให้เราสร้าง Method ที่ทำตัวเหมือน Property ภายนอกสามารถอ่านหรือกำหนดค่าด้วยเครื่องหมาย = ได้เลย แต่เบื้องหลังเราสามารถแทรก Logic ลับๆ เช่น การคำนวณ หรือการตรวจสอบความถูกต้อง (Validation) ก่อนเซฟค่าได้",
        codeSnippet:
            "class User {\n  constructor(name) { this._name = name; }\n  get name() { return this._name.toUpperCase(); }\n  set name(val) {\n    if (val.length < 3) throw 'ชื่อสั้นไป!';\n    this._name = val;\n  }\n}\nconst u = new User('Ong');\nu.name = 'Yosong'; // ทริกเกอร์ setter",
        level: "Intermediate",
    },

    // 5: Advanced Asynchronous JS (Event Loop, Microtasks/Macrotasks, Promise Combinators เช่น Promise.all)
    {
        cardId: "05LI001",
        category: "Advanced Async JS",
        topic: "The Event Loop",
        question: "Event Loop คืออะไร และมีหน้าที่หลักอะไรใน JavaScript?",
        answer: "เนื่องจาก JS ทำงานแบบ Single-threaded (ทำได้ทีละอย่าง) Event Loop จึงทำหน้าที่เป็น 'ยามเฝ้าประตู' คอยเช็กว่า Call Stack ว่างหรือยัง ถ้าว่างแล้ว มันจะไปหยิบงานที่รออยู่ใน Queue (คิว) ดันเข้าไปให้ Call Stack ทำงานต่อ",
        codeSnippet:
            "console.log('1');\nsetTimeout(() => console.log('3'), 0);\nconsole.log('2');\n// ผลลัพธ์: 1, 2, 3 (เพราะ setTimeout ต้องไปรอใน Queue)",
        level: "Intermediate",
    },
    {
        cardId: "05LI002",
        category: "Advanced Async JS",
        topic: "Web APIs / Node APIs",
        question:
            "คำสั่งอย่าง setTimeout หรือ fetch ทำงานอย่างไรทั้งที่ JS เป็น Single-threaded?",
        answer: "JS Engine จะโยนงานที่ใช้เวลานานเหล่านี้ออกไปให้ 'ผู้ช่วย' นอกเอนจิน (เช่น Web APIs ในเบราว์เซอร์ หรือ C++ APIs ใน Node.js) เป็นคนจัดการ เมื่อผู้ช่วยทำงานเสร็จ ค่อยส่ง Callback กลับมาต่อแถวใน Queue เพื่อรอให้ JS ประมวลผล",
        codeSnippet:
            "// fetch() ไม่ได้รันบน Call Stack โดยตรง \n// แต่ Web API เป็นคนไปดึงเน็ตให้\nfetch('https://swapi.dev/api/people/1')\n  .then(res => res.json());",
        level: "Intermediate",
    },
    {
        cardId: "05LI003",
        category: "Advanced Async JS",
        topic: "Macrotask vs Microtask",
        question:
            "ความแตกต่างระหว่าง Macrotask Queue (Task Queue) และ Microtask Queue คืออะไร?",
        answer: "คิวทั้งสองเอาไว้เก็บ Callback ที่รอทำงาน แต่ Microtask Queue (เช่น Promise .then, queueMicrotask) จะมี 'อภิสิทธิ์ (Priority) สูงกว่า' Macrotask Queue (เช่น setTimeout, setInterval, DOM events) เสมอ",
        codeSnippet:
            "setTimeout(() => console.log('Macrotask'), 0);\nPromise.resolve().then(() => console.log('Microtask'));\n// ผลลัพธ์: Microtask จะถูกพิมพ์ออกมาก่อนเสมอ!",
        level: "Intermediate",
    },
    {
        cardId: "05LI004",
        category: "Advanced Async JS",
        topic: "Event Loop Priority Rule",
        question:
            "กฎการจัดลำดับความสำคัญของ Event Loop เวลาหยิบงานจาก Queue คืออะไร?",
        answer: "เมื่อ Call Stack ว่าง Event Loop จะต้องเคลียร์งานใน 'Microtask Queue ให้หมดเกลี้ยงก่อน' เสมอ จากนั้นจึงจะไปหยิบงานใน 'Macrotask Queue มาทำทีละ 1 งาน' แล้วกลับไปเช็ก Microtask ใหม่อีกรอบ",
        codeSnippet:
            "Promise.resolve().then(() => {\n  console.log('Micro 1');\n  // สร้าง Microtask แทรกลงไปอีก\n  Promise.resolve().then(() => console.log('Micro 2'));\n});\n// Micro 2 จะรันก่อน Macrotasks ที่รออยู่",
        level: "Intermediate",
    },
    {
        cardId: "05LI005",
        category: "Advanced Async JS",
        topic: "Promise.all()",
        question: "Promise.all() ใช้ทำอะไร และมีจุดอ่อน (Fail-fast) อย่างไร?",
        answer: "ใช้รันงาน Async หลายๆ ตัวไปพร้อมกัน (Parallel) และจะคืนค่าเป็น Array ของผลลัพธ์เมื่อ 'ทุกงาน' เสร็จสมบูรณ์ แต่จุดอ่อนคือถ้ามีงานใดพัง (Reject) แม้แต่ตัวเดียว Promise.all() จะเตะเข้า .catch() ทันทีโดยไม่สนตัวที่เหลือ",
        codeSnippet:
            "const p1 = fetch('/users');\nconst p2 = fetch('/posts');\n// ต้องรอทั้งคู่เสร็จ ถ้าพัง 1 ตัว จะเข้า catch ทันที\nPromise.all([p1, p2])\n  .then(results => console.log(results))\n  .catch(err => console.error(err));",
        level: "Intermediate",
    },
    {
        cardId: "05LI006",
        category: "Advanced Async JS",
        topic: "Promise.allSettled()",
        question:
            "ทำไมบางครั้งเราถึงควรใช้ Promise.allSettled() แทน Promise.all()?",
        answer: "เพราะ allSettled() จะรอให้ Promises ทุกตัวทำงานจนจบเสมอ ไม่ว่าจะสำเร็จ (Fulfilled) หรือพัง (Rejected) ก็ตาม ผลลัพธ์ที่ได้จะเป็น Array ที่บอกสถานะของแต่ละตัว ทำให้เราจัดการเคสที่บาง API พังแต่บาง API รอดได้",
        codeSnippet:
            "const promises = [Promise.resolve('OK'), Promise.reject('Error')];\nPromise.allSettled(promises)\n  .then(res => console.log(res));\n// [{status: 'fulfilled', value: 'OK'}, {status: 'rejected', reason: 'Error'}]",
        level: "Intermediate",
    },
    {
        cardId: "05LI007",
        category: "Advanced Async JS",
        topic: "Promise.race()",
        question: "Promise.race() ทำงานอย่างไร และมักนำไปประยุกต์ใช้ทำอะไร?",
        answer: "จะคืนค่าผลลัพธ์ของ Promise 'ตัวที่ทำงานเสร็จไวที่สุด' (ตัวแรกสุด) ไม่ว่าจะสำเร็จหรือพังก็ตาม มักนำไปประยุกต์ทำระบบ 'Timeout' สำหรับดึง API เพื่อกันไม่ให้แอปรอนานเกินไป",
        codeSnippet:
            "const fetchData = fetch('/slow-api');\nconst timeout = new Promise((_, reject) => \n  setTimeout(() => reject('Timeout!'), 5000)\n);\n// ถ้า fetchData นานกว่า 5 วินาที จะโดน timeout ปาดหน้า Reject ทันที\nPromise.race([fetchData, timeout]);",
        level: "Intermediate",
    },
    {
        cardId: "05LI008",
        category: "Advanced Async JS",
        topic: "Promise.any()",
        question: "Promise.any() แตกต่างจาก Promise.race() อย่างไร?",
        answer: "Promise.any() จะรอผู้ชนะที่ 'สำเร็จ (Fulfilled) เป็นตัวแรก' เท่านั้น มันจะเมินตัวที่ Reject ทิ้งไปเลย หากพังทุกตัวจริงๆ มันถึงจะ Reject ด้วย AggregateError (รวม Error ทั้งหมด)",
        codeSnippet:
            "const p1 = Promise.reject('Failed');\nconst p2 = setTimeout(() => Promise.resolve('Success'), 100);\n// จะได้ 'Success' เพราะมันเมิน p1 ที่ Failed ไป\nPromise.any([p1, p2]).then(console.log);",
        level: "Intermediate",
    },
    {
        cardId: "05LI009",
        category: "Advanced Async JS",
        topic: "Sequential vs Parallel (async/await)",
        question:
            "การใช้ await ติดๆ กัน ต่างจากการโยนเข้า Promise.all() อย่างไร?",
        answer: "การใช้ await ทีละบรรทัด (Sequential) โค้ดจะหยุดรอทีละงาน ซึ่งทำให้เสียเวลา หากงานเหล่านั้นไม่เกี่ยวข้องกัน ควรเอาไปใส่ Promise.all() เพื่อให้มันเริ่มวิ่งออกไปทำพร้อมกัน (Parallel) แล้วค่อย await ผลลัพธ์ทีเดียว",
        codeSnippet:
            "// ❌ ช้า: ต้องรอ user เสร็จก่อนถึงไปดึง post\nconst user = await getUser();\nconst post = await getPost();\n\n// ✅ เร็ว: ยิง API ไปพร้อมกันเลย\nconst [user, post] = await Promise.all([getUser(), getPost()]);",
        level: "Intermediate",
    },
    {
        cardId: "05LI010",
        category: "Advanced Async JS",
        topic: "Top-Level Await",
        question: "Top-Level Await คืออะไร (ฟีเจอร์ ES2022)?",
        answer: "ปกติคำสั่ง await จะต้องอยู่ในฟังก์ชันที่ประกาศว่า async เท่านั้น แต่ด้วย Top-Level Await (ใน ES Modules) เราสามารถเขียน await ลอยๆ นอกฟังก์ชันระดับบนสุดของไฟล์ได้เลย เหมาะสำหรับการดึงตั้งค่าตั้งต้น (Config) ก่อนรันแอป",
        codeSnippet:
            "// ใช้ได้เลยถ้าไฟล์นี้เป็น ES Module (type='module')\nconst dbConfig = await fetch('/api/config');\nconsole.log('ตั้งค่าพร้อมแล้ว!', dbConfig);\n\nexport const db = dbConfig;",
        level: "Intermediate",
    },

    // 6: Functional Programming Concepts (Pure Functions, Immutability, Higher-Order Functions)
    {
        cardId: "06LI001",
        category: "Functional Programming",
        topic: "What is FP?",
        question: "Functional Programming (FP) คืออะไร มีแนวคิดหลักอย่างไร?",
        answer: "FP คือกระบวนทัศน์ (Paradigm) การเขียนโปรแกรมที่มองการคำนวณเหมือนสมการคณิตศาสตร์ โดยเน้นการใช้ Pure Functions และหลีกเลี่ยงการเปลี่ยนแปลงข้อมูลเดิม (Shared State / Mutable Data) เพื่อให้โค้ดคาดเดาผลลัพธ์ได้ง่าย",
        codeSnippet:
            "// แนวคิด FP จะใช้ฟังก์ชันที่รับค่าเข้ามาแล้วคืนค่าใหม่ออกไปเสมอ\n// โดยไม่ไปยุ่งกับตัวแปรที่อยู่ภายนอกฟังก์ชันเลย",
        level: "Intermediate",
    },
    {
        cardId: "06LI002",
        category: "Functional Programming",
        topic: "Pure Functions",
        question: "Pure Function มีคุณสมบัติสำคัญ 2 ข้ออะไรบ้าง?",
        answer: "1) Given the same input, will always return the same output (ถ้าใส่ input เดิม ต้องได้ output เดิมเสมอ) \n2) No side effects (ต้องไม่สร้างผลกระทบใดๆ ต่อสภาพแวดล้อมภายนอกฟังก์ชัน)",
        codeSnippet:
            "// ❌ Impure (ขึ้นอยู่กับตัวแปรภายนอก)\nlet tax = 0.07;\nconst calcTax = price => price + (price * tax);\n\n// ✅ Pure (ผลลัพธ์ขึ้นอยู่กับพารามิเตอร์เท่านั้น)\nconst calcPureTax = (price, taxRate) => price + (price * taxRate);",
        level: "Intermediate",
    },
    {
        cardId: "06LI003",
        category: "Functional Programming",
        topic: "Side Effects",
        question:
            "Side Effects ในทางโปรแกรมมิ่งหมายถึงอะไร (สิ่งที่ FP พยายามหลีกเลี่ยง)?",
        answer: "คือการที่ฟังก์ชันแอบไปเปลี่ยนแปลงสถานะ (State) หรือข้อมูลใดๆ ที่อยู่ภายนอกตัวมันเอง เช่น การแก้ไข Global Variable, การเปลี่ยนแปลงหน้าจอ DOM, การดึง API หรือแม้แต่การใช้ console.log() ก็ถือเป็น Side Effect",
        codeSnippet:
            "let counter = 0;\nfunction increment() {\n  counter++; // ❌ นี่คือ Side Effect เพราะไปแก้ตัวแปรภายนอก\n}\n\nfunction pureIncrement(num) {\n  return num + 1; // ✅ ไม่กระทบใคร คืนค่าใหม่ออกไป\n}",
        level: "Intermediate",
    },
    {
        cardId: "06LI004",
        category: "Functional Programming",
        topic: "Immutability Concept",
        question:
            "Immutability (ความไม่สามารถเปลี่ยนแปลงได้) สำคัญอย่างไรใน FP?",
        answer: "Immutability คือกฎที่ว่า 'ข้อมูลเมื่อถูกสร้างขึ้นมาแล้ว จะต้องห้ามถูกแก้ไขอย่างเด็ดขาด' หากต้องการเปลี่ยนแปลงข้อมูล เราจะต้องใช้วิธี 'สร้างสำเนา (Copy) ก้อนใหม่' ที่รวมการเปลี่ยนแปลงนั้นเข้าไปแทน",
        codeSnippet:
            "const user = { name: 'Ong', age: 30 };\n// ❌ Mutable (แก้ไขข้อมูลเดิมโดยตรง)\nuser.age = 31; \n\n// ✅ Immutable (สร้าง Object ใหม่โดยใช้ Spread Operator)\nconst updatedUser = { ...user, age: 31 };",
        level: "Intermediate",
    },
    {
        cardId: "06LI005",
        category: "Functional Programming",
        topic: "Higher-Order Functions (HOF)",
        question: "Higher-Order Function คือฟังก์ชันที่มีลักษณะอย่างไร?",
        answer: "คือฟังก์ชันที่สามารถทำสิ่งใดสิ่งหนึ่งใน 2 ข้อนี้ได้: 1) รับฟังก์ชันอื่นเข้ามาเป็น Argument (เช่น Callback) หรือ 2) Return ค่ากลับออกไปเป็นฟังก์ชันใหม่",
        codeSnippet:
            "// withDelay คือ HOF เพราะมัน return ฟังก์ชันออกมา\nfunction withDelay(fn, time) {\n  return function(...args) {\n    setTimeout(() => fn(...args), time);\n  }\n}",
        level: "Intermediate",
    },
    {
        cardId: "06LI006",
        category: "Functional Programming",
        topic: "Imperative vs Declarative",
        question: "การเขียนโค้ดแบบ Imperative แตกต่างจาก Declarative อย่างไร?",
        answer: "Imperative คือการบอก 'วิธีทำ' ทีละขั้นตอน (How) เช่น การเขียนลูป for จัดการ index เอง ส่วน Declarative คือการบอก 'สิ่งที่ต้องการ' (What) โดยให้กลไกเบื้องหลังจัดการวิธีทำแทน เช่น การใช้ .map() หรือ .filter()",
        codeSnippet:
            "// Imperative (บอกวิธีทำ)\nconst evens = [];\nfor (let i = 0; i < nums.length; i++) {\n  if (nums[i] % 2 === 0) evens.push(nums[i]);\n}\n\n// Declarative (บอกสิ่งที่ต้องการ - สไตล์ FP)\nconst evens = nums.filter(n => n % 2 === 0);",
        level: "Intermediate",
    },
    {
        cardId: "06LI007",
        category: "Functional Programming",
        topic: "Mutating vs Non-mutating Methods",
        question:
            "ทำไมสาย FP ถึงหลีกเลี่ยงคำสั่งอย่าง Array.push() หรือ Array.splice()?",
        answer: "เพราะคำสั่งเหล่านั้นเป็น 'Mutating Methods' ที่เข้าไปแก้ไขโครงสร้างของ Array ต้นฉบับโดยตรง (ผิดกฎ Immutability) สาย FP จะเลือกใช้คำสั่งที่คืนค่าเป็น Array ใหม่อย่าง map, filter, reduce หรือ spread operator แทน",
        codeSnippet:
            "const arr = [1, 2];\n// ❌ Mutating\narr.push(3); \n// ✅ Non-mutating (สร้าง Array ใหม่)\nconst newArr = [...arr, 3];",
        level: "Intermediate",
    },
    {
        cardId: "06LI008",
        category: "Functional Programming",
        topic: "Shallow vs Deep Copy",
        question:
            "ปัญหาของ Shallow Copy (เช่น การใช้ Spread Operator) คืออะไรเมื่อทำ Immutability?",
        answer: "Spread Operator (...) จะคัดลอกข้อมูลแค่ 'ระดับตื้น' (ชั้นแรกสุด) หากใน Object มี Object หรือ Array ซ้อนอยู่ข้างใน (Nested) ข้อมูลชั้นในสุดจะยังคงแชร์ Reference เดิม ทำให้ถ้าแก้ตัวก๊อปปี้ ตัวต้นฉบับจะยังคงพังอยู่",
        codeSnippet:
            "const obj = { a: 1, inner: { b: 2 } };\nconst copy = { ...obj };\ncopy.inner.b = 99;\nconsole.log(obj.inner.b); // 99 (พัง! เพราะแชร์ Reference เดียวกัน)",
        level: "Intermediate",
    },
    {
        cardId: "06LI009",
        category: "Functional Programming",
        topic: "structuredClone() (Deep Copy)",
        question: "วิธีทำ Deep Copy ใน JavaScript ยุคใหม่ที่ง่ายที่สุดคืออะไร?",
        answer: "สามารถใช้ Global Function ชื่อ `structuredClone()` ซึ่งจะทำการโคลนข้อมูลใน Object หรือ Array ออกมาเป็นก้อนใหม่ทั้งหมดทุกระดับชั้น (Deep Copy) โดยไม่แชร์ Reference ใดๆ กับของเดิมเลย",
        codeSnippet:
            "const original = { a: 1, inner: { b: 2 } };\n// ทำ Deep Copy\nconst deepCopy = structuredClone(original);\n\ndeepCopy.inner.b = 99;\nconsole.log(original.inner.b); // 2 (ต้นฉบับปลอดภัยแล้ว!)",
        level: "Intermediate",
    },
    {
        cardId: "06LI010",
        category: "Functional Programming",
        topic: "Recursion (แทนลูป)",
        question:
            "Recursion คืออะไร และทำไมใน FP ถึงนิยมใช้แทนลูป for หรือ while?",
        answer: "Recursion คือ 'ฟังก์ชันที่เรียกใช้ตัวเอง' ใน FP นิยมใช้เพราะมันไม่ต้องสร้างตัวแปรมาคอยนับ (เช่น let i = 0) ทำให้โค้ดมีความเป็น Declarative และช่วยหลีกเลี่ยงการเปลี่ยนแปลงสถานะ (Mutation) ของตัวแปรได้",
        codeSnippet:
            "// ฟังก์ชันหาค่า Factorial ด้วย Recursion\nfunction factorial(n) {\n  if (n <= 1) return 1; // Base case (จุดหยุด)\n  return n * factorial(n - 1); // เรียกตัวเองซ้ำ\n}\nconsole.log(factorial(5)); // 120",
        level: "Intermediate",
    },

    // 7: Advanced DOM & Browser APIs (Intersection Observer, Web Workers, Mutation Observer)
    {
        cardId: "07LI001",
        category: "Advanced DOM & APIs",
        topic: "Intersection Observer API",
        question:
            "Intersection Observer ใช้ทำอะไร และทำไมถึงดีกว่าการดัก Event 'scroll'?",
        answer: "ใช้ตรวจสอบว่า Element เป้าหมายเคลื่อนที่เข้ามาในหน้าจอ (Viewport) แล้วหรือยัง นิยมใช้ทำ Lazy Load หรือ Infinite Scroll ซึ่งมันทำงานแบบ Asynchronous ผ่านระบบเบราว์เซอร์ จึงไม่ทำให้หน้าเว็บกระตุกเหมือนการดักอีเวนต์ scroll ที่รันซ้ำๆ ตลอดเวลา",
        codeSnippet:
            "const observer = new IntersectionObserver((entries) => {\n  entries.forEach(entry => {\n    if (entry.isIntersecting) {\n      console.log('มองเห็น Element นี้แล้ว!');\n      // observer.unobserve(entry.target); // เลิกติดตาม\n    }\n  });\n});\nobserver.observe(document.querySelector('.box'));",
        level: "Intermediate",
    },
    {
        cardId: "07LI002",
        category: "Advanced DOM & APIs",
        topic: "Web Workers (Concept)",
        question: "Web Workers สร้างมาเพื่อแก้ปัญหาอะไรของ JavaScript?",
        answer: "เนื่องจาก JS เป็น Single-threaded (ทำได้ทีละอย่าง) ถ้าเราสั่งคำนวณคณิตศาสตร์หนักๆ หน้าเว็บจะค้าง (UI Blocked) Web Worker จะช่วยแยกงานหนักๆ ไปรันใน Background Thread แบ็กกราวด์ ทำให้ผู้ใช้ยังสามารถกดปุ่มหรือเลื่อนหน้าจอได้ปกติ",
        codeSnippet:
            "// สร้าง Worker โดยชี้ไปที่ไฟล์ JS แยก\nconst worker = new Worker('worker.js');\n\n// ไฟล์ worker.js จะทำงานอยู่เบื้องหลัง\n// โดยไม่แตะต้อง DOM (มันไม่มีสิทธิ์เข้าถึง DOM)",
        level: "Intermediate",
    },
    {
        cardId: "07LI003",
        category: "Advanced DOM & APIs",
        topic: "Web Workers (Communication)",
        question: "Main Thread และ Web Worker แลกเปลี่ยนข้อมูลกันได้อย่างไร?",
        answer: "ทั้งสองฝั่งจะไม่สามารถแชร์ตัวแปรกันได้โดยตรง (ป้องกัน Data Collision) แต่จะคุยกันผ่านการส่งข้อความด้วยคำสั่ง `postMessage()` และดักฟังข้อความที่ตอบกลับมาด้วย Event `onmessage`",
        codeSnippet:
            "// ฝั่ง Main Thread\nworker.postMessage({ cmd: 'start', data: [1,2,3] });\nworker.onmessage = (e) => {\n  console.log('ผลลัพธ์จาก Worker:', e.data);\n};",
        level: "Intermediate",
    },
    {
        cardId: "07LI004",
        category: "Advanced DOM & APIs",
        topic: "Mutation Observer API",
        question: "Mutation Observer เอาไว้ใช้ดักจับเหตุการณ์อะไร?",
        answer: "ใช้เฝ้าดู (Observe) การเปลี่ยนแปลงของโครงสร้าง DOM (DOM Tree) เช่น มีการแทรก HTML Element ใหม่เข้ามา, มีการลบแท็กทิ้ง, หรือมีการเพิ่ม/ลด Class ให้กับ Element เหมาะกับการทำไลบรารีหรือปลั๊กอิน",
        codeSnippet:
            "const observer = new MutationObserver((mutations) => {\n  console.log('มีแท็กถูกเพิ่ม/ลบ หรือมีแอตทริบิวต์เปลี่ยน');\n});\nobserver.observe(document.querySelector('#app'), { \n  childList: true, \n  attributes: true \n});",
        level: "Intermediate",
    },
    {
        cardId: "07LI005",
        category: "Advanced DOM & APIs",
        topic: "History API (SPA Concept)",
        question:
            "คำสั่ง history.pushState() สำคัญอย่างไรกับการสร้าง Web App ในยุคปัจจุบัน?",
        answer: "คำสั่งนี้ทำให้เราสามารถ 'เปลี่ยน URL บน Address bar' ของเบราว์เซอร์ได้โดยที่ 'หน้าเว็บไม่กระพริบรีเฟรช' ซึ่งเป็นหัวใจหลักในการทำระบบ Routing ของ Single Page Application (SPA) อย่าง React Router",
        codeSnippet:
            "// เปลี่ยน URL เป็น /dashboard โดยไม่โหลดหน้าใหม่\nhistory.pushState({ page: 1 }, 'title', '/dashboard');\n\n// ดักจับเวลาผู้ใช้กดปุ่ม Back/Forward ของเบราว์เซอร์\nwindow.addEventListener('popstate', (e) => { ... });",
        level: "Intermediate",
    },
    {
        cardId: "07LI006",
        category: "Advanced DOM & APIs",
        topic: "requestAnimationFrame",
        question:
            "ทำไมถึงควรใช้ requestAnimationFrame() ในการทำแอนิเมชัน แทนที่จะใช้ setInterval()?",
        answer: "requestAnimationFrame() จะประสานงานกับ Refresh Rate ของหน้าจอเบราว์เซอร์ (มักจะ 60fps) ทำให้แอนิเมชันลื่นไหล ไม่ฉีกขาด และเมื่อผู้ใช้สลับแท็บไปหน้าอื่น มันจะหยุดทำงานชั่วคราวเพื่อประหยัดแบตเตอรี่และ CPU ทันที",
        codeSnippet:
            "let pos = 0;\nfunction animate() {\n  pos += 5;\n  box.style.transform = `translateX(${pos}px)`;\n  if (pos < 500) requestAnimationFrame(animate);\n}\nrequestAnimationFrame(animate); // เริ่มรันเฟรมแรก",
        level: "Intermediate",
    },
    {
        cardId: "07LI007",
        category: "Advanced DOM & APIs",
        topic: "Event Delegation (Advanced)",
        question:
            "เทคนิค Event Delegation ช่วยเพิ่ม Performance ให้เว็บที่มีปุ่มเยอะๆ (เช่น ตารางข้อมูล) ได้อย่างไร?",
        answer: "แทนที่เราจะผูก Event Listener ให้ปุ่มทั้ง 100 ปุ่ม (กิน Memory มาก) เราจะเอา Event ไปผูกไว้ที่ Parent (แม่) แค่ตัวเดียว แล้วใช้ `e.target` เพื่อเช็กว่าผู้ใช้คลิกโดนปุ่มลูกตัวไหน อาศัยหลักการ Event Bubbling",
        codeSnippet:
            "const ul = document.querySelector('#item-list');\nul.addEventListener('click', (e) => {\n  // เช็กว่าคลิกโดนปุ่มลบหรือไม่\n  if (e.target.classList.contains('delete-btn')) {\n    console.log('ลบข้อมูล!');\n  }\n});",
        level: "Intermediate",
    },
    {
        cardId: "07LI008",
        category: "Advanced DOM & APIs",
        topic: "DOMContentLoaded vs load",
        question:
            "Event 'DOMContentLoaded' แตกต่างจาก Event 'load' บน window อย่างไร?",
        answer: "DOMContentLoaded จะรันทันทีที่เบราว์เซอร์ดาวน์โหลดและสร้างโครงสร้าง HTML (DOM Tree) เสร็จสิ้น โดยไม่รอรูปภาพหรือสไตล์ชีท ส่วน 'load' จะรันก็ต่อเมื่อทุกสิ่งทุกอย่างบนหน้าเว็บ (รูปใหญ่ๆ ฯลฯ) ดาวน์โหลดเสร็จ 100% แล้ว",
        codeSnippet:
            "document.addEventListener('DOMContentLoaded', () => {\n  console.log('DOM พร้อมให้ JS ใช้งานแล้ว! (รวดเร็ว)');\n});\n\nwindow.addEventListener('load', () => {\n  console.log('ทรัพยากรทุกอย่างรวมถึงรูปภาพโหลดครบแล้ว');\n});",
        level: "Intermediate",
    },
    {
        cardId: "07LI009",
        category: "Advanced DOM & APIs",
        topic: "HTML5 Data Attributes (dataset)",
        question:
            "เราสามารถฝังข้อมูลลับๆ ไว้ในแท็ก HTML และดึงมาใช้ใน JavaScript ได้อย่างง่ายดายด้วยวิธีใด?",
        answer: "ใช้คุณสมบัติ Data Attributes โดยเขียนแอตทริบิวต์ที่ขึ้นต้นด้วย `data-*` ไว้ใน HTML จากนั้นใน JS เราสามารถดึงค่าเหล่านั้นออกมาเป็น Object ได้ง่ายๆ ผ่าน Property ที่ชื่อว่า `element.dataset`",
        codeSnippet:
            "<!-- HTML: <button id=\"btn\" data-user-id=\"101\" data-role=\"admin\">Click</button> -->\n\nconst btn = document.querySelector('#btn');\n// JS จะตัดคำว่า data- ออก และแปลงเป็น CamelCase ให้\nconsole.log(btn.dataset.userId); // '101'\nconsole.log(btn.dataset.role);   // 'admin'",
        level: "Intermediate",
    },
    {
        cardId: "07LI010",
        category: "Advanced DOM & APIs",
        topic: "Navigator & Geolocation API",
        question:
            "วัตถุประสงค์หลักของ Object `navigator` คืออะไร และมี API อะไรที่ใช้บ่อย?",
        answer: "navigator ใช้เก็บข้อมูลเกี่ยวกับตัวเบราว์เซอร์และสถานะของผู้ใช้ (เช่น ระบบปฏิบัติการ, ภาษา) API ที่ได้รับความนิยมคือ Geolocation API ใช้ขอพิกัด GPS ของผู้ใช้ และ Clipboard API ใช้จัดการการก๊อปปี้ข้อมูล",
        codeSnippet:
            "if ('geolocation' in navigator) {\n  navigator.geolocation.getCurrentPosition((position) => {\n    console.log('ละติจูด:', position.coords.latitude);\n    console.log('ลองจิจูด:', position.coords.longitude);\n  });\n}",
        level: "Intermediate",
    },

    // 8: Error Handling & Modules (Custom Errors, ES Modules, Memory Leaks)
    {
        cardId: "08LI001",
        category: "Error Handling & Modules",
        topic: "try...catch...finally",
        question: "บล็อก finally ใน try...catch มีไว้ทำอะไร และมันทำงานตอนไหน?",
        answer: "finally คือบล็อกคำสั่งที่จะถูก 'รันเสมอในตอนท้ายสุด' ไม่ว่าโค้ดใน try จะทำงานสำเร็จ หรือเกิด Error จนตกไปที่ catch ก็ตาม มักใช้สำหรับทำความสะอาดระบบ (Clean up) เช่น การปิดโหลดดิงสปินเนอร์ หรือปิดการเชื่อมต่อ Database",
        codeSnippet:
            "try {\n  // โค้ดที่อาจพัง\n  fetchData();\n} catch (error) {\n  // จัดการเมื่อพัง\n} finally {\n  // ทำงานเสมอ ปิดสปินเนอร์ซะ\n  isLoading = false;\n}",
        level: "Intermediate",
    },
    {
        cardId: "08LI002",
        category: "Error Handling & Modules",
        topic: "Throwing Errors",
        question: "คำสั่ง throw ใช้ทำอะไรในการจัดการ Error?",
        answer: "throw ใช้สำหรับ 'โยน' (สร้าง) Error ขึ้นมาด้วยตัวเองเมื่อโปรแกรมเจอเงื่อนไขที่ไม่ถูกต้อง (แม้ว่าไวยากรณ์ JS จะถูกก็ตาม) เพื่อบังคับให้โปรแกรมหยุดทำงานตรงนั้นและกระโดดไปหาบล็อก catch ที่ครอบมันอยู่ทันที",
        codeSnippet:
            "function checkAge(age) {\n  if (age < 18) {\n    throw new Error('อายุไม่ถึงเกณฑ์ที่กำหนด!');\n  }\n  return 'อนุญาตให้เข้าถึง';\n}",
        level: "Intermediate",
    },
    {
        cardId: "08LI003",
        category: "Error Handling & Modules",
        topic: "Custom Error Classes",
        question:
            "เราสามารถสร้างประเภท Error (Custom Error) ของเราเองได้อย่างไร?",
        answer: "ทำได้โดยการสร้าง Class ใหม่ที่ทำการสืบทอด (extends) มาจาก Class `Error` ของ JS ช่วยให้เราสามารถจำแนกประเภทของ Error ได้ละเอียดขึ้นเวลาที่ต้องใช้ catch ตรวจสอบ",
        codeSnippet:
            "class ValidationError extends Error {\n  constructor(message) {\n    super(message);\n    this.name = 'ValidationError';\n  }\n}\n// โยน Error ที่สร้างเอง\nthrow new ValidationError('อีเมลไม่ถูกต้อง');",
        level: "Intermediate",
    },
    {
        cardId: "08LI004",
        category: "Error Handling & Modules",
        topic: "ES Modules (ESM) Basics",
        question: "ES Modules (import / export) คืออะไร และช่วยแก้ปัญหาอะไร?",
        answer: "คือมาตรฐานของ JS ในการแบ่งโค้ดออกเป็น 'ไฟล์ย่อยๆ' (Modules) ช่วยแก้ปัญหาตัวแปรชนกัน (Global Namespace Pollution) เพราะตัวแปรในโมดูลหนึ่งจะไม่รั่วไหลไปไฟล์อื่น เว้นแต่จะสั่ง export อย่างชัดเจน",
        codeSnippet:
            "// math.js (ไฟล์ต้นทาง)\nexport const add = (a, b) => a + b;\n\n// app.js (ไฟล์ปลายทาง)\nimport { add } from './math.js';\nconsole.log(add(2, 3));",
        level: "Intermediate",
    },
    {
        cardId: "08LI005",
        category: "Error Handling & Modules",
        topic: "Named vs Default Exports",
        question: "Default Export แตกต่างจาก Named Export อย่างไร?",
        answer: "Named Export อนุญาตให้ export หลายๆ ค่าในไฟล์เดียว ตอน import ต้องใส่ปีกกา { } และชื่อต้องตรงกัน ส่วน Default Export ใน 1 ไฟล์จะมีได้แค่ตัวเดียว ตอน import ไม่ต้องใส่ปีกกาและสามารถตั้งชื่อใหม่เป็นอะไรก็ได้",
        codeSnippet:
            "// Named Export\nexport const pi = 3.14;\nimport { pi } from './math.js';\n\n// Default Export\nexport default function init() {}\nimport startApp from './app.js';",
        level: "Intermediate",
    },
    {
        cardId: "08LI006",
        category: "Error Handling & Modules",
        topic: "Dynamic Imports",
        question:
            "Dynamic Import (การใช้ import() เป็นฟังก์ชัน) มีประโยชน์อย่างไร?",
        answer: "ช่วยให้เราสามารถโหลดไฟล์ Module 'เฉพาะตอนที่จำเป็นต้องใช้' (Lazy Loading) ได้ โดยมันจะคืนค่ามาเป็น Promise การทำแบบนี้ช่วยให้หน้าเว็บโหลดไวขึ้นตอนเปิดแอปครั้งแรก เพราะไม่ต้องโหลดโค้ดมารอทั้งหมด",
        codeSnippet:
            "const btn = document.querySelector('#btn');\nbtn.addEventListener('click', async () => {\n  // โหลดโค้ดคำนวณกราฟเฉพาะตอนกดปุ่ม\n  const { drawChart } = await import('./chart.js');\n  drawChart();\n});",
        level: "Intermediate",
    },
    {
        cardId: "08LI007",
        category: "Error Handling & Modules",
        topic: "Garbage Collection (Mark and Sweep)",
        question:
            "กลไก Garbage Collection แบบ 'Mark and Sweep' ของ JavaScript ทำงานอย่างไร?",
        answer: "เป็นระบบเคลียร์ Memory อัตโนมัติ โดยมันจะเริ่มจาก 'ราก' (Global window) แล้วโยงใยไปหาตัวแปรต่างๆ (Mark) หากมี Object ไหน หรือข้อมูลก้อนไหนที่ 'ไม่มีใครชี้ไปถึงแล้ว' (Unreachable) มันจะถูกปัดกวาด (Sweep) ทิ้งไปเพื่อคืนพื้นที่ RAM ทันที",
        codeSnippet:
            "let user = { name: 'Han' }; \n// มีคนชี้ไปที่ Object นี้อยู่\n\nuser = null; \n// Object {name: 'Han'} ไม่มีใครชี้ถึงแล้ว \n// Garbage Collector จะลบมันทิ้ง",
        level: "Intermediate",
    },
    {
        cardId: "08LI008",
        category: "Error Handling & Modules",
        topic: "Common Memory Leaks (Event Listeners)",
        question:
            "สาเหตุยอดฮิตที่ทำให้เกิด Memory Leak จากการใช้ Event Listeners คืออะไร?",
        answer: "คือการที่เราใช้ addEventListener ไปผูกกับ Element แล้วลบ Element นั้นทิ้งออกจากหน้าจอ (DOM) ไปแล้ว แต่ 'ลืมใช้ removeEventListener' ทำให้ฟังก์ชันและตัวแปรที่ผูกไว้ยืดเยื้ออยู่ใน Memory ไม่ยอมถูกทำลาย",
        codeSnippet:
            "function createButton() {\n  const btn = document.createElement('button');\n  const hugeData = new Array(10000); // ข้อมูลใหญ่มาก\n  \n  btn.addEventListener('click', () => console.log(hugeData));\n  // ถ้าลบปุ่มทิ้งโดยไม่เคลียร์ Event, hugeData จะค้างใน RAM\n}",
        level: "Intermediate",
    },
    {
        cardId: "08LI009",
        category: "Error Handling & Modules",
        topic: "Common Memory Leaks (Closures & Intervals)",
        question: "setInterval สามารถทำให้เกิด Memory Leak ได้อย่างไร?",
        answer: "หากเราประกาศ setInterval ไว้ แล้วปิดหน้าต่างย่อย (Component) ไปโดยไม่ได้สั่ง `clearInterval()` ลูปนั้นจะยังคงรันอยู่เบื้องหลังตลอดกาล และ Closure ของมันก็จะดึงตัวแปรที่อ้างอิงไว้ไม่ให้ถูกลบทิ้งไปด้วย",
        codeSnippet:
            "function startTimer() {\n  let timer = 0;\n  const id = setInterval(() => {\n    console.log(timer++);\n  }, 1000);\n  \n  // สำคัญ: ต้องมีระบบเก็บ id ไว้เรียก clearInterval(id)\n}",
        level: "Intermediate",
    },
    {
        cardId: "08LI010",
        category: "Error Handling & Modules",
        topic: "Strict Mode (Under the hood)",
        question:
            "ทำไมการเปิดใช้งาน 'use strict' จึงส่งผลดีต่อ Performance และการทำงานเบื้องหลัง?",
        answer: "นอกจากจะช่วยเตือนบั๊กเล็กๆ น้อยๆ แล้ว มันยังทำให้ JS Engine ปิดการทำงานโหมดผ่อนปรน (Sloppy mode) ช่วยให้คอมไพเลอร์ทำ Optimize โค้ดได้ง่ายและเร็วขึ้น เพราะโครงสร้างภาษาและการเข้าถึงตัวแปรจะถูกบังคับให้ชัดเจน คาดเดาได้ร้อยเปอร์เซ็นต์",
        codeSnippet:
            "'use strict';\n// ในไฟล์ ES Modules (import/export) \n// Strict Mode จะถูกเปิดใช้งานอัตโนมัติ 100% \n// โดยไม่ต้องเขียนบรรทัดนี้เลย",
        level: "Intermediate",
    },
];
