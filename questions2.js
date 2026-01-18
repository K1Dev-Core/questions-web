const quizQuestions = [
    {
        id: 101,
        question: "ข้อใดคือความหมายที่ถูกต้องที่สุดของ CSS Framework?",
        options: [
            { key: "ก", text: "ภาษาโปรแกรมที่ใช้คำนวณสถิติหน้าเว็บ" },
            { key: "ข", text: "ชุดเครื่องมือที่รวบรวมโค้ด CSS ที่เขียนไว้ล่วงหน้าเพื่อสร้างเว็บแบบ Responsive ได้รวดเร็ว" },
            { key: "ค", text: "โปรแกรมสำหรับออกแบบกราฟิกเพื่อนำมาแปะบนเว็บ" },
            { key: "ง", text: "ระบบปฏิบัติการที่ใช้รันไฟล์ CSS" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 102,
        question: "เปรียบเทียบระหว่าง Bootstrap และ Tailwind ข้อใดถูกต้อง?",
        options: [
            { key: "ก", text: "Bootstrap ให้อิสระในการออกแบบสูงกว่า Tailwind" },
            { key: "ข", text: "Bootstrap เป็นแบบ Component-Based ส่วน Tailwind เป็นแบบ Utility-First" },
            { key: "ค", text: "Tailwind มีปุ่มสำเร็จรูปให้เรียกใช้ได้ทันทีมากกว่า Bootstrap" },
            { key: "ง", text: "Bootstrap ไม่รองรับการทำ Responsive" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 103,
        question: "หากต้องการสร้าง \"ปุ่ม\" ใน Bootstrap คุณควรใช้คลาสใด?",
        options: [
            { key: "ก", text: ".p-4" },
            { key: "ข", text: ".btn .btn-primary" },
            { key: "ค", text: ".flex .items-center" },
            { key: "ง", text: ".rounded-lg" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 104,
        question: "แนวคิด \"ต่อ LEGO\" โดยการนำคลาสย่อยๆ มาผสมกันใน HTML ตรงกับเฟรมเวิร์กใด?",
        options: [
            { key: "ก", text: "Bootstrap" },
            { key: "ข", text: "Tailwind CSS" },
            { key: "ค", text: "Pure CSS" },
            { key: "ง", text: "HTML Table" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 105,
        question: "เมื่อใดที่ควรเลือกใช้ Bootstrap แทน Tailwind?",
        options: [
            { key: "ก", text: "เมื่อต้องการดีไซน์ที่เป็นเอกลักษณ์เฉพาะตัวสูงมาก" },
            { key: "ข", text: "เมื่อต้องการสร้างโปรเจกต์ต้นแบบ (Prototype) หรือต้องการมาตรฐานที่รวดเร็ว" },
            { key: "ค", text: "เมื่อต้องการควบคุมทุกรายละเอียดของสไตล์" },
            { key: "ง", text: "เมื่อต้องการใช้เฉพาะคลาส Utility" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 106,
        question: "คลาส .navbar หรือ .card ใน Bootstrap จัดเป็นเครื่องมือประเภทใด?",
        options: [
            { key: "ก", text: "Utility Classes" },
            { key: "ข", text: "Component-Based UI" },
            { key: "ค", text: "Database Management" },
            { key: "ง", text: "JavaScript Logic" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 107,
        question: "เหตุผลสำคัญที่ไม่แนะนำให้มือใหม่ใช้ Bootstrap และ Tailwind ผสมกันคืออะไร?",
        options: [
            { key: "ก", text: "จะทำให้ต้องเสียค่าลิขสิทธิ์เพิ่ม" },
            { key: "ข", text: "แนวคิดคนละขั้วและอาจเกิดความขัดแย้งทางเทคนิคทำให้หน้าเว็บเพี้ยน" },
            { key: "ค", text: "จะทำให้ Browser ไม่สามารถรัน JavaScript ได้" },
            { key: "ง", text: "จะทำให้ไฟล์ HTML มีขนาดเล็กเกินไปจนโหลดไม่ขึ้น" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 108,
        question: "การใช้ @apply ในไฟล์ CSS ของ Tailwind มีวัตถุประสงค์เพื่ออะไร?",
        options: [
            { key: "ก", text: "เพื่อรวมไฟล์ JavaScript เข้าด้วยกัน" },
            { key: "ข", text: "เพื่อจัดการกรณีที่ Class ของ Tailwind ในไฟล์ HTML ยาวเกินไป" },
            { key: "ค", text: "เพื่อติดตั้งเฟรมเวิร์กใหม่" },
            { key: "ง", text: "เพื่อลบสไตล์ดั้งเดิมทิ้ง" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 109,
        question: "ข้อใดกล่าวถึงความสัมพันธ์ระหว่าง Internet และ World Wide Web ได้ถูกต้อง?",
        options: [
            { key: "ก", text: "ทั้งสองอย่างคือสิ่งเดียวกัน" },
            { key: "ข", text: "World Wide Web เป็นเพียงบริการหนึ่งที่อยู่บน Internet" },
            { key: "ค", text: "Internet เป็นบริการย่อยของ World Wide Web" },
            { key: "ง", text: "World Wide Web มาก่อน Internet หลายสิบปี" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 110,
        question: "เว็บไซต์แรกของโลกเปิดให้สาธารณชนเข้าถึงได้ครั้งแรกเมื่อใด?",
        options: [
            { key: "ก", text: "ธันวาคม 1990" },
            { key: "ข", text: "สิงหาคม 1991" },
            { key: "ค", text: "มกราคม 2000" },
            { key: "ง", text: "พฤศจิกายน 2024" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 111,
        question: "คอมพิวเตอร์ที่ใช้โฮสต์เว็บไซต์แรกของโลกคือรุ่นใด?",
        options: [
            { key: "ก", text: "MacBook Pro" },
            { key: "ข", text: "NeXT" },
            { key: "ค", text: "IBM PC" },
            { key: "ง", text: "Windows 95" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 112,
        question: "วัตถุประสงค์หลักของเว็บไซต์แรกของโลก (https://info.cern.ch) คืออะไร?",
        options: [
            { key: "ก", text: "เพื่อขายสินค้าออนไลน์" },
            { key: "ข", text: "เพื่ออธิบายว่าเวิลด์ไวด์เว็บคืออะไรและใช้งานอย่างไร" },
            { key: "ค", text: "เพื่อการสื่อสารทางทหาร" },
            { key: "ง", text: "เพื่อเป็นฐานข้อมูลเกม" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 113,
        question: "ใน URL \"https://www.example.com/products?id=23\" ส่วนใดคือ \"Parameter\"?",
        options: [
            { key: "ก", text: "https://" },
            { key: "ข", text: "/products" },
            { key: "ค", text: "?id=23" },
            { key: "ง", text: "www.example.com" }
        ],
        correctAnswer: "ค"
    },
    {
        id: 114,
        question: "JavaScript มี Data Types พื้นฐานทั้งหมดกี่ประเภทตามแหล่งข้อมูล?",
        options: [
            { key: "ก", text: "5 ประเภท" },
            { key: "ข", text: "8 ประเภท" },
            { key: "ค", text: "10 ประเภท" },
            { key: "ง", text: "3 ประเภท" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 115,
        question: "ข้อใดจัดเป็น \"Built-in object\" ใน JavaScript?",
        options: [
            { key: "ก", text: "String" },
            { key: "ข", text: "Arrays, Dates, Promises" },
            { key: "ค", text: "let, var" },
            { key: "ง", text: "Boolean" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 116,
        question: "การประกาศตัวแปรด้วย let แตกต่างจาก var อย่างไร?",
        options: [
            { key: "ก", text: "let สามารถใช้นอกบล็อก { } ของ if-else ได้" },
            { key: "ข", text: "let ใช้งานได้เฉพาะภายในบล็อก { } ที่กำหนดไว้เท่านั้น" },
            { key: "ค", text: "let ไม่สามารถเปลี่ยนค่าได้" },
            { key: "ง", text: "var เป็นค่าคงที่" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 117,
        question: "ตัวแปรที่ประกาศแล้วแต่ \"ยังไม่ได้กำหนดค่า\" จะมีค่าและชนิดเป็นอะไร?",
        options: [
            { key: "ก", text: "null" },
            { key: "ข", text: "0" },
            { key: "ค", text: "undefined" },
            { key: "ง", text: "false" }
        ],
        correctAnswer: "ค"
    },
    {
        id: 118,
        question: "JavaScript \"Dynamic types\" หมายถึงอะไร?",
        options: [
            { key: "ก", text: "ตัวแปรต้องระบุชนิดข้อมูลตายตัวเสมอ" },
            { key: "ข", text: "ตัวแปรเดียวกันสามารถเก็บข้อมูลต่างชนิดกันได้ในเวลาที่ต่างกัน" },
            { key: "ค", text: "ตัวแปรจะเปลี่ยนค่าเองอัตโนมัติทุกวินาที" },
            { key: "ง", text: "ตัวแปรไม่สามารถเก็บข้อมูลชนิดตัวเลขได้" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 119,
        question: "รูปแบบข้อมูล JSON ย่อมาจากคำว่าอะไร?",
        options: [
            { key: "ก", text: "JavaScript Object Notation" },
            { key: "ข", text: "JavaScript Online Network" },
            { key: "ค", text: "Java System Object News" },
            { key: "ง", text: "Just Simple Object Name" }
        ],
        correctAnswer: "ก"
    },
    {
        id: 120,
        question: "หากมี Object ชื่อ person การเข้าถึงคุณสมบัติ name ข้อใดถูกต้อง?",
        options: [
            { key: "ก", text: "person(name)" },
            { key: "ข", text: "person.name หรือ person[\"name\"]" },
            { key: "ค", text: "person->name" },
            { key: "ง", text: "get.person.name" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 121,
        question: "หากต้องการ \"ลบค่า\" ใน Array ณ ตำแหน่งที่ระบุ (Index) ควรใช้เมธอดใด?",
        options: [
            { key: "ก", text: "push()" },
            { key: "ข", text: "pop()" },
            { key: "ค", text: "splice(i, 1)" },
            { key: "ง", text: "shift()" }
        ],
        correctAnswer: "ค"
    },
    {
        id: 122,
        question: "เมธอด .push() ใช้สำหรับทำอะไรกับ Array?",
        options: [
            { key: "ก", text: "ลบข้อมูลตัวแรก" },
            { key: "ข", text: "เพิ่มข้อมูลเข้าไปที่ส่วนท้าย" },
            { key: "ค", text: "เรียงลำดับข้อมูลใหม่" },
            { key: "ง", text: "หาความยาวของ Array" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 123,
        question: "ตัวดำเนินการ % (Remainder) ใน JavaScript ให้ผลลัพธ์เป็นอะไร?",
        options: [
            { key: "ก", text: "ผลหาร" },
            { key: "ข", text: "เศษจากการหาร" },
            { key: "ค", text: "ค่าร้อยละ" },
            { key: "ง", text: "เลขยกกำลัง" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 124,
        question: "เครื่องหมาย === หมายถึงการเปรียบเทียบในลักษณะใด?",
        options: [
            { key: "ก", text: "เท่ากับทั้งค่าและชนิดข้อมูล (Equal value and equal type)" },
            { key: "ข", text: "ไม่เท่ากับ" },
            { key: "ค", text: "กำหนดค่าให้ตัวแปร" },
            { key: "ง", text: "มากกว่าหรือเท่ากับ" }
        ],
        correctAnswer: "ก"
    },
    {
        id: 125,
        question: "Logical Operator || หมายถึงอะไร?",
        options: [
            { key: "ก", text: "และ (AND)" },
            { key: "ข", text: "หรือ (OR)" },
            { key: "ค", text: "ไม่ (NOT)" },
            { key: "ง", text: "เท่ากับ" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 126,
        question: "ตัวย่อ 'X' ใน XAMPP หมายถึงอะไร?",
        options: [
            { key: "ก", text: "โปรแกรมเสริม" },
            { key: "ข", text: "รองรับหลายระบบปฏิบัติการ (Windows, Mac, Linux)" },
            { key: "ค", text: "เครื่องหมายกากบาท" },
            { key: "ง", text: "เวอร์ชันที่ 10" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 127,
        question: "Apache ในชุด XAMPP ทำหน้าที่เป็นอะไร?",
        options: [
            { key: "ก", text: "ฐานข้อมูล" },
            { key: "ข", text: "Web Server" },
            { key: "ค", text: "ตัวแปลภาษา PHP" },
            { key: "ง", text: "โปรแกรมเขียนโค้ด" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 128,
        question: "ในระบบปฏิบัติการ Windows โฟลเดอร์ที่ใช้เก็บไฟล์เว็บไซต์ของ XAMPP คืออะไร?",
        options: [
            { key: "ก", text: "C:\\xampp\\apache" },
            { key: "ข", text: "C:\\xampp\\htdocs" },
            { key: "ค", text: "C:\\xampp\\mysql" },
            { key: "ง", text: "C:\\Users\\Documents" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 129,
        question: "หากต้องการจัดการฐานข้อมูล MySQL ผ่านหน้าเว็บใน XAMPP ต้องเข้าผ่าน URL ใด?",
        options: [
            { key: "ก", text: "http://localhost/" },
            { key: "ข", text: "http://localhost/phpmyadmin/" },
            { key: "ค", text: "http://localhost/mysql/" },
            { key: "ง", text: "http://127.0.0.1/db/" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 130,
        question: "VS Code Extension ใดที่ช่วยให้ดูผลลัพธ์การเขียนเว็บแบบสดๆ (Real-time)?",
        options: [
            { key: "ก", text: "Prettier" },
            { key: "ข", text: "Live Server" },
            { key: "ค", text: "Python" },
            { key: "ง", text: "Docker" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 131,
        question: "ส่วนประกอบใดใน Box Model ที่อยู่ \"ภายใน\" เส้นขอบและล้อมรอบเนื้อหา?",
        options: [
            { key: "ก", text: "Margin" },
            { key: "ข", text: "Padding" },
            { key: "ค", text: "Border" },
            { key: "ง", text: "Content" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 132,
        question: "คำสั่ง border: 1px solid black; เลข \"1px\" หมายถึงอะไร?",
        options: [
            { key: "ก", text: "สีของเส้นขอบ" },
            { key: "ข", text: "รูปแบบเส้นทึบ" },
            { key: "ค", text: "ความหนาของเส้นขอบ" },
            { key: "ง", text: "ระยะห่างภายนอก" }
        ],
        correctAnswer: "ค"
    },
    {
        id: 133,
        question: "หน่วย \"em\" ใน CSS มีการคำนวณขนาดอย่างไร?",
        options: [
            { key: "ก", text: "คงที่เสมอไม่ว่าอยู่ที่ใด" },
            { key: "ข", text: "เป็นตัวคูณเทียบกับขนาดฟอนต์ของ Parent (องค์ประกอบแม่)" },
            { key: "ค", text: "เทียบกับขนาดหน้าจอทั้งหมด" },
            { key: "ง", text: "เทียบกับ 1 นิ้วไม้บรรทัด" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 134,
        question: "Margin มีหน้าที่หลักคืออะไร?",
        options: [
            { key: "ก", text: "เพิ่มพื้นที่ว่างข้างในกล่อง" },
            { key: "ข", text: "สร้างระยะห่างภายนอกเส้นขอบเพื่อไม่ให้กล่องชิดกัน" },
            { key: "ค", text: "กำหนดสีพื้นหลัง" },
            { key: "ง", text: "ปรับความหนาของตัวอักษร" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 135,
        question: "หน่วย \"vh\" (ViewHeight) 1 vh มีค่าเท่ากับเท่าใด?",
        options: [
            { key: "ก", text: "1 พิกเซล" },
            { key: "ข", text: "1% ของความสูงของพื้นที่หน้าจอที่มองเห็น" },
            { key: "ค", text: "1 เซนติเมตร" },
            { key: "ง", text: "100% ของความกว้างหน้าจอ" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 136,
        question: "ค่าเริ่มต้น (Default) ของ flex-direction คืออะไร?",
        options: [
            { key: "ก", text: "column" },
            { key: "ข", text: "row" },
            { key: "ค", text: "wrap" },
            { key: "ง", text: "center" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 137,
        question: "หากกำหนด flex-direction: column; แกนหลัก (Main Axis) จะเป็นแนวใด?",
        options: [
            { key: "ก", text: "แนวนอน (Horizontal)" },
            { key: "ข", text: "แนวตั้ง (Vertical)" },
            { key: "ค", text: "แนวเฉียง" },
            { key: "ง", text: "ไม่มีแกนหลัก" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 138,
        question: "คำสั่ง justify-content ใช้สำหรับจัดตำแหน่งลูกในแกนใด?",
        options: [
            { key: "ก", text: "Main Axis (แกนหลัก)" },
            { key: "ข", text: "Cross Axis (แกนขวาง)" },
            { key: "ค", text: "Z-Axis" },
            { key: "ง", text: "ทุกแกนพร้อมกัน" }
        ],
        correctAnswer: "ก"
    },
    {
        id: 139,
        question: "คำสั่ง align-items ใช้สำหรับจัดตำแหน่งลูกในแกนใด?",
        options: [
            { key: "ก", text: "Main Axis" },
            { key: "ข", text: "Cross Axis (แกนขวาง)" },
            { key: "ค", text: "แนวราบเท่านั้น" },
            { key: "ง", text: "แนวทแยง" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 140,
        question: "คุณสมบัติ flex-wrap: wrap; มีประโยชน์อย่างไร?",
        options: [
            { key: "ก", text: "ทำให้วัตถุมีขนาดเล็กลงเรื่อยๆ" },
            { key: "ข", text: "ทำให้วัตถุที่ล้นพื้นที่ขึ้นบรรทัดใหม่เมื่อย่อหน้าต่าง Browser" },
            { key: "ค", text: "ทำให้วัตถุหายไปเมื่อจอเล็ก" },
            { key: "ง", text: "บังคับให้ทุกอย่างอยู่ในบรรทัดเดียวเสมอ" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 141,
        question: "แนวคิด \"Mobile-First\" ในการออกแบบเว็บคืออะไร?",
        options: [
            { key: "ก", text: "ทำเว็บให้เล่นได้เฉพาะบนมือถือ" },
            { key: "ข", text: "เริ่มออกแบบจากหน้าจอเล็กที่สุดก่อนแล้วค่อยปรับเพิ่มเมื่อจอใหญ่ขึ้น" },
            { key: "ค", text: "ออกแบบให้คอมพิวเตอร์ก่อนแล้วค่อยย่อลงมือถือ" },
            { key: "ง", text: "ซื้อโฆษณาบนมือถือเป็นอันดับแรก" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 142,
        question: "ใน Tailwind CSS และ Bootstrap จุดเปลี่ยน (Breakpoint) ขนาด md คือกี่พิกเซล?",
        options: [
            { key: "ก", text: "640px" },
            { key: "ข", text: "768px" },
            { key: "ค", text: "1024px" },
            { key: "ง", text: "1280px" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 143,
        question: "Prefix lg: ใน Tailwind CSS หมายถึงการเปลี่ยนสไตล์เมื่อหน้าจอมีขนาดเท่าใด?",
        options: [
            { key: "ก", text: "640px ขึ้นไป" },
            { key: "ข", text: "768px ขึ้นไป" },
            { key: "ค", text: "1024px ขึ้นไป (แล็ปท็อป)" },
            { key: "ง", text: "น้อยกว่า 500px" }
        ],
        correctAnswer: "ค"
    },
    {
        id: 144,
        question: "หากเขียนคลาส Tailwind ว่า flex-col md:flex-row ผลลัพธ์จะเป็นอย่างไร?",
        options: [
            { key: "ก", text: "เป็นแนวนอนบนมือถือ และเป็นแนวตั้งบนคอมพิวเตอร์" },
            { key: "ข", text: "เป็นแนวตั้งบนมือถือ และเปลี่ยนเป็นแนวนอนเมื่อหน้าจอขนาด md ขึ้นไป" },
            { key: "ค", text: "เป็นแนวตั้งเสมอทุกหน้าจอ" },
            { key: "ง", text: "เป็นแนวนอนเสมอทุกหน้าจอ" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 145,
        question: "Breakpoint sm มีขนาดมาตรฐานที่กี่พิกเซล?",
        options: [
            { key: "ก", text: "640px" },
            { key: "ข", text: "320px" },
            { key: "ค", text: "800px" },
            { key: "ง", text: "1024px" }
        ],
        correctAnswer: "ก"
    },
    {
        id: 146,
        question: "สีหลักบนหน้าเว็บแบบ RGB เป็นเลขฐาน 16 มีค่าสูงสุดคืออะไร?",
        options: [
            { key: "ก", text: "100" },
            { key: "ข", text: "255" },
            { key: "ค", text: "FF" },
            { key: "ง", text: "ZZ" }
        ],
        correctAnswer: "ค"
    },
    {
        id: 147,
        question: "ในชุดสี Pastel ที่แนะนำ สีน้ำเงินเข้มที่สุด (#647FBC) เหมาะสำหรับใช้ที่ใด?",
        options: [
            { key: "ก", text: "พื้นหลังหลักของเว็บ" },
            { key: "ข", text: "ปุ่มกดที่สำคัญที่สุด (CTA) และหัวข้อหลัก" },
            { key: "ค", text: "ตัวหนังสือที่มีเนื้อหายาวมากๆ" },
            { key: "ง", text: "เส้นขอบบางๆ ที่ไม่สำคัญ" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 148,
        question: "สีพื้นหลัง (Background) ควรใช้สีใดเพื่อให้ผู้ใช้อ่านเนื้อหาได้นานโดยไม่ปวดตา?",
        options: [
            { key: "ก", text: "สีขาวล้วน (#FFFFFF)" },
            { key: "ข", text: "สีครีมเหลืองอ่อน (#FAFDD6) ที่สว่างแต่ไม่จ้าเกินไป" },
            { key: "ค", text: "สีดำสนิท (#000000)" },
            { key: "ง", text: "สีแดงสด (#FF0000)" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 149,
        question: "เกณฑ์ \"Accessibility\" ในการออกแบบตัวอักษรแนะนำว่าควรทำอย่างไร?",
        options: [
            { key: "ก", text: "ใช้สีที่กลืนไปกับพื้นหลัง" },
            { key: "ข", text: "เพิ่มสีที่มีความเข้มจัด (เช่น Midnight Blue) สำหรับตัวอักษรเนื้อหายาวๆ" },
            { key: "ค", text: "ใช้สีสะท้อนแสงเพื่อให้เห็นชัด" },
            { key: "ง", text: "ไม่ต้องสนใจเรื่องสี ใช้สีอะไรก็ได้" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 150,
        question: "สีเขียวมิ้นท์ (#AED6CF) ในตัวอย่างการออกแบบ ถูกจัดเป็นสีประเภทใด?",
        options: [
            { key: "ก", text: "Primary Color" },
            { key: "ข", text: "Secondary Color (สีรอง)" },
            { key: "ค", text: "Background Color" },
            { key: "ง", text: "Danger Color" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 151,
        question: "สูตรการคำนวณระยะห่าง (Spacing) ใน Tailwind CSS คืออะไร?",
        options: [
            { key: "ก", text: "ค่าตัวเลข + 10px" },
            { key: "ข", text: "ค่าตัวเลข คูณ 4 (เช่น p-4 = 16px)" },
            { key: "ค", text: "ค่าตัวเลข ยกกำลัง 2" },
            { key: "ง", text: "ค่าตัวเลข หารด้วย 2" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 152,
        question: "คลาสใดใช้สำหรับจัดของให้อยู่กึ่งกลางใน \"แนวตั้ง\" ของ Flexbox ใน Tailwind?",
        options: [
            { key: "ก", text: "justify-center" },
            { key: "ข", text: "items-center" },
            { key: "ค", text: "text-center" },
            { key: "ง", text: "align-vertical" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 153,
        question: "หากต้องการให้รูปภาพมี \"มุมโค้ง\" เล็กน้อยใน Tailwind ต้องใช้คลาสใด?",
        options: [
            { key: "ก", text: ".circle" },
            { key: "ข", text: ".rounded" },
            { key: "ค", text: ".border-radius" },
            { key: "ง", text: ".curve" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 154,
        question: "คลาส bg-blue-500 ตัวเลข \"500\" หมายถึงระดับใดของสี?",
        options: [
            { key: "ก", text: "ความโปร่งใส 500%" },
            { key: "ข", text: "ค่าความเข้มระดับกลาง" },
            { key: "ค", text: "รหัสสีถาวร" },
            { key: "ง", text: "ราคาของธีมสี" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 155,
        question: "หากต้องการให้กล่องมีความกว้าง \"เต็มจออุปกรณ์\" (100vw) ใน Tailwind ต้องใช้คลาสใด?",
        options: [
            { key: "ก", text: "w-full" },
            { key: "ข", text: "w-screen" },
            { key: "ค", text: "w-max" },
            { key: "ง", text: "w-auto" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 156,
        question: "ใน Bootstrap คลาส .text-warning จะแสดงผลเป็นสีอะไรเพื่อสื่อถึงคำเตือน?",
        options: [
            { key: "ก", text: "เขียว" },
            { key: "ข", text: "เหลือง" },
            { key: "ค", text: "แดง" },
            { key: "ง", text: "เทาจาง" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 157,
        question: "คลาสปุ่มประเภท \"Outline\" (เช่น .btn-outline-primary) จะมีลักษณะอย่างไร?",
        options: [
            { key: "ก", text: "มีสีพื้นหลังทึบตลอดเวลา" },
            { key: "ข", text: "มีเฉพาะเส้นขอบและสีพื้นหลังจะปรากฏเมื่อเอาเมาส์ไปวาง (Hover)" },
            { key: "ค", text: "ไม่มีเส้นขอบ" },
            { key: "ง", text: "เป็นปุ่มที่กดไม่ได้" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 158,
        question: "หากต้องการสร้างกลุ่มของปุ่มให้อยู่ติดกันเป็นก้อนเดียวใน Bootstrap ต้องใช้คลาสใด?",
        options: [
            { key: "ก", text: ".list-group" },
            { key: "ข", text: ".btn-group" },
            { key: "ค", text: ".btn-collection" },
            { key: "ง", text: ".btn-stack" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 159,
        question: "หากต้องการ \"ตรึง\" แถบนำทาง (Navbar) ไว้ด้านบนสุดของหน้าต่างแม้จะเลื่อนลงมา ต้องใช้คลาสใด?",
        options: [
            { key: "ก", text: ".sticky-top" },
            { key: "ข", text: ".fixed-top" },
            { key: "ค", text: ".top-stay" },
            { key: "ง", text: ".navbar-hold" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 160,
        question: "ความแตกต่างระหว่าง .fixed-top และ .sticky-top คืออะไร?",
        options: [
            { key: "ก", text: "fixed จะเลื่อนหายไปได้ แต่ sticky จะอยู่ตลอด" },
            { key: "ข", text: "fixed จะทับเนื้อหาอื่นและอยู่ด้านบนเสมอ ส่วน sticky จะเลื่อนตามจนถึงจุดที่กำหนดแล้วหยุด" },
            { key: "ค", text: "sticky ใช้กับมือถือไม่ได้" },
            { key: "ง", text: "fixed ใช้ได้เฉพาะกับรูปภาพ" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 161,
        question: "DOM (Document Object Model) เปรียบหน้าเว็บให้เป็นโครงสร้างรูปแบบใด?",
        options: [
            { key: "ก", text: "ตาราง (Table)" },
            { key: "ข", text: "ต้นไม้ (Tree structure)" },
            { key: "ค", text: "รายการเรียงลำดับ (List)" },
            { key: "ง", text: "รูปภาพ (Image)" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 162,
        question: "คุณสมบัติ innerHTML แตกต่างจาก innerText อย่างไร?",
        options: [
            { key: "ก", text: "innerHTML อ่านได้เฉพาะข้อความ" },
            { key: "ข", text: "innerHTML สามารถจัดการเนื้อหารวมถึงแท็ก HTML ภายในองค์ประกอบได้" },
            { key: "ค", text: "innerText สามารถใส่รูปภาพได้" },
            { key: "ง", text: "ทั้งคู่ทำงานเหมือนกันทุกประการ" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 163,
        question: "หากต้องการเข้าถึง \"ลูกคนแรก\" ของแท็ก <html> ผ่าน JavaScript ต้องสั่งอย่างไร?",
        options: [
            { key: "ก", text: "document.lastElementChild" },
            { key: "ข", text: "document.firstElementChild" },
            { key: "ค", text: "document.child(1)" },
            { key: "ง", text: "document.getHead()" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 164,
        question: "เมธอด querySelector(\"xxx\") จะส่งผลลัพธ์เป็นอย่างไรหากมีหลายองค์ประกอบที่ตรงเงื่อนไข?",
        options: [
            { key: "ก", text: "ส่งกลับมาเป็น Array ทั้งหมด" },
            { key: "ข", text: "ส่งกลับเฉพาะองค์ประกอบแรกที่พบ (First selector)" },
            { key: "ค", text: "ส่งกลับองค์ประกอบสุดท้าย" },
            { key: "ง", text: "ไม่ส่งค่าใดๆ กลับมา" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 165,
        question: "หากใช้ getElementsByClassName(\"xxx\") ผลลัพธ์ที่ได้จะเป็นข้อมูลชนิดใด?",
        options: [
            { key: "ก", text: "Single Object" },
            { key: "ข", text: "Array (หรือ HTMLCollection)" },
            { key: "ค", text: "Boolean" },
            { key: "ง", text: "String" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 166,
        question: "คะแนนส่วนใดมีสัดส่วน \"น้อยที่สุด\" ในวิชานี้?",
        options: [
            { key: "ก", text: "การบ้าน (25)" },
            { key: "ข", text: "กลางภาค (25)" },
            { key: "ค", text: "ปลายภาค (40)" },
            { key: "ง", text: "การเข้าเรียน (10)" }
        ],
        correctAnswer: "ง"
    },
    {
        id: 167,
        question: "หากเข้าเรียนสาย (Late) จะได้คะแนนเข้าเรียนในครั้งนั้นเท่าใด?",
        options: [
            { key: "ก", text: "1 คะแนน" },
            { key: "ข", text: "0.5 คะแนน" },
            { key: "ค", text: "0 คะแนน" },
            { key: "ง", text: "ถูกหัก 1 คะแนน" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 168,
        question: "ใน Assignment 1 (IMDB Staff Picks) มีข้อห้ามสำคัญคืออะไร?",
        options: [
            { key: "ก", text: "ห้ามใช้รูปภาพ" },
            { key: "ข", text: "ไม่อนุญาตให้ใช้ CSS Framework ใดๆ (ถ้าใช้ไม่ตรวจ)" },
            { key: "ค", text: "ห้ามใช้ JavaScript" },
            { key: "ง", text: "ห้ามส่งงานเกิน 2 หน้า" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 169,
        question: "ข้อกำหนดในการใช้ AI ช่วยเขียนโค้ดคืออะไร?",
        options: [
            { key: "ก", text: "ห้ามใช้ AI อย่างเด็ดขาด" },
            { key: "ข", text: "ให้ AI สร้าง Code ทั้งหมดให้เลย (Vibe Coding)" },
            { key: "ค", text: "ใช้ AI เพื่อเรียนรู้พื้นฐานและใช้ Code completion ทีละชุด" },
            { key: "ง", text: "ใช้ AI เฉพาะตอนปลายภาคเท่านั้น" }
        ],
        correctAnswer: "ค"
    },
    {
        id: 170,
        question: "ในการทำ Assignment 2 (Register & Profile) แนะนำให้ใช้เครื่องมือใดตกแต่ง?",
        options: [
            { key: "ก", text: "HTML Table" },
            { key: "ข", text: "Tailwind CSS" },
            { key: "ค", text: "Pure CSS เท่านั้น" },
            { key: "ง", text: "Bootstrap รุ่นเก่า" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 171,
        question: "ทำไมจึง \"ไม่แนะนำ\" ให้ใช้ HTML Table สำหรับการพัฒนาเว็บสมัยใหม่?",
        options: [
            { key: "ก", text: "แสดงผลสีไม่ได้" },
            { key: "ข", text: "เรียบง่ายแต่ไม่ค่อยยืดหยุ่นในการจัดเลย์เอาต์ที่ซับซ้อน" },
            { key: "ค", text: "กินทรัพยากรเครื่องสูงเกินไป" },
            { key: "ง", text: "ภาษา HTML จะถูกยกเลิกเร็วๆ นี้" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 172,
        question: "Tag ใดใช้สำหรับสร้างรายการแบบ \"มีลำดับตัวเลข\" (Ordered List)?",
        options: [
            { key: "ก", text: "<ul>" },
            { key: "ข", text: "<ol>" },
            { key: "ค", text: "<li>" },
            { key: "ง", text: "<dl>" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 173,
        question: "Attribute target=\"_blank\" ใน Link (<a>) มีไว้เพื่ออะไร?",
        options: [
            { key: "ก", text: "เพื่อปิดหน้าเว็บ" },
            { key: "ข", text: "เพื่อให้เปิดลิงก์ในแท็บใหม่ของ Browser" },
            { key: "ค", text: "เพื่อให้ลิงก์เป็นสีดำ" },
            { key: "ง", text: "เพื่อดาวน์โหลดไฟล์อัตโนมัติ" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 174,
        question: "ใน JavaScript คำสั่ง switch จัดเป็นคำสั่งประเภทใด?",
        options: [
            { key: "ก", text: "Selection (การเลือกเงื่อนไข)" },
            { key: "ข", text: "Iteration (การวนซ้ำ)" },
            { key: "ค", text: "Database Query" },
            { key: "ง", text: "Style Definition" }
        ],
        correctAnswer: "ก"
    },
    {
        id: 175,
        question: "หากต้องการวนซ้ำข้อมูลใน Object ควรใช้ Loop รูปแบบใดตามที่ระบุ?",
        options: [
            { key: "ก", text: "for" },
            { key: "ข", text: "for in" },
            { key: "ค", text: "while" },
            { key: "ง", text: "repeat" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 176,
        question: "ส่วนหัวของหน้าเว็บที่เก็บ Meta data และชื่อเรื่อง (Title) คือ Tag ใด?",
        options: [
            { key: "ก", text: "<body>" },
            { key: "ข", text: "<head>" },
            { key: "ค", text: "<header>" },
            { key: "ง", text: "<footer>" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 177,
        question: "การใส่ JavaScript แบบ \"Internal\" ต้องเขียนไว้ในส่วนใด?",
        options: [
            { key: "ก", text: "ใน Tag <script> ภายในไฟล์ HTML" },
            { key: "ข", text: "ใน attribute onclick เท่านั้น" },
            { key: "ค", text: "ในไฟล์แยกนามสกุล .js" },
            { key: "ง", text: "ในไฟล์ CSS" }
        ],
        correctAnswer: "ก"
    },
    {
        id: 178,
        question: "ข้อเสียของ \"Internal CSS\" คืออะไร?",
        options: [
            { key: "ก", text: "แก้ไขได้ยากที่สุด" },
            { key: "ข", text: "อาจจะทำให้ไฟล์ HTML รกและจัดการยากเมื่อเว็บมีขนาดใหญ่" },
            { key: "ค", text: "Browser ไม่รองรับ" },
            { key: "ง", text: "แสดงผลสีได้ไม่เกิน 10 สี" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 179,
        question: "Tag HTML ชนิดใดที่เป็น \"Tag เดี่ยว\" (ไม่ต้องมีปิด)?",
        options: [
            { key: "ก", text: "<p>" },
            { key: "ข", text: "<div>" },
            { key: "ค", text: "<br>" },
            { key: "ง", text: "<h1>" }
        ],
        correctAnswer: "ค"
    },
    {
        id: 180,
        question: "การเขียน Comment ในไฟล์ JavaScript ใช้สัญลักษณ์ใด?",
        options: [
            { key: "ก", text: "<!-- -->" },
            { key: "ข", text: "// (สำหรับบรรทัดเดียว) หรือ /* */" },
            { key: "ค", text: "#" },
            { key: "ง", text: "--" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 181,
        question: "คุณสมบัติ font-weight: 700; มีค่าเท่ากับการกำหนดเป็นคำพูดว่าอะไร?",
        options: [
            { key: "ก", text: "lighter" },
            { key: "ข", text: "bold" },
            { key: "ค", text: "italic" },
            { key: "ง", text: "normal" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 182,
        question: "หากต้องการเปลี่ยนรูปแบบตัวอักษร (เช่น Arial, Tahoma) ต้องใช้คุณสมบัติใด?",
        options: [
            { key: "ก", text: "font-size" },
            { key: "ข", text: "font-family" },
            { key: "ค", text: "font-style" },
            { key: "ง", text: "text-decoration" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 183,
        question: "เครื่องมือ \"CSS Inspection\" ใน Google Chrome สามารถเข้าถึงได้ผ่านปุ่มใด?",
        options: [
            { key: "ก", text: "Task Manager" },
            { key: "ข", text: "Developer Tools (กด F12 หรือคลิกขวา Inspect)" },
            { key: "ค", text: "Settings" },
            { key: "ง", text: "Bookmarks" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 184,
        question: "หน่วย \"rem\" แตกต่างจาก \"em\" อย่างไร?",
        options: [
            { key: "ก", text: "rem มีขนาดใหญ่กว่า em 2 เท่าเสมอ" },
            { key: "ข", text: "rem อ้างอิงจากขนาดฟอนต์เริ่มต้นของ Browser (Root) ส่วน em อ้างอิงจาก Parent" },
            { key: "ค", text: "rem ใช้สำหรับรูปภาพเท่านั้น" },
            { key: "ง", text: "em ใช้สำหรับสีพื้นหลังเท่านั้น" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 185,
        question: "ตัวเลือก \"Css Overview\" ใน Developer Tools มีประโยชน์อย่างไร?",
        options: [
            { key: "ก", text: "ใช้สำหรับดาวน์โหลดรูปภาพ" },
            { key: "ข", text: "ใช้สำหรับสรุปภาพรวมของสี ฟอนต์ และสไตล์ที่ถูกใช้ในหน้าเว็บทั้งหมด" },
            { key: "ค", text: "ใช้สำหรับเปลี่ยนรหัสผ่านอีเมล" },
            { key: "ง", text: "ใช้สำหรับจำลองความเร็วอินเทอร์เน็ต" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 186,
        question: "ในโปรเจกต์ \"ตะกร้าสั่งอาหาร\" หากผู้ใช้กดสั่งอาหารที่ \"มีอยู่แล้วในตะกร้า\" ควรทำอย่างไร?",
        options: [
            { key: "ก", text: "เพิ่มรายการใหม่เข้าไปซ้ำๆ" },
            { key: "ข", text: "เพิ่มจำนวน (Quantity) แทนการเพิ่มรายการใหม่" },
            { key: "ค", text: "แจ้งเตือนว่าสั่งไม่ได้" },
            { key: "ง", text: "ลบรายการเก่าออกแล้วแทนที่ด้วยรายการใหม่" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 187,
        question: "การคำนวณราคาในตะกร้าสินค้า ต้องแสดงผลสิ่งใดบ้าง?",
        options: [
            { key: "ก", text: "ราคาสินค้าแต่ละชิ้นเท่านั้น" },
            { key: "ข", text: "ราคารวมทั้งหมด จำนวนรายการ และจำนวนชิ้น" },
            { key: "ค", text: "ชื่อคนสั่งและที่อยู่" },
            { key: "ง", text: "วันเวลาที่ผลิตอาหาร" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 188,
        question: "ในการลบสินค้าออกจากตะกร้า ควรมีปุ่มควบคุมใดบ้าง?",
        options: [
            { key: "ก", text: "ปุ่มกดสั่งซื้อเท่านั้น" },
            { key: "ข", text: "ปุ่มลดจำนวน และปุ่มลบออกจากตะกร้า" },
            { key: "ค", text: "ปุ่มปิดหน้าต่าง" },
            { key: "ง", text: "ปุ่มเพิ่มราคา" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 189,
        question: "เลย์เอาต์ของตะกร้าสินค้าใน Assignment 3 ถูกกำหนดให้เป็นกี่คอลัมน์?",
        options: [
            { key: "ก", text: "1 คอลัมน์" },
            { key: "ข", text: "2 คอลัมน์ (รายการอาหารซ้าย, ตะกร้าขวา)" },
            { key: "ค", text: "3 คอลัมน์" },
            { key: "ง", text: "เป็นวงกลม" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 190,
        question: "เฟรมเวิร์กใดที่ถูกกำหนดให้ใช้ตกแต่งใน Assignment 3?",
        options: [
            { key: "ก", text: "Bootstrap" },
            { key: "ข", text: "Tailwind CSS" },
            { key: "ค", text: "jQuery" },
            { key: "ง", text: "PHP" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 191,
        question: "3 ภาษาหลักที่ Web Developer ต้องเรียนรู้คืออะไรบ้าง?",
        options: [
            { key: "ก", text: "HTML, CSS, PHP" },
            { key: "ข", text: "HTML, CSS, JavaScript" },
            { key: "ค", text: "Python, Java, C++" },
            { key: "ง", text: "Photoshop, Illustrator, Word" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 192,
        question: "JavaScript รับผิดชอบส่วนใดของหน้าเว็บ?",
        options: [
            { key: "ก", text: "Content (เนื้อหา)" },
            { key: "ข", text: "Decoration (ความสวยงาม)" },
            { key: "ค", text: "Behavior (พฤติกรรมและการโต้ตอบ)" },
            { key: "ง", text: "Structure (โครงสร้าง)" }
        ],
        correctAnswer: "ค"
    },
    {
        id: 193,
        question: "แท็ก HTML แต่ละตัวเมื่อถูกแปลงเป็น JavaScript Object จะมีคุณสมบัติใดติดมาด้วย?",
        options: [
            { key: "ก", text: "ชื่อยี่ห้อคอมพิวเตอร์" },
            { key: "ข", text: "id, className, innerHTML" },
            { key: "ค", text: "ราคาตลาดของเว็บไซต์" },
            { key: "ง", text: "รหัสผ่านของ Server" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 194,
        question: "ข้อใดคือการใช้งาน JavaScript แบบ \"Inline\"?",
        options: [
            { key: "ก", text: "เขียนโค้ดในไฟล์ .js แยกต่างหาก" },
            { key: "ข", text: "เขียนโค้ดใน attribute ของ Tag เช่น <button onclick=\"...\">" },
            { key: "ค", text: "เขียนโค้ดใน Tag <style>" },
            { key: "ง", text: "เขียนโค้ดในคอมเมนต์" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 195,
        question: "เมธอด addEventListener มีไว้เพื่ออะไร?",
        options: [
            { key: "ก", text: "เพื่อบวกเลขใน Array" },
            { key: "ข", text: "เพื่อคอยดักฟังและตอบสนองต่อเหตุการณ์ที่เกิดขึ้น (เช่น การคลิกเมาส์)" },
            { key: "ค", text: "เพื่อเพิ่มไฟล์ภาพใหม่" },
            { key: "ง", text: "เพื่อเปลี่ยนชื่อเว็บไซต์" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 196,
        question: "หากทีมพัฒนา \"ไม่ถนัดดีไซน์\" แต่ต้องการงานที่มีมาตรฐานและเสร็จไว ควรเลือกใช้อะไร?",
        options: [
            { key: "ก", text: "Tailwind CSS" },
            { key: "ข", text: "Bootstrap" },
            { key: "ค", text: "เขียน CSS เองทั้งหมด" },
            { key: "ง", text: "ไม่ต้องใช้ CSS" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 197,
        question: "หากต้องการควบคุมทุกรายละเอียดของหน้าตาเว็บ และให้ดีไซน์ไม่ซ้ำใคร ควรเลือกใช้อะไร?",
        options: [
            { key: "ก", text: "Bootstrap" },
            { key: "ข", text: "Tailwind CSS" },
            { key: "ค", text: "HTML 1.0" },
            { key: "ง", text: "Microsoft Word" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 198,
        question: "ภาษาใดเปรียบเสมือน \"เสื้อผ้า\" หรือ \"การแต่งหน้า\" ให้หน้าเว็บ?",
        options: [
            { key: "ก", text: "HTML" },
            { key: "ข", text: "CSS" },
            { key: "ค", text: "JavaScript" },
            { key: "ง", text: "SQL" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 199,
        question: "ความหมายของ \"Cascading\" ใน CSS คืออะไร?",
        options: [
            { key: "ก", text: "การบวกเลข" },
            { key: "ข", text: "การจัดลำดับการทับซ้อนหรือการสืบทอดสไตล์จากบนลงล่าง" },
            { key: "ค", text: "การซ่อนโค้ด" },
            { key: "ง", text: "การย่อขนาดรูปภาพ" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 200,
        question: "ในการพัฒนาเว็บ การแยกโครงสร้าง (HTML) ออกจากการนำเสนอ (CSS) มีประโยชน์สูงสุดในเรื่องใด?",
        options: [
            { key: "ก", text: "ทำให้ Browser ทำงานหนักขึ้น" },
            { key: "ข", text: "ช่วยให้การแก้ไขและดูแลรักษาหน้าตาเว็บทั้งหมดทำได้ง่ายจากไฟล์เดียว" },
            { key: "ค", text: "ทำให้ไม่ต้องใช้อินเทอร์เน็ตในการเปิดเว็บ" },
            { key: "ง", text: "ทำให้เว็บเป็นสีขาวดำอัตโนมัติ" }
        ],
        correctAnswer: "ข"
    }
];
