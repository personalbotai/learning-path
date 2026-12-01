// TypeScript Learning Path — Core Application (Pedagogical 0 to Advanced)
const LESSON_FILES = [
  "lessons/M01-L05.md",
  "lessons/M10-L04.md",
  "lessons/M05-L05.md",
  "lessons/M10-L03.md",
  "lessons/M04-L08.md",
  "lessons/M08-L01.md",
  "lessons/M09-L04.md",
  "lessons/M09-L01.md",
  "lessons/M09-L03.md",
  "lessons/M10-L01.md",
  "lessons/M01-L04.md",
  "lessons/M10-L07.md",
  "lessons/M01-L06.md",
  "lessons/M03-L04.md",
  "lessons/M06-L04.md",
  "lessons/M09-L06.md",
  "lessons/M04-L03.md",
  "lessons/M01-L07.md",
  "lessons/M06-L06.md",
  "lessons/M08-L06.md",
  "lessons/M04-L02.md",
  "lessons/M06-L05.md",
  "lessons/M07-L01.md",
  "lessons/M10-L05.md",
  "lessons/M05-L08.md",
  "lessons/M09-L05.md",
  "lessons/M09-L07.md",
  "lessons/M10-L02.md",
  "lessons/M06-L07.md",
  "lessons/M05-L02.md",
  "lessons/M05-L06.md",
  "lessons/M05-L07.md",
  "lessons/M03-L08.md",
  "lessons/M02-L07.md",
  "lessons/M08-L03.md",
  "lessons/M05-L03.md",
  "lessons/M08-L05.md",
  "lessons/M02-L02.md",
  "lessons/M01-L02.md",
  "lessons/M02-L05.md",
  "lessons/M05-L04.md",
  "lessons/M01-L01.md",
  "lessons/M04-L05.md",
  "lessons/M04-L04.md",
  "lessons/M04-L06.md",
  "lessons/M02-L08.md",
  "lessons/M04-L07.md",
  "lessons/M02-L04.md",
  "lessons/M06-L01.md",
  "lessons/M09-L02.md",
  "lessons/M07-L02.md",
  "lessons/M07-L04.md",
  "lessons/M03-L07.md",
  "lessons/M08-L04.md",
  "lessons/M08-L07.md",
  "lessons/M06-L08.md",
  "lessons/M03-L05.md",
  "lessons/M03-L01.md",
  "lessons/M01-L08.md",
  "lessons/M03-L03.md",
  "lessons/M06-L03.md",
  "lessons/M02-L03.md",
  "lessons/M05-L01.md",
  "lessons/M07-L03.md",
  "lessons/M01-L03.md",
  "lessons/M02-L06.md",
  "lessons/M03-L02.md",
  "lessons/M10-L06.md",
  "lessons/M02-L01.md",
  "lessons/M03-L06.md",
  "lessons/M07-L05.md",
  "lessons/M06-L02.md",
  "lessons/M08-L02.md",
  "lessons/M07-L06.md",
  "lessons/M07-L08.md",
  "lessons/M07-L07.md",
  "lessons/M04-L01.md"
];
const MODULES = [
  {
    "id": 1,
    "title": "Modul 1: Pengenalan & Fondasi TypeScript",
    "desc": "Konsep dasar, perbedaan dengan JS, instalasi, dan compiler setup",
    "icon": "fa-solid fa-graduation-cap"
  },
  {
    "id": 2,
    "title": "Modul 2: Tipe Data Dasar & Primitif",
    "desc": "Sistem tipe dasar, inferensi tipe, any vs unknown, array, dan tuple",
    "icon": "fa-solid fa-shapes"
  },
  {
    "id": 3,
    "title": "Modul 3: Fungsi & Anotasi Parameter",
    "desc": "Anotasi fungsi, parameter opsional, default, rest, dan overloads",
    "icon": "fa-solid fa-code"
  },
  {
    "id": 4,
    "title": "Modul 4: Union, Intersection & Type Narrowing",
    "desc": "Komposisi tipe data, type aliases, type guards, dan narrowing",
    "icon": "fa-solid fa-filter"
  },
  {
    "id": 5,
    "title": "Modul 5: Interface & Objek Terstruktur",
    "desc": "Definisi kontrak data, extends interface, dan declaration merging",
    "icon": "fa-solid fa-layer-group"
  },
  {
    "id": 6,
    "title": "Modul 6: Object-Oriented Programming (OOP)",
    "desc": "Class, constructor, inheritance, access modifiers, dan abstract class",
    "icon": "fa-solid fa-cube"
  },
  {
    "id": 7,
    "title": "Modul 7: Generics Mendalam",
    "desc": "Pemrograman generik yang fleksibel dan reusable dengan constraints",
    "icon": "fa-solid fa-dna"
  },
  {
    "id": 8,
    "title": "Modul 8: Advanced Types & Type Manipulation",
    "desc": "Mapped types, conditional types, template literals, dan utility types",
    "icon": "fa-solid fa-wand-magic-sparkles"
  },
  {
    "id": 9,
    "title": "Modul 9: Modularitas, Tooling & Ekosistem",
    "desc": "ES6 Modules, namespaces, build tools, declaration files, dan library JS",
    "icon": "fa-solid fa-cubes"
  },
  {
    "id": 10,
    "title": "Modul 10: Proyek Nyata & Aplikasi Industri",
    "desc": "Penerapan TypeScript pada CLI, REST API Express, React, dan Fullstack",
    "icon": "fa-solid fa-rocket"
  }
];
const lessons = [
  {
    "id": 1,
    "lesson": 1,
    "title": "1. Apa itu TypeScript?",
    "rawTitle": "Apa itu TypeScript?",
    "slug": "M01-L05",
    "moduleId": 1,
    "module": "Modul 1: Pengenalan & Fondasi TypeScript",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M01-L05.md",
    "code": "// JavaScript - Tidak ada type checking\nfunction tambah(a, b) {\nreturn a + b;\n}\n\nconst hasil = tambah(\"5\", 10); // \"510\" (string concatenation)\n// Tidak ada error, meski mungkin bukan yang diharapkan\n",
    "quiz": {
      "question": "Apa yang terjadi pada anotasi tipe TypeScript ketika kode dikompilasi menjadi JavaScript?",
      "options": [
        "Anotasi tipe dipertahankan sebagai metadata dan diperiksa lagi saat runtime",
        "Anotasi tipe dihapus seluruhnya (type erasure); JavaScript hasil kompilasi tidak mengandung informasi tipe",
        "Anotasi tipe diubah menjadi validasi otomatis yang melempar error saat runtime",
        "Kode tidak bisa dikompilasi karena JavaScript tidak mendukung anotasi tipe"
      ],
      "answer": 1,
      "explanation": "TypeScript adalah superset JavaScript dengan pemeriksaan tipe yang hanya terjadi saat kompilasi (compile-time). Saat tsc meng-emit JavaScript, semua anotasi tipe dihapus (type erasure), sehingga tidak ada pemeriksaan tipe apa pun di runtime."
    }
  },
  {
    "id": 2,
    "lesson": 2,
    "title": "2. TypeScript vs JavaScript",
    "rawTitle": "TypeScript vs JavaScript",
    "slug": "M10-L04",
    "moduleId": 1,
    "module": "Modul 1: Pengenalan & Fondasi TypeScript",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M10-L04.md",
    "code": "// JavaScript (valid TypeScript)\nfunction tambah(a, b) {\nreturn a + b;\n}\n\n// TypeScript (lebih informatif)\nfunction tambah(a: number, b: number): number {\nreturn a + b;\n}\n",
    "quiz": {
      "question": "Pernyataan mana yang paling tepat menggambarkan perbedaan TypeScript dan JavaScript?",
      "options": [
        "TypeScript berjalan di engine khusus yang berbeda dari JavaScript",
        "JavaScript memeriksa tipe secara statis, sedangkan TypeScript memeriksanya saat runtime",
        "TypeScript menambahkan static type checking di atas JavaScript, sehingga kesalahan tipe tertangkap sebelum kode dijalankan",
        "Kode TypeScript tidak dapat memakai library JavaScript yang sudah ada"
      ],
      "answer": 2,
      "explanation": "TypeScript adalah JavaScript ditambah sistem tipe statis dan fitur compile-time. Hasil kompilasinya tetap JavaScript biasa yang berjalan di engine yang sama, dan seluruh ekosistem/library JavaScript tetap dapat dipakai."
    }
  },
  {
    "id": 3,
    "lesson": 3,
    "title": "3. Instalasi TypeScript",
    "rawTitle": "Instalasi TypeScript",
    "slug": "M05-L05",
    "moduleId": 1,
    "module": "Modul 1: Pengenalan & Fondasi TypeScript",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M05-L05.md",
    "code": "# Cek versi Node.js\nnode --version\n\n# Cek versi npm\nnpm --version\n",
    "quiz": {
      "question": "Perintah yang benar untuk menginstal TypeScript secara global dan memeriksa versinya adalah...",
      "options": [
        "npm install -g typescript, lalu tsc --version",
        "npm install typescript-global, lalu ts --version",
        "node install typescript, lalu node --tsc-version",
        "npm get typescript, lalu typescript version"
      ],
      "answer": 0,
      "explanation": "Compiler TypeScript didistribusikan lewat paket npm bernama 'typescript'. Instalasi global dengan 'npm install -g typescript' menyediakan perintah tsc, dan 'tsc --version' menampilkan versi yang terpasang."
    }
  },
  {
    "id": 4,
    "lesson": 4,
    "title": "4. TypeScript Compiler (tsc)",
    "rawTitle": "TypeScript Compiler (tsc)",
    "slug": "M10-L03",
    "moduleId": 1,
    "module": "Modul 1: Pengenalan & Fondasi TypeScript",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M10-L03.md",
    "code": "# File: hello.ts\ntsc hello.ts\n\n# Akan menghasilkan hello.js di direktori yang sama\n",
    "quiz": {
      "question": "Sebuah file TypeScript mengandung type error. Apa yang dilakukan tsc secara default saat file itu dikompilasi?",
      "options": [
        "tsc menolak berjalan dan tidak menghasilkan file apa pun",
        "tsc otomatis memperbaiki type error tersebut sebelum meng-emit",
        "tsc hanya menampilkan error di terminal tanpa proses kompilasi sama sekali",
        "tsc melaporkan error, tetapi tetap meng-emit file JavaScript; emit hanya berhenti jika opsi noEmitOnError bernilai true"
      ],
      "answer": 3,
      "explanation": "Ini kesalahan umum: banyak yang mengira type error menghentikan kompilasi. Faktanya, secara default tsc tetap meng-emit JavaScript meskipun ada error, karena emit dan pemeriksaan tipe adalah dua tahap terpisah. Perilaku itu baru berubah bila 'noEmitOnError': true disetel di tsconfig.json."
    }
  },
  {
    "id": 5,
    "lesson": 5,
    "title": "5. Hello World: Program Pertama",
    "rawTitle": "Hello World: Program Pertama",
    "slug": "M04-L08",
    "moduleId": 1,
    "module": "Modul 1: Pengenalan & Fondasi TypeScript",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M04-L08.md",
    "code": "// hello.ts - TypeScript Hello World\nconst message: string = \"Hello, TypeScript World!\";\nconsole.log(message);\n",
    "quiz": {
      "question": "File hello.ts berisi: const pesan: string = \"Halo, TypeScript!\"; console.log(pesan); Setelah dikompilasi dengan tsc, seperti apa isi hello.js?",
      "options": [
        "Tetap memuat anotasi ': string' karena JavaScript modern sudah mendukungnya",
        "Memuat pemeriksaan typeof pesan === 'string' yang ditambahkan otomatis oleh tsc",
        "Anotasi tipe hilang; isinya JavaScript biasa: const pesan = \"Halo, TypeScript!\"; console.log(pesan);",
        "Kompilasi gagal karena console.log tidak memiliki deklarasi tipe"
      ],
      "answer": 2,
      "explanation": "Hasil emit tsc adalah JavaScript murni tanpa anotasi tipe. Deklarasi console.log dan fungsi global lain tersedia lewat file deklarasi lib bawaan TypeScript, jadi kompilasi berjalan normal."
    }
  },
  {
    "id": 6,
    "lesson": 6,
    "title": "6. Project Setup & Lingkungan Kerja",
    "rawTitle": "Project Setup & Lingkungan Kerja",
    "slug": "M08-L01",
    "moduleId": 1,
    "module": "Modul 1: Pengenalan & Fondasi TypeScript",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M08-L01.md",
    "code": "my-typescript-project/\n├── src/                    # Source code TypeScript\n│   ├── index.ts           # Entry point\n│   ├── utils/\n│   │   └── helper.ts\n│   └── types/\n│       └── index.ts\n├── dist/                   # Output JavaScript (dihasilkan oleh tsc)\n│   ├── index.js\n│   ├── utils/\n│   └── types/\n├── tests/                  # Unit tests (jika ada)\n│   └── helper.test.ts\n├── node_modules/           # Dependencies (di-ignore di git)\n├── package.json           # NPM manifest\n├── tsconfig.json          # TypeScript configuration\n├── .gitignore             # Git ignore rules\n└── README.md              # Project documentation\n",
    "quiz": {
      "question": "Cara tercepat membuat file tsconfig.json baru dengan konfigurasi awal di sebuah folder proyek adalah...",
      "options": [
        "Menjalankan npm create tsconfig",
        "Menjalankan tsc --init di folder proyek tersebut",
        "Menjalankan node --init-tsconfig",
        "Membuat file tsconfig.json kosong; tsc akan mengisinya otomatis saat kompilasi pertama"
      ],
      "answer": 1,
      "explanation": "Perintah 'tsc --init' menghasilkan tsconfig.json berisi opsi-opsi umum (target, module, strict, dan lain-lain) yang sebagian besar masih berupa komentar dan siap disesuaikan dengan kebutuhan proyek."
    }
  },
  {
    "id": 7,
    "lesson": 7,
    "title": "7. tsconfig.json: Struktur dan Opsi",
    "rawTitle": "tsconfig.json: Struktur dan Opsi",
    "slug": "M09-L04",
    "moduleId": 1,
    "module": "Modul 1: Pengenalan & Fondasi TypeScript",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M09-L04.md",
    "code": "// Dengan \"esModuleInterop\": true, library CommonJS bisa diimpor seperti ini:\nimport express from \"express\";\n\n// Tanpa esModuleInterop, dulu perlu: import * as express from \"express\";\nconst app = express();\n",
    "quiz": {
      "question": "Di tsconfig.json, opsi apa yang menentukan folder tujuan file JavaScript hasil kompilasi?",
      "options": [
        "outDir",
        "rootDir",
        "baseUrl",
        "declarationDir"
      ],
      "answer": 0,
      "explanation": "'outDir' menentukan direktori output hasil emit (misalnya './dist'). 'rootDir' justru menentukan akar struktur folder sumber yang dipakai untuk menyusun struktur output, sedangkan 'baseUrl' berkaitan dengan resolusi modul non-relatif."
    }
  },
  {
    "id": 8,
    "lesson": 8,
    "title": "8. Strict Mode Options",
    "rawTitle": "Strict Mode Options",
    "slug": "M09-L01",
    "moduleId": 1,
    "module": "Modul 1: Pengenalan & Fondasi TypeScript",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M09-L01.md",
    "code": "// Dengan flag ini (bagian dari \"strict\"), variabel catch bertipe unknown —\n// wajib di-narrow dulu sebelum dipakai:\ntry {\n  JSON.parse(\"{ rusak\");\n} catch (err) {\n  if (err instanceof Error) {\n    console.log(\"Pesan error:\", err.message);\n  } else {\n    console.log(\"Error tak dikenal:\", String(err));\n  }\n}\n",
    "quiz": {
      "question": "Apa efek menyetel \"strict\": true di tsconfig.json?",
      "options": [
        "Mengaktifkan pemeriksaan tipe di runtime untuk seluruh proyek",
        "Menonaktifkan semua peringatan agar kompilasi lebih cepat",
        "Hanya mengaktifkan noImplicitAny, opsi strict lain harus disetel satu per satu",
        "Mengaktifkan sekaligus keluarga opsi pemeriksaan ketat, termasuk strictNullChecks, noImplicitAny, dan strictFunctionTypes"
      ],
      "answer": 3,
      "explanation": "'strict' adalah payung (umbrella flag) yang mengaktifkan semua opsi strict sekaligus: strictNullChecks, noImplicitAny, strictFunctionTypes, strictBindCallApply, strictPropertyInitialization, noImplicitThis, dan alwaysStrict. Masing-masing masih bisa dimatikan satu per satu bila diperlukan."
    }
  },
  {
    "id": 9,
    "lesson": 1,
    "title": "1. Tipe Primitif: string, number, boolean",
    "rawTitle": "Tipe Primitif: string, number, boolean",
    "slug": "M09-L03",
    "moduleId": 2,
    "module": "Modul 2: Tipe Data Dasar & Primitif",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M09-L03.md",
    "code": "// Deklarasi string dengan explicit type\nlet nama: string = \"Budi\";\nlet pesan: string = 'Hello, World!';\nlet template: string = `Nama: ${nama}, Usia: 25`;\n\n// Type inference - TypeScript otomatis menebak tipe\nlet kota = \"Jakarta\"; // inferred as string\nlet deskripsi = `Kota ${kota} adalah ibu kota Indonesia`;\n\n// Operasi string umum\nlet panjang: number = nama.length;\nlet hurufPertama: string = nama[0];\nlet upper: string = nama.toUpperCase();\nlet lower: string = nama.toLowerCase();\n",
    "quiz": {
      "question": "Apa hasil kompilasi kode berikut? let umur: number = \"25\";",
      "options": [
        "Berhasil, karena string \"25\" otomatis dikonversi menjadi number",
        "Berhasil, karena number dan string dianggap kompatibel di TypeScript",
        "Error: Type 'string' is not assignable to type 'number'",
        "Berhasil, tetapi nilai umur menjadi NaN saat runtime"
      ],
      "answer": 2,
      "explanation": "TypeScript memeriksa kesesuaian tipe saat assignment. String literal tidak dapat diberikan ke variabel bertipe number dan tidak ada konversi implisit seperti di sebagian bahasa lain, sehingga tsc melaporkan error ketidakcocokan tipe."
    }
  },
  {
    "id": 10,
    "lesson": 2,
    "title": "2. Type Inference (Inferensi Tipe)",
    "rawTitle": "Type Inference (Inferensi Tipe)",
    "slug": "M10-L01",
    "moduleId": 2,
    "module": "Modul 2: Tipe Data Dasar & Primitif",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M10-L01.md",
    "code": "// TypeScript inference menebak tipe dari nilai\nlet message = \"hello\";     // inferred: string\nlet count = 42;           // inferred: number\nlet isDone = true;      // inferred: boolean\n\n// const memberikan inference yang lebih ketat\nconst PI = 3.14;       // inferred: 3.14 (literal type, bukan number)\nconst names = [\"Alice\", \"Bob\"]; // inferred: string[]\n",
    "quiz": {
      "question": "Perhatikan kode: let skor = 10; skor = \"sepuluh\"; Apa yang dikatakan TypeScript?",
      "options": [
        "Error, karena dari inisialisasi 10 TypeScript menyimpulkan (infer) tipe skor adalah number",
        "Tidak error, karena let selalu bertipe any bila tanpa anotasi",
        "Tidak error, karena nilai baru akan dikonversi otomatis ke number",
        "Error hanya jika skor dideklarasikan dengan const"
      ],
      "answer": 0,
      "explanation": "Inilah type inference: tanpa anotasi pun, TypeScript menyimpulkan tipe dari nilai awal. Karena skor diinisialisasi dengan 10, tipenya dikunci sebagai number dan assignment string sesudahnya menjadi error."
    }
  },
  {
    "id": 11,
    "lesson": 3,
    "title": "3. Tipe any vs unknown",
    "rawTitle": "Tipe any vs unknown",
    "slug": "M01-L04",
    "moduleId": 2,
    "module": "Modul 2: Tipe Data Dasar & Primitif",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M01-L04.md",
    "code": "// any: type checking dimatikan\nlet value: any = \"teks\";\nvalue = 123; // OK\nvalue = true; // OK\nvalue.toFixed(2); // OK (tidak error meski value sekarang boolean)\n\n// any dari external sources (misal: API response)\nconst response: any = fetch('/api/data');\nconsole.log(response.data.id); // Tidak ada error, tapi berisiko runtime error\n\n// any dalam array\nlet mixedArray: any[] = [\"string\", 123, true, { id: 1 }];\n",
    "quiz": {
      "question": "Diberikan: let a: any = terimaData(); let b: unknown = terimaData(); Baris mana yang menimbulkan error kompilasi?",
      "options": [
        "a.toFixed(2) — karena any tetap diperiksa sebagian",
        "b.toFixed(2) — karena nilai unknown tidak boleh dioperasikan sebelum dipersempit (narrowing) tipenya",
        "Keduanya error karena hasil fungsi tidak bertipe",
        "Keduanya aman karena any dan unknown berperilaku sama"
      ],
      "answer": 1,
      "explanation": "Perbedaan kunci any dan unknown: any mematikan pemeriksaan tipe sehingga operasi apa pun lolos, sedangkan unknown adalah versi aman — nilainya harus dipersempit dulu (misalnya dengan typeof) sebelum boleh dioperasikan. Karena itu unknown lebih dianjurkan untuk data dari luar."
    }
  },
  {
    "id": 12,
    "lesson": 4,
    "title": "4. Tipe Khusus: void, never, null, undefined",
    "rawTitle": "Tipe Khusus: void, never, null, undefined",
    "slug": "M10-L07",
    "moduleId": 2,
    "module": "Modul 2: Tipe Data Dasar & Primitif",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M10-L07.md",
    "code": "// void untuk fungsi tanpa return\nfunction logMessage(msg: string): void {\nconsole.log(msg);\n// tidak ada return statement\n}\n\nlogMessage(\"Hello\"); // OK\n\n// return expression dalam fungsi void tidak diizinkan\n// function badLog(msg: string): void { return msg; } // Error\n\n// Variabel void hanya bisa diassign dengan undefined atau null\nlet v: void;\nv = undefined; // OK\n// v = null; // Error jika strictNullChecks aktif\n// v = 5; // Error: number tidak bisa diassign ke void\n\n// Callback functions sering menggunakan void\nfunction processItems(items: string[], callback: (item: string) => void) {\nitems.forEach(callback);\n}\n",
    "quiz": {
      "question": "Fungsi gagal(): never { throw new Error(\"gagal total\"); } Mengapa tipe kembalian never tepat untuk fungsi ini?",
      "options": [
        "Karena fungsi mengembalikan nilai undefined secara implisit",
        "Karena fungsi mengembalikan null ketika terjadi error",
        "Karena never berarti fungsi boleh mengembalikan tipe apa saja",
        "Karena fungsi tidak pernah selesai secara normal — ia selalu melempar error sehingga tidak pernah menghasilkan nilai kembalian"
      ],
      "answer": 3,
      "explanation": "never adalah tipe untuk nilai yang tidak pernah terjadi: fungsi yang selalu throw atau loop tanpa henti. Berbeda dengan void (fungsi selesai tanpa nilai kembalian yang berarti), fungsi bertipe never tidak pernah mencapai akhir eksekusinya secara normal."
    }
  },
  {
    "id": 13,
    "lesson": 5,
    "title": "5. Array dan Tuple",
    "rawTitle": "Array dan Tuple",
    "slug": "M01-L06",
    "moduleId": 2,
    "module": "Modul 2: Tipe Data Dasar & Primitif",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M01-L06.md",
    "code": "// Array dengan tipe spesifik\nlet names: string[] = [\"Budi\", \"Ani\", \"Siti\"];\nlet numbers: number[] = [1, 2, 3, 4, 5];\nlet booleans: boolean[] = [true, false, true];\n\n// Generic syntax (setara dengan di atas)\nlet names2: Array<string> = [\"Ali\", \"Bina\"];\nlet numbers2: Array<number> = [10, 20, 30];\n\n// Type inference untuk array\nlet inferredStrings = [\"a\", \"b\"]; // inferred as string[]\nlet inferredNumbers = [1, 2, 3]; // inferred as number[]\n\n// Readonly array (tidak bisa diubah)\nlet readonlyNames: readonly string[] = [\"Budi\", \"Ani\"];\n// readonlyNames.push(\"Siti\"); // Error: readonly array\n",
    "quiz": {
      "question": "Dideklarasikan: let pasangan: [string, number] = [\"umur\", 25]; Apa yang terjadi bila ditulis pasangan = [25, \"umur\"]?",
      "options": [
        "Tidak error, karena tuple memeriksa tipe anggotanya tanpa peduli urutan",
        "Error, karena tuple menetapkan tipe untuk setiap posisi: posisi pertama harus string dan kedua number",
        "Tidak error, karena array dan tuple sepenuhnya setara di TypeScript",
        "Error hanya muncul saat runtime ketika elemen diakses"
      ],
      "answer": 1,
      "explanation": "Tuple berbeda dari array biasa: jumlah elemen dan tipe tiap posisinya tetap. [string, number] menuntut elemen pertama string dan kedua number, jadi membalik urutannya adalah error kompilasi — inilah yang membuat tuple cocok untuk data terstruktur sederhana seperti pasangan kunci-nilai."
    }
  },
  {
    "id": 14,
    "lesson": 6,
    "title": "6. Enum dan Named Constants",
    "rawTitle": "Enum dan Named Constants",
    "slug": "M03-L04",
    "moduleId": 2,
    "module": "Modul 2: Tipe Data Dasar & Primitif",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M03-L04.md",
    "code": "// Numeric enum - auto-increment dari 0\nenum Direction {\nNorth, // 0\nEast,  // 1\nSouth, // 2\nWest   // 3\n}\n\nlet heading: Direction = Direction.North;\nconsole.log(heading); // 0\nconsole.log(Direction[0]); // \"North\" (reverse mapping)\n\n// Numeric enum dengan nilai awal manual\nenum Status {\nPending = 1,\nApproved,\nRejected // 3 (auto-increment dari 2)\n}\n\nlet s: Status = Status.Approved; // 2\n",
    "quiz": {
      "question": "Diberikan enum Arah { Utara, Timur, Selatan, Barat } Berapa nilai Arah.Utara dan Arah.Barat?",
      "options": [
        "Utara = 1 dan Barat = 4, karena enum selalu mulai dari 1",
        "Utara = \"Utara\" dan Barat = \"Barat\", karena enum menyimpan nama anggotanya",
        "Utara = 0 dan Barat = 3, karena enum numerik mulai dari 0 dan naik satu per anggota",
        "Tidak dapat ditentukan karena nilai enum bersifat acak"
      ],
      "answer": 2,
      "explanation": "Enum numerik TypeScript secara default memberi nilai 0 ke anggota pertama lalu menaikkan satu untuk anggota berikutnya, sehingga Utara=0, Timur=1, Selatan=2, Barat=3. Nilai awal bisa diubah manual, misalnya Utara = 1, dan anggota berikutnya akan menyesuaikan."
    }
  },
  {
    "id": 15,
    "lesson": 7,
    "title": "7. Nullable Types & Optional Chaining",
    "rawTitle": "Nullable Types & Optional Chaining",
    "slug": "M06-L04",
    "moduleId": 2,
    "module": "Modul 2: Tipe Data Dasar & Primitif",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M06-L04.md",
    "code": "// string bisa berupa string atau null\nlet name: string | null;\nname = \"Alice\";\nname = null;\n\n// number bisa berupa number atau undefined\nlet age: number | undefined;\nage = 25;\nage = undefined;\n\n// Gabungkan keduanya\nlet email: string | null | undefined;\n",
    "quiz": {
      "question": "Dengan strictNullChecks aktif, apa hasil dari ekspresi user?.alamat?.kota bila user bernilai null?",
      "options": [
        "undefined — rantai akses berhenti aman di titik yang null tanpa melempar error",
        "TypeError saat runtime karena membaca properti dari null",
        "Error kompilasi, karena optional chaining tidak diizinkan pada nilai yang mungkin null",
        "String kosong \"\" sebagai nilai bawaan"
      ],
      "answer": 0,
      "explanation": "Optional chaining (?.) adalah fitur JavaScript yang juga didukung TypeScript: bila nilai di sebelah kiri ?. adalah null atau undefined, seluruh ekspresi langsung menghasilkan undefined tanpa melanjutkan akses properti. Ini pasangan alami strictNullChecks yang memaksa kita menangani kemungkinan null secara eksplisit."
    }
  },
  {
    "id": 16,
    "lesson": 8,
    "title": "8. Type Assertions (Type Casting)",
    "rawTitle": "Type Assertions (Type Casting)",
    "slug": "M09-L06",
    "moduleId": 2,
    "module": "Modul 2: Tipe Data Dasar & Primitif",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M09-L06.md",
    "code": "// Dua sintaks type assertion (setara)\nlet someValue: unknown = \"hello\";\n\n// Sintaks 1: \"as\" (rekomendasi)\nlet strLength1: number = (someValue as string).length;\n\n// Sintaks 2: angle-bracket (hindari jika pakai JSX)\nlet strLength2: number = (<string>someValue).length;\n\n// Keduanya sama - pilih salah satu konsisten\nconsole.log(strLength1, strLength2); // 5, 5\n\n// Type assertion tidak mengubah nilai runtime\nlet mixed: unknown = 123;\nlet asString: string = mixed as string;\n// Runtime: asString adalah number 123, tapi TypeScript anggap string\n// asString.length akan error di runtime! (123 tidak punya length)\n",
    "quiz": {
      "question": "Apa yang sebenarnya dilakukan type assertion seperti const el = input as HTMLInputElement?",
      "options": [
        "Mengonversi nilai input menjadi objek HTMLInputElement saat runtime",
        "Memvalidasi struktur input dan melempar error bila tidak cocok",
        "Menyalin nilai input ke objek baru bertipe HTMLInputElement",
        "Tidak mengubah apa pun saat runtime; assertion hanya memberi tahu compiler untuk memperlakukan nilai itu sebagai tipe tersebut"
      ],
      "answer": 3,
      "explanation": "Type assertion (as, atau sintaks <Tipe> di file .ts) murni instruksi compile-time: tidak ada konversi, salinan, atau pemeriksaan runtime. Karena itu assertion yang keliru berbahaya — compiler percaya begitu saja. Untuk data eksternal, validasi runtime atau unknown + narrowing jauh lebih aman."
    }
  },
  {
    "id": 17,
    "lesson": 1,
    "title": "1. Function Types & Anotasi",
    "rawTitle": "Function Types & Anotasi",
    "slug": "M04-L03",
    "moduleId": 3,
    "module": "Modul 3: Fungsi & Anotasi Parameter",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M04-L03.md",
    "code": "// Function type: (number, number) => number\ntype BinaryOperation = (a: number, b: number) => number;\n\nconst add: BinaryOperation = (a, b) => a + b;\nconst multiply: BinaryOperation = (a, b) => a * b;\n",
    "quiz": {
      "question": "Diberikan: let hitung: (a: number, b: number) => number; lalu hitung = (a, b) => \"hasil\"; Apa kata TypeScript?",
      "options": [
        "Diterima, karena string dapat dikonversi ke number secara implisit",
        "Error, karena function type tersebut menuntut kembalian number sedangkan fungsi mengembalikan string",
        "Diterima, karena function type hanya memeriksa parameter",
        "Error karena nama fungsi harus sama dengan nama variabelnya"
      ],
      "answer": 1,
      "explanation": "Function type menetapkan kontrak lengkap: tipe parameter dan tipe kembalian. Mengembalikan string dari fungsi yang dinyatakan mengembalikan number melanggar kontrak itu, dan tsc menandainya sebagai error. Function type seperti ini umum dipakai untuk callback dan variabel penampung fungsi."
    }
  },
  {
    "id": 18,
    "lesson": 2,
    "title": "2. Arrow Functions & Return Types",
    "rawTitle": "Arrow Functions & Return Types",
    "slug": "M01-L07",
    "moduleId": 3,
    "module": "Modul 3: Fungsi & Anotasi Parameter",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M01-L07.md",
    "code": "// Regular function\nfunction add(a: number, b: number): number {\nreturn a + b;\n}\n\n// Arrow function (explicit return)\nconst addArrow = (a: number, b: number): number => {\nreturn a + b;\n};\n\n// Arrow function (implicit return, single expression)\nconst addShort = (a: number, b: number): number => a + b;\n\n// Single parameter bisa tanpa parentheses\nconst square = (x: number): number => x * x;\n",
    "quiz": {
      "question": "Perhatikan kode: const angka = [1, 2, 3]; const dobel = angka.map(n => n * 2); Apa tipe dobel dan bagaimana parameter n memperoleh tipenya?",
      "options": [
        "number[], dan parameter n wajib dianotasi manual karena arrow function tidak bisa di-infer",
        "any[], karena arrow function selalu menghasilkan any",
        "number[], karena parameter n disimpulkan bertipe number dari konteks pemanggilan map pada array number",
        "Error, karena arrow function tanpa anotasi return type tidak diizinkan"
      ],
      "answer": 2,
      "explanation": "Ini contextual typing: TypeScript melihat bahwa map mengharapkan callback (value: number, ...) => ..., sehingga tipe parameter callback disimpulkan dari konteksnya. Hasilnya, dobel berisi number[] tanpa perlu satu pun anotasi manual."
    }
  },
  {
    "id": 19,
    "lesson": 3,
    "title": "3. Optional dan Default Parameters",
    "rawTitle": "Optional dan Default Parameters",
    "slug": "M06-L06",
    "moduleId": 3,
    "module": "Modul 3: Fungsi & Anotasi Parameter",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M06-L06.md",
    "code": "// Parameter 'greeting' adalah optional\nfunction greet(name: string, greeting?: string): string {\nconst g = greeting || \"Hello\";\nreturn `${g}, ${name}!`;\n}\n\ngreet(\"Alice\");                // \"Hello, Alice!\"\ngreet(\"Bob\", \"Hi\");         // \"Hi, Bob!\"\n",
    "quiz": {
      "question": "Apa yang terjadi pada deklarasi function daftar(nama?: string, umur: number) {}?",
      "options": [
        "Error: A required parameter cannot follow an optional parameter",
        "Tidak error; parameter wajib boleh berada setelah parameter opsional",
        "Tidak error; b otomatis ikut menjadi opsional",
        "Error hanya terjadi bila fungsi dipanggil dengan satu argumen"
      ],
      "answer": 0,
      "explanation": "Aturan urutan parameter TypeScript (dan JavaScript): parameter wajib tidak boleh mengikuti parameter opsional, karena pemanggil tidak bisa 'melompati' argumen tengah. Solusinya: pindahkan parameter opsional ke akhir, atau buat parameter sebelumnya juga opsional/beri nilai default."
    }
  },
  {
    "id": 20,
    "lesson": 4,
    "title": "4. Rest Parameters dan Spread Syntax",
    "rawTitle": "Rest Parameters dan Spread Syntax",
    "slug": "M08-L06",
    "moduleId": 3,
    "module": "Modul 3: Fungsi & Anotasi Parameter",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M08-L06.md",
    "code": "// Function dengan rest parameter\nfunction sum(...nums: number[]): number {\nreturn nums.reduce((a, b) => a + b, 0);\n}\n\nsum(1, 2, 3);  // 6\nsum();            // 0\n",
    "quiz": {
      "question": "Fungsi jumlahkan(...angka) harus menerima sejumlah bebas argumen number dan menjumlahkannya. Anotasi rest parameter yang benar adalah...",
      "options": [
        "...angka: number, karena setiap argumen diperlakukan satu per satu",
        "...angka: any, karena jumlah argumen tidak diketahui",
        "...angka: [number], karena rest parameter adalah tuple tetap",
        "...angka: number[], karena rest parameter mengumpulkan semua argumen sisa menjadi array"
      ],
      "answer": 3,
      "explanation": "Rest parameter mengumpulkan sisa argumen menjadi sebuah array, jadi tipenya harus tipe array dari elemen yang diterima — number[] untuk argumen angka. Ia juga wajib menjadi parameter terakhir dan hanya boleh ada satu dalam sebuah fungsi."
    }
  },
  {
    "id": 21,
    "lesson": 5,
    "title": "5. Function Overloads",
    "rawTitle": "Function Overloads",
    "slug": "M04-L02",
    "moduleId": 3,
    "module": "Modul 3: Fungsi & Anotasi Parameter",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M04-L02.md",
    "code": "// Overload signatures\nfunction greet(name: string): string;\nfunction greet(name: string, age: number): string;\n\n// Implementation signature (harus comprehensive)\nfunction greet(name: string, age?: number): string {\nif (age !== undefined) {\nreturn `Hello ${name}, you are ${age} years old!`;\n}\nreturn `Hello ${name}!`;\n}\n\n// Penggunaan\nconst msg1 = greet(\"Alice\");           // string\nconst msg2 = greet(\"Bob\", 25);      // string\n// greet(\"Charlie\", \"old\"); // ❌ Type error: string bukan number\n",
    "quiz": {
      "question": "Dalam function overloads TypeScript, pernyataan mana yang benar tentang implementation signature?",
      "options": [
        "Signature implementasi boleh dipanggil langsung selama tipenya cocok",
        "Overload hanya berlaku untuk method class, tidak untuk function biasa",
        "Pemanggil hanya dapat memakai overload signature; implementation signature tidak terlihat dari luar",
        "Semua signature overload harus memiliki jumlah parameter yang sama"
      ],
      "answer": 2,
      "explanation": "Pola overload di TypeScript: tulis beberapa overload signature (yang terlihat oleh pemanggil), lalu satu implementation signature yang cukup longgar untuk menangani semuanya. Pemanggil hanya mencocokkan overload signature; signature implementasi tidak dapat dipanggil langsung — inilah jebakan yang sering membingungkan pemula."
    }
  },
  {
    "id": 22,
    "lesson": 6,
    "title": "6. OmitThisParameter & Parameter Utilities",
    "rawTitle": "OmitThisParameter & Parameter Utilities",
    "slug": "M06-L05",
    "moduleId": 3,
    "module": "Modul 3: Fungsi & Anotasi Parameter",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M06-L05.md",
    "code": "// Fungsi dengan parameter \"this\" eksplisit:\nfunction sapa(this: { nama: string }, sapaan: string): string {\n  return `${sapaan}, ${this.nama}`;\n}\n\ntype TanpaThis = OmitThisParameter<typeof sapa>;\n// (sapaan: string) => string — parameter \"this\" sudah dihapus\n\nconst sapaBebas: TanpaThis = (sapaan) => `${sapaan}, dunia`;\n",
    "quiz": {
      "question": "Untuk apa utility type OmitThisParameter<T> digunakan?",
      "options": [
        "Menghapus parameter pertama dari sebuah function type",
        "Menghapus tipe parameter this dari function type agar hasilnya dapat di-assign ke tipe fungsi tanpa konteks this",
        "Menghitung jumlah parameter sebuah fungsi",
        "Mengubah function type menjadi tipe nilai kembaliannya"
      ],
      "answer": 1,
      "explanation": "Fungsi dengan parameter this eksplisit membawa tipe this dalam function type-nya, sehingga tidak bisa diberikan ke variabel bertipe fungsi polos tanpa konteks this. OmitThisParameter menghapus tipe this itu dari function type, menghasilkan tipe yang aman di-assign ke penampung fungsi biasa."
    }
  },
  {
    "id": 23,
    "lesson": 7,
    "title": "7. Parameters & ConstructorParameters Types",
    "rawTitle": "Parameters & ConstructorParameters Types",
    "slug": "M07-L01",
    "moduleId": 3,
    "module": "Modul 3: Fungsi & Anotasi Parameter",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M07-L01.md",
    "code": "function buatPengguna(nama: string, umur: number, aktif: boolean) {\n  return { nama, umur, aktif };\n}\n\n// Parameters mengambil tipe argumen sebagai tuple:\ntype ArgumenBuat = Parameters<typeof buatPengguna>;\n// [nama: string, umur: number, aktif: boolean]\n\nconst argumen: ArgumenBuat = [\"Budi\", 25, true];\nconst pengguna = buatPengguna(...argumen);\n",
    "quiz": {
      "question": "Apa perbedaan Parameters<T> dan ConstructorParameters<T>?",
      "options": [
        "Parameters mengambil tipe parameter fungsi sebagai tuple; ConstructorParameters mengambil tipe parameter constructor sebuah class",
        "Keduanya mengembalikan tipe nilai kembalian fungsi",
        "Parameters hanya bekerja pada arrow function",
        "ConstructorParameters mengambil nama method dari sebuah class"
      ],
      "answer": 0,
      "explanation": "Parameters<T> mengekstrak tipe argumen fungsi sebagai tuple — di sini [a: number, b: string] — sehingga tipe itu bisa dipakai ulang, misalnya untuk membuat wrapper. Pasangannya untuk class adalah ConstructorParameters<T>, yang melakukan hal yang sama terhadap parameter constructor."
    }
  },
  {
    "id": 24,
    "lesson": 1,
    "title": "1. Union Types (|)",
    "rawTitle": "Union Types (|)",
    "slug": "M10-L05",
    "moduleId": 4,
    "module": "Modul 4: Union, Intersection & Type Narrowing",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M10-L05.md",
    "code": "// Union type dengan dua tipe\nlet value: string | number;\nvalue = \"hello\";  // OK\nvalue = 42;       // OK\nvalue = true;      // Error: boolean tidak termasuk dalam union\n",
    "quiz": {
      "question": "Diberikan: function cetakId(id: string | number) { return id.toUpperCase(); } Apa yang dikatakan TypeScript?",
      "options": [
        "Berhasil, karena string adalah anggota union-nya",
        "Berhasil, karena TypeScript mencoba menjalankan method pada tipe yang cocok saat runtime",
        "Error, karena toUpperCase tidak tersedia pada seluruh anggota union — number tidak memilikinya",
        "Error hanya muncul bila nilai id ternyata number saat runtime"
      ],
      "answer": 2,
      "explanation": "Inilah inti bekerja dengan union: anggota union hanya boleh memakai operasi yang aman untuk SEMUA anggotanya. Karena toUpperCase tidak ada di number, TypeScript menolaknya; solusinya mempersempit tipe dulu, misalnya if (typeof id === \"string\") { id.toUpperCase(); }."
    }
  },
  {
    "id": 25,
    "lesson": 2,
    "title": "2. Intersection Types (&)",
    "rawTitle": "Intersection Types (&)",
    "slug": "M05-L08",
    "moduleId": 4,
    "module": "Modul 4: Union, Intersection & Type Narrowing",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M05-L08.md",
    "code": "// Intersection dari dua interface\ninterface Named {\nname: string;\n}\n\ninterface  Aged {\nage: number;\n}\n\n// Person memiliki properti dari Named & Aged\ntype Person = Named & Aged;\n\nlet user: Person = {\nname: \"Alice\",\nage: 30\n// OK - memiliki kedua properti\n};\n",
    "quiz": {
      "question": "Jika type Gabungan = A & B, syarat apa yang harus dipenuhi sebuah nilai agar bertipe Gabungan?",
      "options": [
        "Objek harus memiliki semua properti dari A sekaligus semua properti dari B",
        "Objek cukup memiliki properti A saja atau properti B saja",
        "Objek hanya boleh memiliki properti yang muncul di kedua tipe",
        "Tipe A & B selalu menghasilkan never"
      ],
      "answer": 0,
      "explanation": "Intersection menggabungkan anggota dari semua tipe yang digabung: nilai bertipe A & B wajib memiliki properti A sekaligus properti B. Ini berbeda dengan union (salah satu) dan sering dipakai untuk mencampur beberapa bentuk objek menjadi satu tipe lengkap."
    }
  },
  {
    "id": 26,
    "lesson": 3,
    "title": "3. Type Aliases (type keyword)",
    "rawTitle": "Type Aliases (type keyword)",
    "slug": "M09-L05",
    "moduleId": 4,
    "module": "Modul 4: Union, Intersection & Type Narrowing",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M09-L05.md",
    "code": "// Alias untuk primitive type\ntype UserId = number;\ntype Username = string;\n\nlet id: UserId = 123;\nlet name: Username = \"alice\";\n",
    "quiz": {
      "question": "Pernyataan mana yang benar tentang type alias dibandingkan interface?",
      "options": [
        "Type alias hanya boleh dipakai untuk tipe objek",
        "Type alias dapat menamai tipe apa pun termasuk union dan primitif, sedangkan interface hanya mendeskripsikan bentuk objek",
        "Interface dapat menamai union types sama seperti type alias",
        "Type alias dan interface dapat dipertukarkan dalam semua situasi tanpa perbedaan"
      ],
      "answer": 1,
      "explanation": "Type alias memberi nama untuk tipe apa pun — primitif, union, tuple, maupun objek. Interface dibatasi untuk bentuk objek (dan fungsi). Kelebihan interface adalah declaration merging dan extends yang natural; kelebihan alias adalah fleksibilitasnya untuk union dan tipe non-objek."
    }
  },
  {
    "id": 27,
    "lesson": 4,
    "title": "4. Type Guards dan Type Narrowing",
    "rawTitle": "Type Guards dan Type Narrowing",
    "slug": "M09-L07",
    "moduleId": 4,
    "module": "Modul 4: Union, Intersection & Type Narrowing",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M09-L07.md",
    "code": "function printValue(value: string | number) {\nif (typeof value === \"string\") {\n// TypeScript mempersempit (narrowing) tipe value menjadi string di sini\nconsole.log(value.toUpperCase());  // OK\n} else {\n// Di sini value adalah number\nconsole.log(value.toFixed(2));  // OK\n}\n}\n",
    "quiz": {
      "question": "Agar fungsi function adalahIkan(pet: Ikan | Burung) dapat dipakai TypeScript untuk mempersempit tipe di dalam if, apa yang harus ditulis pada tipe kembaliannya?",
      "options": [
        "Fungsi harus ditulis sebagai arrow function",
        "Parameter pet harus bertipe Ikan sejak awal",
        "Fungsi harus melempar error bila bukan Ikan",
        "Return type fungsi harus ditulis sebagai type predicate: pet is Ikan"
      ],
      "answer": 3,
      "explanation": "(pet): pet is Ikan adalah type predicate: fungsi boolean biasa yang meyakinkan compiler bahwa bila hasilnya true, nilai tersebut bertipe Ikan. Tanpa predicate itu, narrowing tidak terjadi dan akses .berenang() akan ditolak compiler."
    }
  },
  {
    "id": 28,
    "lesson": 5,
    "title": "5. Discriminated Unions & Advanced Narrowing",
    "rawTitle": "Discriminated Unions & Advanced Narrowing",
    "slug": "M10-L02",
    "moduleId": 4,
    "module": "Modul 4: Union, Intersection & Type Narrowing",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M10-L02.md",
    "code": "type Shape = 'circle' | 'square' | 'triangle';\n\nfunction describe(shape: Shape) {\nswitch (shape) {\ncase 'circle':\n// shape = 'circle' di sini\nreturn \"Lingkaran\";\ncase 'square':\n// shape = 'square'\nreturn \"Persegi\";\ncase 'triangle':\n// shape = 'triangle'\nreturn \"Segitiga\";\n}\n}\n",
    "quiz": {
      "question": "Pada discriminated union type Bentuk = { kind: \"lingkaran\"; r: number } | { kind: \"persegi\"; sisi: number }, sebuah switch (bentuk.kind) diakhiri default yang men-assign bentuk ke variabel bertipe never. Apa gunanya pola ini?",
      "options": [
        "Nilai di blok default bertipe any",
        "Nilai di blok default bertipe never bila semua varian sudah ditangani, sehingga varian baru yang terlewat akan memicu error kompilasi",
        "Blok default tidak dapat dijangkau sehingga selalu diabaikan compiler",
        "Discriminated union mengharuskan properti pembeda bertipe number"
      ],
      "answer": 1,
      "explanation": "Pola exhaustive check: setelah semua varian discriminated union ditangani, blok default menerima nilai yang tipenya menyempit menjadi never. Bila kelak ada varian baru yang belum ditangani, assignment ke never langsung menjadi error kompilasi — pola ini menjaga switch tetap lengkap dan aman."
    }
  },
  {
    "id": 29,
    "lesson": 6,
    "title": "6. Optional dan Readonly Properties",
    "rawTitle": "Optional dan Readonly Properties",
    "slug": "M06-L07",
    "moduleId": 4,
    "module": "Modul 4: Union, Intersection & Type Narrowing",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M06-L07.md",
    "code": "interface User {\nid: number;\nname: string;\nemail?: string;  // opsional\n}\n\n// OK - email tidak harus ada\nconst user1: User = { id: 1, name: \"Alice\" };\n\n// OK - email juga bisa ada\nconst user2: User = { id: 2, name: \"Bob\", email: \"bob@example.com\" };\n",
    "quiz": {
      "question": "Apa efek modifier readonly pada properti class/interface di TypeScript?",
      "options": [
        "Properti tidak bisa dibaca dari luar class",
        "Nilai properti dibekukan saat runtime seperti Object.freeze",
        "Assignment ulang di luar constructor menjadi error kompilasi, tetapi penegakan ini hanya ada di level tipe (tidak ada di JavaScript hasil emit)",
        "Properti menjadi private dan hilang dari hasil kompilasi"
      ],
      "answer": 2,
      "explanation": "readonly adalah penanda compile-time: assignment ke properti readonly di luar constructor akan dilaporkan sebagai error oleh tsc, misalnya 'Cannot assign to 'id' because it is a read-only property'. Namun setelah kompilasi, JavaScript hasil emit tidak lagi menegakkannya (beda dengan Object.freeze yang bekerja di runtime)."
    }
  },
  {
    "id": 30,
    "lesson": 7,
    "title": "7. Index Signatures pada Object",
    "rawTitle": "Index Signatures pada Object",
    "slug": "M05-L02",
    "moduleId": 4,
    "module": "Modul 4: Union, Intersection & Type Narrowing",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M05-L02.md",
    "code": "// Dictionary dengan string keys dan number values\ninterface Dictionary {\n[key: string]: number;\n}\n\nconst dict: Dictionary = {\none: 1,\ntwo: 2,\n\"three\": 3\n};\n",
    "quiz": {
      "question": "Apa arti deklarasi type Kamus = { [kunci: string]: number }?",
      "options": [
        "Semua properti objek itu berkunci string dan bernilai number; properti bernama pun harus tunduk pada pola yang sama",
        "Hanya properti pertama yang diperiksa, sisanya bebas",
        "Kunci objek harus berupa number dan nilainya string",
        "Index signature membuat objek menjadi array yang dapat diindeks dengan angka saja"
      ],
      "answer": 0,
      "explanation": "Index signature menyatakan semua properti objek mengikuti pola kunci-nilai tertentu: kunci string dengan nilai number. Konsekuensinya, properti bernama yang dideklarasikan secara eksplisit juga harus sesuai — properti string di dalam objek itu akan melanggar index signature-nya."
    }
  },
  {
    "id": 31,
    "lesson": 1,
    "title": "1. Interface Dasar",
    "rawTitle": "Interface Dasar",
    "slug": "M05-L06",
    "moduleId": 5,
    "module": "Modul 5: Interface & Objek Terstruktur",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M05-L06.md",
    "code": "// Interface untuk User\ninterface User {\nid: number;\nname: string;\nemail: string;\nisActive: boolean;\n}\n\n// Object yang sesuai dengan interface User\nconst user: User = {\nid: 1,\nname: \"Alice\",\nemail: \"alice@example.com\",\nisActive: true\n};  // OK\n\n// Object tanpa properti 'email' akan error\n// const badUser: User = { id: 2, name: \"Bob\", isActive: false }; // Error\n",
    "quiz": {
      "question": "Sebuah objek bisa diberikan ke parameter bertipe `interface Point { x: number; y: number }` tanpa class pembuatnya menuliskan `implements Point`. Mengapa hal itu bisa terjadi di TypeScript?",
      "options": [
        "Karena TypeScript memakai nominal typing seperti Java, sehingga nama tipe tidak penting",
        "Karena TypeScript memakai structural typing: kecocokan ditentukan oleh bentuk/properti yang dimiliki objek, bukan oleh nama tipe atau deklarasi eksplisit",
        "Karena semua interface otomatis berubah menjadi `any` saat kompilasi",
        "Karena kata kunci `implements` hanya wajib untuk interface yang memiliki method"
      ],
      "answer": 1,
      "explanation": "TypeScript menggunakan structural typing (duck typing): objek dianggap cocok dengan sebuah interface jika ia memiliki semua properti dan method yang disyaratkan, tanpa perlu deklarasi `implements`. Kata kunci `implements` pada class bersifat opsional dan hanya berfungsi sebagai pemeriksaan tambahan oleh compiler, bukan syarat kecocokan tipe."
    }
  },
  {
    "id": 32,
    "lesson": 2,
    "title": "2. Interface vs Type Alias",
    "rawTitle": "Interface vs Type Alias",
    "slug": "M05-L07",
    "moduleId": 5,
    "module": "Modul 5: Interface & Objek Terstruktur",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M05-L07.md",
    "code": "// Interface can be merged\ninterface User {\nid: number;\n}\n\ninterface User {\nname: string;\nemail: string;\n}\n\n// Merged result: { id: number; name: string; email: string; }\nconst user: User = { id: 1, name: \"Alice\", email: \"alice@example.com\" };\n",
    "quiz": {
      "question": "Manakah pernyataan yang BENAR tentang mapped type seperti `type BooleanFlags<T> = { [K in keyof T]: boolean }`?",
      "options": [
        "Mapped type dapat dideklarasikan di dalam interface dengan sintaks yang sama persis",
        "Mapped type adalah fitur runtime JavaScript untuk mengubah objek",
        "Interface dan type alias sama-sama dapat mendeklarasikan mapped type",
        "Mapped type hanya dapat dibuat dengan type alias; interface tidak mendukung sintaks `[K in keyof T]`"
      ],
      "answer": 3,
      "explanation": "Mapped type adalah konstruksi level-tipe yang hanya bisa ditulis sebagai type alias. Interface hanya mendeklarasikan anggota secara eksplisit satu per satu dan tidak mendukung iterasi kunci dengan sintaks `[K in keyof T]`. Inilah salah satu perbedaan kemampuan nyata antara interface dan type alias, selain union type yang juga hanya bisa dibuat dengan type alias."
    }
  },
  {
    "id": 33,
    "lesson": 3,
    "title": "3. Extending Interfaces dan Types",
    "rawTitle": "Extending Interfaces dan Types",
    "slug": "M03-L08",
    "moduleId": 5,
    "module": "Modul 5: Interface & Objek Terstruktur",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M03-L08.md",
    "code": "interface Animal {\nname: string;\nage: number;\n}\n\ninterface Mammal extends Animal {\nhasFur: boolean;\ngiveBirth(): void;\n}\n\n// Mammal memiliki semua properti dari Animal + properti tambahan\nconst dog: Mammal = {\nname: \"Rex\",\nage: 3,\nhasFur: true,\ngiveBirth: () => console.log(\"puppy\")\n};\n",
    "quiz": {
      "question": "Diberikan `interface Base { id: number }`. Apa yang terjadi pada kode `interface Derived extends Base { id: string }`?",
      "options": [
        "Error: tipe properti pada interface turunan harus kompatibel (assignable) dengan tipe properti pada base interface",
        "Tidak error; interface turunan bebas menimpa tipe properti dengan tipe apa pun",
        "Tidak error; `string` dianggap supertype dari `number`",
        "Tidak error selama interface turunan menambahkan minimal satu properti baru"
      ],
      "answer": 0,
      "explanation": "Saat meng-extends interface, properti yang dideklarasikan ulang harus bertipe kompatibel dengan properti di base interface — dalam praktiknya harus merupakan subtype dari tipe aslinya (misalnya `number` menjadi literal `42` diperbolehkan). Mengubah `id: number` menjadi `id: string` akan memicu error karena `string` tidak assignable ke `number`."
    }
  },
  {
    "id": 34,
    "lesson": 4,
    "title": "4. Declaration Merging pada Interface",
    "rawTitle": "Declaration Merging pada Interface",
    "slug": "M02-L07",
    "moduleId": 5,
    "module": "Modul 5: Interface & Objek Terstruktur",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M02-L07.md",
    "code": "// Dua deklarasi interface dengan nama sama = satu interface gabungan\ninterface AppConfig {\n  host: string;\n  port: number;\n}\n\ninterface AppConfig {\n  debug: boolean; // ditambahkan lewat declaration merging\n}\n\nconst config: AppConfig = {\n  host: \"localhost\",\n  port: 3000,\n  debug: true, // wajib ada: hasil merging menuntut semua properti\n};\n",
    "quiz": {
      "question": "Satu file mendeklarasikan `interface User { id: number }` dan file lain dalam scope yang sama mendeklarasikan lagi `interface User { role: string }`. Apa hasilnya?",
      "options": [
        "Error duplicate identifier, sama seperti jika dilakukan pada type alias",
        "Deklarasi kedua menimpa deklarasi pertama sehingga hanya `role` yang tersisa",
        "Kedua deklarasi digabung (declaration merging) sehingga `User` memiliki properti `id` dan `role`",
        "Hanya deklarasi pertama yang dipakai dan sisanya diabaikan compiler"
      ],
      "answer": 2,
      "explanation": "Interface mendukung declaration merging: beberapa deklarasi interface bernama sama dalam scope yang sama digabungkan menjadi satu interface berisi seluruh anggota dari semua deklarasi. Fitur inilah yang memungkinkan module augmentation, misalnya menambahkan properti `user` ke interface `Request` milik Express. Type alias tidak mendukung hal ini — mendefinisikan ulang type alias bernama sama akan menghasilkan error duplicate identifier."
    }
  },
  {
    "id": 35,
    "lesson": 5,
    "title": "5. Readonly dan Static Properties",
    "rawTitle": "Readonly dan Static Properties",
    "slug": "M08-L03",
    "moduleId": 5,
    "module": "Modul 5: Interface & Objek Terstruktur",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M08-L03.md",
    "code": "class User {\nreadonly id: number;\nname: string;\n\nconstructor(id: number, name: string) {\nthis.id = id;   // OK - first assignment\nthis.name = name;\n}\n}\n\nconst user = new User(1, \"Alice\");\nconsole.log(user.id);   // 1\n// user.id = 2;      // Error - readonly, cannot reassign\nuser.name = \"Bob\";   // OK - not readonly\n",
    "quiz": {
      "question": "Diberikan `class HttpStatus { static readonly OK = 200; }`. Manakah pernyataan yang benar tentang `OK`?",
      "options": [
        "Nilainya dapat dibaca lewat instance, misalnya `new HttpStatus().OK`",
        "Ia hanya dapat diakses lewat nama class (`HttpStatus.OK`) dan tidak dapat diubah setelah inisialisasi",
        "`HttpStatus.OK = 201` tetap valid karena member static bersifat global dan mutable",
        "Properti static otomatis disalin menjadi properti milik setiap instance"
      ],
      "answer": 1,
      "explanation": "Member `static` adalah milik class itu sendiri, bukan milik instance, sehingga hanya bisa diakses melalui nama class dan mengaksesnya lewat instance akan error. Kombinasi dengan `readonly` membuatnya menjadi konstanta class: dapat dibaca dari mana saja lewat `HttpStatus.OK`, tetapi assignment ulang seperti `HttpStatus.OK = 201` dilarang."
    }
  },
  {
    "id": 36,
    "lesson": 6,
    "title": "6. Indexed Access Types",
    "rawTitle": "Indexed Access Types",
    "slug": "M05-L03",
    "moduleId": 5,
    "module": "Modul 5: Interface & Objek Terstruktur",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M05-L03.md",
    "code": "interface Person {\nname: string;\nage: number;\nisActive: boolean;\n}\n\n// Ambil tipe dari properti 'name'\ntype NameType = Person['name'];  // string\n\n// Ambil tipe dari properti 'age'\ntype AgeType = Person['age'];   // number\n\n// Bisa juga dengan variabel string (jika known at compile time)\ntype Prop = Person['isActive'];  // boolean\n",
    "quiz": {
      "question": "Diberikan `interface Person { name: string; age: number; isActive: boolean }`. Tipe apa yang dihasilkan oleh indexed access type `Person[keyof Person]`?",
      "options": [
        "\"name\" | \"age\" | \"isActive\"",
        "Person",
        "string | number | boolean",
        "never"
      ],
      "answer": 2,
      "explanation": "`keyof Person` menghasilkan union nama kunci: `\"name\" | \"age\" | \"isActive\"`. Menggunakannya sebagai indeks pada indexed access type `Person[keyof Person]` memetakan setiap kunci ke tipe nilainya masing-masing, sehingga hasilnya adalah union tipe semua properti: `string | number | boolean`. Pilihan pertama adalah hasil `keyof` saja, tanpa indexed access."
    }
  },
  {
    "id": 37,
    "lesson": 7,
    "title": "7. Record, Tuple & Readonly Tuple",
    "rawTitle": "Record, Tuple & Readonly Tuple",
    "slug": "M08-L05",
    "moduleId": 5,
    "module": "Modul 5: Interface & Objek Terstruktur",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M08-L05.md",
    "code": "type Hari = \"senin\" | \"selasa\" | \"rabu\" | \"kamis\" | \"jumat\";\n\n// Record dengan union keys: SEMUA kunci wajib ada\nconst jadwalPiket: Record<Hari, string> = {\n  senin: \"Budi\",\n  selasa: \"Sari\",\n  rabu: \"Andi\",\n  kamis: \"Rina\",\n  jumat: \"Joko\",\n};\n",
    "quiz": {
      "question": "Apa yang terjadi pada kode berikut?\n\nconst roles: Record<\"admin\" | \"user\" | \"guest\", boolean> = { admin: true, user: false };",
      "options": [
        "Valid; kunci yang hilang otomatis dianggap bernilai `undefined`",
        "Valid; Record memperlakukan semua kunci sebagai opsional seperti Partial",
        "Error hanya jika opsi strict pada tsconfig dimatikan",
        "Error: properti 'guest' tidak ada — Record dengan union kunci literal mewajibkan semua kunci terisi"
      ],
      "answer": 3,
      "explanation": "`Record<K, T>` membangun tipe objek yang wajib memiliki setiap kunci dalam union `K`. Karena kunci `\"guest\"` tidak disediakan, TypeScript melaporkan error missing property. Berbeda dengan `Record<string, boolean>` yang kuncinya bebas, union kunci literal pada Record berfungsi seperti daftar kunci yang lengkap dan wajib — cocok untuk lookup table dan feature flags yang harus terisi semua."
    }
  },
  {
    "id": 38,
    "lesson": 1,
    "title": "1. Class Dasar & Instansiasi",
    "rawTitle": "Class Dasar & Instansiasi",
    "slug": "M02-L02",
    "moduleId": 6,
    "module": "Modul 6: Object-Oriented Programming (OOP)",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M02-L02.md",
    "code": "class Person {\n// Properties dengan type annotations\npublic name: string;\npublic age: number;\nprivate id: number;\n\n// Constructor untuk inisialisasi\nconstructor(name: string, age: number, id: number) {\nthis.name = name;\nthis.age = age;\nthis.id = id;\n}\n\n// Method\npublic greet(): void {\nconsole.log(`Hello, I'm ${this.name}`);\n}\n}\n\n// Membuat instance\nconst person = new Person(\"Alice\", 30, 1001);\nperson.greet(); // Output: Hello, I'm Alice\nconsole.log(person.name); // OK - public\n// console.log(person.id); // Error - private\n",
    "quiz": {
      "question": "Dalam TypeScript, nama sebuah class seperti `Person` dapat digunakan dalam dua peran sekaligus. Apa kedua peran tersebut?",
      "options": [
        "Sebagai interface dan sebagai enum",
        "Sebagai namespace dan sebagai module",
        "Sebagai nilai (fungsi konstruktor untuk membuat instance dengan `new`) dan sebagai tipe (tipe dari instance-nya)",
        "Sebagai tipe primitif dan sebagai tipe objek"
      ],
      "answer": 2,
      "explanation": "Setiap deklarasi class di TypeScript menghasilkan dua hal sekaligus: sebuah nilai berupa fungsi konstruktor yang dipakai dengan `new`, dan sebuah tipe yang merepresentasikan bentuk instance-nya. Itulah sebabnya kita bisa menulis `const p: Person = new Person(...)` — `Person` di sebelah kiri adalah tipe instance, sedangkan `Person` di sebelah kanan adalah nilai konstruktor."
    }
  },
  {
    "id": 39,
    "lesson": 2,
    "title": "2. Access Modifiers: public, private, protected",
    "rawTitle": "Access Modifiers: public, private, protected",
    "slug": "M01-L02",
    "moduleId": 6,
    "module": "Modul 6: Object-Oriented Programming (OOP)",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M01-L02.md",
    "code": "class User {\n// Implicitly public\nname: string;\npublic age: number;\n\nconstructor(name: string, age: number) {\nthis.name = name;\nthis.age = age;\n}\n\ngreet(): void {\nconsole.log(`Hello, I'm \\${this.name}`);\n}\n}\n\nconst user = new User(\"Alice\", 30);\nconsole.log(user.name); // OK - public\nconsole.log(user.age);  // OK - public\nuser.greet();          // OK - public\n",
    "quiz": {
      "question": "Apa yang terjadi pada member bertanda `private` di TypeScript setelah kode dikompilasi ke JavaScript?",
      "options": [
        "Ia hanya ditegakkan saat pemeriksaan tipe; pada JavaScript hasil kompilasi member tersebut menjadi properti biasa (berbeda dengan `#field` JavaScript yang privat di runtime)",
        "Ia otomatis diubah menjadi `#field` JavaScript agar tetap privat",
        "Ia dihapus seluruhnya dari hasil kompilasi",
        "Ia tetap tidak dapat diakses karena JavaScript mendukung kata kunci `private`"
      ],
      "answer": 0,
      "explanation": "Modifier `public`, `private`, dan `protected` di TypeScript hanya ada pada tahap pemeriksaan tipe dan terhapus (ter-erase) saat kompilasi, sehingga member `private` menjadi properti biasa pada JavaScript hasil kompilasi dan secara teknis masih bisa dijangkau, misalnya lewat notasi bracket. Ini berbeda dengan field `#nama` milik JavaScript murni yang benar-benar privat dan ditegakkan pada saat runtime."
    }
  },
  {
    "id": 40,
    "lesson": 3,
    "title": "3. Constructor Parameter Properties",
    "rawTitle": "Constructor Parameter Properties",
    "slug": "M02-L05",
    "moduleId": 6,
    "module": "Modul 6: Object-Oriented Programming (OOP)",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M02-L05.md",
    "code": "class Person {\npublic name: string;\npublic age: number;\n\nconstructor(name: string, age: number) {\nthis.name = name;  // Manual assignment\nthis.age = age;    // Manual assignment\n}\n}\n",
    "quiz": {
      "question": "Pada kode `class User { constructor(public name: string, age: number) {} }`, apa status parameter `age`?",
      "options": [
        "Menjadi properti `public` bernama `age`",
        "Menjadi properti `private` bernama `age`",
        "Menyebabkan error karena semua parameter konstruktor wajib diberi modifier",
        "Hanya parameter konstruktor biasa — tidak menjadi properti class karena tidak diberi modifier atau `readonly`"
      ],
      "answer": 3,
      "explanation": "Parameter properties hanya terbentuk jika parameter konstruktor diberi modifier (`public`, `private`, `protected`) atau `readonly`. Parameter tanpa modifier hanyalah parameter biasa yang nilainya tersedia di dalam badan konstruktor, tetapi tidak otomatis menjadi properti instance — sehingga `user.age` pada contoh ini tidak ada sebagai properti."
    }
  },
  {
    "id": 41,
    "lesson": 4,
    "title": "4. Inheritance dengan extends dan super",
    "rawTitle": "Inheritance dengan extends dan super",
    "slug": "M05-L04",
    "moduleId": 6,
    "module": "Modul 6: Object-Oriented Programming (OOP)",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M05-L04.md",
    "code": "class Animal {\nconstructor(protected name: string) {}\nmove(distance: number = 0): void {\nconsole.log(`\\${this.name} moved \\${distance}m`);\n}\n}\n\nclass Dog extends Animal {\nbark(): void {\nconsole.log(\"Woof! Woof!\");\n}\n}\n\nconst dog = new Dog(\"Buddy\");\ndog.move(10); // Inherited from Animal\ndog.bark(); // Dog's own method\n",
    "quiz": {
      "question": "Di dalam constructor sebuah subclass, apa yang terjadi jika kita mengakses `this` sebelum memanggil `super()`?",
      "options": [
        "Tidak masalah; `super()` boleh dipanggil kapan saja di dalam constructor",
        "Error kompilasi: `super()` harus dipanggil sebelum mengakses `this` pada derived class",
        "Nilai `this` otomatis diisi oleh constructor parent tanpa perlu `super()`",
        "Hanya error jika class parent tidak memiliki constructor"
      ],
      "answer": 1,
      "explanation": "Pada derived class yang memiliki constructor, `super()` wajib dipanggil sebelum `this` diakses dalam bentuk apa pun, karena instance bagian parent harus diinisialisasi lebih dulu. TypeScript menegakkan aturan ini saat kompilasi dengan error bahwa `super` harus dipanggil sebelum mengakses `this`. Aturan ini berasal dari semantik class JavaScript itu sendiri."
    }
  },
  {
    "id": 42,
    "lesson": 5,
    "title": "5. Abstract Classes dan Methods",
    "rawTitle": "Abstract Classes dan Methods",
    "slug": "M01-L01",
    "moduleId": 6,
    "module": "Modul 6: Object-Oriented Programming (OOP)",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M01-L01.md",
    "code": "abstract class Animal {\nabstract makeSound(): void; // Abstract method - no body\n\nconstructor(protected name: string) {}\n\n// Concrete method - with implementation\nmove(): void {\nconsole.log(`\\${this.name} is moving`);\n}\n}\n\n// Error: Cannot create an instance of an abstract class.\n// const animal = new Animal(\"Generic\");\n\nclass Dog extends Animal {\nconstructor(name: string) {\nsuper(name);\n}\n\n// Must implement abstract method\nmakeSound(): void {\nconsole.log(\"Woof!\");\n}\n}\n\nconst dog = new Dog(\"Buddy\");\ndog.move();      // Inherited concrete method\ndog.makeSound(); // Implemented abstract method\n",
    "quiz": {
      "question": "Sebuah class konkret (bukan abstract) meng-extends abstract class, tetapi tidak mengimplementasikan satu abstract method dari parent-nya. Apa yang terjadi?",
      "options": [
        "Tidak error; method yang hilang akan diisi implementasi kosong secara otomatis",
        "Error hanya muncul saat runtime ketika method tersebut dipanggil",
        "Error kompilasi — class tersebut harus mengimplementasikan semua abstract method, atau ikut dideklarasikan sebagai `abstract`",
        "TypeScript mengubah class tersebut menjadi interface secara otomatis"
      ],
      "answer": 2,
      "explanation": "Class konkret yang mewarisi abstract class wajib mengimplementasikan seluruh abstract method dan abstract property dari parent-nya. Jika ada yang belum diimplementasikan, TypeScript memberikan error kompilasi. Satu-satunya jalan keluar adalah ikut mendeklarasikan subclass tersebut sebagai `abstract`, yang berarti ia juga tidak bisa diinstansiasi langsung."
    }
  },
  {
    "id": 43,
    "lesson": 1,
    "title": "1. Generic Functions Dasar",
    "rawTitle": "Generic Functions Dasar",
    "slug": "M04-L05",
    "moduleId": 7,
    "module": "Modul 7: Generics Mendalam",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M04-L05.md",
    "code": "// Without generics - using any (unsafe)\nfunction identity(arg: any): any {\nreturn arg;\n}\n\nconst result1 = identity(\"hello\"); // any - no type checking\nconst result2 = identity(100);     // any - no type checking\n\n// Or multiple overloads (tedious)\nfunction identityString(arg: string): string;\nfunction identityNumber(arg: number): number;\n// ... more overloads for each type\n",
    "quiz": {
      "question": "Fungsi `function identity<T>(arg: T): T` dipanggil dengan `identity(\"halo\")`. Apa tipe nilai kembaliannya, dan apa keunggulan pendekatan generik ini dibanding memakai `any`?",
      "options": [
        "string — tipe argumen dan nilai kembali tetap terhubung, sehingga pemeriksaan tipe tetap bekerja penuh",
        "any — hasilnya sama saja dengan memakai `any`, hanya sintaksnya berbeda",
        "unknown — pemanggil wajib melakukan type assertion sebelum memakai hasilnya",
        "T — type parameter tidak pernah ter-inferensikan otomatis dari argumen"
      ],
      "answer": 0,
      "explanation": "Dengan type parameter, TypeScript menginferensikan `T` sebagai `string` dari argumen `\"halo\"`, sehingga nilai kembaliannya diketahui bertipe `string` dan operasi yang tidak valid untuk string akan tertangkap saat kompilasi. Jika memakai `any`, hubungan antara tipe argumen dan tipe hasil hilang: hasilnya kembali menjadi `any` dan semua pemeriksaan tipe pada nilai tersebut dinonaktifkan."
    }
  },
  {
    "id": 44,
    "lesson": 2,
    "title": "2. Generic Constraints (extends)",
    "rawTitle": "Generic Constraints (extends)",
    "slug": "M04-L04",
    "moduleId": 7,
    "module": "Modul 7: Generics Mendalam",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M04-L04.md",
    "code": "// Error: Property 'length' does not exist on type 'T'\n// because T could be anything (number, boolean, etc.)\nfunction logLength<T>(arg: T) {\n// console.log(arg.length); // Compile error!\n}\n",
    "quiz": {
      "question": "Diberikan `function logLength<T extends { length: number }>(arg: T): void`. Apa hasil pemanggilan `logLength(123)`?",
      "options": [
        "Berhasil, karena semua nilai di JavaScript memiliki properti `length`",
        "Berhasil, karena constraint hanya berfungsi sebagai saran dokumentasi",
        "Error kompilasi: `number` tidak memiliki properti `length` sehingga tidak memenuhi constraint",
        "Error hanya muncul saat runtime ketika fungsi dijalankan"
      ],
      "answer": 2,
      "explanation": "Constraint `T extends { length: number }` membatasi type parameter hanya pada tipe yang memiliki properti `length` bertipe number, seperti string dan array. Tipe `number` tidak memiliki properti `length`, sehingga pemanggilan `logLength(123)` ditolak saat kompilasi. Justru inilah tujuan constraint: menjamin operasi di dalam fungsi (mengakses `.length`) aman untuk setiap tipe yang diterima."
    }
  },
  {
    "id": 45,
    "lesson": 3,
    "title": "3. Generic Interfaces dan Classes",
    "rawTitle": "Generic Interfaces dan Classes",
    "slug": "M04-L06",
    "moduleId": 7,
    "module": "Modul 7: Generics Mendalam",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M04-L06.md",
    "code": "// Generic interface untuk key-value stores\ninterface KeyValuePair<K, V> {\nkey: K;\nvalue: V;\n}\n\nconst stringNumberPair: KeyValuePair<string, number> = {\nkey: \"age\",\nvalue: 30\n};\n\nconst numberStringPair: KeyValuePair<number, string> = {\nkey: 1,\nvalue: \"one\"\n};\n",
    "quiz": {
      "question": "Mengapa method `static create<V>(...)` pada class generik `Pair<T, U>` harus mendeklarasikan type parameternya sendiri (`<V>`) dan tidak bisa memakai `T` milik class?",
      "options": [
        "Karena method static tidak boleh bersifat generik sama sekali",
        "Karena member static milik class itu sendiri, bukan instance, sehingga tidak dapat menggunakan type parameter level-instance seperti `T`",
        "Karena nama `T` sudah dipakai JavaScript untuk keperluan lain",
        "Karena method static hanya boleh mengembalikan `void`"
      ],
      "answer": 1,
      "explanation": "Type parameter class terikat pada instance: nilainya ditentukan saat instance dibuat. Member `static` bukan milik instance melainkan milik class itu sendiri, sehingga tidak dapat mereferensikan `T` atau `U` milik class. Karena itu method static generik harus mendeklarasikan type parameternya sendiri, seperti `<V>` pada `static create<V>`."
    }
  },
  {
    "id": 46,
    "lesson": 4,
    "title": "4. Default Type Parameters",
    "rawTitle": "Default Type Parameters",
    "slug": "M02-L08",
    "moduleId": 7,
    "module": "Modul 7: Generics Mendalam",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M02-L08.md",
    "code": "// Default T = string\nfunction create<T = string>(value: T): T {\nreturn value;\n}\n\n// T inferred as string (default)\nconst a = create(\"hello\"); // string\n\n// T inferred as number (from argument)\nconst b = create(42);     // number\n\n// Explicit override\nconst c = create<boolean>(true); // boolean\n",
    "quiz": {
      "question": "Apa yang terjadi pada deklarasi generik berikut?\n\nfunction f<T = string, U>(a: T, b: U): void {}",
      "options": [
        "Valid; `U` akan ikut memakai default `string`",
        "Valid; urutan type parameter tidak berpengaruh sama sekali",
        "`U` otomatis menjadi `any` tanpa error",
        "Error: type parameter yang wajib (tanpa default) tidak boleh mengikuti type parameter yang memiliki default"
      ],
      "answer": 3,
      "explanation": "Dalam daftar type parameter, sekali sebuah parameter diberi nilai default, parameter sesudahnya yang wajib menjadi tidak masuk akal: pemanggil tidak punya cara melewati parameter ber-default untuk mengisi yang wajib. TypeScript karena itu melarang pola ini — type parameter wajib (tanpa default) tidak boleh mengikuti type parameter yang memiliki default. Urutan yang benar adalah parameter wajib dulu, baru yang ber-default."
    }
  },
  {
    "id": 47,
    "lesson": 5,
    "title": "5. Generic Utility Types",
    "rawTitle": "Generic Utility Types",
    "slug": "M04-L07",
    "moduleId": 7,
    "module": "Modul 7: Generics Mendalam",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M04-L07.md",
    "code": "interface User {\nid: number;\nname: string;\nemail: string;\nage: number;\n}\n\n// All properties become optional\ntype PartialUser = Partial<User>;\n// Equivalent to:\n// { id?: number; name?: string; email?: string; age?: number; }\n\nfunction updateUser(id: number, updates: PartialUser): User {\n// ... update logic\nreturn { id, ...updates } as User;\n}\n\nupdateUser(1, { name: \"Alice\" }); // OK - only name provided\nupdateUser(2, {});                // OK - empty update\n",
    "quiz": {
      "question": "Interface `User` tidak memiliki properti `alamat`. Manakah pernyataan yang benar tentang `Pick<User, \"alamat\">` dan `Omit<User, \"alamat\">`?",
      "options": [
        "Keduanya error karena kunci tersebut tidak ada pada `User`",
        "`Pick` error karena kuncinya harus ada pada `User`, sedangkan `Omit` tidak error karena kuncinya tidak wajib ada",
        "Keduanya valid dan menghasilkan tipe yang sama persis",
        "`Omit` error, sedangkan `Pick` valid"
      ],
      "answer": 1,
      "explanation": "Kedua utility type ini memperlakukan kunci secara berbeda: parameter `K` pada `Pick<T, K>` dibatasi oleh `K extends keyof T`, sehingga kunci yang tidak ada pada `T` memicu error. Sebaliknya, parameter `K` pada `Omit<T, K>` dibatasi oleh `keyof any`, sehingga menyebutkan kunci yang tidak ada tidak error — kunci tersebut hanya tidak berpengaruh apa-apa pada hasil."
    }
  },
  {
    "id": 48,
    "lesson": 1,
    "title": "1. Conditional Types (T extends U ? X : Y)",
    "rawTitle": "Conditional Types (T extends U ? X : Y)",
    "slug": "M02-L04",
    "moduleId": 8,
    "module": "Modul 8: Advanced Types & Type Manipulation",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M02-L04.md",
    "code": "// Conditional type sederhana\ntype IsString<T> = T extends string ? true : false;\n\ntype A = IsString<string>;   // true\ntype B = IsString<number>;   // false\ntype C = IsString<boolean>; // false\n",
    "quiz": {
      "question": "Diberikan `type IsString<T> = T extends string ? true : false;`. Apa hasil dari `IsString<string | number>`?",
      "options": [
        "false",
        "true",
        "boolean",
        "never"
      ],
      "answer": 2,
      "explanation": "Conditional type bersifat distributif terhadap union: T dicek satu per satu, string menghasilkan true dan number menghasilkan false, sehingga hasilnya union true | false yang disederhanakan menjadi boolean."
    }
  },
  {
    "id": 49,
    "lesson": 2,
    "title": "2. Mapped Types ([K in keyof T])",
    "rawTitle": "Mapped Types ([K in keyof T])",
    "slug": "M06-L01",
    "moduleId": 8,
    "module": "Modul 8: Advanced Types & Type Manipulation",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M06-L01.md",
    "code": "interface Person {\nname: string;\nage: number;\n}\n\n// Mapped type: semua properti menjadi optional\ntype PartialPerson = {\n[P in keyof Person]?: Person[P];\n};\n// Result: { name?: string; age?: number; }\n",
    "quiz": {
      "question": "Pada mapped type `{ -readonly [K in keyof T]-?: T[K] }`, apa fungsi tanda `-` sebelum `?` (ditulis `-?`)?",
      "options": [
        "Menghapus modifier optional sehingga properti menjadi wajib",
        "Menonaktifkan pengecekan tipe pada properti tersebut",
        "Membuat properti hanya bisa ditulis satu kali",
        "Menandai properti sebagai tidak boleh diisi undefined"
      ],
      "answer": 0,
      "explanation": "Dalam mapped types, awalan `-` berarti menghapus modifier. `-readonly` menghapus sifat readonly, dan `-?` menghapus sifat optional sehingga semua properti menjadi required — inilah cara kerja utility type Required<T> secara internal."
    }
  },
  {
    "id": 50,
    "lesson": 3,
    "title": "3. Template Literal Types",
    "rawTitle": "Template Literal Types",
    "slug": "M09-L02",
    "moduleId": 8,
    "module": "Modul 8: Advanced Types & Type Manipulation",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M09-L02.md",
    "code": "// Gabungkan dua string literal types\ntype Greeting = \"Hello\";\ntype Welcome = Greeting | \"Welcome\";\n\ntype HelloWorld = \"Hello\" \" \" \"World\";\n// Result: \"Hello World\"\n\ntype UpperHello = typeof \"Hello\".toUpperCase();\n// Result: \"HELLO\"\n",
    "quiz": {
      "question": "Diberikan `type Warna = 'red' | 'blue'; type Kelas = \\`color-${Warna}\\`;`. Apa isi tipe `Kelas`?",
      "options": [
        "string",
        "`color-${string}`",
        "\"color-redblue\"",
        "\"color-red\" | \"color-blue\""
      ],
      "answer": 3,
      "explanation": "Template literal types mendistribusikan union pada setiap posisi interpolasi, sehingga 'red' dan 'blue' masing-masing menghasilkan satu literal: \"color-red\" | \"color-blue\"."
    }
  },
  {
    "id": 51,
    "lesson": 4,
    "title": "4. Utility Types: Partial & Required",
    "rawTitle": "Utility Types: Partial & Required",
    "slug": "M07-L02",
    "moduleId": 8,
    "module": "Modul 8: Advanced Types & Type Manipulation",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M07-L02.md",
    "code": "interface Produk {\n  id: number;\n  nama: string;\n  harga: number;\n  stok: number;\n}\n\n// Semua properti menjadi opsional — cocok untuk payload update sebagian:\ntype ProdukPatch = Partial<Produk>;\n\nfunction perbaruiProduk(id: number, patch: ProdukPatch): void {\n  console.log(`Produk ${id} diperbarui:`, patch);\n}\n\nperbaruiProduk(1, { harga: 99000 }); // OK: field lain boleh dikosongkan\n",
    "quiz": {
      "question": "`Partial<User>` membuat semua properti User menjadi optional. Jika User punya properti bersarang `address: Address`, apakah `address.city` otomatis boleh dikosongkan juga?",
      "options": [
        "Ya, selama address diisi sebagian",
        "Tidak, Partial hanya bekerja di level pertama (shallow)",
        "Tidak, karena properti bersarang selalu menjadi readonly",
        "Ya, Partial berlaku rekursif ke semua level"
      ],
      "answer": 1,
      "explanation": "Partial<T> hanya memetakan properti di level teratas. Properti bersarang seperti address tetap bertipe Address utuh, jadi bila address diisi, semua properti wajib Address tetap harus ada. Untuk optional mendalam perlu mapped type rekursif buatan sendiri (DeepPartial)."
    }
  },
  {
    "id": 52,
    "lesson": 5,
    "title": "5. Utility Types: Pick & Omit",
    "rawTitle": "Utility Types: Pick & Omit",
    "slug": "M07-L04",
    "moduleId": 8,
    "module": "Modul 8: Advanced Types & Type Manipulation",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M07-L04.md",
    "code": "interface Pengguna {\n  id: number;\n  nama: string;\n  email: string;\n  kataSandiHash: string;\n  dibuatPada: Date;\n}\n\n// DTO untuk respons API: hanya field yang aman & perlu ditampilkan\ntype PenggunaPublik = Pick<Pengguna, \"id\" | \"nama\" | \"email\">;\n\nconst publik: PenggunaPublik = {\n  id: 1,\n  nama: \"Budi\",\n  email: \"budi@example.com\",\n};\n",
    "quiz": {
      "question": "Apa perbedaan perilaku `Pick<T, K>` dan `Omit<T, K>` bila key yang disebut tidak ada pada T?",
      "options": [
        "Omit error, Pick tidak",
        "Pick error karena key harus bagian dari keyof T, sedangkan Omit tidak error",
        "Keduanya error saat kompilasi",
        "Keduanya diam-diam mengabaikan key tersebut"
      ],
      "answer": 1,
      "explanation": "Pick dibatasi constraint K extends keyof T, jadi key yang tidak ada memicu error. Omit didefinisikan sebagai Pick<T, Exclude<keyof T, K>> dengan K extends keyof any, sehingga key yang tidak ada tidak menimbulkan error."
    }
  },
  {
    "id": 53,
    "lesson": 6,
    "title": "6. Utility Types: Exclude, Extract, NonNullable",
    "rawTitle": "Utility Types: Exclude, Extract, NonNullable",
    "slug": "M03-L07",
    "moduleId": 8,
    "module": "Modul 8: Advanced Types & Type Manipulation",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M03-L07.md",
    "code": "type Peran = \"admin\" | \"editor\" | \"penulis\" | \"tamu\";\n\n// Peran selain admin (misalnya untuk fitur yang dikecualikan dari admin):\ntype PeranNonAdmin = Exclude<Peran, \"admin\">; // \"editor\" | \"penulis\" | \"tamu\"\n\nconst peranAktif: PeranNonAdmin = \"editor\";\n",
    "quiz": {
      "question": "Apa hasil dari `Exclude<'a' | 'b' | 'c', 'a'>`?",
      "options": [
        "'a'",
        "never",
        "'a' | 'b' | 'c'",
        "'b' | 'c'"
      ],
      "answer": 3,
      "explanation": "Exclude<T, U> membuang anggota union T yang dapat diberikan (assignable) ke U. 'a' dibuang, sehingga tersisa 'b' | 'c'. Kebalikannya, Extract, justru mempertahankan anggota yang cocok."
    }
  },
  {
    "id": 54,
    "lesson": 7,
    "title": "7. ReadonlyRecord & Utility Khusus",
    "rawTitle": "ReadonlyRecord & Utility Khusus",
    "slug": "M08-L04",
    "moduleId": 8,
    "module": "Modul 8: Advanced Types & Type Manipulation",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M08-L04.md",
    "code": "// Contoh pemakaian: kamus label status yang bersifat read-only\nconst LABEL_STATUS: ReadonlyRecord<string> = {\n  aktif: \"Sedang berjalan\",\n  selesai: \"Sudah tuntas\",\n};\n\n// LABEL_STATUS.aktif = \"Berubah\"; // Error: properti bersifat read-only\n",
    "quiz": {
      "question": "Diberikan `const kode: ReadonlyRecord<string, number> = { OK: 200 };`. Apa yang terjadi pada baris `kode.OK = 201;`?",
      "options": [
        "Error kompilasi karena properti bersifat read-only",
        "Berhasil, tetapi hanya saat runtime",
        "Error hanya jika strict mode dimatikan",
        "Berhasil, karena Record mengizinkan penulisan ulang"
      ],
      "answer": 0,
      "explanation": "ReadonlyRecord adalah Readonly<Record<K, V>>: semua propertinya readonly, sehingga penugasan ulang ditolak compiler dengan error TS2540 \"Cannot assign to 'OK' because it is a read-only property\"."
    }
  },
  {
    "id": 55,
    "lesson": 8,
    "title": "8. ReturnType, Parameters, ConstructorParameters, ThisType",
    "rawTitle": "ReturnType, Parameters, ConstructorParameters, ThisType",
    "slug": "M08-L07",
    "moduleId": 8,
    "module": "Modul 8: Advanced Types & Type Manipulation",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M08-L07.md",
    "code": "// Contoh: Mengambil tipe return dari fungsi\nfunction calculateTotal(price: number, quantity: number): number {\nreturn price * quantity;\n}\n\n// ReturnType menghasilkan tipe 'number'\ntype TotalType = ReturnType<typeof calculateTotal>; // number\n\nconst result: TotalType = calculateTotal(100, 3); // OK\n\n// Error: ReturnType hanya bisa digunakan pada function type\ninterface User { name: string; }\ntype UserReturnType = ReturnType<User>; // Error: Type 'User' does not satisfy the constraint '(...args: any) => any'\n",
    "quiz": {
      "question": "Untuk apa utility type `Parameters<T>` digunakan?",
      "options": [
        "Mengambil tipe parameter konstruktor sebuah class",
        "Mengatur tipe `this` di dalam object literal",
        "Mengambil tipe argumen sebuah fungsi sebagai tuple",
        "Mengambil tipe nilai balik sebuah fungsi"
      ],
      "answer": 2,
      "explanation": "Parameters<T> mengekstrak tipe parameter fungsi T sebagai tuple, misalnya Parameters<(a: string, b: number) => void> adalah [string, number]. Pasangannya: ReturnType untuk nilai balik, ConstructorParameters untuk parameter konstruktor, dan ThisType untuk menandai tipe `this` pada object literal."
    }
  },
  {
    "id": 56,
    "lesson": 9,
    "title": "9. Parameter Utilities Lanjutan",
    "rawTitle": "Parameter Utilities Lanjutan",
    "slug": "M06-L08",
    "moduleId": 8,
    "module": "Modul 8: Advanced Types & Type Manipulation",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M06-L08.md",
    "code": "interface User {\nid: number;\nname: string;\nemail: string;\nage: number;\n}\n\n// Partial makes all properties optional\ntype UserUpdate = Partial<User>;\n// { id?: number; name?: string; email?: string; age?: number; }\n\nfunction updateUser(id: number, updates: UserUpdate): User {\nconst existing = getUser(id); // assume exists\nreturn { ...existing, ...updates };\n}\n\n// Can update just one field\nupdateUser(1, { name: \"New Name\" });\n\n// Or multiple fields\nupdateUser(2, { email: \"new@email.com\", age: 25 });\n",
    "quiz": {
      "question": "Diberikan interface User { id: number; name: string; email: string; password: string }. Apa bentuk tipe `Partial<Pick<User, 'name' | 'email'>>`?",
      "options": [
        "Objek yang hanya berisi name dan email, keduanya optional",
        "Objek dengan name dan email yang wajib diisi",
        "Objek tanpa name dan email",
        "Objek dengan keempat properti User, semuanya optional"
      ],
      "answer": 0,
      "explanation": "Komposisi utility types bekerja dari dalam ke luar: Pick memilih hanya name dan email, lalu Partial membuat keduanya optional. Pola ini umum dipakai untuk DTO update, di mana klien boleh mengirim sebagian field saja."
    }
  },
  {
    "id": 57,
    "lesson": 1,
    "title": "1. ES6 Modules: import dan export",
    "rawTitle": "ES6 Modules: import dan export",
    "slug": "M03-L05",
    "moduleId": 9,
    "module": "Modul 9: Modularitas, Tooling & Ekosistem",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M03-L05.md",
    "code": "// File: math-utils.ts\nexport const PI = 3.14159;\n\nexport function tambah(a: number, b: number): number {\n  return a + b;\n}\n\nexport function kali(a: number, b: number): number {\n  return a * b;\n}\n",
    "quiz": {
      "question": "Manakah sintaks yang benar untuk mengimpor named export `hitungTotal` dari modul './kalkulator'?",
      "options": [
        "const { hitungTotal } = import('./kalkulator');",
        "import hitungTotal from './kalkulator';",
        "import { hitungTotal } from './kalkulator';",
        "require { hitungTotal } from './kalkulator';"
      ],
      "answer": 2,
      "explanation": "Named export harus diimpor dengan kurung kurawal dan nama yang persis sama dengan nama export-nya. Tanpa kurung kurawal berarti mengimpor default export, sedangkan require adalah sintaks CommonJS, bukan ES Modules."
    }
  },
  {
    "id": 58,
    "lesson": 2,
    "title": "2. Default vs Named Exports",
    "rawTitle": "Default vs Named Exports",
    "slug": "M03-L01",
    "moduleId": 9,
    "module": "Modul 9: Modularitas, Tooling & Ekosistem",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M03-L01.md",
    "code": "// File: konstanta.ts\nexport const PI = 3.14159;\nexport const E = 2.71828;\n\nexport function luasLingkaran(jariJari: number): number {\n  return PI * jariJari * jariJari;\n}\n\n// File: app.ts — nama saat impor harus sama persis (atau pakai alias)\nimport { PI, luasLingkaran, E as euler } from \"./konstanta\";\n",
    "quiz": {
      "question": "Berapa jumlah maksimal default export yang boleh dimiliki satu modul ES6?",
      "options": [
        "Tidak terbatas",
        "Satu",
        "Sebanyak jumlah named export",
        "Dua, jika salah satunya berupa class"
      ],
      "answer": 1,
      "explanation": "Setiap modul hanya boleh memiliki tepat satu default export, sementara named export boleh banyak. Karena hanya satu, default export boleh diimpor dengan nama bebas di sisi pengimpor."
    }
  },
  {
    "id": 59,
    "lesson": 3,
    "title": "3. Barrel Files dan Re-export",
    "rawTitle": "Barrel Files dan Re-export",
    "slug": "M01-L08",
    "moduleId": 9,
    "module": "Modul 9: Modularitas, Tooling & Ekosistem",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M01-L08.md",
    "code": "// File: src/components/index.ts (barrel)\nexport { Button } from \"./Button\";\nexport { Card } from \"./Card\";\nexport type { ButtonProps } from \"./Button\";\n\n// File: src/App.ts — cukup impor dari barrel, bukan dari file spesifik\nimport { Button, Card } from \"./components\";\nimport type { ButtonProps } from \"./components\";\n",
    "quiz": {
      "question": "Apa fungsi utama barrel file (biasanya index.ts dalam sebuah folder fitur)?",
      "options": [
        "Menyembunyikan kode dari TypeScript compiler",
        "Menggantikan tsconfig untuk mengatur path mapping",
        "Mengompilasi semua file TypeScript menjadi satu file JavaScript",
        "Mengumpulkan dan me-re-export modul-modul dari satu titik masuk sehingga import dari luar cukup lewat folder tersebut"
      ],
      "answer": 3,
      "explanation": "Barrel file me-re-export (export * from './...') isi sebuah folder agar konsumen cukup menulis import dari nama folder. Perlu diingat risikonya: barrel yang besar dapat memicu circular dependency dan memperlambat kompilasi/bundling bila tidak hati-hati."
    }
  },
  {
    "id": 60,
    "lesson": 4,
    "title": "4. Dynamic Import dan Code Splitting",
    "rawTitle": "Dynamic Import dan Code Splitting",
    "slug": "M03-L03",
    "moduleId": 9,
    "module": "Modul 9: Modularitas, Tooling & Ekosistem",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M03-L03.md",
    "code": "// Modul \"./laporan\" hanya dimuat saat tombol ditekan — bukan saat halaman dibuka\nasync function tampilkanLaporan(): Promise<void> {\n  const laporan = await import(\"./laporan\");\n  laporan.render(\"#kontainer-laporan\");\n}\n\ndocument.querySelector(\"#btn-laporan\")?.addEventListener(\"click\", () => {\n  void tampilkanLaporan();\n});\n",
    "quiz": {
      "question": "Apa yang dikembalikan oleh ekspresi `import('./modulBerat')` dan apa manfaat utamanya?",
      "options": [
        "Objek modul secara sinkron; manfaatnya mempercepat kompilasi",
        "String berisi path file; manfaatnya untuk logging",
        "Array berisi nama export; manfaatnya untuk refleksi",
        "Promise yang resolve ke namespace modul; manfaatnya lazy loading dan code splitting"
      ],
      "answer": 3,
      "explanation": "Dynamic import bersifat asinkron dan mengembalikan Promise<ModuleNamespace>. Bundler seperti Webpack/Vite memanfaatkannya untuk code splitting: modul berat baru dimuat saat benar-benar dibutuhkan, bukan di bundle awal."
    }
  },
  {
    "id": 61,
    "lesson": 5,
    "title": "5. Namespaces untuk Organisasi Kode",
    "rawTitle": "Namespaces untuk Organisasi Kode",
    "slug": "M06-L03",
    "moduleId": 9,
    "module": "Modul 9: Modularitas, Tooling & Ekosistem",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M06-L03.md",
    "code": "// File: validasi.ts\nnamespace Validasi {\n  export function wajibDiisi(nilai: string): boolean {\n    return nilai.trim().length > 0;\n  }\n\n  export const PESAN_KOSONG = \"Field ini wajib diisi\";\n}\n\n// Memakai namespace: nama namespace menjadi awalan (prefix)\nconst valid: boolean = Validasi.wajibDiisi(\"halo\");\n",
    "quiz": {
      "question": "Di dalam sebuah `namespace`, kapan sebuah fungsi bisa diakses dari luar namespace?",
      "options": [
        "Hanya jika namespace-nya digabung (merged) dengan modul lain",
        "Hanya jika dideklarasikan dengan kata kunci export di dalam namespace",
        "Hanya saat file-nya diimpor dengan import = require()",
        "Selalu bisa, semua anggota namespace bersifat publik"
      ],
      "answer": 1,
      "explanation": "Anggota namespace yang tidak diberi export bersifat internal dan tidak terlihat dari luar, mirip variabel privat modul. Penulisan Validation.Validators pada contoh klasik TypeScript hanya mungkin karena Validators diberi export."
    }
  },
  {
    "id": 62,
    "lesson": 6,
    "title": "6. Compiler Options: target, module, lib",
    "rawTitle": "Compiler Options: target, module, lib",
    "slug": "M02-L03",
    "moduleId": 9,
    "module": "Modul 9: Modularitas, Tooling & Ekosistem",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M02-L03.md",
    "code": "// Kode sumber yang sama, hasil emit-nya berbeda tergantung \"target\":\n// dengan target ES2017+, async/await dipertahankan apa adanya;\n// dengan target lebih lama, sintaks ini ditransform memakai helper.\nasync function ambilData(): Promise<string> {\n  const respon = await fetch(\"https://api.example.com/data\");\n  return respon.text();\n}\n\nconst nama = pengguna?.profil?.nama ?? \"Anonim\";\n",
    "quiz": {
      "question": "Apa yang dikontrol oleh opsi `lib` pada tsconfig.json?",
      "options": [
        "Versi JavaScript hasil kompilasi",
        "Sistem modul yang dipakai pada output (CommonJS/ESNext)",
        "File deklarasi tipe bawaan yang dimuat, misalnya DOM, ES2020, atau DOM.Iterable",
        "Daftar folder yang dikecualikan dari kompilasi"
      ],
      "answer": 2,
      "explanation": "`lib` menentukan deklarasi tipe bawaan yang tersedia, misalnya \"DOM\" memberi tipe document/window dan \"ES2020\" memberi tipe Promise.finally. Versi output diatur `target`, sistem modul diatur `module`, dan pengecualian folder diatur `exclude`."
    }
  },
  {
    "id": 63,
    "lesson": 7,
    "title": "7. tsconfig include, exclude, files",
    "rawTitle": "tsconfig include, exclude, files",
    "slug": "M05-L01",
    "moduleId": 9,
    "module": "Modul 9: Modularitas, Tooling & Ekosistem",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M05-L01.md",
    "code": "// File: src/index.ts — ikut terkompilasi karena cocok dengan pola \"src/**/*\"\nexport function sapa(nama: string): string {\n  return `Halo, ${nama}!`;\n}\n",
    "quiz": {
      "question": "File yang tercantum eksplisit pada opsi `files` di tsconfig.json tetap dikompilasi meskipun namanya cocok dengan pola pada `exclude`. Mengapa?",
      "options": [
        "Karena `files` dan file yang dirujuk/diimpor dari entry point tidak dapat disaring oleh exclude",
        "Karena exclude hanya berlaku untuk file .js",
        "Karena urutan penulisan opsi menentukan prioritasnya",
        "Karena exclude selalu diabaikan bila include tidak didefinisikan"
      ],
      "answer": 0,
      "explanation": "Menurut dokumentasi resmi, exclude hanya menyaring hasil glob dari include. File yang disebut di `files`, atau yang ditarik lewat import/reference dari file lain, tetap masuk program dan tidak bisa dikeluarkan oleh exclude. Default exclude mencakup node_modules, bower_components, dan folder outDir."
    }
  },
  {
    "id": 64,
    "lesson": 8,
    "title": "8. Path Mapping & Module Resolution",
    "rawTitle": "Path Mapping & Module Resolution",
    "slug": "M07-L03",
    "moduleId": 9,
    "module": "Modul 9: Modularitas, Tooling & Ekosistem",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M07-L03.md",
    "code": "// Dengan \"baseUrl\": \"./src\", impor bisa ditulis relatif dari root src:\nimport { Button } from \"components/Button\";\nimport { formatTanggal } from \"utils/tanggal\";\n",
    "quiz": {
      "question": "Anda mengatur alias `\"@/*\": [\"src/*\"]` pada `paths` di tsconfig.json dan kompilasi lolos. Mengapa alias itu bisa tetap gagal saat aplikasi dijalankan?",
      "options": [
        "Karena paths memerlukan moduleResolution: classic",
        "Karena alias dengan karakter @ tidak didukung TypeScript",
        "Karena paths hanya membantu resolusi modul saat kompilasi; runtime/bundler (Node, Webpack, Vite) harus dikonfigurasi terpisah agar mengenal alias yang sama",
        "Karena paths hanya berlaku untuk file .d.ts"
      ],
      "answer": 2,
      "explanation": "tsconfig `paths` murni urusan type-checking dan resolusi saat kompilasi — output JavaScript tidak menulis ulang path import. Agar runtime menemukannya, alias yang sama harus didaftarkan juga di bundler (mis. resolve.alias Webpack/Vite) atau loader Node."
    }
  },
  {
    "id": 65,
    "lesson": 9,
    "title": "9. Ambient Modules dan declare",
    "rawTitle": "Ambient Modules dan declare",
    "slug": "M01-L03",
    "moduleId": 9,
    "module": "Modul 9: Modularitas, Tooling & Ekosistem",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M01-L03.md",
    "code": "// File: types/format-uang.d.ts\ndeclare module \"format-uang\" {\n  export function formatRupiah(nilai: number): string;\n  export function parseRupiah(teks: string): number;\n}\n\n// File: src/app.ts\nimport { formatRupiah } from \"format-uang\";\n\nconst label: string = formatRupiah(150000); // \"Rp150.000\"\n",
    "quiz": {
      "question": "Apa peran kata kunci `declare` pada ambient declaration seperti `declare const versi: string;`?",
      "options": [
        "Menandai variabel agar tidak diperiksa strict mode",
        "Membuat variabel global baru di output JavaScript",
        "Mengubah variabel menjadi konstanta readonly",
        "Menyatakan bahwa entitas tersebut sudah ada di tempat lain (runtime/JS lain) sehingga tidak dihasilkan kode JavaScript apa pun untuknya"
      ],
      "answer": 3,
      "explanation": "Ambient declaration hanya memberi informasi tipe kepada compiler; implementasinya disediakan lingkungan lain (script global, library JS, dsb.) dan tidak ada emit JavaScript untuk deklarasi itu. Karena itu declare tidak boleh disertai inisialisasi nilai."
    }
  },
  {
    "id": 66,
    "lesson": 10,
    "title": "10. Declaration Files (.d.ts)",
    "rawTitle": "Declaration Files (.d.ts)",
    "slug": "M02-L06",
    "moduleId": 9,
    "module": "Modul 9: Modularitas, Tooling & Ekosistem",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M02-L06.md",
    "code": "// File: statistik.d.ts — hanya deklarasi: tanpa implementasi, tanpa emit JS\ndeclare function rataRata(angka: number[]): number;\ndeclare const VERSI: string;\n\n// File: app.ts — deklarasi di atas membuat pemanggilan ini ter-type-check\nconst hasil: number = rataRata([80, 90, 100]);\nconsole.log(VERSI);\n",
    "quiz": {
      "question": "Apa isi yang sah dari file deklarasi `.d.ts`?",
      "options": [
        "Hasil kompilasi TypeScript yang sudah diminifikasi",
        "Hanya deklarasi tipe — signature fungsi, interface, dan type — tanpa implementasi runtime",
        "Kode JavaScript biasa yang diberi anotasi JSDoc",
        "Implementasi fungsi lengkap beserta badannya"
      ],
      "answer": 1,
      "explanation": "File .d.ts murni berisi deklarasi tipe untuk memberi bentuk (shape) pada kode JavaScript yang sudah ada. Ia tidak menghasilkan output JavaScript dan tidak boleh memuat badan fungsi atau nilai runtime."
    }
  },
  {
    "id": 67,
    "lesson": 11,
    "title": "11. DefinitelyTyped: Type Definitions Repository",
    "rawTitle": "DefinitelyTyped: Type Definitions Repository",
    "slug": "M03-L02",
    "moduleId": 9,
    "module": "Modul 9: Modularitas, Tooling & Ekosistem",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M03-L02.md",
    "code": "import type { FC, MouseEvent } from \"react\";\n\ninterface TombolProps {\n  label: string;\n  onKlik: (event: MouseEvent<HTMLButtonElement>) => void;\n}\n\n// Berkat @types/react, props & event ter-type-check penuh:\nconst Tombol: FC<TombolProps> = ({ label, onKlik }) => {\n  return <button onClick={onKlik}>{label}</button>;\n};\n",
    "quiz": {
      "question": "Sebuah library populer tidak menyertakan definisi tipenya sendiri. Dari mana biasanya Anda memperoleh tipenya?",
      "options": [
        "Dari paket @types/<nama-library> yang dipelihara komunitas di repositori DefinitelyTyped",
        "Dari registry Babel",
        "Dari paket typescript itu sendiri",
        "Dari file lib.dom.d.ts bawaan TypeScript"
      ],
      "answer": 0,
      "explanation": "DefinitelyTyped adalah repositori komunitas yang menampung definisi tipe untuk ribuan library JavaScript, diterbitkan ke npm dengan scope @types (mis. npm i -D @types/lodash). Sebagian library modern seperti axios sudah membundel tipenya sendiri sehingga @types tidak diperlukan."
    }
  },
  {
    "id": 68,
    "lesson": 12,
    "title": "12. Menggunakan JavaScript Libraries di TypeScript",
    "rawTitle": "Menggunakan JavaScript Libraries di TypeScript",
    "slug": "M10-L06",
    "moduleId": 9,
    "module": "Modul 9: Modularitas, Tooling & Ekosistem",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M10-L06.md",
    "code": "// Lodash tidak membundel tipe sendiri — tipenya datang dari @types/lodash\nimport { groupBy } from \"lodash\";\n\ninterface Produk {\n  nama: string;\n  kategori: string;\n}\n\nconst produk: Produk[] = [\n  { nama: \"Kopi\", kategori: \"minuman\" },\n  { nama: \"Roti\", kategori: \"makanan\" },\n  { nama: \"Teh\", kategori: \"minuman\" },\n];\n\n// Hasil groupBy ter-infer sebagai Record<string, Produk[]>\nconst perKategori = groupBy(produk, \"kategori\");\n",
    "quiz": {
      "question": "Saat mengimpor library JavaScript tanpa deklarasi tipe pada proyek dengan noImplicitAny aktif, muncul error TS7016 \"Could not find a declaration file\". Urutan solusi yang paling tepat adalah…",
      "options": [
        "Memasang paket @types yang sesuai bila ada; bila tidak ada, menulis file .d.ts sendiri dengan declare module",
        "Langsung mematikan strict mode di seluruh proyek",
        "Mengubah tipe variabel hasil import menjadi any satu per satu di setiap file",
        "Mengganti semua import menjadi require"
      ],
      "answer": 0,
      "explanation": "TS7016 berarti library tidak punya tipe dan compiler menolak menebaknya sebagai any secara diam-diam. Solusi standarnya: cari paket @types terlebih dahulu; jika belum tersedia, buat deklarasi lokal (declare module 'nama-lib') yang bisa diperketat bertahap. Mematikan strict untuk seluruh proyek mengorbankan keamanan tipe di semua kode."
    }
  },
  {
    "id": 69,
    "lesson": 13,
    "title": "13. Build Tools: Webpack, Babel, esbuild",
    "rawTitle": "Build Tools: Webpack, Babel, esbuild",
    "slug": "M02-L01",
    "moduleId": 9,
    "module": "Modul 9: Modularitas, Tooling & Ekosistem",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M02-L01.md",
    "code": "// File: webpack.config.ts\nimport path from \"path\";\nimport type { Configuration } from \"webpack\";\n\nconst config: Configuration = {\n  entry: \"./src/index.ts\",\n  module: {\n    rules: [\n      {\n        test: /\\.tsx?$/,\n        use: \"ts-loader\", // type-check + transpile\n        exclude: /node_modules/,\n      },\n    ],\n  },\n  resolve: { extensions: [\".ts\", \".js\"] },\n  output: { filename: \"bundle.js\", path: path.resolve(__dirname, \"dist\") },\n};\n\nexport default config;\n",
    "quiz": {
      "question": "Mengapa menjalankan Babel atau esbuild saja tidak cukup untuk menjamin keamanan tipe pada proyek TypeScript?",
      "options": [
        "Karena keduanya tidak mendukung JSX",
        "Karena keduanya hanya mentranspile dan membuang anotasi tipe tanpa memeriksanya, sehingga type checking tetap harus dilakukan tsc (mis. tsc --noEmit)",
        "Karena keduanya selalu menghasilkan CommonJS",
        "Karena keduanya tidak bisa membaca file .ts sama sekali"
      ],
      "answer": 1,
      "explanation": "Babel (dengan preset-typescript) dan esbuild bekerja per file dan sekadar menghapus sintaks tipe — cepat, tetapi kesalahan tipe tidak akan pernah dilaporkan. Praktik standarnya: bundler untuk build, plus tsc --noEmit (atau pemeriksaan editor/CI) khusus untuk type checking."
    }
  },
  {
    "id": 70,
    "lesson": 14,
    "title": "14. ESLint untuk TypeScript",
    "rawTitle": "ESLint untuk TypeScript",
    "slug": "M03-L06",
    "moduleId": 9,
    "module": "Modul 9: Modularitas, Tooling & Ekosistem",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M03-L06.md",
    "code": "// ❌ Melanggar @typescript-eslint/no-floating-promises:\n// Promise dibiarkan \"menggantung\" tanpa ditangani\nasync function simpan(): Promise<void> {\n  // ...logika penyimpanan\n}\n\nsimpan();\n\n// ✅ Benar: Promise di-await agar error-nya bisa ditangani\nasync function main(): Promise<void> {\n  await simpan();\n}\n",
    "quiz": {
      "question": "Agar rule ESLint berbasis tipe dari @typescript-eslint (type-aware linting, misalnya no-floating-promises) dapat bekerja, apa yang wajib dikonfigurasi?",
      "options": [
        "Menjalankan ESLint dengan flag --fix",
        "Mengaktifkan Prettier sebagai parser",
        "Memasang plugin react-hooks",
        "Menunjuk tsconfig lewat parserOptions.project agar ESLint memperoleh informasi tipe dari TypeScript compiler"
      ],
      "answer": 3,
      "explanation": "Rule type-aware membutuhkan program TypeScript yang utuh, bukan sekadar AST. Karena itu @typescript-eslint/parser harus diberi parserOptions.project yang menunjuk tsconfig.json; tanpa itu rule seperti no-floating-promises tidak bisa mengetahui bahwa sebuah nilai adalah Promise."
    }
  },
  {
    "id": 71,
    "lesson": 15,
    "title": "15. Prettier Integration dengan TypeScript",
    "rawTitle": "Prettier Integration dengan TypeScript",
    "slug": "M07-L05",
    "moduleId": 9,
    "module": "Modul 9: Modularitas, Tooling & Ekosistem",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M07-L05.md",
    "code": "const pengguna = { nama: 'Budi', umur: 25, aktif: true }\nfunction sapa(nama: string) { return 'Halo, ' + nama }\n",
    "quiz": {
      "question": "Apa pembagian peran yang benar antara Prettier dan ESLint dalam proyek TypeScript?",
      "options": [
        "Prettier menggantikan peran tsc sepenuhnya",
        "Prettier memeriksa kesalahan tipe, ESLint memformat indentasi",
        "Prettier hanya memformat gaya kode (indentasi, kutip, titik koma), sedangkan ESLint menganalisis kualitas dan potensi kesalahan kode",
        "Keduanya memeriksa tipe, Prettier hanya lebih cepat"
      ],
      "answer": 2,
      "explanation": "Prettier adalah opinionated code formatter — ia tidak peduli benar/salahnya logika atau tipe. ESLint (dengan @typescript-eslint) bertugas menemukan pola bermasalah. Agar tidak bertabrakan soal aturan gaya, biasanya dipakai eslint-config-prettier yang mematikan rule formatting di ESLint."
    }
  },
  {
    "id": 72,
    "lesson": 16,
    "title": "16. Strategi Migrasi JavaScript ke TypeScript",
    "rawTitle": "Strategi Migrasi JavaScript ke TypeScript",
    "slug": "M06-L02",
    "moduleId": 9,
    "module": "Modul 9: Modularitas, Tooling & Ekosistem",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M06-L02.md",
    "code": "// File .ts baru boleh mengimpor file .js lama (dengan \"allowJs\": true)\nimport { hitungTotal } from \"./utils-lama\"; // file JavaScript yang belum dimigrasi\n\ninterface Item {\n  harga: number;\n  jumlah: number;\n}\n\nconst keranjang: Item[] = [{ harga: 10000, jumlah: 2 }];\nconst total: number = hitungTotal(keranjang);\n",
    "quiz": {
      "question": "Strategi apa yang direkomendasikan untuk memigrasikan codebase JavaScript besar ke TypeScript secara bertahap dan aman?",
      "options": [
        "Mengubah semua file menjadi .ts dalam satu rilis besar lalu memperbaiki error sekaligus",
        "Mengaktifkan allowJs agar file .js dan .ts berdampingan, mengganti ekstensi per modul, dan menaikkan level strict secara bertahap",
        "Memulai dengan strict: true penuh sejak hari pertama",
        "Menulis ulang seluruh aplikasi dari nol dengan TypeScript"
      ],
      "answer": 1,
      "explanation": "Migrasi bertahap meminimalkan risiko: allowJs/checkJs membuat file JS tetap ikut program, file diganti ekstensinya satu per satu dari yang paling sedikit dependensinya, dan opsi strict (noImplicitAny, strictNullChecks, dst.) dinyalakan bertahap agar jumlah error tetap terkendali."
    }
  },
  {
    "id": 73,
    "lesson": 17,
    "title": "17. Project Type Definitions & Declaration Files",
    "rawTitle": "Project Type Definitions & Declaration Files",
    "slug": "M08-L02",
    "moduleId": 9,
    "module": "Modul 9: Modularitas, Tooling & Ekosistem",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M08-L02.md",
    "code": "// index.d.ts — deklarasi untuk library \"simple-color\"\ndeclare module \"simple-color\" {\n  export function hexToRgb(hex: string): { r: number; g: number; b: number };\n  export function rgbToHex(r: number, g: number, b: number): string;\n}\n",
    "quiz": {
      "question": "Anda memakai Express dan ingin menambahkan properti `currentUser` ke objek Request tanpa mengubah kode sumber Express. Teknik TypeScript apa yang dipakai?",
      "options": [
        "Module augmentation: mendeklarasikan ulang `declare module 'express'` (atau namespace Express) dan menambah properti pada interface Request",
        "Mengedit file .d.ts di dalam node_modules/express",
        "Membuat class baru yang meniru Request",
        "Memakai type assertion `as any` di setiap handler"
      ],
      "answer": 0,
      "explanation": "Module augmentation memanfaatkan declaration merging: file .d.ts lokal mendeklarasikan interface Request tambahan pada modul/namespace Express, dan compiler menggabungkannya dengan definisi asli. Mengedit node_modules tidak bertahan setelah reinstall, dan `as any` menghilangkan keamanan tipe."
    }
  },
  {
    "id": 74,
    "lesson": 1,
    "title": "1. Project 1: CLI Tool Interaktif",
    "rawTitle": "Project 1: CLI Tool Interaktif",
    "slug": "M07-L06",
    "moduleId": 10,
    "module": "Modul 10: Proyek Nyata & Aplikasi Industri",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M07-L06.md",
    "code": "// Masih di src/types.ts\nexport interface FileJob {\n  inputPath: string;\n  outputPath?: string;\n  transform: TransformType;\n  verbose?: boolean;\n}\n",
    "quiz": {
      "question": "Agar tool CLI TypeScript Anda dapat dipanggil sebagai perintah (mis. `mycli`) setelah terpasang, apa yang harus disiapkan pada hasil build dan package.json?",
      "options": [
        "Menyalakan opsi declaration di tsconfig",
        "Mengubah ekstensi file hasil build menjadi .ts",
        "Menambahkan shebang `#!/usr/bin/env node` di baris pertama file hasil build dan mendaftarkannya pada field \"bin\" di package.json",
        "Menjalankan tsc dengan target ES5"
      ],
      "answer": 2,
      "explanation": "Sistem operasi membutuhkan shebang untuk tahu interpreter apa yang menjalankan file, dan npm/yarn membaca field \"bin\" untuk membuat symlink perintah. Tanpa keduanya, file hasil build hanya bisa dijalankan manual dengan node <file>."
    }
  },
  {
    "id": 75,
    "lesson": 2,
    "title": "2. Project 2: REST API dengan Express.js",
    "rawTitle": "Project 2: REST API dengan Express.js",
    "slug": "M07-L08",
    "moduleId": 10,
    "module": "Modul 10: Proyek Nyata & Aplikasi Industri",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M07-L08.md",
    "code": "// src/validation/taskSchema.ts — skema Zod sekaligus sumber tipe\nimport { z } from \"zod\";\n\nexport const taskInputSchema = z.object({\n  title: z.string().min(1, \"Judul wajib diisi\"),\n  description: z.string().optional(),\n  completed: z.boolean().default(false),\n  priority: z.enum([\"low\", \"medium\", \"high\"]).default(\"medium\"),\n});\n\n// Tipe diturunkan dari skema — tidak perlu menulis interface terpisah:\nexport type TaskInputFromSchema = z.infer<typeof taskInputSchema>;\n",
    "quiz": {
      "question": "Pada REST API Express + TypeScript, Anda sudah memberi interface pada `req.body`. Mengapa body tetap wajib divalidasi saat runtime (mis. dengan skema Zod)?",
      "options": [
        "Karena interface tidak bisa dipakai untuk objek JSON",
        "Karena Express tidak mendukung TypeScript",
        "Karena validasi runtime menggantikan kebutuhan akan tipe",
        "Karena tipe TypeScript terhapus saat runtime, sehingga data yang dikirim klien tidak dijamin sesuai interface"
      ],
      "answer": 3,
      "explanation": "Type checking hanya terjadi saat kompilasi; JavaScript hasil build tidak membawa informasi interface apa pun. Klien bisa mengirim bentuk data apa saja, jadi tanpa validasi runtime (Zod/Joi/pemeriksaan manual) asumsi tipe Anda bisa runtuh dan menimbulkan bug atau celah keamanan."
    }
  },
  {
    "id": 76,
    "lesson": 3,
    "title": "3. Project 3: React Application dengan TypeScript",
    "rawTitle": "Project 3: React Application dengan TypeScript",
    "slug": "M07-L07",
    "moduleId": 10,
    "module": "Modul 10: Proyek Nyata & Aplikasi Industri",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M07-L07.md",
    "code": "// src/components/TodoItem.tsx\nimport type { Todo } from \"../types\";\n\ninterface TodoItemProps {\n  todo: Todo;\n  onToggle: (id: string) => void;\n  onDelete: (id: string) => void;\n}\n\nexport function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {\n  return (\n    <li>\n      <label>\n        <input\n          type=\"checkbox\"\n          checked={todo.completed}\n          onChange={() => onToggle(todo.id)}\n        />\n        {todo.title}\n      </label>\n      <button onClick={() => onDelete(todo.id)}>Hapus</button>\n    </li>\n  );\n}\n",
    "quiz": {
      "question": "Dalam komponen React + TypeScript, bagaimana cara yang benar mengetik state yang awalnya kosong lalu diisi data pengguna hasil fetch?",
      "options": [
        "Memberi tipe any pada useState agar fleksibel",
        "Menyimpan user sebagai variabel biasa di luar komponen",
        "const [user, setUser] = useState(null); lalu langsung memakai user.nama",
        "const [user, setUser] = useState<User | null>(null); sehingga akses ke user wajib melewati pemeriksaan null"
      ],
      "answer": 3,
      "explanation": "useState<User | null>(null) membuat compiler tahu state bisa null sebelum data tiba, sehingga Anda dipaksa melakukan null check sebelum mengakses propertinya — persis pola aman untuk data asinkron. useState(null) tanpa generik akan menyimpulkan tipe null dan menolak nilai User."
    }
  },
  {
    "id": 77,
    "lesson": 4,
    "title": "4. Capstone Project: Full-Stack TypeScript Application",
    "rawTitle": "Capstone Project: Full-Stack TypeScript Application",
    "slug": "M04-L01",
    "moduleId": 10,
    "module": "Modul 10: Proyek Nyata & Aplikasi Industri",
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M04-L01.md",
    "code": "// packages/server/src/middleware/errorHandler.ts\nimport type { NextFunction, Request, Response } from \"express\";\nimport type { ApiResponse } from \"@taskflow/shared\";\n\n// Error handler terpusat: semua error dibalas dalam bentuk ApiResponse\nexport function errorHandler(\n  err: Error,\n  _req: Request,\n  res: Response<ApiResponse<never>>,\n  _next: NextFunction,\n): void {\n  console.error(err);\n  res.status(500).json({ success: false, data: null, error: err.message });\n}\n",
    "quiz": {
      "question": "Apa keuntungan arsitektural utama memakai TypeScript di frontend sekaligus backend pada satu aplikasi full-stack?",
      "options": [
        "Browser dapat menjalankan file .ts secara native",
        "Hasil build frontend dan backend menjadi satu file",
        "Definisi tipe dapat dibagikan (shared types) sehingga kontrak API konsisten dan perubahan skema di satu sisi langsung terdeteksi sebagai error kompilasi di sisi lain",
        "Tidak perlu lagi melakukan validasi di server"
      ],
      "answer": 2,
      "explanation": "Dengan bahasa dan sistem tipe yang sama, interface DTO/model dapat tinggal di package bersama dan dipakai kedua sisi; mengganti nama atau tipe field API akan memunculkan error di semua pemakainya saat kompilasi. Validasi runtime di server tetap diperlukan, dan browser tetap hanya menjalankan JavaScript."
    }
  }
];
const LESSONS = lessons;

window.MODULES = MODULES;
window.lessons = lessons;
window.LESSONS = lessons;

let currentLesson = 0;
let filterQuery = '';
let progress = {};

try {
    const saved = localStorage.getItem('ts_progress') || localStorage.getItem('typescript_progress');
    if (saved) progress = JSON.parse(saved);
} catch (e) {
    progress = {};
}

function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function closeSidebar() {
    try {
        const sidebar = document.getElementById('sidebar');
        const overlay = document.getElementById('sidebar-overlay');
        const backdrop = document.getElementById('backdrop');
        if (sidebar) sidebar.classList.remove('translate-x-0');
        if (overlay) overlay.classList.add('hidden');
        if (backdrop) backdrop.classList.add('hidden');
    } catch (e) {}
}

function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    if (sidebar) sidebar.classList.toggle('translate-x-0');
    if (overlay) overlay.classList.toggle('hidden');
}

function toggleModule(id) {
    const el = document.getElementById('module-' + id);
    if (el) el.classList.toggle('hidden');
}

function updateProgress() {
    const progressFill = document.getElementById('progress-fill');
    const progressBar = document.getElementById('progress-fill-bar');
    const progressText = document.getElementById('course-progress');
    const mobileProgress = document.getElementById('mobile-progress');
    const statDone = document.getElementById('stat-done');
    const totalLessons = lessons ? lessons.length : 0;
    const doneLessons = Object.keys(progress).filter(k => !!progress[k]).length;
    const percent = totalLessons ? Math.round((doneLessons / totalLessons) * 100) : 0;
    
    if (progressFill) progressFill.style.width = percent + '%';
    if (progressBar) progressBar.style.width = percent + '%';
    if (progressText) progressText.textContent = percent + '%';
    if (mobileProgress) mobileProgress.textContent = percent + '%';
    if (statDone) statDone.textContent = doneLessons;
}

function updateCompleteButtons() {
    const lesson = lessons[currentLesson];
    if (!lesson) return;
    const completeBtn = document.getElementById('complete-btn');
    const completedBtn = document.getElementById('completed-btn');
    if (progress[lesson.id]) {
        if (completeBtn) completeBtn.style.display = 'none';
        if (completedBtn) completedBtn.style.display = 'flex';
    } else {
        if (completeBtn) completeBtn.style.display = 'flex';
        if (completedBtn) completedBtn.style.display = 'none';
    }
}

function markComplete() {
    const lesson = lessons[currentLesson];
    if (!lesson) return;
    progress[lesson.id] = true;
    try {
        localStorage.setItem('ts_progress', JSON.stringify(progress));
        localStorage.setItem('typescript_progress', JSON.stringify(progress));
    } catch (e) {}
    updateProgress();
    updateCompleteButtons();
    renderNav();
}

function resetProgress() {
    if (!confirm('Reset semua progress?')) return;
    progress = {};
    try {
        localStorage.removeItem('ts_progress');
        localStorage.removeItem('typescript_progress');
    } catch (e) {}
    updateProgress();
    renderNav();
    updateCompleteButtons();
}

function renderNav(filter) {
    if (typeof filter === 'string') filterQuery = filter;
    const nav = document.getElementById('lessons-nav');
    if (!nav) return;
    const q = (filterQuery || '').toLowerCase().trim();
    const curModId = lessons[currentLesson] ? lessons[currentLesson].moduleId : 1;
    
    const html = MODULES.map(mod => {
        const modLessons = lessons.filter(l => l.moduleId === mod.id);
        const filtered = q ? modLessons.filter(l => 
            l.title.toLowerCase().includes(q) || 
            (mod.title && mod.title.toLowerCase().includes(q)) || 
            (l.slug || '').toLowerCase().includes(q)
        ) : modLessons;
        if (q && filtered.length === 0) return '';
        
        const doneCount = modLessons.filter(l => !!progress[l.id]).length;
        const isCurrentModule = q ? true : mod.id === curModId;
        const lessonRows = filtered.map(l => {
            const idx = lessons.findIndex(x => x.id === l.id);
            const isActive = idx === currentLesson;
            const isDone = !!progress[l.id];
            const cls = isActive ? 'lesson-active font-semibold' : 'text-slate-400 hover:text-slate-200 hover:bg-white/5';
            return '<button onclick="loadLesson(' + idx + '); if(typeof closeSidebar===\'function\')closeSidebar();" class="w-full text-left px-3 py-2 rounded-lg text-xs transition flex items-center gap-2.5 ' + cls + '">' +
                '<span class="text-[11px] shrink-0">' + (isDone ? '✅' : '○') + '</span>' +
                '<span class="truncate flex-1">' + escapeHtml(l.title) + '</span>' +
            '</button>';
        }).join('');
        
        const badgeCls = doneCount === modLessons.length ? 'bg-emerald-500/20 text-emerald-300' : 'bg-white/5 text-slate-500';
        return '<div class="mb-1">' +
            '<button onclick="toggleModule(' + mod.id + ')" class="w-full flex items-center justify-between px-4 py-2.5 text-xs font-semibold text-slate-300 hover:text-white hover:bg-white/5 transition rounded-lg text-left">' +
                '<span class="flex items-center gap-2 truncate">' +
                    (mod.icon ? '<i class="' + mod.icon + ' text-blue-400 text-sm w-4 text-center"></i>' : '') +
                    '<span class="truncate">' + escapeHtml(mod.title) + '</span>' +
                '</span>' +
                '<span class="text-[10px] font-mono px-2 py-0.5 rounded-full ' + badgeCls + '">' + doneCount + '/' + modLessons.length + '</span>' +
            '</button>' +
            '<div id="module-' + mod.id + '" class="space-y-0.5 mt-0.5 px-2 ' + (isCurrentModule ? '' : 'hidden') + '">' + lessonRows + '</div>' +
        '</div>';
    }).join('');
    
    nav.innerHTML = html;
    updateProgress();
}

async function loadLesson(index) {
    if (index < 0 || index >= lessons.length) return;
    try { 
        localStorage.setItem('ts_last_lesson', String(index));
        localStorage.setItem('typescript_last_lesson', String(index));
    } catch (e) {}
    currentLesson = index;
    const lesson = lessons[index];
    
    if (typeof closeSidebar === 'function') closeSidebar();
    
    const bc = document.getElementById('breadcrumb');
    const lt = document.getElementById('lesson-title');
    const ld = document.getElementById('lesson-duration');
    const ll = document.getElementById('lesson-level');
    const li = document.getElementById('lesson-id');
    if (bc) bc.textContent = lesson.module + ' • ' + lesson.duration;
    if (lt) lt.textContent = lesson.title.replace(/^\d+\.\s*/, '');
    if (ld) {
        ld.innerHTML = '<i class="fa-regular fa-clock"></i> ' + lesson.duration;
        ld.classList.remove('hidden');
    }
    if (ll) {
        ll.textContent = lesson.level;
        ll.classList.remove('hidden');
    }
    if (li) {
        li.textContent = lesson.slug;
        li.classList.remove('hidden');
    }
    
    const contentEl = document.getElementById('lesson-content');
    if (contentEl) {
        contentEl.innerHTML = '<div style="text-align:center;padding:40px;color:var(--text-muted)"><i class="fa-solid fa-spinner fa-spin"></i> Memuat materi…</div>';
    }
    
    let html = '';
    try {
        let md = '';
        const basePath = location.pathname.endsWith('/') ? location.pathname : location.pathname + '/';
        const candidates = [
            (typeof LESSON_FILES !== 'undefined' && LESSON_FILES[index]) ? LESSON_FILES[index] : null,
            lesson.mdFile,
            'lessons/' + lesson.slug + '.md',
            './lessons/' + lesson.slug + '.md',
            basePath + 'lessons/' + lesson.slug + '.md'
        ].filter(Boolean);
        
        for (const c of candidates) {
            try {
                const res = await fetch(c);
                if (res.ok) {
                    md = await res.text();
                    if (md && md.trim().length > 0) break;
                }
            } catch (err) {}
        }
        
        const rawContent = lesson.content || lesson.content_md || lesson.description || '';
        if (!md && rawContent) {
            md = rawContent;
        }
        
        if (md) {
            if (typeof marked !== 'undefined') {
                if (typeof marked.setOptions === 'function') marked.setOptions({gfm: true, breaks: true});
                html = typeof marked.parse === 'function' ? marked.parse(md) : (typeof marked === 'function' ? marked(md) : md);
            } else {
                html = '<pre>' + escapeHtml(md) + '</pre>';
            }
        } else {
            html = '<h2>' + escapeHtml(lesson.title) + '</h2><p>Materi sedang disiapkan. Gunakan editor di bawah.</p>';
        }
    } catch (e) {
        html = '<div style="color:var(--text-muted);font-size:.8rem;margin-top:8px">Gagal memuat materi: ' + escapeHtml(e.message) + '</div>';
    }
    
    if (contentEl) {
        contentEl.innerHTML = '<div class="prose max-w-none">' + html + '</div>';
        contentEl.querySelectorAll('pre code').forEach(block => {
            if (typeof hljs !== 'undefined') hljs.highlightElement(block);
        });
    }
    
    const codeEditor = document.getElementById('code-editor');
    if (codeEditor && lesson.code) {
        codeEditor.value = lesson.code.replace(/\\n/g, '\n');
    }
    
    const quizSection = document.getElementById('quiz-section');
    const quizContent = document.getElementById('quiz-content');
    const quizResult = document.getElementById('quiz-result');
    if (quizResult) quizResult.innerHTML = '';
    
    if (lesson.quiz && quizContent && quizSection) {
        quizSection.classList.remove('hidden');
        let qHtml = '<div class="text-sm font-semibold text-white mb-3">' + escapeHtml(lesson.quiz.question) + '</div>';
        lesson.quiz.options.forEach((opt, oIdx) => {
            qHtml += '<label class="flex items-start gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/5 hover:bg-white/5 cursor-pointer transition">' +
                '<input type="radio" name="quiz_option" value="' + oIdx + '" class="mt-1 text-blue-500 focus:ring-blue-500">' +
                '<span class="text-xs sm:text-sm text-slate-300 leading-relaxed">' + escapeHtml(opt) + '</span>' +
            '</label>';
        });
        quizContent.innerHTML = qHtml;
    } else if (quizSection) {
        quizSection.classList.add('hidden');
    }
    
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    if (prevBtn) prevBtn.disabled = index === 0;
    if (nextBtn) nextBtn.disabled = index === lessons.length - 1;
    
    updateCompleteButtons();
    renderNav();
    
    const contentScroll = document.getElementById('content-scroll') || document.getElementById('contentArea');
    if (contentScroll && typeof contentScroll.scrollTo === 'function') contentScroll.scrollTo({top: 0, behavior: 'smooth'});
}

function nextLesson() {
    if (currentLesson < lessons.length - 1) loadLesson(currentLesson + 1);
}

function prevLesson() {
    if (currentLesson > 0) loadLesson(currentLesson - 1);
}

function checkQuiz() {
    const lesson = lessons[currentLesson];
    if (!lesson || !lesson.quiz) return;
    const selected = document.querySelector('input[name="quiz_option"]:checked');
    const resultEl = document.getElementById('quiz-result');
    if (!resultEl) return;
    if (!selected) {
        resultEl.innerHTML = '<span class="text-amber-400 text-xs">Pilih salah satu jawaban terlebih dahulu.</span>';
        return;
    }
    const val = parseInt(selected.value, 10);
    const correctVal = lesson.quiz.answer !== undefined ? lesson.quiz.answer : lesson.quiz.correct;
    if (val === correctVal) {
        resultEl.innerHTML = '<div class="p-3 rounded-xl bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs">' +
            '<i class="fas fa-check-circle mr-1"></i> Benar! ' + escapeHtml(lesson.quiz.explanation || '') +
        '</div>';
        markComplete();
    } else {
        resultEl.innerHTML = '<div class="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs">' +
            '<i class="fas fa-times-circle mr-1"></i> Kurang tepat. ' + escapeHtml(lesson.quiz.explanation || 'Silakan tinjau kembali materi.') +
        '</div>';
    }
}

function runCode() {
    const editor = document.getElementById('code-editor');
    const out = document.getElementById('output');
    if (!editor || !out) return;
    const code = editor.value;
    try {
        let logs = [];
        const customConsole = {
            log: (...args) => logs.push(args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ')),
            error: (...args) => logs.push('[ERROR] ' + args.join(' ')),
            warn: (...args) => logs.push('[WARN] ' + args.join(' '))
        };
        let jsCode = code;
        if (typeof ts !== 'undefined' && typeof ts.transpile === 'function') {
            jsCode = ts.transpile(code);
        }
        const fn = new Function('console', jsCode);
        fn(customConsole);
        out.innerHTML = '<pre class="text-xs text-blue-300 font-mono">' + escapeHtml(logs.join('\n') || '// Kode berhasil dijalankan (tanpa output console)') + '</pre>';
    } catch(err) {
        out.innerHTML = '<div class="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 font-mono text-xs">' + escapeHtml(err.message) + '</div>';
    }
}

function resetCode() {
    if (lessons[currentLesson]) {
        const editor = document.getElementById('code-editor');
        if (editor) editor.value = lessons[currentLesson].code;
        const out = document.getElementById('output');
        if (out) out.innerHTML = '<span class="text-slate-500">// Editor di-reset. Klik Run untuk mengeksekusi kode TypeScript.</span>';
    }
}

function copyCode() {
    const editor = document.getElementById('code-editor');
    if (editor && navigator.clipboard) {
        navigator.clipboard.writeText(editor.value).then(() => {
            alert('Kode TypeScript disalin!');
        });
    }
}

// Certificate helpers
function openCertificateModal() {
    const modal = document.getElementById('certificate-modal');
    if (!modal) return;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    const totalLessons = lessons.length;
    const doneLessons = Object.keys(progress).filter(k => !!progress[k]).length;
    const isCompleted = doneLessons >= totalLessons;
    const lockedView = document.getElementById('cert-locked-view');
    const unlockedView = document.getElementById('cert-unlocked-view');
    const unlockedFooter = document.getElementById('cert-unlocked-footer');
    if (isCompleted) {
        if (lockedView) lockedView.classList.add('hidden');
        if (unlockedView) unlockedView.classList.remove('hidden');
        if (unlockedFooter) unlockedFooter.classList.remove('hidden');
        drawCertificate();
    } else {
        if (lockedView) lockedView.classList.remove('hidden');
        if (unlockedView) unlockedView.classList.add('hidden');
        if (unlockedFooter) unlockedFooter.classList.add('hidden');
        const pText = document.getElementById('cert-locked-progress-text');
        const pBar = document.getElementById('cert-locked-progress-bar');
        const pRem = document.getElementById('cert-locked-remaining-text');
        const pct = Math.round((doneLessons / totalLessons) * 100);
        if (pText) pText.textContent = pct + '%';
        if (pBar) pBar.style.width = pct + '%';
        if (pRem) pRem.textContent = 'Tersisa ' + (totalLessons - doneLessons) + ' pelajaran lagi.';
    }
}

function closeCertificateModal() {
    const modal = document.getElementById('certificate-modal');
    if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }
}

function drawCertificate() {
    const canvas = document.getElementById('cert-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const nameInput = document.getElementById('cert-name-input');
    const studentName = (nameInput && nameInput.value.trim()) ? nameInput.value.trim() : 'Peserta TypeScript Learning Path';
    
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 10;
    ctx.strokeRect(20, 20, canvas.width - 40, canvas.height - 40);
    
    ctx.fillStyle = '#3b82f6';
    ctx.font = 'bold 36px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('SERTIFIKAT KELULUSAN RESMI', canvas.width / 2, 120);
    
    ctx.fillStyle = '#94a3b8';
    ctx.font = '18px sans-serif';
    ctx.fillText('Diberikan kepada:', canvas.width / 2, 200);
    
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 44px sans-serif';
    ctx.fillText(studentName, canvas.width / 2, 280);
    
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '18px sans-serif';
    ctx.fillText('Telah berhasil menyelesaikan seluruh 77 kurikulum pelajaran', canvas.width / 2, 360);
    ctx.fillText('TypeScript Learning Path Modern & Industry Standard', canvas.width / 2, 400);
    
    ctx.fillStyle = '#3b82f6';
    ctx.font = 'bold 20px monospace';
    ctx.fillText('STATUS: VERIFIED & COMPLETED (100%)', canvas.width / 2, 480);
    
    ctx.fillStyle = '#64748b';
    ctx.font = '14px monospace';
    ctx.fillText('Verifikasi: https://learning-path.syamsulbahri.dev/typescript/', canvas.width / 2, 570);
}

function downloadCertificatePNG() {
    const canvas = document.getElementById('cert-canvas');
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = 'Sertifikat-TypeScript-Learning-Path.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
}

function printCertificate() {
    const canvas = document.getElementById('cert-canvas');
    if (!canvas) return;
    const dataUrl = canvas.toDataURL('image/png');
    const w = window.open('', '_blank');
    w.document.write('<html><head><title>Cetak Sertifikat</title></head><body style="margin:0;display:flex;align-items:center;justify-content:center;height:100vh;background:#000;"><img src="' + dataUrl + '" style="max-width:95vw;max-height:95vh;border-radius:12px;" /><script>window.onload = () => { window.print(); };<\/script></body></html>');
}

// Window exports
window.loadLesson = loadLesson;
window.nextLesson = nextLesson;
window.prevLesson = prevLesson;
window.markComplete = markComplete;
window.resetProgress = resetProgress;
window.checkQuiz = checkQuiz;
window.runCode = runCode;
window.resetCode = resetCode;
window.copyCode = copyCode;
window.closeSidebar = closeSidebar;
window.toggleSidebar = toggleSidebar;
window.toggleModule = toggleModule;
window.renderNav = renderNav;
window.openCertificateModal = openCertificateModal;
window.closeCertificateModal = closeCertificateModal;
window.drawCertificate = drawCertificate;
window.downloadCertificatePNG = downloadCertificatePNG;
window.printCertificate = printCertificate;

document.addEventListener('DOMContentLoaded', () => {
    renderNav();
    let resumeIdx = 0;
    try {
        const saved = localStorage.getItem('ts_last_lesson') || localStorage.getItem('typescript_last_lesson');
        if (saved !== null) resumeIdx = parseInt(saved, 10) || 0;
    } catch(e) {}
    loadLesson(resumeIdx >= 0 && resumeIdx < lessons.length ? resumeIdx : 0);
    updateProgress();
    
    const search = document.getElementById('lesson-search');
    if (search) {
        search.addEventListener('input', (e) => {
            renderNav(e.target.value);
        });
    }
    const mobileSearch = document.getElementById('lesson-search-mobile');
    if (mobileSearch) {
        mobileSearch.addEventListener('input', (e) => {
            renderNav(e.target.value);
        });
    }
    const mobileRowSearch = document.getElementById('lesson-search-mobile-row');
    if (mobileRowSearch) {
        mobileRowSearch.addEventListener('input', (e) => {
            renderNav(e.target.value);
        });
    }
});
