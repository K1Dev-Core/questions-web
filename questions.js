const quizQuestions = [
    {
        id: 1,
        question: "ข้อใดคือความหมายของ Internet?",
        options: [
            { key: "ก", text: "บริการหนึ่งบนเวิลด์ไวด์เว็บ" },
            { key: "ข", text: "เครือข่ายคอมพิวเตอร์ขนาดใหญ่ที่เชื่อมต่อกันทั่วโลกด้วยโพรโทคอล" },
            { key: "ค", text: "โปรแกรมสำหรับเข้าชมเว็บไซต์" },
            { key: "ง", text: "พื้นที่เก็บข้อมูลสำหรับการให้บริการเว็บ" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 2,
        question: "เวิลด์ไวด์เว็บ (WWW) คืออะไร?",
        options: [
            { key: "ก", text: "เครือข่ายคอมพิวเตอร์ทั้งหมด" },
            { key: "ข", text: "โปรโตคอลการสื่อสารข้อมูล" },
            { key: "ค", text: "บริการหนึ่งบนอินเทอร์เน็ตที่เชื่อมโยงข้อมูลผ่าน Web browser" },
            { key: "ง", text: "เครื่องแม่ข่ายที่ให้บริการเว็บ" }
        ],
        correctAnswer: "ค"
    },
    {
        id: 3,
        question: "เว็บไซต์แรกของโลกถูกสร้างขึ้นโดยใคร?",
        options: [
            { key: "ก", text: "มาร์ก ซักเคอร์เบิร์ก" },
            { key: "ข", text: "บิล เกตส์" },
            { key: "ค", text: "เซอร์ ทิม เบอร์เนิร์ส-ลี" },
            { key: "ง", text: "สตีฟ จอบส์" }
        ],
        correctAnswer: "ค"
    },
    {
        id: 4,
        question: "เว็บไซต์แรกของโลกโฮสต์อยู่ที่องค์กรใด?",
        options: [
            { key: "ก", text: "NASA" },
            { key: "ข", text: "CERN" },
            { key: "ค", text: "Google" },
            { key: "ง", text: "MIT" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 5,
        question: "IP Address หมายเลข 127.0.0.1 หมายถึงอะไร?",
        options: [
            { key: "ก", text: "เครื่อง Server ของ Google" },
            { key: "ข", text: "เครื่องคอมพิวเตอร์ของผู้ใช้เอง (localhost)" },
            { key: "ค", text: "หมายเลขไอพีของเร้าเตอร์" },
            { key: "ง", text: "หมายเลขไอพีแรกของโลก" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 6,
        question: "ระบบที่ทำหน้าที่แปลงชื่อโดเมน (Domain Name) เป็นหมายเลขไอพีคืออะไร?",
        options: [
            { key: "ก", text: "HTTP" },
            { key: "ข", text: "URL" },
            { key: "ค", text: "DNS (Domain Name System)" },
            { key: "ง", text: "Web Server" }
        ],
        correctAnswer: "ค"
    },
    {
        id: 7,
        question: "HTTPS ทำงานบนพอร์ต (Port) หมายเลขใดเป็นมาตรฐาน?",
        options: [
            { key: "ก", text: "80" },
            { key: "ข", text: "21" },
            { key: "ค", text: "443" },
            { key: "ง", text: "8080" }
        ],
        correctAnswer: "ค"
    },
    {
        id: 8,
        question: "HTTP แตกต่างจาก HTTPS อย่างไร?",
        options: [
            { key: "ก", text: "HTTP เร็วกว่ามาก" },
            { key: "ข", text: "HTTPS มีการเข้ารหัสข้อมูลเพื่อความปลอดภัย" },
            { key: "ค", text: "HTTP ใช้สำหรับมือถือเท่านั้น" },
            { key: "ง", text: "HTTPS ไม่ต้องใช้ใบรับรอง (Certificate)" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 9,
        question: "องค์ประกอบ \"Request\" และ \"Response\" เป็นหลักการทำงานของอะไร?",
        options: [
            { key: "ก", text: "การทำงานของระบบ Database" },
            { key: "ข", text: "หลักการสำคัญของการทำงานของเว็บ" },
            { key: "ค", text: "การเขียนโปรแกรม JavaScript" },
            { key: "ง", text: "การติดตั้ง CSS Framework" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 10,
        question: "ในโครงสร้าง Server/Client ข้อใดคือหน้าที่ของ Client?",
        options: [
            { key: "ก", text: "ให้บริการข้อมูล" },
            { key: "ข", text: "จัดเก็บไฟล์เว็บไซต์" },
            { key: "ค", text: "ร้องขอรับบริการ (เช่น ผ่าน Web Browser)" },
            { key: "ง", text: "ประมวลผลฐานข้อมูลหลัก" }
        ],
        correctAnswer: "ค"
    },
    {
        id: 11,
        question: "URL ย่อมาจากอะไร?",
        options: [
            { key: "ก", text: "United Resource Locator" },
            { key: "ข", text: "Uniform Resource Locator" },
            { key: "ค", text: "Universal Radio Location" },
            { key: "ง", text: "Unique Record Link" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 12,
        question: "ส่วนประกอบของ URL \"https://www.example.com/products\" คำว่า \"/products\" คืออะไร?",
        options: [
            { key: "ก", text: "Protocol" },
            { key: "ข", text: "Domain Name" },
            { key: "ค", text: "Path (เส้นทางระบุหน้าเพจ)" },
            { key: "ง", text: "Parameter" }
        ],
        correctAnswer: "ค"
    },
    {
        id: 13,
        question: "Web Server มักจะถูกตั้งค่าให้ทำงานในลักษณะใดเพื่อให้มีประสิทธิภาพ?",
        options: [
            { key: "ก", text: "เปิดเฉพาะเวลาทำการ" },
            { key: "ข", text: "ทำงานตลอด 24/7" },
            { key: "ค", text: "ปิดทุกวันอาทิตย์" },
            { key: "ง", text: "เปิดเมื่อมีการร้องขอจากแอดมินเท่านั้น" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 14,
        question: "ภาษาใดที่ใช้สำหรับกำหนด \"โครงสร้าง\" ของหน้าเว็บ?",
        options: [
            { key: "ก", text: "CSS" },
            { key: "ข", text: "JavaScript" },
            { key: "ค", text: "HTML" },
            { key: "ง", text: "PHP" }
        ],
        correctAnswer: "ค"
    },
    {
        id: 15,
        question: "Full Stack Web Developer หมายถึงอะไร?",
        options: [
            { key: "ก", text: "ผู้ที่ทำเฉพาะหน้าบ้าน (Frontend)" },
            { key: "ข", text: "ผู้ที่ทำเฉพาะหลังบ้าน (Backend)" },
            { key: "ค", text: "ผู้ที่พัฒนาเว็บได้ทั้งรูปแบบหน้าบ้านและหลังบ้าน" },
            { key: "ง", text: "ผู้ที่ดูแลเฉพาะฐานข้อมูล" }
        ],
        correctAnswer: "ค"
    },
    {
        id: 16,
        question: "โครงสร้างของ HTML จะเขียนอยู่ในรูปแบบใด?",
        options: [
            { key: "ก", text: "{ }" },
            { key: "ข", text: "[ ]" },
            { key: "ค", text: "Tag < >" },
            { key: "ง", text: "( )" }
        ],
        correctAnswer: "ค"
    },
    {
        id: 17,
        question: "Tag ใดใช้สำหรับแสดงเนื้อหาหลักของหน้าเว็บ?",
        options: [
            { key: "ก", text: "<head>" },
            { key: "ข", text: "<body>" },
            { key: "ค", text: "<title>" },
            { key: "ง", text: "<meta>" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 18,
        question: "Tag HTML ในข้อใดเป็น \"Tag เดี่ยว\" ที่ไม่จำเป็นต้องมี Tag ปิด?",
        options: [
            { key: "ก", text: "<p>" },
            { key: "ข", text: "<div>" },
            { key: "ค", text: "<br>" },
            { key: "ง", text: "<h1>" }
        ],
        correctAnswer: "ค"
    },
    {
        id: 19,
        question: "ถ้าต้องการสร้างหัวข้อขนาดใหญ่ที่สุด ต้องใช้ Tag ใด?",
        options: [
            { key: "ก", text: "<h6>" },
            { key: "ข", text: "<p>" },
            { key: "ค", text: "<h1>" },
            { key: "ง", text: "<header>" }
        ],
        correctAnswer: "ค"
    },
    {
        id: 20,
        question: "Tag <a> ใช้สำหรับทำอะไร?",
        options: [
            { key: "ก", text: "ใส่รูปภาพ" },
            { key: "ข", text: "สร้างรายการแบบลำดับ" },
            { key: "ค", text: "สร้างลิงก์ (Link)" },
            { key: "ง", text: "เน้นตัวหนา" }
        ],
        correctAnswer: "ค"
    },
    {
        id: 21,
        question: "Attribute \"href\" ใน Tag <a> มีไว้เพื่ออะไร?",
        options: [
            { key: "ก", text: "ระบุชื่อไฟล์รูปภาพ" },
            { key: "ข", text: "ระบุที่อยู่ของลิงก์ที่จะเปิด" },
            { key: "ค", text: "กำหนดสีข้อความ" },
            { key: "ง", text: "กำหนดขนาดฟอนต์" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 22,
        question: "ถ้าต้องการแสดงรูปภาพ ต้องใช้ Tag และ Attribute ใด?",
        options: [
            { key: "ก", text: "<img href=\"...\">" },
            { key: "ข", text: "<img src=\"...\">" },
            { key: "ค", text: "<picture src=\"...\">" },
            { key: "ง", text: "<link src=\"...\">" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 23,
        question: "Attribute \"alt\" ใน Tag <img> มีหน้าที่อะไร?",
        options: [
            { key: "ก", text: "กำหนดความสูงของรูป" },
            { key: "ข", text: "ข้อความที่จะแสดงกรณีรูปภาพไม่ขึ้น" },
            { key: "ค", text: "ใส่เอฟเฟกต์ให้รูปภาพ" },
            { key: "ง", text: "ระบุที่อยู่ของรูปภาพในอินเทอร์เน็ต" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 24,
        question: "การสร้างรายการแบบไม่มีลำดับ (Unordered List) ใช้ Tag ใด?",
        options: [
            { key: "ก", text: "<ol>" },
            { key: "ข", text: "<ul>" },
            { key: "ค", text: "<li>" },
            { key: "ง", text: "<list>" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 25,
        question: "สีในหน้าเว็บแบบ RGB เป็นเลขฐานอะไร?",
        options: [
            { key: "ก", text: "ฐาน 2" },
            { key: "ข", text: "ฐาน 8" },
            { key: "ค", text: "ฐาน 10" },
            { key: "ง", text: "ฐาน 16" }
        ],
        correctAnswer: "ง"
    },
    {
        id: 26,
        question: "ค่าสี RGB แต่ละสีจะมีค่าได้ตั้งแต่เท่าไหร่ถึงเท่าไหร่?",
        options: [
            { key: "ก", text: "0 - 100" },
            { key: "ข", text: "0 - 255 หรือ 00 - FF" },
            { key: "ค", text: "1 - 500" },
            { key: "ง", text: "A - Z" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 27,
        question: "HTML Style ใช้ attribute ใดในการระบุรูปแบบการแสดงผล?",
        options: [
            { key: "ก", text: "class" },
            { key: "ข", text: "id" },
            { key: "ค", text: "style" },
            { key: "ง", text: "format" }
        ],
        correctAnswer: "ค"
    },
    {
        id: 28,
        question: "หากต้องการให้ตัวอักษรเป็นสีแดงโดยใช้ Inline Style ต้องเขียนอย่างไร?",
        options: [
            { key: "ก", text: "<p color=\"red\">" },
            { key: "ข", text: "<p style=\"color: red;\">" },
            { key: "ค", text: "<p class=\"red\">" },
            { key: "ง", text: "<p style=\"text: red;\">" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 29,
        question: "Tag <!DOCTYPE html> มีความสำคัญอย่างไร?",
        options: [
            { key: "ก", text: "เป็นคำสั่งแสดงผลบรรทัดแรก" },
            { key: "ข", text: "บอก Browser ว่าเป็นเอกสารประเภท HTML ตามมาตรฐาน" },
            { key: "ค", text: "ใช้สำหรับใส่ CSS" },
            { key: "ง", text: "ใช้สำหรับคอมเมนต์โค้ด" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 30,
        question: "การเขียน Comment ใน HTML ใช้สัญลักษณ์ใด?",
        options: [
            { key: "ก", text: "// comment" },
            { key: "ข", text: "/* comment */" },
            { key: "ค", text: "<!-- comment -->" },
            { key: "ง", text: "# comment" }
        ],
        correctAnswer: "ค"
    },
    {
        id: 31,
        question: "CSS ย่อมาจากอะไร?",
        options: [
            { key: "ก", text: "Computer Style Sheets" },
            { key: "ข", text: "Cascading Style Sheets" },
            { key: "ค", text: "Creative Style System" },
            { key: "ง", text: "Colorful Style Sheets" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 32,
        question: "หน้าที่หลักของ CSS คืออะไร?",
        options: [
            { key: "ก", text: "กำหนดโครงสร้างข้อมูล" },
            { key: "ข", text: "จัดการฐานข้อมูล" },
            { key: "ค", text: "ตกแต่งและจัดรูปแบบการแสดงผล (เปรียบเสมือนเสื้อผ้า)" },
            { key: "ง", text: "ประมวลผลลอจิกของเว็บ" }
        ],
        correctAnswer: "ค"
    },
    {
        id: 33,
        question: "การแยก HTML ออกจาก CSS มีข้อดีอย่างไร?",
        options: [
            { key: "ก", text: "ทำให้เว็บโหลดเร็วขึ้น 10 เท่า" },
            { key: "ข", text: "ช่วยให้แก้ไขและดูแลรักษาหน้าตาเว็บทั้งหมดได้ง่ายขึ้นจากไฟล์เดียว" },
            { key: "ค", text: "ทำให้ไม่ต้องใช้ JavaScript" },
            { key: "ง", text: "ช่วยให้ไม่ต้องมี Web Server" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 34,
        question: "ส่วนประกอบของ CSS Anatomy ที่ใช้เลือก Tag ที่ต้องการจัดสไตล์เรียกว่าอะไร?",
        options: [
            { key: "ก", text: "Property" },
            { key: "ข", text: "Value" },
            { key: "ค", text: "Selector" },
            { key: "ง", text: "Declaration" }
        ],
        correctAnswer: "ค"
    },
    {
        id: 35,
        question: "ในคำสั่ง p { color: blue; } คำว่า \"color\" คือส่วนใด?",
        options: [
            { key: "ก", text: "Selector" },
            { key: "ข", text: "Property (คุณสมบัติ)" },
            { key: "ค", text: "Value (ค่า)" },
            { key: "ง", text: "Declaration Block" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 36,
        question: "Id Selector ใน CSS ต้องใช้สัญลักษณ์ใดนำหน้าชื่อ?",
        options: [
            { key: "ก", text: "จุด (.)" },
            { key: "ข", text: "แฮช (#)" },
            { key: "ค", text: "ดอกจัน (*)" },
            { key: "ง", text: "แอมเพอร์แซนด์ (&)" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 37,
        question: "Class Selector ใน CSS ต้องใช้สัญลักษณ์ใดนำหน้าชื่อ?",
        options: [
            { key: "ก", text: "แฮช (#)" },
            { key: "ข", text: "จุด (.)" },
            { key: "ค", text: "อัฒภาค (;)" },
            { key: "ง", text: "ทับ (/)" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 38,
        question: "ข้อใดกล่าวถูกต้องเกี่ยวกับ ID และ Class?",
        options: [
            { key: "ก", text: "1 หน้าเพจมี ID ซ้ำกันได้" },
            { key: "ข", text: "ID ใช้เลือก element ที่เจาะจงและไม่ซ้ำกัน" },
            { key: "ค", text: "Class ใช้ได้เพียง 1 element ต่อหน้าเท่านั้น" },
            { key: "ง", text: "1 Element มีได้เพียง Class เดียวเท่านั้น" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 39,
        question: "การใส่ CSS แบบ \"External CSS\" ทำได้อย่างไร?",
        options: [
            { key: "ก", text: "เขียนใน attribute style" },
            { key: "ข", text: "เขียนใน Tag <style>" },
            { key: "ค", text: "แยกเป็นไฟล์ .css แล้วใช้ Tag <link> เชื่อมโยง" },
            { key: "ง", text: "เขียนในไฟล์ .js" }
        ],
        correctAnswer: "ค"
    },
    {
        id: 40,
        question: "ใน Box Model ส่วนที่อยู่ \"ระหว่างเนื้อหากับเส้นขอบ\" คืออะไร?",
        options: [
            { key: "ก", text: "Margin" },
            { key: "ข", text: "Border" },
            { key: "ค", text: "Padding" },
            { key: "ง", text: "Outline" }
        ],
        correctAnswer: "ค"
    },
    {
        id: 41,
        question: "ใน Box Model ส่วนที่อยู่ \"ภายนอกเส้นขอบ\" เพื่อสร้างระยะห่างระหว่างกล่องคืออะไร?",
        options: [
            { key: "ก", text: "Padding" },
            { key: "ข", text: "Content" },
            { key: "ค", text: "Margin" },
            { key: "ง", text: "Internal space" }
        ],
        correctAnswer: "ค"
    },
    {
        id: 42,
        question: "หน่วยวัดขนาดฟอนต์ \"em\" อ้างอิงขนาดจากอะไร?",
        options: [
            { key: "ก", text: "ขนาดหน้าจอ" },
            { key: "ข", text: "ขนาดขององค์ประกอบแม่ (parent)" },
            { key: "ค", text: "ขนาดมาตรฐาน 96 dpi" },
            { key: "ง", text: "ขนาดของ Browser เสมอ" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 43,
        question: "การจัดเลย์เอาต์แบบ Flexbox ต้องกำหนดคุณสมบัติใดที่ตัวแม่ (Parent)?",
        options: [
            { key: "ก", text: "display: block;" },
            { key: "ข", text: "display: flex;" },
            { key: "ค", text: "align-items: flex;" },
            { key: "ง", text: "flex-direction: inline;" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 44,
        question: "ใน Flexbox คุณสมบัติ justify-content ใช้สำหรับอะไร?",
        options: [
            { key: "ก", text: "จัดตำแหน่งในแนว Cross Axis (แนวขวาง)" },
            { key: "ข", text: "จัดตำแหน่งในแนว Main Axis (แนวนอน/แนวหลัก)" },
            { key: "ค", text: "กำหนดความกว้างของลูก" },
            { key: "ง", text: "กำหนดลำดับก่อนหลัง" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 45,
        question: "หน่วย \"vh\" (ViewHeight) หมายถึงอะไร?",
        options: [
            { key: "ก", text: "ความกว้างของหน้าจอ" },
            { key: "ข", text: "ความสูงคิดเป็นเปอร์เซ็นต์ของพื้นที่หน้าจอที่มองเห็น" },
            { key: "ค", text: "ความหนาของเส้นขอบ" },
            { key: "ง", text: "ขนาดของฟอนต์ในแนวตั้ง" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 46,
        question: "JavaScript ใช้เพื่ออะไรในหน้าเว็บ?",
        options: [
            { key: "ก", text: "กำหนดโครงสร้าง" },
            { key: "ข", text: "ตกแต่งสีสัน" },
            { key: "ค", text: "กำหนดพฤติกรรม (Behavior) และการประมวลผล" },
            { key: "ง", text: "สร้างฐานข้อมูลในตัวเครื่อง" }
        ],
        correctAnswer: "ค"
    },
    {
        id: 47,
        question: "การประกาศตัวแปรที่สามารถใช้งานได้เฉพาะภายในบล็อก { } ที่กำหนดคือข้อใด?",
        options: [
            { key: "ก", text: "var" },
            { key: "ข", text: "let" },
            { key: "ค", text: "global" },
            { key: "ง", text: "fixed" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 48,
        question: "const ใช้สำหรับประกาศตัวแปรประเภทใด?",
        options: [
            { key: "ก", text: "ตัวแปรที่เปลี่ยนค่าได้ตลอดเวลา" },
            { key: "ข", text: "ค่าคงที่ (ไม่สามารถเปลี่ยนค่าได้หลังจากกำหนดครั้งแรก)" },
            { key: "ค", text: "ตัวแปรที่ใช้เฉพาะใน loop" },
            { key: "ง", text: "ตัวแปรชนิดตัวอักษรเท่านั้น" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 49,
        question: "JavaScript Data Types พื้นฐานมีกี่ประเภทตามมาตรฐานในแหล่งข้อมูล?",
        options: [
            { key: "ก", text: "3" },
            { key: "ข", text: "5" },
            { key: "ค", text: "8" },
            { key: "ง", text: "10" }
        ],
        correctAnswer: "ค"
    },
    {
        id: 50,
        question: "ค่า undefined ใน JavaScript เกิดขึ้นเมื่อใด?",
        options: [
            { key: "ก", text: "เมื่อตัวแปรไม่มีค่า" },
            { key: "ข", text: "เมื่อตัวแปรมีค่าเป็น 0" },
            { key: "ค", text: "เมื่อตัวแปรมีค่าเป็นช่องว่าง \"\"" },
            { key: "ง", text: "เมื่อเราลบตัวแปรทิ้ง" }
        ],
        correctAnswer: "ก"
    },
    {
        id: 51,
        question: "JavaScript Object เก็บข้อมูลในรูปแบบใด?",
        options: [
            { key: "ก", text: "ลำดับ Index (0, 1, 2)" },
            { key: "ข", text: "Key-Value pair" },
            { key: "ค", text: "ตัวอักษรต่อกันยาวๆ" },
            { key: "ง", text: "ตารางฐานข้อมูล" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 52,
        question: "การเข้าถึงข้อมูลใน Object \"person\" ที่มี property ชื่อ \"name\" ทำได้อย่างไร?",
        options: [
            { key: "ก", text: "person.name" },
            { key: "ข", text: "person[\"name\"]" },
            { key: "ค", text: "ถูกทั้ง ก และ ข" },
            { key: "ง", text: "person->name" }
        ],
        correctAnswer: "ค"
    },
    {
        id: 53,
        question: "Array index ใน JavaScript เริ่มต้นที่เลขใด?",
        options: [
            { key: "ก", text: "1" },
            { key: "ข", text: "0" },
            { key: "ค", text: "-1" },
            { key: "ง", text: "แล้วแต่กำหนด" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 54,
        question: "เมธอด (Method) ใดใช้สำหรับเพิ่มข้อมูลลงไปในส่วนท้ายของ Array?",
        options: [
            { key: "ก", text: "pop()" },
            { key: "ข", text: "shift()" },
            { key: "ค", text: "push()" },
            { key: "ง", text: "slice()" }
        ],
        correctAnswer: "ค"
    },
    {
        id: 55,
        question: "Arithmetic Operator % (Modulus) ใช้สำหรับอะไร?",
        options: [
            { key: "ก", text: "หารเอาผลลัพธ์" },
            { key: "ข", text: "หารเอาเศษ" },
            { key: "ค", text: "คูณยกกำลัง" },
            { key: "ง", text: "เปอร์เซ็นต์ส่วนลด" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 56,
        question: "เครื่องหมายเปรียบเทียบข้อใดหมายถึง \"ไม่เท่ากับ\"?",
        options: [
            { key: "ก", text: "==" },
            { key: "ข", text: "!=" },
            { key: "ค", text: "<>" },
            { key: "ง", text: "!==" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 57,
        question: "Logical Operator && หมายถึงอะไร?",
        options: [
            { key: "ก", text: "หรือ (OR)" },
            { key: "ข", text: "และ (AND)" },
            { key: "ค", text: "ไม่ (NOT)" },
            { key: "ง", text: "บวกเพิ่ม" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 58,
        question: "Iteration ใดที่ใช้สำหรับวนซ้ำข้อมูลใน Object?",
        options: [
            { key: "ก", text: "for" },
            { key: "ข", text: "for in" },
            { key: "ค", text: "while" },
            { key: "ง", text: "do while" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 59,
        question: "ข้อใดคือรูปแบบการสร้าง Function ใน JavaScript?",
        options: [
            { key: "ก", text: "func myFunction() { }" },
            { key: "ข", text: "function myFunction() { }" },
            { key: "ค", text: "def myFunction():" },
            { key: "ง", text: "void myFunction() { }" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 60,
        question: "\"Return value\" ใน Function มีไว้เพื่ออะไร?",
        options: [
            { key: "ก", text: "เพื่อให้โค้ดรันวนซ้ำ" },
            { key: "ข", text: "เพื่อส่งค่าผลลัพธ์กลับไปยังจุดที่เรียกใช้" },
            { key: "ค", text: "เพื่อหยุดการทำงานของ Browser" },
            { key: "ง", text: "เพื่อประกาศตัวแปรใหม่" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 61,
        question: "Inline JavaScript เขียนอย่างไรใน HTML?",
        options: [
            { key: "ก", text: "เขียนใน Tag <script> ในส่วน head" },
            { key: "ข", text: "เขียนใน attribute เช่น onclick=\"...\"" },
            { key: "ค", text: "เขียนในไฟล์แยก .js" },
            { key: "ง", text: "เขียนใน attribute style" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 62,
        question: "DOM ย่อมาจากอะไร?",
        options: [
            { key: "ก", text: "Data Object Model" },
            { key: "ข", text: "Document Object Model" },
            { key: "ค", text: "Digital Orbit Management" },
            { key: "ง", text: "Desktop Operating Mode" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 63,
        question: "หน้าเว็บทั้งหมดใน DOM จะถูกแทนด้วยอ็อบเจกต์หลักชื่อว่าอะไร?",
        options: [
            { key: "ก", text: "window" },
            { key: "ข", text: "document" },
            { key: "ค", text: "body" },
            { key: "ง", text: "root" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 64,
        question: "คำสั่งใดใช้สำหรับเลือก HTML Element ตัวแรกที่ตรงกับ Selector ที่ระบุ?",
        options: [
            { key: "ก", text: "getElementById()" },
            { key: "ข", text: "querySelector()" },
            { key: "ค", text: "getElementsByTagName()" },
            { key: "ง", text: "findFirst()" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 65,
        question: "innerHTML แตกต่างจาก innerText อย่างไร?",
        options: [
            { key: "ก", text: "innerHTML อ่านเฉพาะข้อความ" },
            { key: "ข", text: "innerHTML สามารถอ่านและแก้ไขเนื้อหาพร้อม Tag HTML ภายในได้" },
            { key: "ค", text: "innerText เร็วกว่ามาก" },
            { key: "ง", text: "ไม่มีข้อใดถูก" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 66,
        question: "CSS Framework คืออะไร?",
        options: [
            { key: "ก", text: "ภาษาใหม่สำหรับเขียนเว็บ" },
            { key: "ข", text: "ชุดเครื่องมือที่รวบรวมโค้ด CSS ที่เขียนไว้ล่วงหน้าเพื่อความรวดเร็ว" },
            { key: "ค", text: "โปรแกรมสำหรับวาดรูปหน้าเว็บ" },
            { key: "ง", text: "ระบบจัดการฐานข้อมูลบนคลาวด์" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 67,
        question: "Bootstrap มีปรัชญาการทำงานแบบใด?",
        options: [
            { key: "ก", text: "Utility-First" },
            { key: "ข", text: "Component-Based (มีชิ้นส่วน UI สำเร็จรูป)" },
            { key: "ค", text: "Manual-Design" },
            { key: "ง", text: "Logic-Driven" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 68,
        question: "Tailwind CSS มีปรัชญาการทำงานแบบใด?",
        options: [
            { key: "ก", text: "Component-Based" },
            { key: "ข", text: "Utility-First (ให้คลาสย่อยๆ มาผสมกัน)" },
            { key: "ค", text: "Template-Based" },
            { key: "ง", text: "Server-Side Styling" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 69,
        question: "ถ้าต้องการสร้างโปรเจกต์ต้นแบบ (Prototype) อย่างรวดเร็ว ควรเลือกใช้เครื่องมือใด?",
        options: [
            { key: "ก", text: "Tailwind" },
            { key: "ข", text: "Bootstrap" },
            { key: "ค", text: "CSS เพียวๆ" },
            { key: "ง", text: "JavaScript" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 70,
        question: "ถ้าต้องการความยืดหยุ่นและการควบคุมดีไซน์ที่สูงมาก (Unique Design) ควรเลือกใช้อะไร?",
        options: [
            { key: "ก", text: "Bootstrap" },
            { key: "ข", text: "Tailwind CSS" },
            { key: "ค", text: "HTML Table" },
            { key: "ง", text: "WordPress Template" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 71,
        question: "Bootstrap Grid System แบ่งหน้าจอออกเป็นกี่คอลัมน์?",
        options: [
            { key: "ก", text: "10" },
            { key: "ข", text: "12" },
            { key: "ค", text: "16" },
            { key: "ง", text: "24" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 72,
        question: "แนวคิด \"Mobile-First\" หมายถึงอะไร?",
        options: [
            { key: "ก", text: "การออกแบบสำหรับคอมพิวเตอร์ก่อนแล้วค่อยลดขนาด" },
            { key: "ข", text: "การออกแบบโดยเริ่มจากหน้าจอขนาดเล็กที่สุด (มือถือ) ก่อน" },
            { key: "ค", text: "การสร้างแอปพลิเคชันสำหรับมือถือเท่านั้น" },
            { key: "ง", text: "การใช้รูปภาพขนาดเล็กที่สุดในเว็บ" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 73,
        question: "Breakpoint \"md\" ใน Bootstrap/Tailwind มักหมายถึงขนาดหน้าจอเริ่มต้นที่เท่าไหร่?",
        options: [
            { key: "ก", text: "640px" },
            { key: "ข", text: "768px" },
            { key: "ค", text: "1024px" },
            { key: "ง", text: "1280px" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 74,
        question: "ใน Bootstrap คลาสสีข้อความใดหมายถึงสีเขียว (Success)?",
        options: [
            { key: "ก", text: ".text-primary" },
            { key: "ข", text: ".text-success" },
            { key: "ค", text: ".text-danger" },
            { key: "ง", text: ".text-info" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 75,
        question: "คลาสใดใน Bootstrap ใช้สำหรับเปลี่ยนพื้นหลังเป็นสีน้ำเงิน (Primary)?",
        options: [
            { key: "ก", text: ".color-primary" },
            { key: "ข", text: ".bg-primary" },
            { key: "ค", text: ".blue-bg" },
            { key: "ง", text: ".primary-background" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 76,
        question: "การสร้างปุ่มแบบมีเฉพาะเส้นขอบใน Bootstrap ใช้คลาสใด?",
        options: [
            { key: "ก", text: ".btn-border" },
            { key: "ข", text: ".btn-outline-* (เช่น .btn-outline-primary)" },
            { key: "ค", text: ".btn-line" },
            { key: "ง", text: ".btn-transparent" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 77,
        question: "คลาส .container-fluid ใน Bootstrap ต่างจาก .container ปกติอย่างไร?",
        options: [
            { key: "ก", text: "มีขนาดคงที่" },
            { key: "ข", text: "กว้างเต็มหน้าจอเสมอ (100% width)" },
            { key: "ค", text: "ใช้สำหรับมือถือเท่านั้น" },
            { key: "ง", text: "มีขอบหนากว่า" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 78,
        question: "ใน Tailwind CSS คลาส p-4 หมายถึงอะไร?",
        options: [
            { key: "ก", text: "ขนาดฟอนต์ 4" },
            { key: "ข", text: "Padding รอบด้าน (โดยทั่วไปคือ 16px หรือ 1rem)" },
            { key: "ค", text: "ตำแหน่งที่ 4" },
            { key: "ง", text: "ความโปร่งแสง 40%" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 79,
        question: "ใน Tailwind คลาส bg-blue-500 ตัวเลข \"500\" หมายถึงอะไร?",
        options: [
            { key: "ก", text: "ความกว้าง 500px" },
            { key: "ข", text: "ความเข้มของสี (500 คือค่ากลาง)" },
            { key: "ค", text: "ราคาของสี" },
            { key: "ง", text: "รหัสสีในระบบ Pantone" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 80,
        question: "ข้อใดคือวิธีการติดตั้ง Tailwind แบบง่ายที่สุดสำหรับการเรียนรู้?",
        options: [
            { key: "ก", text: "ติดตั้งผ่าน npm" },
            { key: "ข", text: "ใช้ CDN (Play CDN) แปะลิงก์ <script>" },
            { key: "ค", text: "ดาวน์โหลดไฟล์ .zip มาแตก" },
            { key: "ง", text: "เขียนเองทั้งหมด" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 81,
        question: "Tailwind ใช้ Prefixes อะไรเพื่อระบุสไตล์สำหรับหน้าจอขนาดใหญ่ (Laptop)?",
        options: [
            { key: "ก", text: "sm:" },
            { key: "ข", text: "lg:" },
            { key: "ค", text: "xl:" },
            { key: "ง", text: "md:" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 82,
        question: "คำแนะนำสำหรับมือใหม่ในการใช้ Bootstrap และ Tailwind คือข้อใด?",
        options: [
            { key: "ก", text: "ควรใช้ผสมกันเพื่อให้ได้ข้อดีทั้งคู่" },
            { key: "ข", text: "ไม่แนะนำให้ใช้ผสมกันเพราะแนวคิดต่างกันและจะทำให้โค้ดยุ่งเหยิง" },
            { key: "ค", text: "ให้ใช้เฉพาะ Bootstrap เท่านั้น" },
            { key: "ง", text: "ให้เริ่มเขียน CSS เพียวๆ ไปตลอด" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 83,
        question: "ใน Tailwind คลาส w-full มีความหมายตรงกับข้อใด?",
        options: [
            { key: "ก", text: "ความกว้าง 100px" },
            { key: "ข", text: "ความกว้างเต็มพื้นที่ (width: 100%)" },
            { key: "ค", text: "ความกว้างตามเนื้อหา" },
            { key: "ง", text: "ความกว้างของหน้าต่าง" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 84,
        question: "ใน Tailwind หากต้องการจัดของให้อยู่กึ่งกลางในแนวตั้งของ Flexbox ต้องใช้คลาสใด?",
        options: [
            { key: "ก", text: "justify-center" },
            { key: "ข", text: "items-center" },
            { key: "ค", text: "align-center" },
            { key: "ง", text: "vertical-middle" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 85,
        question: "คลาสใดใน Tailwind ใช้สำหรับทำมุมโค้ง (Border Radius)?",
        options: [
            { key: "ก", text: "circle" },
            { key: "ข", text: "rounded" },
            { key: "ค", text: "border-curve" },
            { key: "ง", text: "arc" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 86,
        question: "สไตล์ fixed-top ใน Bootstrap Navbar ทำหน้าที่อะไร?",
        options: [
            { key: "ก", text: "ทำให้เมนูหายไปเมื่อเลื่อนลง" },
            { key: "ข", text: "ตรึงแถบเมนูไว้ที่ด้านบนสุดของหน้าจอเสมอ" },
            { key: "ค", text: "ทำให้เมนูมีขนาดใหญ่ขึ้น" },
            { key: "ง", text: "เปลี่ยนสีเมนูอัตโนมัติ" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 87,
        question: "ใน Bootstrap คลาส btn-lg หมายถึงอะไร?",
        options: [
            { key: "ก", text: "ปุ่มสีเทา" },
            { key: "ข", text: "ปุ่มขนาดใหญ่ (Large Button)" },
            { key: "ค", text: "ปุ่มที่มีความยาวมาก" },
            { key: "ง", text: "ปุ่มสำหรับลิงก์ไป Google" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 88,
        question: "ในการออกแบบหน้าเว็บ (UX/UI) สีน้ำเงินเข้มในชุดสี Pastel มักถูกแนะนำให้ใช้เป็นอะไร?",
        options: [
            { key: "ก", text: "สีพื้นหลังหลัก" },
            { key: "ข", text: "สีหลัก (Primary Color) สำหรับปุ่มสำคัญ หรือหัวข้อ" },
            { key: "ค", text: "สีสำหรับข้อความยาวๆ" },
            { key: "ง", text: "สีสำหรับเส้นขอบเท่านั้น" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 89,
        question: "ถ้าต้องการให้อ่านเนื้อหาได้นานโดยไม่ปวดตา ควรเลือกสีพื้นหลังแบบใด?",
        options: [
            { key: "ก", text: "สีขาวล้วน (#FFFFFF)" },
            { key: "ข", text: "สีครีมเหลืองอ่อน หรือสีที่สว่างแต่ไม่จ้าเกินไป" },
            { key: "ค", text: "สีดำสนิท" },
            { key: "ง", text: "สีแดงสด" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 90,
        question: "เหตุผลที่ไม่แนะนำให้ใช้ HTML Table ในการจัดเลย์เอาต์สมัยใหม่คืออะไร?",
        options: [
            { key: "ก", text: "เขียนยากเกินไป" },
            { key: "ข", text: "ไม่ยืดหยุ่นและไม่รองรับ Responsive ได้ดีเท่า Flexbox หรือ Grid" },
            { key: "ค", text: "ทำให้ Browser ค้าง" },
            { key: "ง", text: "ไม่มีใครใช้แล้วจริงๆ" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 91,
        question: "XAMPP คืออะไร?",
        options: [
            { key: "ก", text: "โปรแกรมแก้ไขโค้ด" },
            { key: "ข", text: "ชุดซอฟต์แวร์จำลองเครื่องคอมพิวเตอร์ให้เป็น Web Server" },
            { key: "ค", text: "ภาษาโปรแกรมชนิดหนึ่ง" },
            { key: "ง", text: "ระบบปฏิบัติการใหม่" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 92,
        question: "ตัวอักษร \"A\" ใน XAMPP ย่อมาจากอะไร?",
        options: [
            { key: "ก", text: "Apple" },
            { key: "ข", text: "Apache (Web Server)" },
            { key: "ค", text: "Application" },
            { key: "ง", text: "Array" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 93,
        question: "ใน Windows ไฟล์เว็บไซต์ที่จะรันผ่าน XAMPP ต้องนำไปวางไว้ที่โฟลเดอร์ใด?",
        options: [
            { key: "ก", text: "C:\\xampp\\bin" },
            { key: "ข", text: "C:\\xampp\\htdocs" },
            { key: "ค", text: "C:\\xampp\\php" },
            { key: "ง", text: "C:\\Users\\Desktop" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 94,
        question: "โปรแกรมใดใช้สำหรับการจัดการฐานข้อมูล MySQL ผ่านหน้าเว็บใน XAMPP?",
        options: [
            { key: "ก", text: "VS Code" },
            { key: "ข", text: "phpMyAdmin" },
            { key: "ค", text: "FileZilla" },
            { key: "ง", text: "Chrome DevTools" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 95,
        question: "หากต้องการดูผลลัพธ์เว็บไซต์ที่รันบนเครื่องตัวเองผ่าน Browser ต้องพิมพ์ URL ว่าอย่างไร?",
        options: [
            { key: "ก", text: "www.google.com" },
            { key: "ข", text: "http://localhost/" },
            { key: "ค", text: "http://server/" },
            { key: "ง", text: "C:\\index.html" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 96,
        question: "VS Code Extensions ใดที่แนะนำสำหรับช่วยรันเว็บแบบเรียลไทม์?",
        options: [
            { key: "ก", text: "Live Server" },
            { key: "ข", text: "Python" },
            { key: "ค", text: "Photoshop Connector" },
            { key: "ง", text: "Spotify for VS Code" }
        ],
        correctAnswer: "ก"
    },
    {
        id: 97,
        question: "ในวิชาเรียนนี้ คะแนนส่วนใดมีสัดส่วนมากที่สุด?",
        options: [
            { key: "ก", text: "เข้าเรียน" },
            { key: "ข", text: "การบ้าน" },
            { key: "ค", text: "ปลายภาค (40 คะแนน)" },
            { key: "ง", text: "กลางภาค" }
        ],
        correctAnswer: "ค"
    },
    {
        id: 98,
        question: "การเข้าเรียนสายจะได้คะแนนเท่าไหร่?",
        options: [
            { key: "ก", text: "1" },
            { key: "ข", text: "0.5" },
            { key: "ค", text: "0" },
            { key: "ง", text: "หักคะแนนเพิ่ม" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 99,
        question: "การใช้ AI ในการทำงาน (Assignment) ตามคำแนะนำคือข้อใด?",
        options: [
            { key: "ก", text: "สั่งให้สร้าง Code ทั้งหมด (Vibe Coding)" },
            { key: "ข", text: "ใช้ช่วยเรียนรู้พื้นฐานและใช้ Code Completion ทีละส่วน" },
            { key: "ค", text: "ห้ามใช้โดยเด็ดขาด" },
            { key: "ง", text: "ให้ AI ทำแทนแล้วไม่ต้องอ่านโค้ด" }
        ],
        correctAnswer: "ข"
    },
    {
        id: 100,
        question: "ในการทำ Assignment 1 ข้อกำหนดที่สำคัญคืออะไร?",
        options: [
            { key: "ก", text: "ต้องใช้ Bootstrap เท่านั้น" },
            { key: "ข", text: "ไม่อนุญาตให้ใช้ CSS Framework ใดๆ" },
            { key: "ค", text: "ต้องส่งเป็นไฟล์ .pdf" },
            { key: "ง", text: "ต้องมีวิดีโอประกอบ" }
        ],
        correctAnswer: "ข"
    }
];
