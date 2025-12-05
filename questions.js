const questions = {
    html: [
      {
        question: "HTML nima uchun ishlatiladi?",
        options: [
          "Veb-sahifa tuzilishini belgilash",
          "Veb-sahifa stilini belgilash",
          "Veb-sahifa interaktivligini yaratish",
          "Ma'lumotlar bazasini boshqarish"
        ],
        correct: 0
      },
      {
        question: "HTML da eng muhim teglar qaysilar?",
        options: [
          "<div>, <span>, <p>",
          "<html>, <head>, <body>",
          "<header>, <footer>, <nav>",
          "<table>, <tr>, <td>"
        ],
        correct: 1
      },
      {
        question: "<img> tegi qanday atributni talab qiladi?",
        options: ["src", "alt", "width", "height"],
        correct: 0
      },
      {
        question: "Form yaratish uchun qaysi teg ishlatiladi?",
        options: ["<input>", "<form>", "<button>", "<select>"],
        correct: 1
      },
      {
        question: "Ro'yxat yaratish uchun qaysi teg ishlatilmaydi?",
        options: ["<ul>", "<ol>", "<li>", "<dl>"],
        correct: 3
      },
      {
        question: "HTML5 da yangi qaysi semantic teg mavjud?",
        options: ["<div>", "<span>", "<header>", "<font>"],
        correct: 2
      },
      {
        question: "Matn sarlavhasi uchun eng katta teg qaysi?",
        options: ["<h6>", "<h1>", "<heading>", "<head>"],
        correct: 1
      },
      {
        question: "HTML da izoh qanday yoziladi?",
        options: [
          "// izoh",
          "<!-- izoh -->",
          "/* izoh */",
          "<! izoh >"
        ],
        correct: 1
      },
      {
        question: "Hyperlink yaratish uchun qaysi teg ishlatiladi?",
        options: ["<link>", "<a>", "<href>", "<url>"],
        correct: 1
      },
      {
        question: "HTML dokumentning asosiy qismi qaysi teg ichida bo'ladi?",
        options: ["<head>", "<html>", "<body>", "<main>"],
        correct: 2
      }
    ],
    
    css: [
      {
        question: "CSS nima uchun ishlatiladi?",
        options: [
          "Veb-sahifa tuzilishini belgilash",
          "Veb-sahifa stilini belgilash",
          "Veb-sahifa interaktivligini yaratish",
          "Ma'lumotlar bazasini boshqarish"
        ],
        correct: 1
      },
      {
        question: "Elementga inline style qanday beriladi?",
        options: [
          "style atributi orqali",
          "<style> tegi orqali",
          "CSS fayli orqali",
          "JavaScript orqali"
        ],
        correct: 0
      },
      {
        question: "ID ni CSS da qanday belgilash mumkin?",
        options: [".", "#", "@", "&"],
        correct: 1
      },
      {
        question: "Class ni CSS da qanday belgilash mumkin?",
        options: [".", "#", "@", "&"],
        correct: 0
      },
      {
        question: "Qaysi CSS xususiyati fon rangini o'zgartiradi?",
        options: ["color", "background-color", "bgcolor", "font-color"],
        correct: 1
      },
      {
        question: "Matn rangini o'zgartirish uchun qaysi xususiyat ishlatiladi?",
        options: ["text-color", "font-color", "color", "background-color"],
        correct: 2
      },
      {
        question: "CSS da flexbox nima?",
        options: [
          "Matn formati",
          "Layout modeli",
          "Rang sxemasi",
          "Animatsiya turi"
        ],
        correct: 1
      },
      {
        question: "CSS da !important nima uchun ishlatiladi?",
        options: [
          "Kodni tezlashtirish",
          "Xususiyatning ustunligini oshirish",
          "Xatolarni tuzatish",
          "Kodni izohlash"
        ],
        correct: 1
      },
      {
        question: "Pseudo-class nima?",
        options: [
          "CSS da xato",
          "Elementning maxsus holati",
          "Yangi CSS xususiyati",
          "JavaScript funksiyasi"
        ],
        correct: 1
      },
      {
        question: "Media query nima uchun ishlatiladi?",
        options: [
          "Audio fayllarni boshqarish",
          "Turli qurilmalar uchun stil",
          "Video o'ynatish",
          "Formalarni tekshirish"
        ],
        correct: 1
      }
    ],
    
    javascript: [
      {
        question: "JavaScript nima uchun ishlatiladi?",
        options: [
          "Veb-sahifa tuzilishini belgilash",
          "Veb-sahifa stilini belgilash",
          "Veb-sahifa interaktivligini yaratish",
          "Ma'lumotlar bazasini boshqarish"
        ],
        correct: 2
      },
      {
        question: "O'zgaruvchi e'lon qilish uchun qaysi kalit so'z ishlatilmaydi?",
        options: ["var", "let", "const", "variable"],
        correct: 3
      },
      {
        question: "Funksiya qanday e'lon qilinadi?",
        options: [
          "function myFunc() {}",
          "def myFunc() {}",
          "func myFunc() {}",
          "fn myFunc() {}"
        ],
        correct: 0
      },
      {
        question: "Massiv yaratish usuli qaysi?",
        options: [
          "let arr = []",
          "let arr = {}",
          "let arr = ()",
          "let arr = <>"
        ],
        correct: 0
      },
      {
        question: "Object yaratish usuli qaysi?",
        options: [
          "let obj = []",
          "let obj = {}",
          "let obj = ()",
          "let obj = <>"
        ],
        correct: 1
      },
      {
        question: "If sharti qanday yoziladi?",
        options: [
          "if (x == 5) {}",
          "if x == 5 {}",
          "if [x == 5] {}",
          "if {x == 5} {}"
        ],
        correct: 0
      },
      {
        question: "JavaScript da loop (sikl) turi emas?",
        options: ["for", "while", "do...while", "foreach"],
        correct: 3
      },
      {
        question: "DOM nima?",
        options: [
          "Document Object Model",
          "Data Object Model",
          "Digital Output Mode",
          "Document Order Method"
        ],
        correct: 0
      },
      {
        question: "setTimeout nima qiladi?",
        options: [
          "Kodni darhol bajaradi",
          "Kodni ma'lum vaqtdan keyin bajaradi",
          "Kodni takrorlab bajaradi",
          "Kodni to'xtatadi"
        ],
        correct: 1
      },
      {
        question: "JSON nima?",
        options: [
          "JavaScript Object Notation",
          "JavaScript Online Network",
          "Java Source Open Notation",
          "JavaScript Operation Name"
        ],
        correct: 0
      }
    ]
  };
  
  module.exports = questions;