const jsKnowledgeData = [
    // ****************************************************************
    // ****************************************************************
    // index
    // 1: Variables, Data Types & Type Conversion (var, let, const, String, Number)
    // 2: Control Flow & Loops (if/else, switch, for, while)
    // 3: Functions & Scope (Arrow func, Closures, Hoisting)
    // 4: Arrays & Array Methods (map, filter, reduce, splice)
    // 5: Objects & Prototypes (Destructuring, Spread/Rest, Classes)
    // 6: Asynchronous JavaScript (Callbacks, Promises, async/await)
    // 7: DOM & Events (Selecting elements, Event Listeners, Bubbling)
    // 8: Web APIs & Storage (Fetch API, LocalStorage, JSON)
    // ****************************************************************
    // ****************************************************************

    // 1: Variables, Data Types & Type Conversion (var, let, const, String, Number)
    {
        cardId: "01LB001",
        category: "Variables & Data Types",
        topic: "var vs let vs const (Scope)",
        question: "ความแตกต่างเรื่อง Scope ระหว่าง var, let และ const คืออะไร?",
        answer: "var เป็น Function Scope ส่วน let และ const เป็น Block Scope (อยู่ภายใน { }) ซึ่งช่วยป้องกันปัญหาตัวแปรรั่วไหลออกไปภายนอกบล็อกที่ไม่ได้ตั้งใจ",
        codeSnippet:
            "if (true) {\n  var a = 'var';\n  let b = 'let';\n}\nconsole.log(a); // 'var'\nconsole.log(b); // ReferenceError: b is not defined",
        level: "Beginner",
    },
    {
        cardId: "01LB002",
        category: "Variables & Data Types",
        topic: "Re-assignment & Re-declaration",
        question:
            "let กับ const แตกต่างกันอย่างไรในเรื่องการเปลี่ยนค่าและการประกาศซ้ำ?",
        answer: "let สามารถเปลี่ยนค่า (Re-assign) ได้ แต่ห้ามประกาศซ้ำใน Scope เดียวกัน ส่วน const ห้ามทั้งเปลี่ยนค่าและห้ามประกาศซ้ำ (ต้องกำหนดค่าเริ่มต้นทันทีที่ประกาศ)",
        codeSnippet:
            "let x = 1; x = 2; // ทำได้\nconst y = 1; y = 2; // TypeError: Assignment to constant variable.\nconst z; // SyntaxError: Missing initializer in const declaration",
        level: "Beginner",
    },
    {
        cardId: "01LB003",
        category: "Variables & Data Types",
        topic: "Primitive vs Reference Types",
        question:
            "Primitive Data Types กับ Reference Data Types ใน JS แตกต่างกันอย่างไร?",
        answer: "Primitive (เช่น String, Number, Boolean, null, undefined) จะเก็บข้อมูลไว้ที่ตัวแปรโดยตรง เวลาคัดลอกจะเป็นการ Copy ค่าจริง ส่วน Reference (เช่น Object, Array) จะเก็บที่อยู่ (Address) ของข้อมูล เวลาคัดลอกจะเป็นการ Copy ตัวชี้อ้างอิง",
        codeSnippet:
            "let a = 10; let b = a; b = 20; // a ยังเป็น 10\nlet arr1 = [1, 2]; let arr2 = arr1; arr2.push(3); // arr1 กลายเป็น [1, 2, 3] ด้วย",
        level: "Beginner",
    },
    {
        cardId: "01LB004",
        category: "Variables & Data Types",
        topic: "typeof Operator",
        question:
            "ตัวดำเนินการ typeof ใช้ทำอะไร และมีเคสแปลกๆ (Quirk) อะไรที่ต้องระวัง?",
        answer: "typeof ใช้ตรวจสอบประเภทของข้อมูล ผลลัพธ์จะคืนค่ากลับมาเป็น String เคสที่ต้องระวังที่สุดคือ typeof null จะได้ผลลัพธ์เป็น 'object' ซึ่งเป็นบั๊กคลาสสิกของ JavaScript ตั้งแต่เวอร์ชันแรก",
        codeSnippet:
            "console.log(typeof 'Hello'); // 'string'\nconsole.log(typeof 42);      // 'number'\nconsole.log(typeof null);    // 'object' (ต้องระวัง!)\nconsole.log(typeof undefined); // 'undefined'",
        level: "Beginner",
    },
    {
        cardId: "01LB005",
        category: "Variables & Data Types",
        topic: "null vs undefined",
        question: "null กับ undefined แตกต่างกันอย่างไรในแง่ของความหมาย?",
        answer: "undefined หมายถึง ตัวแปรถูกประกาศขึ้นมาแล้วแต่ยังไม่ได้ถูกกำหนดค่าใดๆ (ค่าเริ่มต้นของระบบ) ส่วน null หมายถึง ค่าว่างที่โปรแกรมเมอร์ตั้งใจกำหนดให้ตัวแปรนั้นไม่มีค่า (Intentional absence of value)",
        codeSnippet:
            "let a;\nconsole.log(a); // undefined\n\nlet b = null;\nconsole.log(b); // null",
        level: "Beginner",
    },
    {
        cardId: "01LB006",
        category: "Variables & Data Types",
        topic: "Implicit Type Coercion (Truthy/Falsy)",
        question:
            "การแปลงประเภทข้อมูลแบบอัตโนมัติ (Implicit) ในคำสั่งเงื่อนไข มีค่าอะไรบ้างที่เป็น Falsy?",
        answer: "JavaScript จะแปลงค่าในเงื่อนไขให้เป็น Boolean อัตโนมัติ ค่าที่เป็น Falsy (ถือว่าเป็น false) มีเพียง 8 ค่าหลักคือ: false, 0, -0, 0n (BigInt), '', null, undefined, และ NaN ส่วนค่าอื่นๆ นอกเหนือจากนี้รวมถึง {} และ [] จะเป็น Truthy ทั้งหมด",
        codeSnippet:
            "if ([]) { console.log('Array ว่างเป็น Truthy!'); }\nif ('') { /* ไม่ทำงานเพราะ String ว่างเป็น Falsy */ }",
        level: "Beginner",
    },
    {
        cardId: "01LB007",
        category: "Variables & Data Types",
        topic: "Loose Equality (==) vs Strict Equality (===)",
        question: "ตัวดำเนินการ == กับ === แนะนำให้ใช้ตัวไหนเพราะอะไร?",
        answer: "แนะนำให้ใช้ Strict Equality (===) เสมอ เพราะจะเช็กทั้ง 'ประเภทข้อมูล' และ 'ค่าของข้อมูล' โดยไม่มีการแปลงสายพันธุ์อัตโนมัติ ส่วน Loose Equality (==) จะพยายามแปลงประเภทข้อมูลให้ตรงกันก่อนเทียบ ทำให้เกิดเคสแปลกๆ ได้ง่าย",
        codeSnippet:
            "console.log(5 == '5');  // true (เพราะแปลง string เป็น number)\nconsole.log(5 === '5'); // false (เพราะคนละ type)\nconsole.log([] == 0);   // true (เคสแปลกจากการใช้ ==)",
        level: "Beginner",
    },
    {
        cardId: "01LB008",
        category: "Variables & Data Types",
        topic: "Explicit Type Conversion (String & Number)",
        question:
            "วิธีแปลงประเภทข้อมูลด้วยตัวเอง (Explicit) ที่ปลอดภัยทำอย่างไร?",
        answer: "สามารถใช้ Global Functions ของภาษา เช่น String(), Number(), หรือ Boolean() ในการแปลงประเภทข้อมูลได้อย่างชัดเจนและปลอดภัยกว่าการปล่อยให้ระบบแปลงอัตโนมัติ",
        codeSnippet:
            "let strNum = '123';\nlet realNum = Number(strNum); //แปลงเป็นตัวเลข 123\n\nlet num = 456;\nlet realStr = String(num); // แปลงเป็นข้อความ '456'",
        level: "Beginner",
    },
    {
        cardId: "01LB009",
        category: "Variables & Data Types",
        topic: "Understanding NaN (Not-a-Number)",
        question:
            "NaN คืออะไร เกิดขึ้นตอนไหน และมีวิธีตรวจสอบที่ถูกต้องอย่างไร?",
        answer: "NaN ย่อมาจาก Not-a-Number เกิดขึ้นเมื่อเราพยายามทำทางคณิตศาสตร์ที่คำนวณไม่ได้ ผลลัพธ์จะเป็นประเภท 'number' เสมอ วิธีเช็กที่ถูกต้องต้องใช้ Number.isNaN() ห้ามใช้ === เทียบกับตัวเองเด็ดขาดเพราะ NaN === NaN จะได้ false",
        codeSnippet:
            "let result = 'Hello' * 2; // NaN\nconsole.log(typeof result); // 'number'\nconsole.log(result === NaN); // false\nconsole.log(Number.isNaN(result)); // true",
        level: "Beginner",
    },
    {
        cardId: "01LB010",
        category: "Variables & Data Types",
        topic: "Template Literals",
        question:
            "Template Literals (Backticks) ช่วยอำนวยความสะดวกเรื่องใดบ้าง?",
        answer: "ใช้สัญลักษณ์ Backtick (`) ช่วยให้เราสามารถแทรกตัวแปรหรือนิพจน์ลงใน String ได้ง่ายผ่าน ${expression} และรองรับการขึ้นบรรทัดใหม่ (Multi-line strings) ได้ทันทีโดยไม่ต้องใช้ตัวต่อข้อความ (+)",
        codeSnippet:
            "const name = 'Ong';\nconst age = 30;\nconst greeting = `Hello, my name is ${name}.\nNext year I will be ${age + 1}.`;\nconsole.log(greeting);",
        level: "Beginner",
    },
    // 2: Control Flow & Loops (if/else, switch, for, while)
    {
        cardId: "02LB001",
        category: "Control Flow & Loops",
        topic: "if...else if...else",
        question: "การใช้ if, else if และ else ทำงานประสานกันอย่างไร?",
        answer: "ใช้ตรวจสอบเงื่อนไขตามลำดับ โปรแกรมจะทำคำสั่งในบล็อกแรกที่เงื่อนไขเป็น true และข้ามบล็อกที่เหลือทั้งหมด หากไม่มีเงื่อนไขใดเป็น true เลย โปรแกรมจะทำคำสั่งในบล็อก else เป็นตัวเลือกสุดท้าย",
        codeSnippet:
            "let score = 75;\nif (score >= 80) {\n  console.log('A');\n} else if (score >= 70) {\n  console.log('B');\n} else {\n  console.log('F');\n}",
        level: "Beginner",
    },
    {
        cardId: "02LB002",
        category: "Control Flow & Loops",
        topic: "Ternary Operator (? :)",
        question: "Ternary Operator คืออะไร และมีวิธีเขียนอย่างไร?",
        answer: "คือการเขียนเงื่อนไข if...else แบบย่อในบรรทัดเดียว มีโครงสร้างคือ 'เงื่อนไข ? ทำถ้าจริง : ทำถ้าเท็จ' เหมาะสำหรับการกำหนดค่าให้ตัวแปรตามเงื่อนไขง่ายๆ",
        codeSnippet:
            "let age = 20;\n// แทนที่จะเขียน if...else ยาวๆ\nlet status = (age >= 18) ? 'Adult' : 'Minor';\nconsole.log(status); // 'Adult'",
        level: "Beginner",
    },
    {
        cardId: "02LB003",
        category: "Control Flow & Loops",
        topic: "Switch Statement",
        question: "ควรใช้ switch statement แทน if...else เมื่อไหร่?",
        answer: "เมื่อต้องการตรวจสอบตัวแปรเดียวเทียบกับค่าที่เป็นไปได้หลายๆ ค่า (Exact match) มักจะอ่านโค้ดง่ายกว่าและเป็นระเบียบกว่าการเขียน else if ต่อกันยาวๆ",
        codeSnippet:
            "let day = 2;\nswitch (day) {\n  case 1:\n    console.log('Monday');\n    break;\n  case 2:\n    console.log('Tuesday');\n    break;\n  default:\n    console.log('Other day');\n}",
        level: "Beginner",
    },
    {
        cardId: "02LB004",
        category: "Control Flow & Loops",
        topic: "Switch Fall-through (ลืม break)",
        question:
            "จะเกิดอะไรขึ้นถ้าเราลืมใส่คำสั่ง break ในแต่ละ case ของ switch?",
        answer: "โปรแกรมจะเกิดอาการ 'Fall-through' คือมันจะทำคำสั่งใน case ถัดไปเรื่อยๆ ทันทีโดยไม่สนใจเงื่อนไขของ case นั้น จนกว่าจะเจอคำสั่ง break หรือจบ block ของ switch",
        codeSnippet:
            "let status = 1;\nswitch (status) {\n  case 1:\n    console.log('Start'); // ทำคำสั่งนี้\n    // ลืม break;\n  case 2:\n    console.log('Processing'); // ดันทำคำสั่งนี้ด้วย!\n    break;\n}",
        level: "Beginner",
    },
    {
        cardId: "02LB005",
        category: "Control Flow & Loops",
        topic: "for Loop Basics",
        question: "โครงสร้างหลักของ for loop ประกอบด้วยอะไรบ้าง?",
        answer: "ประกอบด้วย 3 ส่วนหลักคั่นด้วยเซมิโคลอน: 1) การกำหนดค่าเริ่มต้น (Initialization) 2) เงื่อนไขที่จะให้ลูปทำงานต่อ (Condition) และ 3) การอัปเดตค่าหลังจบรอบ (Increment/Decrement)",
        codeSnippet:
            "for (let i = 0; i < 3; i++) {\n  console.log(`รอบที่ ${i}`);\n}\n// ผลลัพธ์: รอบที่ 0, รอบที่ 1, รอบที่ 2",
        level: "Beginner",
    },
    {
        cardId: "02LB006",
        category: "Control Flow & Loops",
        topic: "while vs do...while",
        question: "ความแตกต่างระหว่าง while loop กับ do...while loop คืออะไร?",
        answer: "while loop จะตรวจสอบเงื่อนไขก่อน ถ้าเป็นเท็จแต่แรกก็จะไม่ทำงานเลย ส่วน do...while จะการันตีการทำงานบล็อกคำสั่งอย่างน้อย 1 ครั้งเสมอ แล้วค่อยไปตรวจสอบเงื่อนไขทีหลัง",
        codeSnippet:
            "let count = 10;\n// while ไม่ทำงานเลย\nwhile (count < 5) { console.log('while'); }\n\n// do...while ทำงาน 1 ครั้ง\ndo { \n  console.log('do...while'); \n} while (count < 5);",
        level: "Beginner",
    },
    {
        cardId: "02LB007",
        category: "Control Flow & Loops",
        topic: "break Statement in Loops",
        question: "คำสั่ง break ใน loop ใช้ทำอะไร?",
        answer: "ใช้เพื่อ 'กระโดดออก' จาก loop ทันที โดยไม่สนใจว่าเงื่อนไขของลูปจะยังเป็นจริงอยู่หรือไม่ โปรแกรมจะไปทำงานต่อในบรรทัดถัดจาก loop นั้น",
        codeSnippet:
            "for (let i = 1; i <= 5; i++) {\n  if (i === 3) {\n    break; // ออกจากลูปเมื่อ i คือ 3\n  }\n  console.log(i);\n}\n// ผลลัพธ์: 1, 2",
        level: "Beginner",
    },
    {
        cardId: "02LB008",
        category: "Control Flow & Loops",
        topic: "continue Statement in Loops",
        question: "คำสั่ง continue แตกต่างจาก break อย่างไร?",
        answer: "continue จะไม่ได้กระโดดออกจากลูปทั้งหมด แต่จะเป็นการ 'ข้าม' การทำงานของรอบปัจจุบันที่เหลืออยู่ แล้ววนกลับไปเริ่มการทำงานของรอบถัดไปทันที",
        codeSnippet:
            "for (let i = 1; i <= 4; i++) {\n  if (i === 2) {\n    continue; // ข้ามเลข 2 ไป\n  }\n  console.log(i);\n}\n// ผลลัพธ์: 1, 3, 4",
        level: "Beginner",
    },
    {
        cardId: "02LB009",
        category: "Control Flow & Loops",
        topic: "for...of Loop (Arrays)",
        question:
            "for...of มีข้อดีอย่างไร และเหมาะสำหรับใช้งานกับข้อมูลประเภทไหน?",
        answer: "เป็นวิธีวนลูปที่อ่านง่ายและสั้นลง ใช้สำหรับดึง 'ค่า' (Values) ออกมาจากข้อมูลที่วนซ้ำได้ (Iterables) เช่น Arrays หรือ Strings โดยตรง ไม่ต้องเขียนกำหนดตัวแปร Index ให้ยุ่งยาก",
        codeSnippet:
            "const fruits = ['Apple', 'Banana', 'Mango'];\nfor (const fruit of fruits) {\n  console.log(fruit);\n}\n// พิมพ์ชื่อผลไม้ทีละบรรทัด",
        level: "Beginner",
    },
    {
        cardId: "02LB010",
        category: "Control Flow & Loops",
        topic: "for...in Loop (Objects)",
        question:
            "ทำไมถึงนิยมใช้ for...in กับ Object และมันใช้วนลูปเอาอะไรออกมา?",
        answer: "for...in ใช้สำหรับวนลูปดึง 'คีย์' (Keys / Property names) ออกมาจาก Object เมื่อเราได้คีย์มาแล้ว เราสามารถนำไปใช้อ้างอิงเพื่อดึง 'ค่า' (Value) ของ Object ออกมาได้อีกที",
        codeSnippet:
            "const user = { name: 'Ong', role: 'Dev' };\nfor (const key in user) {\n  console.log(`${key}: ${user[key]}`);\n}\n// ผลลัพธ์: name: Ong, role: Dev",
        level: "Beginner",
    },
    // 3: Functions & Scope (Arrow func, Closures, Hoisting)
    {
        cardId: "03LB001",
        category: "Functions & Scope",
        topic: "Declaration vs Expression",
        question:
            "Function Declaration และ Function Expression แตกต่างกันอย่างไร?",
        answer: "Declaration คือการประกาศฟังก์ชันขึ้นต้นประโยค (ถูก Hoist ได้ คือเรียกใช้ก่อนบรรทัดประกาศได้) ส่วน Expression คือการสร้างฟังก์ชันและนำไปเก็บไว้ในตัวแปร (ต้องประกาศก่อนถึงจะเรียกใช้ได้)",
        codeSnippet:
            "// Declaration\nfunction add(a, b) { return a + b; }\n\n// Expression\nconst multiply = function(a, b) { return a * b; };",
        level: "Beginner",
    },
    {
        cardId: "03LB002",
        category: "Functions & Scope",
        topic: "Arrow Functions (=>)",
        question: "Arrow Function คืออะไร และมีไวยากรณ์ (Syntax) ย่ออย่างไร?",
        answer: "เป็นวิธีเขียนฟังก์ชันแบบสั้นที่เพิ่มเข้ามาใน ES6 หากมีพารามิเตอร์เดียวไม่ต้องใส่ () และถ้ามีคำสั่งบรรทัดเดียวสามารถละ {} และคำว่า return ออกได้เลย (เรียกว่า Implicit return)",
        codeSnippet:
            "// แบบปกติ\nconst square = (x) => { return x * x; };\n// แบบย่อสุดๆ\nconst cube = x => x * x * x;",
        level: "Beginner",
    },
    {
        cardId: "03LB003",
        category: "Functions & Scope",
        topic: "Default Parameters",
        question:
            "เราสามารถกำหนดค่าเริ่มต้น (Default) ให้กับพารามิเตอร์ของฟังก์ชันได้อย่างไร?",
        answer: "ใน ES6 เราสามารถใส่เครื่องหมาย = ตามด้วยค่าเริ่มต้นที่พารามิเตอร์ได้เลย ค่านี้จะถูกนำมาใช้ก็ต่อเมื่อไม่มีการส่ง Argument เข้ามาตอนเรียกฟังก์ชัน หรือมีการส่งค่า undefined เข้ามา",
        codeSnippet:
            "function greet(name = 'Jedi') {\n  return `May the force be with you, ${name}!`;\n}\nconsole.log(greet()); // '..., Jedi!'\nconsole.log(greet('Ong')); // '..., Ong!'",
        level: "Beginner",
    },
    {
        cardId: "03LB004",
        category: "Functions & Scope",
        topic: "The return Statement",
        question:
            "คำสั่ง return ในฟังก์ชันมีความสำคัญอย่างไร และถ้าไม่ใส่จะเกิดอะไรขึ้น?",
        answer: "return ใช้สำหรับส่งค่าผลลัพธ์กลับออกมาจากฟังก์ชัน เมื่อโค้ดรันถึงบรรทัด return ฟังก์ชันจะจบการทำงานทันที หากไม่ได้เขียนคำสั่ง return ไว้ ฟังก์ชันนั้นจะคืนค่าเป็น undefined เสมอ",
        codeSnippet:
            "function noReturn() {\n  let x = 10;\n  // ทำงานไปแต่ไม่มี return\n}\nconsole.log(noReturn()); // undefined",
        level: "Beginner",
    },
    {
        cardId: "03LB005",
        category: "Functions & Scope",
        topic: "Global vs Local Scope",
        question: "ความแตกต่างระหว่าง Global Scope และ Local Scope คืออะไร?",
        answer: "Global Scope คือตัวแปรที่ประกาศอยู่นอกฟังก์ชัน สามารถเรียกใช้จากส่วนไหนของโปรแกรมก็ได้ ส่วน Local Scope คือตัวแปรที่ประกาศในฟังก์ชัน จะเรียกใช้งานได้เฉพาะภายในฟังก์ชันนั้นๆ เท่านั้น",
        codeSnippet:
            "let galaxy = 'Global Empire';\nfunction rebelBase() {\n  let secretBase = 'Local Hoth';\n  console.log(galaxy); // เข้าถึงได้\n}\nconsole.log(secretBase); // ReferenceError! ความลับไม่รั่วไหล",
        level: "Beginner",
    },
    {
        cardId: "03LB006",
        category: "Functions & Scope",
        topic: "Function Hoisting",
        question: "Hoisting มีผลกับการประกาศ Function Declaration อย่างไร?",
        answer: "JavaScript จะยก (Hoist) การประกาศ Function Declaration ทั้งบล็อกขึ้นไปไว้บนสุดของ Scope ก่อนที่โค้ดจะรัน ทำให้เราสามารถเรียกใช้ฟังก์ชันนั้นได้ตั้งแต่บรรทัดก่อนที่จะเขียนประกาศมันเสียอีก",
        codeSnippet:
            "sayHi(); // โค้ดทำงานได้ปกติ!\n\nfunction sayHi() {\n  console.log('Hi!');\n}",
        level: "Beginner",
    },
    {
        cardId: "03LB007",
        category: "Functions & Scope",
        topic: "First-Class Citizens",
        question:
            "ที่บอกว่าฟังก์ชันใน JS เป็น 'First-Class Citizens' หมายความว่าอย่างไร?",
        answer: "หมายความว่าฟังก์ชันมีศักดิ์ศรีเทียบเท่าข้อมูลประเภทอื่นๆ ทั่วไป คือสามารถถูกจับไปเก็บในตัวแปร, ถูกส่งเป็น Argument ผ่านเข้าไปในฟังก์ชันอื่น หรือถูก return ออกมาจากฟังก์ชันอื่นก็ทำได้",
        codeSnippet:
            "const sayHello = () => 'Hello';\n// ส่งฟังก์ชันเป็น Argument เข้าฟังก์ชันอื่น\nfunction execute(fn) {\n  console.log(fn());\n}\nexecute(sayHello); // 'Hello'",
        level: "Beginner",
    },
    {
        cardId: "03LB008",
        category: "Functions & Scope",
        topic: "Callback Functions",
        question: "Callback Function คืออะไร และทำไมถึงใช้บ่อยใน JS?",
        answer: "Callback คือฟังก์ชันที่ถูกส่งเข้าไปเป็น Argument ในอีกฟังก์ชันหนึ่ง เพื่อรอให้ถูกเรียกใช้งานในภายหลัง มักใช้จัดการกับเหตุการณ์ต่างๆ (Events) หรือการทำงานแบบ Asynchronous ที่ต้องรอผลลัพธ์",
        codeSnippet:
            "setTimeout(() => {\n  console.log('Callback ทำงานหลังจากผ่านไป 2 วินาที!');\n}, 2000);",
        level: "Beginner",
    },
    {
        cardId: "03LB009",
        category: "Functions & Scope",
        topic: "IIFE (Immediately Invoked)",
        question:
            "IIFE (Immediately Invoked Function Expression) คืออะไร และใช้เพื่อวัตถุประสงค์ใด?",
        answer: "IIFE คือรูปแบบการประกาศฟังก์ชันพร้อมกับเรียกใช้งานทันทีในขั้นตอนเดียว มักใช้เพื่อสร้าง Scope ย่อยชั่วคราว ป้องกันไม่ให้ตัวแปรภายในไปปะปนหรือชนกับตัวแปรที่อยู่ใน Global Scope",
        codeSnippet:
            "(function() {\n  let privateVar = 'Top Secret';\n  console.log('IIFE รันทันที!');\n})();\n// privateVar เรียกจากข้างนอกไม่ได้",
        level: "Beginner",
    },
    {
        cardId: "03LB010",
        category: "Functions & Scope",
        topic: "Closures (เบื้องต้น)",
        question: "Closure คืออะไรในภาษา JavaScript?",
        answer: "Closure คือความสามารถของ 'ฟังก์ชันซ้อนฟังก์ชัน' ที่ฟังก์ชันด้านในสามารถจดจำและดึงตัวแปรของฟังก์ชันด้านนอกมาใช้ได้เสมอ แม้ว่าฟังก์ชันด้านนอกจะทำงานจบและถูกทำลายไปแล้วก็ตาม",
        codeSnippet:
            "function makeCounter() {\n  let count = 0;\n  return function() {\n    return ++count;\n  };\n}\nconst counter = makeCounter();\nconsole.log(counter()); // 1\nconsole.log(counter()); // 2",
        level: "Beginner",
    },
    // 4: Arrays & Array Methods (map, filter, reduce, splice)
    {
        cardId: "04LB001",
        category: "Arrays & Array Methods",
        topic: "Array Basics & Indexing",
        question:
            "Array ใน JS เริ่มนับ Index ที่เท่าไหร่ และจะเช็กจำนวนข้อมูลใน Array ได้อย่างไร?",
        answer: "Array เริ่มนับ Index จาก 0 เสมอ (Zero-based indexing) และเราสามารถตรวจสอบจำนวนสมาชิกทั้งหมดใน Array ได้โดยใช้ Property ที่ชื่อว่า .length",
        codeSnippet:
            "const jedi = ['Luke', 'Yoda', 'Obi-Wan'];\nconsole.log(jedi[0]); // 'Luke'\nconsole.log(jedi.length); // 3",
        level: "Beginner",
    },
    {
        cardId: "04LB002",
        category: "Arrays & Array Methods",
        topic: "push() & pop()",
        question: "คำสั่ง push() และ pop() ใช้จัดการกับ Array อย่างไร?",
        answer: "ทั้งสองคำสั่งใช้จัดการข้อมูลที่ 'ท้าย' Array โดย push() จะเพิ่มข้อมูลใหม่ต่อท้ายเข้าไป (ได้ความยาว Array ใหม่) ส่วน pop() จะลบข้อมูลตัวสุดท้ายออก (ได้ค่าที่ถูกลบออกมา)",
        codeSnippet:
            "const ships = ['X-Wing', 'TIE Fighter'];\nships.push('Falcon'); // ['X-Wing', 'TIE Fighter', 'Falcon']\nconst last = ships.pop(); // last = 'Falcon', ships เหลือ 2 ลำ",
        level: "Beginner",
    },
    {
        cardId: "04LB003",
        category: "Arrays & Array Methods",
        topic: "unshift() & shift()",
        question: "คำสั่ง unshift() และ shift() ใช้จัดการกับ Array อย่างไร?",
        answer: "คล้ายกับ push/pop แต่จัดการข้อมูลที่ 'หัว' (Index 0) ของ Array โดย unshift() จะแทรกข้อมูลใหม่เข้าไปที่ตำแหน่งแรกสุด ส่วน shift() จะลบข้อมูลตำแหน่งแรกสุดออก",
        codeSnippet:
            "const troops = ['Stormtrooper'];\ntroops.unshift('Darth Vader'); // ['Darth Vader', 'Stormtrooper']\ntroops.shift(); // ลบ 'Darth Vader' ออก",
        level: "Beginner",
    },
    {
        cardId: "04LB004",
        category: "Arrays & Array Methods",
        topic: "map()",
        question: "คำสั่ง map() ใช้ทำอะไร และผลลัพธ์ที่ได้คืออะไร?",
        answer: "map() ใช้สำหรับวนลูปและ 'แปลง' (Transform) ข้อมูลทุกตัวใน Array ตามเงื่อนไขที่เรากำหนด ผลลัพธ์ที่ได้จะเป็น 'Array ก้อนใหม่' ที่มีจำนวนสมาชิกเท่าเดิมเป๊ะๆ โดยไม่กระทบ Array ต้นฉบับ",
        codeSnippet:
            "const prices = [10, 20, 30];\nconst withTax = prices.map(price => price * 1.07);\nconsole.log(withTax); // [10.7, 21.4, 32.1]",
        level: "Beginner",
    },
    {
        cardId: "04LB005",
        category: "Arrays & Array Methods",
        topic: "filter()",
        question: "คำสั่ง filter() ใช้ทำอะไร และต่างจาก map() อย่างไร?",
        answer: "filter() ใช้สำหรับ 'คัดกรอง' ข้อมูล โดยจะคืนค่าเฉพาะสมาชิกที่ผ่านเงื่อนไข (return true) ออกมาเป็น Array ใหม่ จำนวนสมาชิกที่ได้อาจจะน้อยกว่าหรือเท่ากับ Array ต้นฉบับก็ได้",
        codeSnippet:
            "const ages = [15, 22, 18, 12, 30];\nconst adults = ages.filter(age => age >= 18);\nconsole.log(adults); // [22, 18, 30]",
        level: "Beginner",
    },
    {
        cardId: "04LB006",
        category: "Arrays & Array Methods",
        topic: "find()",
        question: "คำสั่ง find() แตกต่างจาก filter() อย่างไร?",
        answer: "filter() จะหาข้อมูลที่ตรงเงื่อนไข 'ทั้งหมด' แล้วคืนมาเป็น Array แต่ find() จะหาข้อมูลที่ตรงเงื่อนไขแค่ 'ตัวแรก' ที่เจอเท่านั้น แล้วคืนค่าข้อมูลนั้นออกมาเลย (ไม่ใช่ Array)",
        codeSnippet:
            "const users = [\n  { id: 1, name: 'Han' },\n  { id: 2, name: 'Leia' }\n];\nconst user = users.find(u => u.id === 2);\nconsole.log(user.name); // 'Leia'",
        level: "Beginner",
    },
    {
        cardId: "04LB007",
        category: "Arrays & Array Methods",
        topic: "reduce() (เบื้องต้น)",
        question: "แนวคิดพื้นฐานของคำสั่ง reduce() คืออะไร?",
        answer: "reduce() ใช้สำหรับ 'รวบ' (Accumulate) ข้อมูลใน Array ให้เหลือเพียง 'ค่าเดียว' (เช่น หาผลรวม) โดยจะมีตัวแปรสะสม (Accumulator) คอยเก็บค่าต่อเนื่องจากแต่ละรอบของลูป",
        codeSnippet:
            "const numbers = [1, 2, 3, 4];\nconst sum = numbers.reduce((acc, curr) => acc + curr, 0);\n// 0 คือค่าเริ่มต้นของ acc\nconsole.log(sum); // 10",
        level: "Beginner",
    },
    {
        cardId: "04LB008",
        category: "Arrays & Array Methods",
        topic: "includes()",
        question: "คำสั่ง includes() เอาไว้เช็กอะไร และให้ผลลัพธ์แบบไหน?",
        answer: "ใช้ตรวจสอบว่าใน Array มีค่าที่เราตามหาอยู่หรือไม่ ผลลัพธ์ที่ได้จะเป็นค่า Boolean (true ถ่าเจอ, false ถ้าไม่เจอ) เหมาะกับการเช็กค่า Primitive ทั่วไป",
        codeSnippet:
            "const weapons = ['Blaster', 'Lightsaber', 'Bowcaster'];\nconsole.log(weapons.includes('Lightsaber')); // true\nconsole.log(weapons.includes('Sword')); // false",
        level: "Beginner",
    },
    {
        cardId: "04LB009",
        category: "Arrays & Array Methods",
        topic: "slice()",
        question:
            "คำสั่ง slice() ใช้ทำอะไร และมีผลกระทบต่อ Array ต้นฉบับหรือไม่?",
        answer: "slice(เริ่ม, สิ้นสุด) ใช้สำหรับ 'คัดลอก' (Copy) ข้อมูลบางส่วนจาก Array ออกมาสร้างเป็น Array ใหม่ โดยไม่เปลี่ยนโครงสร้างของ Array ต้นฉบับเลย (Non-mutating)",
        codeSnippet:
            "const planets = ['Tatooine', 'Hoth', 'Endor', 'Naboo'];\n// ตัดจาก index 1 ถึงก่อน index 3\nconst coldPlanets = planets.slice(1, 3); \nconsole.log(coldPlanets); // ['Hoth', 'Endor']",
        level: "Beginner",
    },
    {
        cardId: "04LB010",
        category: "Arrays & Array Methods",
        topic: "splice()",
        question:
            "คำสั่ง splice() แตกต่างจาก slice() อย่างไร และต้องระวังอะไรตอนใช้งาน?",
        answer: "splice() ใช้สำหรับ เพิ่ม, ลบ หรือ แทนที่ข้อมูลใน Array ข้อควรระวังที่สุดคือมันจะ 'แก้ไข' Array ต้นฉบับโดยตรง (Mutating) โครงสร้างคือ splice(เริ่ม, จำนวนที่จะลบ, ข้อมูลที่จะแทรก...)",
        codeSnippet:
            "const droids = ['R2-D2', 'C-3PO', 'BB-8'];\n// ไปที่ index 1, ลบออก 1 ตัว, แล้วใส่ 'K-2SO' แทน\ndroids.splice(1, 1, 'K-2SO');\nconsole.log(droids); // ['R2-D2', 'K-2SO', 'BB-8']",
        level: "Beginner",
    },
    // 5: Objects & Prototypes (Destructuring, Spread/Rest, Classes)
    {
        cardId: "05LB001",
        category: "Objects & Prototypes",
        topic: "Object Basics",
        question: "โครงสร้างพื้นฐานของ Object ประกอบด้วยอะไรบ้าง?",
        answer: "Object คือชุดข้อมูลที่เก็บเป็นคู่ของ 'คีย์และค่า' (Key-Value pairs) โดย Key (หรือ Property) จะต้องเป็นข้อความ (String) หรือ Symbol ส่วน Value จะเป็นข้อมูลประเภทใดก็ได้ รวมถึงฟังก์ชัน (Method) ด้วย",
        codeSnippet:
            "const jedi = {\n  name: 'Luke Skywalker',\n  rank: 'Knight',\n  forceSensitive: true\n};",
        level: "Beginner",
    },
    {
        cardId: "05LB002",
        category: "Objects & Prototypes",
        topic: "Dot vs Bracket Notation",
        question:
            "การเข้าถึงข้อมูลด้วย จุด ( . ) แตกต่างจาก วงเล็บเหลี่ยม ( [] ) อย่างไร?",
        answer: "Dot notation (obj.name) พิมพ์ง่ายและใช้บ่อยสุด แต่ Bracket notation (obj['name']) จะมีประโยชน์เมื่อชื่อ Key มีเว้นวรรค, ขึ้นต้นด้วยตัวเลข, หรือเมื่อเราต้องการใช้ 'ตัวแปร' มาอ้างอิงชื่อ Key แบบไดนามิก",
        codeSnippet:
            "const sith = { 'dark-title': 'Darth Vader' };\n// console.log(sith.dark-title); // Error!\nconsole.log(sith['dark-title']); // ทำงานได้\n\nconst keyName = 'dark-title';\nconsole.log(sith[keyName]); // แบบไดนามิก",
        level: "Beginner",
    },
    {
        cardId: "05LB003",
        category: "Objects & Prototypes",
        topic: "Object Methods & 'this'",
        question: "Method คืออะไร และคำว่า 'this' ภายใน Method อ้างอิงถึงอะไร?",
        answer: "Method คือฟังก์ชันที่ถูกเก็บไว้เป็น Property ใน Object ส่วนคำว่า 'this' เมื่อใช้ภายใน Regular Function Method จะอ้างอิงถึง 'ตัว Object ที่กำลังเรียกใช้งานมันอยู่' (Caller)",
        codeSnippet:
            "const droid = {\n  name: 'R2-D2',\n  speak() {\n    return `${this.name} says: Beep boop!`;\n  }\n};\nconsole.log(droid.speak()); // 'R2-D2 says: Beep boop!'",
        level: "Beginner",
    },
    {
        cardId: "05LB004",
        category: "Objects & Prototypes",
        topic: "Object Destructuring",
        question:
            "Object Destructuring คืออะไร และช่วยให้โค้ดคลีนขึ้นได้อย่างไร?",
        answer: "คือไวยากรณ์ (Syntax) ในการ 'แกะ' ค่าจาก Object ออกมาประกาศเป็นตัวแปรใหม่ในบรรทัดเดียว ช่วยลดความซ้ำซ้อนที่ต้องพิมพ์ ชื่ออ็อบเจกต์.ชื่อคีย์ ซ้ำๆ หลายรอบ",
        codeSnippet:
            "const pilot = { name: 'Han Solo', ship: 'Falcon' };\n// แทนที่จะเขียน: const name = pilot.name;\nconst { name, ship } = pilot;\nconsole.log(name, ship); // 'Han Solo' 'Falcon'",
        level: "Beginner",
    },
    {
        cardId: "05LB005",
        category: "Objects & Prototypes",
        topic: "Property Shorthand",
        question: "Property Shorthand ช่วยประหยัดเวลาเขียน Object อย่างไร?",
        answer: "หากเราต้องการสร้าง Object โดยที่ 'ชื่อ Key' และ 'ชื่อตัวแปรที่เก็บค่า' เป็นคำๆ เดียวกันเป๊ะ เราสามารถเขียนแค่ชื่อนั้นคำเดียวลงใน Object ได้เลย ไม่ต้องเขียนซ้ำ (เช่น name: name)",
        codeSnippet:
            "const name = 'Chewbacca';\nconst weapon = 'Bowcaster';\n// Shorthand\nconst wookie = { name, weapon };\nconsole.log(wookie); // { name: 'Chewbacca', weapon: 'Bowcaster' }",
        level: "Beginner",
    },
    {
        cardId: "05LB006",
        category: "Objects & Prototypes",
        topic: "Spread Operator (...)",
        question: "การใช้ Spread Operator (...) กับ Object มีประโยชน์อะไรบ้าง?",
        answer: "ใช้เพื่อ 'กระจาย' Properties ของ Object หนึ่งออกมา มักใช้สำหรับคัดลอก Object ก้อนเดิม (Shallow Copy) หรือนำไปรวม (Merge) เข้ากับ Object ก้อนใหม่โดยไม่กระทบของเดิม",
        codeSnippet:
            "const stats = { hp: 100, mp: 50 };\n// คัดลอกและเพิ่มค่าเข้าไปใหม่\nconst player = { ...stats, name: 'Ong', level: 1 };\nconsole.log(player.hp); // 100",
        level: "Beginner",
    },
    {
        cardId: "05LB007",
        category: "Objects & Prototypes",
        topic: "Object.keys() & Object.values()",
        question: "Object.keys() และ Object.values() ทำงานอย่างไร?",
        answer: "ใช้สำหรับดึงข้อมูลออกจาก Object ออกมาในรูปแบบ Array โดย .keys() จะคืนค่า Array ที่รวบรวม 'ชื่อ Key' ทั้งหมด และ .values() จะคืนค่า Array ที่รวบรวม 'ค่า (Values)' ทั้งหมด",
        codeSnippet:
            "const config = { theme: 'dark', fontSize: 16 };\nconsole.log(Object.keys(config)); // ['theme', 'fontSize']\nconsole.log(Object.values(config)); // ['dark', 16]",
        level: "Beginner",
    },
    {
        cardId: "05LB008",
        category: "Objects & Prototypes",
        topic: "Object.entries()",
        question: "Object.entries() เอาไว้ทำอะไร และมักจะใช้คู่กับอะไร?",
        answer: "คำสั่งนี้จะแปลง Object ให้กลายเป็น Array ซ้อน Array โดยแต่ละสมาชิกจะเก็บ [key, value] เอาไว้ มักนิยมใช้คู่กับ for...of loop เพื่อวนลูปเช็กคีย์และค่าของ Object ไปพร้อมๆ กัน",
        codeSnippet:
            "const scores = { Yoda: 99, Luke: 85 };\nfor (const [name, score] of Object.entries(scores)) {\n  console.log(`${name}: ${score}`);\n}\n// พิมพ์ Yoda: 99 และ Luke: 85",
        level: "Beginner",
    },
    {
        cardId: "05LB009",
        category: "Objects & Prototypes",
        topic: "Optional Chaining (?.)",
        question:
            "Optional Chaining (?.) มีประโยชน์อย่างไรในการเข้าถึง Object ซ้อน Object?",
        answer: "ช่วยป้องกันโปรแกรมพัง (Error) เวลาพยายามเข้าถึงค่าใน Object ที่ไม่มีอยู่จริง โดยมันจะคืนค่า undefined ทันทีแทนที่จะเตะ Error กลับมา เหมาะกับการดึงข้อมูล API ที่ไม่ชัวร์ว่ามีคีย์นั้นครบไหม",
        codeSnippet:
            "const user = { id: 1, profile: { bio: 'Dev' } };\n// ถ้าไม่มี profile จะไม่พัง แต่จะได้ undefined\nconsole.log(user.profile?.avatar); // undefined\n// console.log(user.settings.theme); // Error พัง!\nconsole.log(user.settings?.theme); // undefined ปลอดภัย",
        level: "Beginner",
    },
    {
        cardId: "05LB010",
        category: "Objects & Prototypes",
        topic: "ES6 Classes (Intro)",
        question: "Class ใน JavaScript คืออะไร?",
        answer: "Class เป็นไวยากรณ์ใหม่ที่เพิ่มเข้ามาใน ES6 เพื่อทำหน้าที่เป็น 'พิมพ์เขียว' (Blueprint) สำหรับสร้าง Object หลายๆ ก้อนที่มีโครงสร้างเดียวกัน (อยู่บนพื้นฐานของระบบ Prototype แบบดั้งเดิม)",
        codeSnippet:
            "class Jedi {\n  constructor(name) {\n    this.name = name;\n  }\n  useForce() {\n    return 'Force push!';\n  }\n}\nconst rey = new Jedi('Rey');\nconsole.log(rey.useForce());",
        level: "Beginner",
    },
    // 6: Asynchronous JavaScript (Callbacks, Promises, async/await)
    {
        cardId: "06LB001",
        category: "Asynchronous JS",
        topic: "Synchronous vs Asynchronous",
        question: "การทำงานแบบ Synchronous ต่างจาก Asynchronous อย่างไร?",
        answer: "Synchronous คือการทำงานทีละคำสั่งจากบนลงล่าง ต้องรอให้บรรทัดแรกเสร็จก่อนถึงทำบรรทัดต่อไปได้ (Blocking) ส่วน Asynchronous คือการสั่งงานทิ้งไว้แล้วไปทำอย่างอื่นก่อน พอผลลัพธ์มาถึงค่อยกลับมาจัดการ (Non-blocking)",
        codeSnippet:
            "console.log('1. เตรียมยาน');\nsetTimeout(() => console.log('3. Hyperdrive ทำงาน!'), 1000); // Async\nconsole.log('2. สตาร์ทเครื่อง');\n// ผลลัพธ์: 1, 2, 3 (ไม่รอข้อ 3)",
        level: "Beginner",
    },
    {
        cardId: "06LB002",
        category: "Asynchronous JS",
        topic: "setTimeout()",
        question: "คำสั่ง setTimeout() ทำหน้าที่อะไรใน JavaScript?",
        answer: "ใช้สำหรับหน่วงเวลาการทำงานของฟังก์ชัน (Callback) โดยตั้งค่าเป็นมิลลิวินาที (1000 ms = 1 วินาที) เมื่อครบกำหนดเวลา JS จะนำฟังก์ชันนั้นไปเข้าคิวรอทำงานต่อไป",
        codeSnippet:
            "console.log('เริ่มนับถอยหลัง...');\nsetTimeout(() => {\n  console.log('ปัง! 💥');\n}, 3000); // รอ 3 วินาที",
        level: "Beginner",
    },
    {
        cardId: "06LB003",
        category: "Asynchronous JS",
        topic: "Callbacks (ในงาน Async)",
        question: "ทำไมเราต้องใช้ Callback Function ในการจัดการ Asynchronous?",
        answer: "เพราะเราไม่รู้ว่างาน Async (เช่น ดึงข้อมูล, โหลดไฟล์) จะเสร็จเมื่อไหร่ เราจึงต้องส่ง Callback เข้าไปเพื่อให้ระบบเรียกใช้งานฟังก์ชันนั้น 'ทันทีที่งานเสร็จ' เพื่อรับผลลัพธ์ไปทำต่อ",
        codeSnippet:
            "function downloadHolo(callback) {\n  console.log('กำลังดาวน์โหลด...');\n  setTimeout(() => callback('โฮโลแกรมพร้อม!'), 2000);\n}\ndownloadHolo((message) => console.log(message));",
        level: "Beginner",
    },
    {
        cardId: "06LB004",
        category: "Asynchronous JS",
        topic: "Callback Hell",
        question: "Callback Hell หรือ Pyramid of Doom คือปัญหาอะไร?",
        answer: "คือสภาพโค้ดที่เกิดจากการเรียกใช้ Callback ซ้อนกันหลายๆ ชั้นเพื่อทำงาน Async ต่อเนื่องกัน ทำให้โค้ดเยื้องเข้าไปทางขวาเรื่อยๆ (เป็นรูปพีระมิด) อ่านยาก แก้ไขยาก และจัดการ Error ลำบาก",
        codeSnippet:
            "login(user => {\n  getCoordinates(user, coords => {\n    jumpToHyperspace(coords, result => {\n      console.log('ถึงเป้าหมาย!', result);\n    });\n  });\n});",
        level: "Beginner",
    },
    {
        cardId: "06LB005",
        category: "Asynchronous JS",
        topic: "Promises (เบื้องต้น)",
        question: "Promise คืออะไร และสร้างมาเพื่อแก้ปัญหาอะไร?",
        answer: "Promise เป็น Object ที่เป็นตัวแทนของ 'งานที่จะเสร็จในอนาคต' ถูกสร้างมาเพื่อแก้ปัญหา Callback Hell ทำให้เราเขียนโค้ด Async ได้อ่านง่ายขึ้นและจัดการ Error ได้เป็นระบบขึ้น",
        codeSnippet:
            "const checkEngine = new Promise((resolve, reject) => {\n  let engineOk = true;\n  if(engineOk) resolve('เครื่องยนต์พร้อม!');\n  else reject('เครื่องยนต์ขัดข้อง!');\n});",
        level: "Beginner",
    },
    {
        cardId: "06LB006",
        category: "Asynchronous JS",
        topic: "Promise States",
        question: "สถานะ (States) ทั้ง 3 ของ Promise มีอะไรบ้าง?",
        answer: "1. Pending: กำลังรอผลลัพธ์ (สถานะเริ่มต้น) \n2. Fulfilled (หรือ Resolved): ทำงานสำเร็จ (คืนค่ากลับมา) \n3. Rejected: ทำงานล้มเหลว (เกิด Error)",
        codeSnippet:
            "// Promise จะอยู่ในสถานะ Pending \n// จนกว่าจะถูกเรียก resolve() หรือ reject()\nconst task = new Promise((res, rej) => {\n  setTimeout(() => res('Fulfilled!'), 1000);\n});",
        level: "Beginner",
    },
    {
        cardId: "06LB007",
        category: "Asynchronous JS",
        topic: ".then() และ .catch()",
        question: "เราจะรับผลลัพธ์จาก Promise ได้อย่างไร?",
        answer: "ใช้ Method .then() เพื่อรับผลลัพธ์เมื่อ Promise ทำงานสำเร็จ (Fulfilled) และใช้ Method .catch() เพื่อดักจับข้อผิดพลาดเมื่อ Promise ทำงานล้มเหลว (Rejected)",
        codeSnippet:
            "checkEngine\n  .then(result => console.log(result)) // ถ้าสำเร็จ\n  .catch(error => console.error(error)); // ถ้าพัง",
        level: "Beginner",
    },
    {
        cardId: "06LB008",
        category: "Asynchronous JS",
        topic: "async / await",
        question: "async และ await คืออะไร และมีข้อดีอย่างไร?",
        answer: "เป็นไวยากรณ์ใหม่ (Syntactic Sugar) ที่ครอบ Promise ไว้รันอีกที ช่วยให้เราเขียนโค้ดแบบ Asynchronous ให้มีหน้าตาอ่านง่ายเรียงบรรทัดคล้ายกับโค้ด Synchronous ปกติ",
        codeSnippet:
            "async function getMission() {\n  // โค้ดจะหยุดรอจนกว่า getCoordinates() จะเสร็จ\n  const coords = await getCoordinates();\n  console.log('เป้าหมายคือ:', coords);\n}",
        level: "Beginner",
    },
    {
        cardId: "06LB009",
        category: "Asynchronous JS",
        topic: "try...catch (จัดการ Error)",
        question:
            "เมื่อใช้ async/await เราจะจัดการกับ Error (กรณีที่ถูก Reject) อย่างไร?",
        answer: "เนื่องจากเราไม่มี .catch() ต่อท้ายแล้ว เราจึงต้องนำโครงสร้างบล็อก try { ... } catch (error) { ... } มาครอบบรรทัดที่มีการใช้ await เพื่อดักจับ Error แทน",
        codeSnippet:
            "async function attackDeathStar() {\n  try {\n    const res = await fireTorpedo();\n    console.log(res); // สำเร็จ\n  } catch (error) {\n    console.error('พลาดเป้า!', error); // พัง\n  }\n}",
        level: "Beginner",
    },
    {
        cardId: "06LB010",
        category: "Asynchronous JS",
        topic: "Fetch API (เบื้องต้น)",
        question: "คำสั่ง fetch() ใช้ทำอะไร และทำไมถึงต้องมีการ .json()?",
        answer: "fetch() ใช้สำหรับยิง Request ไปขอข้อมูลจากเซิร์ฟเวอร์ (API) มันจะคืนค่ากลับมาเป็น Promise เสมอ และเราต้องใช้คำสั่ง .json() เพื่อแปลงข้อมูลแบบดิบ (Response) ให้กลายเป็น Object ที่ JS ใช้งานได้",
        codeSnippet:
            "async function getJedi() {\n  const response = await fetch('https://swapi.dev/api/people/1');\n  const data = await response.json();\n  console.log(data.name); // 'Luke Skywalker'\n}",
        level: "Beginner",
    },
    // 7: DOM & Events (Selecting elements, Event Listeners, Bubbling)
    // ... (ข้อมูลจาก Batch ก่อนหน้า)
    {
        cardId: "07LB001",
        category: "DOM & Events",
        topic: "What is the DOM?",
        question: "DOM (Document Object Model) คืออะไร?",
        answer: "DOM คือโครงสร้างต้นไม้ (Tree) ที่เบราว์เซอร์สร้างขึ้นจากโค้ด HTML โดยมันจะแปลงแท็กต่างๆ ให้กลายเป็น 'Object' ที่ JavaScript สามารถเข้าไปดึง เปลี่ยนแปลง หรือลบข้อมูลบนหน้าเว็บได้",
        codeSnippet:
            "// JS มองหน้าเว็บ (document) เป็น Object ก้อนใหญ่\nconsole.log(document.title);\ndocument.body.style.background = 'black';",
        level: "Beginner",
    },
    {
        cardId: "07LB002",
        category: "DOM & Events",
        topic: "querySelector()",
        question:
            "คำสั่ง querySelector() ทำงานอย่างไร และใช้รูปแบบการค้นหาแบบไหน?",
        answer: "ใช้สำหรับค้นหาและดึง Element บนหน้าเว็บ โดยใช้รูปแบบเดียวกับ 'CSS Selectors' (เช่น .class, #id) แต่จะคืนค่า Element 'ตัวแรก' ที่มันหาเจอเพียงตัวเดียวเท่านั้น",
        codeSnippet:
            "// หาปุ่มที่มีคลาส .btn-attack ตัวแรก\nconst attackBtn = document.querySelector('.btn-attack');\n// หา id\nconst header = document.querySelector('#main-title');",
        level: "Beginner",
    },
    {
        cardId: "07LB003",
        category: "DOM & Events",
        topic: "querySelectorAll()",
        question: "querySelectorAll() คืนค่ากลับมาเป็น Array ใช่หรือไม่?",
        answer: "ไม่ใช่อาร์เรย์แท้! มันจะคืนค่ากลับมาเป็น 'NodeList' ซึ่งเก็บ Element ทุกตัวที่ตรงกับเงื่อนไข แม้จะมีหน้าตาคล้าย Array และใช้ forEach วนลูปได้ แต่จะไม่มี Methods จัดการ Array บางตัว (เช่น map, reduce)",
        codeSnippet:
            "const allButtons = document.querySelectorAll('.btn');\n// ใช้ forEach ได้ปกติ\nallButtons.forEach(btn => {\n  btn.style.color = 'red';\n});",
        level: "Beginner",
    },
    {
        cardId: "07LB004",
        category: "DOM & Events",
        topic: "textContent vs innerHTML",
        question:
            "ข้อควรระวังในการใช้ innerHTML คืออะไร ทำไมบางครั้งถึงแนะนำให้ใช้ textContent?",
        answer: "innerHTML จะแปลงข้อความให้กลายเป็นแท็ก HTML ได้ ซึ่งเสี่ยงต่อการโดนแฮก (XSS Attack) ถ้ารับข้อมูลมาจากผู้ใช้ ส่วน textContent จะมองทุกอย่างเป็นแค่ 'ข้อความธรรมดา' ซึ่งปลอดภัยและทำงานเร็วกว่า",
        codeSnippet:
            "const div = document.querySelector('#board');\n// เสี่ยง ถ้า input มาจาก User\ndiv.innerHTML = '<h1>Hello</h1>'; \n// ปลอดภัยกว่า เป็นแค่ข้อความดิบ\ndiv.textContent = '<h1>Hello</h1>';",
        level: "Beginner",
    },
    {
        cardId: "07LB005",
        category: "DOM & Events",
        topic: "classList",
        question:
            "ทำไมการใช้ classList ถึงดีกว่าการเปลี่ยนชื่อคลาสตรงๆ ด้วย className?",
        answer: "classList มี Methods สำเร็จรูปให้ใช้จัดการคลาสได้อย่างปลอดภัย เช่น .add(), .remove(), และ .toggle() โดยไม่ไปเผลอลบทับคลาสอื่นๆ ที่ Element นั้นมีอยู่แล้ว (ซึ่ง className มักจะเผลอลบทับของเก่า)",
        codeSnippet:
            "const modal = document.querySelector('.modal');\n// สลับคลาส (มีให้เอาออก ไม่มีให้ใส่เพิ่ม)\nmodal.classList.toggle('hidden');\nmodal.classList.add('active-theme');",
        level: "Beginner",
    },
    {
        cardId: "07LB006",
        category: "DOM & Events",
        topic: "Creating Elements",
        question:
            "ขั้นตอนการสร้าง Element ใหม่ด้วย JS และนำไปแสดงบนหน้าเว็บทำอย่างไร?",
        answer: "ต้องทำ 3 ขั้นตอน: 1) สร้างด้วย document.createElement() 2) ใส่เนื้อหาหรือคลาสให้มัน 3) นำไปแปะบนหน้าเว็บด้วยคำสั่งเช่น append() หรือ appendChild()",
        codeSnippet:
            "const ul = document.querySelector('#jedi-list');\nconst li = document.createElement('li'); // 1. สร้าง\nli.textContent = 'Yoda';                 // 2. ใส่เนื้อหา\nul.append(li);                           // 3. แปะลงหน้าเว็บ",
        level: "Beginner",
    },
    {
        cardId: "07LB007",
        category: "DOM & Events",
        topic: "addEventListener()",
        question: "addEventListener() ใช้ทำอะไร และรับพารามิเตอร์หลักกี่ตัว?",
        answer: "ใช้สำหรับ 'ดักฟัง' เหตุการณ์ (Events) ที่เกิดขึ้นกับ Element รับพารามิเตอร์หลัก 2 ตัว คือ 1) ชื่อ Event (เช่น 'click', 'scroll') และ 2) Callback Function ที่จะให้ทำงานเมื่อเกิด Event นั้น",
        codeSnippet:
            "const btn = document.querySelector('#fire');\nbtn.addEventListener('click', () => {\n  console.log('ยิงเลเซอร์!');\n});",
        level: "Beginner",
    },
    {
        cardId: "07LB008",
        category: "DOM & Events",
        topic: "The Event Object (e)",
        question:
            "พารามิเตอร์ 'e' (หรือ event) ใน Callback Function ของ Event Listener คืออะไร?",
        answer: "มันคือ 'Object ข้อมูลเหตุการณ์' ที่เบราว์เซอร์ส่งมาให้เราอัตโนมัติ ซึ่งจะเก็บรายละเอียดทั้งหมดของเหตุการณ์นั้น เช่น กดปุ่มไหน พิกัดเมาส์อยู่ตรงไหน หรือเกิดการกระทำกับ Element ใด (e.target)",
        codeSnippet:
            "document.body.addEventListener('click', (e) => {\n  console.log('คุณคลิกที่แท็ก:', e.target.tagName);\n  console.log('พิกัด X:', e.clientX);\n});",
        level: "Beginner",
    },
    {
        cardId: "07LB009",
        category: "DOM & Events",
        topic: "e.preventDefault()",
        question: "คำสั่ง e.preventDefault() เอาไว้แก้ปัญหาอะไร?",
        answer: "ใช้สำหรับ 'ยกเลิกพฤติกรรมเริ่มต้น' ของ Element นั้นๆ เช่น ป้องกันไม่ให้ฟอร์ม (Form) รีเฟรชหน้าเว็บเวลาที่กดปุ่ม Submit หรือป้องกันไม่ให้แท็กลิงก์ (a) กระโดดเปลี่ยนหน้า",
        codeSnippet:
            "const form = document.querySelector('#login');\nform.addEventListener('submit', (e) => {\n  e.preventDefault(); // หยุดการรีเฟรชหน้า\n  console.log('ตรวจสอบข้อมูลด้วย JS แทน');\n});",
        level: "Beginner",
    },
    {
        cardId: "07LB010",
        category: "DOM & Events",
        topic: "Event Bubbling",
        question: "ปรากฏการณ์ Event Bubbling คืออะไร?",
        answer: "คือพฤติกรรมที่เมื่อเกิด Event กับ Element ลูก (Child) Event นั้นจะ 'ผุดเป็นฟอง' ลอยทะลุขึ้นไปกระตุ้น Event เดียวกันที่อยู่ใน Element แม่ (Parent) ไล่ขึ้นไปเรื่อยๆ จนถึงระดับบนสุดของ DOM",
        codeSnippet:
            "const parent = document.querySelector('#parent');\nconst child = document.querySelector('#child');\n\nparent.addEventListener('click', () => console.log('แม่โดนคลิก'));\n// ถ้าคลิกลูก จะล็อกคำว่าลูก แล้วตามด้วยคำว่าแม่\nchild.addEventListener('click', () => console.log('ลูกโดนคลิก'));",
        level: "Beginner",
    },
    // 8: Web APIs & Storage (Fetch API, LocalStorage, JSON)
    {
        cardId: "08LB001",
        category: "Web APIs & Storage",
        topic: "What is JSON?",
        question:
            "JSON (JavaScript Object Notation) คืออะไร และทำไมถึงเป็นที่นิยม?",
        answer: "JSON คือรูปแบบการแลกเปลี่ยนข้อมูลที่เป็นแค่ 'ข้อความธรรมดา' (Text) แต่มีหน้าตาคล้าย Object ของ JavaScript เป็นมาตรฐานที่ทุกภาษาโปรแกรมมิ่งเข้าใจตรงกัน จึงนิยมใช้ส่งข้อมูลหากันระหว่าง Client และ Server",
        codeSnippet:
            '// หน้าตาของ JSON (สังเกตว่า Key ต้องถูกครอบด้วย Double Quotes เสมอ)\n{\n  "name": "Luke",\n  "jedi": true\n}',
        level: "Beginner",
    },
    {
        cardId: "08LB002",
        category: "Web APIs & Storage",
        topic: "JSON.stringify()",
        question: "คำสั่ง JSON.stringify() ใช้ทำอะไรในเวลาที่ต้องส่งข้อมูล?",
        answer: "ใช้สำหรับ 'แปลง' JavaScript Object หรือ Array ให้กลายเป็น 'ข้อความ JSON' (String) เพื่อเตรียมส่งข้อมูลข้ามเครือข่าย หรือเตรียมบันทึกลงใน LocalStorage",
        codeSnippet:
            'const ship = { name: \'Falcon\', speed: 99 };\nconst jsonString = JSON.stringify(ship);\nconsole.log(jsonString); \n// \'{"name":"Falcon","speed":99}\'',
        level: "Beginner",
    },
    {
        cardId: "08LB003",
        category: "Web APIs & Storage",
        topic: "JSON.parse()",
        question:
            "คำสั่ง JSON.parse() ใช้ทำอะไรเวลาที่เราได้รับข้อมูลมาจาก API?",
        answer: "ใช้สำหรับ 'แปลงกลับ' ข้อความ JSON ที่รับมา ให้กลับมาเป็น JavaScript Object หรือ Array ที่เราสามารถใช้ Dot notation (.) เรียกข้อมูลข้างในเพื่อนำไปใช้งานต่อได้",
        codeSnippet:
            'const rawData = \'{"name":"Yoda","age":900}\';\nconst obj = JSON.parse(rawData);\nconsole.log(obj.age); // 900 (เป็น Number ไม่ใช่ String)',
        level: "Beginner",
    },
    {
        cardId: "08LB004",
        category: "Web APIs & Storage",
        topic: "LocalStorage Basics",
        question: "LocalStorage คืออะไร และมีคำสั่งพื้นฐานอะไรบ้าง?",
        answer: "คือพื้นที่เก็บข้อมูล (เป็น String) ในเบราว์เซอร์ของผู้ใช้ ข้อมูลจะไม่หายไปแม้จะปิดแท็บหรือปิดเบราว์เซอร์ไปแล้ว คำสั่งหลักคือ setItem(key, value) เพื่อบันทึก และ getItem(key) เพื่อดึงข้อมูล",
        codeSnippet:
            "// บันทึกข้อมูล\nlocalStorage.setItem('theme', 'dark');\n// ดึงข้อมูล\nconst currentTheme = localStorage.getItem('theme');\nconsole.log(currentTheme); // 'dark'",
        level: "Beginner",
    },
    {
        cardId: "08LB005",
        category: "Web APIs & Storage",
        topic: "LocalStorage vs SessionStorage",
        question: "SessionStorage แตกต่างจาก LocalStorage อย่างไร?",
        answer: "วิธีการใช้งานเหมือนกันทุกประการ แต่ SessionStorage จะเก็บข้อมูลไว้ 'ชั่วคราว' เท่านั้น ทันทีที่ผู้ใช้ปิดแท็บหรือปิดหน้าต่างเบราว์เซอร์ ข้อมูลใน SessionStorage จะถูกลบหายไปทันที",
        codeSnippet:
            "sessionStorage.setItem('tempToken', '12345');\n// ถ้าปิดแท็บแล้วเปิดใหม่ \n// sessionStorage.getItem('tempToken') จะได้ null",
        level: "Beginner",
    },
    {
        cardId: "08LB006",
        category: "Web APIs & Storage",
        topic: "Storing Objects in LocalStorage",
        question:
            "ถ้าต้องการเก็บข้อมูล Object ลงใน LocalStorage ต้องทำอย่างไร?",
        answer: "เนื่องจาก LocalStorage เก็บได้แค่ String เราจึงต้องใช้ JSON.stringify() แปลง Object ก่อนบันทึก และตอนดึงกลับมาใช้ก็ต้องครอบด้วย JSON.parse() เพื่อแปลงกลับเป็น Object",
        codeSnippet:
            "const user = { name: 'Ong', role: 'Dev' };\n// ขาเข้า (บันทึก)\nlocalStorage.setItem('userProfile', JSON.stringify(user));\n\n// ขาออก (ดึงมาใช้)\nconst savedData = JSON.parse(localStorage.getItem('userProfile'));\nconsole.log(savedData.role); // 'Dev'",
        level: "Beginner",
    },
    {
        cardId: "08LB007",
        category: "Web APIs & Storage",
        topic: "Fetch API (GET Request)",
        question:
            "โครงสร้างพื้นฐานของการใช้ fetch() เพื่อดึงข้อมูล (GET) เป็นอย่างไร?",
        answer: "fetch() แบบปกติตามค่าเริ่มต้นจะเป็น GET Request เราแค่ใส่ URL เป้าหมายลงไป แล้วใช้ .then() หรือ async/await ควบคู่กับ .json() เพื่อรอรับและแปลงข้อมูล",
        codeSnippet:
            "fetch('https://api.example.com/data')\n  .then(res => res.json())\n  .then(data => console.log(data))\n  .catch(err => console.error('Fetch Error:', err));",
        level: "Beginner",
    },
    {
        cardId: "08LB008",
        category: "Web APIs & Storage",
        topic: "Fetch API (POST Request)",
        question:
            "ถ้าต้องการส่งข้อมูลไปให้ Server (POST) ด้วย fetch() ต้องตั้งค่าอะไรเพิ่มบ้าง?",
        answer: "ต้องส่ง Object กำหนดค่าไปเป็นพารามิเตอร์ที่ 2 โดยระบุ method เป็น 'POST', กำหนด headers (เช่น Content-Type) และนำข้อมูลที่จะส่งไปใส่ใน body (อย่าลืม JSON.stringify)",
        codeSnippet:
            "const newPost = { title: 'JS Card', content: 'Awesome!' };\nfetch('https://api.example.com/posts', {\n  method: 'POST',\n  headers: { 'Content-Type': 'application/json' },\n  body: JSON.stringify(newPost)\n});",
        level: "Beginner",
    },
    {
        cardId: "08LB009",
        category: "Web APIs & Storage",
        topic: "Checking Response.ok",
        question: "ทำไมเราถึงต้องเช็ก response.ok เวลาใช้ fetch()?",
        answer: "เพราะ fetch() จะไม่เตะเข้า .catch() แม้ว่า API จะตอบกลับมาเป็น 404 (Not Found) หรือ 500 (Server Error) มันจะโยน Error ก็ต่อเมื่อเน็ตหลุดเท่านั้น เราจึงต้องเช็ก .ok เพื่อดูว่าได้ Status 200-299 หรือไม่",
        codeSnippet:
            "async function getData() {\n  const res = await fetch('https://api.fake.com/users');\n  if (!res.ok) {\n    throw new Error(`HTTP error! status: ${res.status}`);\n  }\n  const data = await res.json();\n}",
        level: "Beginner",
    },
    {
        cardId: "08LB010",
        category: "Web APIs & Storage",
        topic: "URLSearchParams",
        question: "URLSearchParams มีประโยชน์อย่างไรเมื่อทำงานกับ URL?",
        answer: "ใช้สำหรับสกัดหรือสร้าง Query Strings (ข้อความที่อยู่หลังเครื่องหมาย ? ใน URL) ได้อย่างง่ายดายโดยไม่ต้องเขียนโค้ดตัดคำเอง เหมาะกับการทำระบบ Filter หรือ Search บนเว็บ",
        codeSnippet:
            "// สมมติ URL คือ https://yosong.dev/?theme=dark&page=2\nconst queryString = '?theme=dark&page=2';\nconst params = new URLSearchParams(queryString);\n\nconsole.log(params.get('theme')); // 'dark'\nconsole.log(params.get('page'));  // '2'",
        level: "Beginner",
    },
];
