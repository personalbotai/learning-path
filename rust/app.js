const LESSON_FILES = ['lessons/M01-L01.md', 'lessons/M01-L02.md', 'lessons/M01-L03.md', 'lessons/M01-L04.md', 'lessons/M01-L05.md', 'lessons/M01-L06.md', 'lessons/M02-L01.md', 'lessons/M02-L02.md', 'lessons/M02-L03.md', 'lessons/M02-L04.md', 'lessons/M02-L05.md', 'lessons/M02-L06.md', 'lessons/M03-L01.md', 'lessons/M03-L02.md', 'lessons/M03-L03.md', 'lessons/M03-L04.md', 'lessons/M03-L05.md', 'lessons/M03-L06.md', 'lessons/M04-L01.md', 'lessons/M04-L02.md', 'lessons/M04-L03.md', 'lessons/M04-L04.md', 'lessons/M04-L05.md', 'lessons/M04-L06.md', 'lessons/M05-L01.md', 'lessons/M05-L02.md', 'lessons/M05-L03.md', 'lessons/M05-L04.md', 'lessons/M05-L05.md', 'lessons/M05-L06.md', 'lessons/M06-L01.md', 'lessons/M06-L02.md', 'lessons/M06-L03.md', 'lessons/M06-L04.md', 'lessons/M06-L05.md', 'lessons/M06-L06.md', 'lessons/M07-L01.md', 'lessons/M07-L02.md', 'lessons/M07-L03.md', 'lessons/M07-L04.md', 'lessons/M07-L05.md', 'lessons/M07-L06.md', 'lessons/M08-L01.md', 'lessons/M08-L02.md', 'lessons/M08-L03.md', 'lessons/M08-L04.md', 'lessons/M08-L05.md', 'lessons/M08-L06.md', 'lessons/M09-L01.md', 'lessons/M09-L02.md', 'lessons/M09-L03.md', 'lessons/M09-L04.md', 'lessons/M09-L05.md', 'lessons/M09-L06.md', 'lessons/M10-L01.md', 'lessons/M10-L02.md', 'lessons/M10-L03.md', 'lessons/M10-L04.md', 'lessons/M10-L05.md', 'lessons/M10-L06.md'];
// Rust Learning Path — Core Application & Interactive Engine 🦀

const MODULES = [
  {
    "id": 1,
    "title": "Pengenalan & Dasar Rust",
    "desc": "Kurikulum komprehensif Modul 1 Standar Industri.",
    "icon": "fa-solid fa-code"
  },
  {
    "id": 2,
    "title": "Ownership & Borrowing System",
    "desc": "Kurikulum komprehensif Modul 2 Standar Industri.",
    "icon": "fa-solid fa-code"
  },
  {
    "id": 3,
    "title": "Structs, Enums, & Pattern Matching",
    "desc": "Kurikulum komprehensif Modul 3 Standar Industri.",
    "icon": "fa-solid fa-code"
  },
  {
    "id": 4,
    "title": "Collections & Error Handling",
    "desc": "Kurikulum komprehensif Modul 4 Standar Industri.",
    "icon": "fa-solid fa-code"
  },
  {
    "id": 5,
    "title": "Generics, Traits, & Lifetimes",
    "desc": "Kurikulum komprehensif Modul 5 Standar Industri.",
    "icon": "fa-solid fa-code"
  },
  {
    "id": 6,
    "title": "Functional Features & Smart Pointers",
    "desc": "Kurikulum komprehensif Modul 6 Standar Industri.",
    "icon": "fa-solid fa-code"
  },
  {
    "id": 7,
    "title": "Fearless Concurrency",
    "desc": "Kurikulum komprehensif Modul 7 Standar Industri.",
    "icon": "fa-solid fa-code"
  },
  {
    "id": 8,
    "title": "Async/Await & Ekosistem Tokio",
    "desc": "Kurikulum komprehensif Modul 8 Standar Industri.",
    "icon": "fa-solid fa-code"
  },
  {
    "id": 9,
    "title": "Advanced Rust (Macros, Unsafe, FFI)",
    "desc": "Kurikulum komprehensif Modul 9 Standar Industri.",
    "icon": "fa-solid fa-code"
  },
  {
    "id": 10,
    "title": "Ekosistem, Testing, & Capstone Project",
    "desc": "Kurikulum komprehensif Modul 10 Standar Industri.",
    "icon": "fa-solid fa-code"
  }
];

const lessons = [
  {
    "id": 1,
    "slug": "M01-L01",
    "title": "Pengenalan Rust, Filosofi & Toolchain",
    "module": "Pengenalan & Dasar Rust",
    "moduleId": 1,
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M01-L01.md",
    "code": "curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh\nrustc --version   # contoh: rustc 1.8x.0\ncargo --version\n",
    "quiz": {
      "question": "Perintah cargo mana yang memeriksa kode dengan kompiler untuk mendapatkan umpan balik error secepat mungkin TANPA menghasilkan berkas biner?",
      "options": [
        "cargo doc",
        "cargo build",
        "cargo check",
        "cargo run"
      ],
      "correct": 2,
      "explanation": "cargo check menjalankan analisis kompiler (termasuk borrow checker) tanpa codegen dan penautan biner, sehingga jauh lebih cepat daripada cargo build untuk umpan balik selama pengembangan."
    }
  },
  {
    "id": 2,
    "slug": "M01-L02",
    "title": "Variabel, Mutability & Shadowing",
    "module": "Pengenalan & Dasar Rust",
    "moduleId": 1,
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M01-L02.md",
    "code": "fn main() {\n    let jumlah_pengguna = 42;\n    println!(\"Jumlah pengguna: {jumlah_pengguna}\");\n}\n",
    "quiz": {
      "question": "Apa perbedaan mendasar antara shadowing dan mutasi (let mut) pada variabel di Rust?",
      "options": [
        "Shadowing hanya berlaku untuk konstanta, mutasi untuk variabel biasa",
        "Mutasi dapat mengubah tipe variabel, sedangkan shadowing tidak",
        "Shadowing mendeklarasikan variabel baru sehingga tipenya boleh berubah, sedangkan mutasi tidak pernah mengubah tipe",
        "Keduanya identik, hanya berbeda gaya penulisan"
      ],
      "correct": 2,
      "explanation": "Shadowing membuat binding baru dengan let sehingga nilai hasil transformasi boleh bertipe lain (misalnya &str menjadi u32), sementara variabel let mut tetap terikat pada tipe awalnya seumur hidup."
    }
  },
  {
    "id": 3,
    "slug": "M01-L03",
    "title": "Tipe Data Primitif: Skalar & Majemuk",
    "module": "Pengenalan & Dasar Rust",
    "moduleId": 1,
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M01-L03.md",
    "code": "let skor: u32 = \"85\".parse().expect(\"Harus angka\");\n",
    "quiz": {
      "question": "Apa yang terjadi bila program Rust mengakses indeks array di luar batas, misalnya elemen ke-10 dari array berisi 5 elemen?",
      "options": [
        "Program membaca nilai acak dari memori di sebelah array",
        "Program mengembalikan nilai 0 sebagai nilai default",
        "Kompiler mengabaikannya dan elemen dianggap tidak terdefinisi",
        "Program berhenti dengan panic saat runtime disertai pesan indeks di luar batas"
      ],
      "correct": 3,
      "explanation": "Rust memeriksa batas indeks saat runtime; akses di luar batas memicu panic dengan pesan yang jelas, bukan membaca memori sembarangan seperti buffer overrun di C."
    }
  },
  {
    "id": 4,
    "slug": "M01-L04",
    "title": "Fungsi, Parameter & Expression Return",
    "module": "Pengenalan & Dasar Rust",
    "moduleId": 1,
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M01-L04.md",
    "code": "fn sapa(nama: &str) {\n    println!(\"Halo, {nama}!\");\n}\n\nfn main() {\n    sapa(\"Sari\");\n    sapa(\"Bima\");\n}\n",
    "quiz": {
      "question": "Sebuah fungsi dideklarasikan `fn tambah(a: i32, b: i32) -> i32` tetapi baris terakhir badannya adalah `a + b;` dengan titik koma. Apa akibatnya?",
      "options": [
        "Program berhasil dikompilasi tetapi panic saat fungsi dipanggil",
        "Tidak ada masalah, titik koma di akhir fungsi selalu diabaikan kompiler",
        "Fungsi tetap mengembalikan a + b, tetapi muncul peringatan gaya (warning)",
        "Error kompilasi, karena titik koma mengubah ekspresi menjadi statement sehingga fungsi mengembalikan unit () bukan i32"
      ],
      "correct": 3,
      "explanation": "Di Rust, nilai kembalian fungsi adalah ekspresi terakhir tanpa titik koma; menambahkan titik koma membuang nilai itu dan menjadikan () sebagai hasil, yang bertabrakan dengan tipe kembalian i32 yang dideklarasikan."
    }
  },
  {
    "id": 5,
    "slug": "M01-L05",
    "title": "Alur Kendali: If/Else & Perulangan",
    "module": "Pengenalan & Dasar Rust",
    "moduleId": 1,
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M01-L05.md",
    "code": "fn main() {\n    let suhu = 31;\n\n    if suhu > 35 {\n        println!(\"Sangat panas\");\n    } else if suhu >= 28 {\n        println!(\"Hangat\");\n    } else {\n        println!(\"Sejuk\");\n    }\n}\n",
    "quiz": {
      "question": "Pada kode `let hasil = loop { hitung += 1; if hitung == 5 { break hitung * 10; } };` dengan hitung mulai dari 0, berapa nilai variabel hasil setelah loop selesai?",
      "options": [
        "50",
        "Loop tidak pernah berhenti karena tidak ada kondisi pada loop",
        "10",
        "5"
      ],
      "correct": 0,
      "explanation": "Saat hitung mencapai 5, break membawa nilai hitung * 10 = 50 keluar dari loop, dan karena loop adalah ekspresi, nilai itu menjadi nilai variabel hasil."
    }
  },
  {
    "id": 6,
    "slug": "M01-L06",
    "title": "Manajemen Proyek dengan Cargo & Testing",
    "module": "Pengenalan & Dasar Rust",
    "moduleId": 1,
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M01-L06.md",
    "code": "[package]\nname = \"kalkulator_diskon\"\nversion = \"0.1.0\"\nedition = \"2021\"\n\n[dependencies]\n",
    "quiz": {
      "question": "Apa peran berkas Cargo.lock dalam proyek Rust, dan bagaimana praktik yang benar untuk aplikasi biner?",
      "options": [
        "Mengunci versi persis seluruh dependensi agar build dapat direproduksi identik, dan wajib di-commit untuk aplikasi biner",
        "Menggantikan Cargo.toml setelah dependensi pertama kali diunduh",
        "Mempercepat kompilasi dengan menyimpan hasil build sebelumnya",
        "Menyimpan salinan kode sumber semua dependensi agar tidak perlu mengunduh ulang"
      ],
      "correct": 0,
      "explanation": "Cargo.lock mencatat versi eksak setiap dependensi langsung dan transitif hasil resolusi cargo, sehingga build di mesin dan waktu berbeda menghasilkan himpunan dependensi yang sama; untuk aplikasi biner berkas ini dianjurkan masuk version control."
    }
  },
  {
    "id": 7,
    "slug": "M02-L01",
    "title": "Konsep Ownership: Aturan Memori, Stack & Heap",
    "module": "Ownership & Borrowing System",
    "moduleId": 2,
    "duration": "25 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M02-L01.md",
    "code": "fn main() {\n    {                      // s belum berlaku di sini\n        let s = String::from(\"halo\"); // s berlaku mulai baris ini\n        println!(\"{s}\");   // gunakan s\n    }                      // scope berakhir: s dibuang, memori heap dibebaskan\n\n    let mut t = String::from(\"rust\");\n    t.push_str(\"acean\");   // String dapat tumbuh karena dialokasikan di heap\n    println!(\"{t}\");       // output: rustacean\n} // t dibuang di sini\n",
    "quiz": {
      "question": "Apa yang terjadi pada data heap milik sebuah String ketika variabel pemiliknya keluar dari scope?",
      "options": [
        "Data dibebaskan secara otomatis karena Rust memanggil drop tepat di akhir scope pemilik",
        "Data tetap berada di heap sampai garbage collector berjalan",
        "Data dibiarkan bocor (leak) dan menjadi tanggung jawab sistem operasi",
        "Kepemilikan data dipindahkan secara otomatis ke variabel berikutnya dalam scope yang sama"
      ],
      "correct": 0,
      "explanation": "Aturan ketiga ownership: ketika pemilik keluar dari scope, Rust memanggil fungsi drop yang mengembalikan memori heap ke sistem operasi. Tidak ada garbage collector dan tidak ada free manual, dan karena hanya ada satu pemilik, double free tidak mungkin terjadi."
    }
  },
  {
    "id": 8,
    "slug": "M02-L02",
    "title": "Move Semantics & Copy Trait",
    "module": "Ownership & Borrowing System",
    "moduleId": 2,
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M02-L02.md",
    "code": "fn main() {\n    let s1 = String::from(\"halo\");\n    let s2 = s1; // ownership BERPINDAH (move) dari s1 ke s2\n\n    // println!(\"{s1}\"); // ERROR: s1 sudah tidak valid\n    println!(\"{s2}\");    // output: halo\n} // hanya s2 yang di-drop; tidak ada double free\n",
    "quiz": {
      "question": "Perhatikan kode berikut:\n\nlet x = 5;\nlet y = x;\nprintln!(\"{x} {y}\");\n\nApa hasil dari kode tersebut?",
      "options": [
        "Terkumpul dan mencetak \"5 5\" karena x di-clone secara otomatis oleh compiler",
        "Error E0382 karena x sudah dipindahkan (move) ke y",
        "Terkumpul dan mencetak \"5 5\" karena i32 mengimplementasikan trait Copy",
        "Error karena y harus dideklarasikan sebagai mutable"
      ],
      "correct": 2,
      "explanation": "i32 adalah tipe sederhana yang seluruhnya tersimpan di stack dan mengimplementasikan trait Copy, sehingga assignment menyalin nilainya dan x tetap valid. Move hanya terjadi pada tipe yang memiliki data heap/resource seperti String. Clone otomatis tidak pernah terjadi; clone selalu eksplisit lewat pemanggilan clone()."
    }
  },
  {
    "id": 9,
    "slug": "M02-L03",
    "title": "Borrowing: Referensi Immutable (&T)",
    "module": "Ownership & Borrowing System",
    "moduleId": 2,
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M02-L03.md",
    "code": "fn main() {\n    let s1 = String::from(\"halo dunia\");\n\n    let panjang = hitung_panjang(&s1); // pinjamkan &String, ownership tetap di s1\n\n    println!(\"Panjang '{s1}' adalah {panjang}.\");\n    // output: Panjang 'halo dunia' adalah 10.\n}\n\nfn hitung_panjang(s: &String) -> usize {\n    s.len()\n} // s (referensi) keluar scope, tetapi String TIDAK di-drop karena s bukan pemilik\n",
    "quiz": {
      "question": "Sebuah fungsi dideklarasikan sebagai fn ubah(teks: &String) dan di dalamnya memanggil teks.push_str(\" dunia\"). Apa yang terjadi saat kompilasi?",
      "options": [
        "Error E0596: cannot borrow as mutable, as it is behind a & reference",
        "Peringatan saja; program tetap berjalan dan string berubah",
        "Program terkompilasi karena &String tetap bisa diubah selama variabel aslinya mut",
        "Program terkompilasi, tetapi push_str diabaikan saat runtime"
      ],
      "correct": 0,
      "explanation": "Referensi immutable &T tidak pernah mengizinkan perubahan data, terlepas dari apakah variabel aslinya mut atau tidak. Compiler menolaknya dengan E0596. Agar fungsi dapat mengubah data, parameter harus bertipe &mut String sehingga kontrak perubahan terlihat jelas di signature."
    }
  },
  {
    "id": 10,
    "slug": "M02-L04",
    "title": "Referensi Mutable (&mut T) & Aturan Peminjaman",
    "module": "Ownership & Borrowing System",
    "moduleId": 2,
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M02-L04.md",
    "code": "fn main() {\n    let mut s = String::from(\"halo\");\n\n    ubah(&mut s);\n\n    println!(\"{s}\"); // output: halo dunia\n}\n\nfn ubah(teks: &mut String) {\n    teks.push_str(\" dunia\");\n}\n",
    "quiz": {
      "question": "Mengapa Rust melarang dua referensi mutable (&mut T) terhadap data yang sama hidup pada waktu yang bersamaan?",
      "options": [
        "Karena dua &mut akan menggandakan alokasi heap data tersebut",
        "Agar programmer selalu menggunakan clone untuk setiap perubahan data",
        "Untuk mencegah data race pada waktu kompilasi: dua akses bersamaan yang salah satunya menulis tanpa sinkronisasi adalah undefined behavior",
        "Karena borrow checker tidak mampu melacak lebih dari satu referensi"
      ],
      "correct": 2,
      "explanation": "Aturan satu &mut T (atau banyak &T, tidak keduanya) adalah cara Rust menghilangkan data race saat kompilasi: jika hanya ada satu jalur tulis yang aktif dan tidak ada pembaca bersamaan, akses data selalu tersinkronisasi secara konstruksi. Pelanggarannya memicu error E0499."
    }
  },
  {
    "id": 11,
    "slug": "M02-L05",
    "title": "Pencegahan Dangling References",
    "module": "Ownership & Borrowing System",
    "moduleId": 2,
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M02-L05.md",
    "code": "fn main() {\n    let referensi_ke_hampa = dangle();\n}\n\nfn dangle() -> &String {\n    let s = String::from(\"halo\");\n    &s\n} // s keluar scope dan di-drop; referensinya akan menunjuk memori yang sudah bebas\n",
    "quiz": {
      "question": "Fungsi berikut gagal dikompilasi. Mengapa?\n\nfn buat() -> &String {\n    let s = String::from(\"halo\");\n    &s\n}",
      "options": [
        "Karena String tidak dapat dibuat di dalam fungsi",
        "Karena fungsi tidak boleh mengembalikan referensi sama sekali di Rust",
        "Karena tipe kembalian harus ditulis sebagai &'static String dalam semua kasus",
        "Karena referensi yang dikembalikan menunjuk variabel lokal s yang di-drop saat fungsi berakhir, sehingga akan menjadi dangling reference (E0515)"
      ],
      "correct": 3,
      "explanation": "s adalah variabel lokal yang keluar dari scope dan di-drop di akhir fungsi, sehingga referensi yang dikembalikan akan menunjuk memori yang sudah dibebaskan — dangling reference. Compiler menolaknya dengan E0515. Perbaikan idiomatisnya adalah mengembalikan String sebagai owned value agar ownership berpindah ke pemanggil. Mengembalikan referensi tetap sah jika referensinya berasal dari parameter yang umurnya cukup panjang."
    }
  },
  {
    "id": 12,
    "slug": "M02-L06",
    "title": "Tipe Slice: String Slice & Array Slice",
    "module": "Ownership & Borrowing System",
    "moduleId": 2,
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M02-L06.md",
    "code": "fn main() {\n    let s = String::from(\"halo dunia rust\");\n\n    let halo = &s[0..4];     // \"halo\"\n    let dunia = &s[5..10];   // \"dunia\"\n    let semua = &s[..];      // seluruh string: \"halo dunia rust\"\n    let akhir = &s[11..];    // dari indeks 11 sampai akhir: \"rust\"\n    let awal = &s[..4];      // sama dengan &s[0..4]\n\n    println!(\"{halo} / {dunia} / {akhir}\");\n    // output: halo / dunia / rust\n    println!(\"panjang semua: {}\", semua.len()); // output: 15\n}\n",
    "quiz": {
      "question": "Diberikan let s = String::from(\"halo dunia\"); maka ekspresi &s[0..4] menghasilkan...",
      "options": [
        "String slice \"halo\" yang meminjam byte indeks 0 sampai 3 dari s",
        "Karakter pada indeks ke-4 saja, yaitu ' '",
        "String slice \"halo \" yang meminjam byte indeks 0 sampai 4",
        "Salinan String baru berisi \"halo\" yang dimiliki secara independen"
      ],
      "correct": 0,
      "explanation": "Range 0..4 bersifat inklusif di awal dan eksklusif di akhir, sehingga yang diambil adalah byte indeks 0, 1, 2, 3 yaitu \"halo\". Hasilnya adalah &str — referensi berentang (pointer + panjang) yang meminjam data s tanpa menyalin dan tanpa mengambil ownership."
    }
  },
  {
    "id": 13,
    "slug": "M03-L01",
    "title": "Mendefinisikan & Menginstansiasi Struct",
    "module": "Structs, Enums, & Pattern Matching",
    "moduleId": 3,
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M03-L01.md",
    "code": "struct Pengguna {\n    aktif: bool,\n    nama_pengguna: String,\n    email: String,\n    jumlah_login: u64,\n}\n\nfn buat_pengguna(email: String, nama_pengguna: String) -> Pengguna {\n    Pengguna {\n        aktif: true,\n        nama_pengguna, // field init shorthand: nama variabel == nama field\n        email,         // shorthand juga berlaku di sini\n        jumlah_login: 1,\n    }\n}\n\nfn main() {\n    let user = buat_pengguna(\n        String::from(\"rina@example.com\"),\n        String::from(\"rina_dev\"),\n    );\n    println!(\"{} <{}> login ke-{}\", user.nama_pengguna, user.email, user.jumlah_login);\n}\n",
    "quiz": {
      "question": "Diberikan `user1` bertipe struct `Pengguna` (field `nama_pengguna: String`, `jumlah_login: u64`). Setelah menjalankan `let user2 = Pengguna { email: String::from(\"baru@example.com\"), ..user1 };`, apa status `user1`?",
      "options": [
        "Tetap utuh dan bisa dipakai seluruhnya, karena update syntax selalu menyalin semua field",
        "Otomatis ter-clone sehingga ada dua salinan String yang independen",
        "Program mengalami panic karena update syntax dilarang untuk field String",
        "Tidak bisa dipakai sebagai satu kesatuan karena `nama_pengguna` mengalami move ke `user2`, tetapi field Copy seperti `jumlah_login` masih bisa dibaca"
      ],
      "correct": 3,
      "explanation": "Struct update syntax bekerja seperti assignment: field bertipe Copy (u64, bool) disalin, sedangkan field non-Copy seperti String dipindahkan (move). Akibatnya user1 mengalami partial move — field yang dipindah dan penggunaan user1 secara utuh ditolak compiler, tetapi field yang hanya disalin tetap valid."
    }
  },
  {
    "id": 14,
    "slug": "M03-L02",
    "title": "Tuple Structs & Unit-Like Structs",
    "module": "Structs, Enums, & Pattern Matching",
    "moduleId": 3,
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M03-L02.md",
    "code": "struct Warna(u8, u8, u8);       // RGB\nstruct Titik(i32, i32, i32);    // x, y, z\n\nfn cetak_warna(w: Warna) {\n    println!(\"RGB({}, {}, {})\", w.0, w.1, w.2);\n}\n\nfn main() {\n    let hitam = Warna(0, 0, 0);\n    let asal = Titik(0, 0, 0);\n\n    cetak_warna(hitam);\n    // cetak_warna(asal); // ERROR: tipe tidak cocok — Titik bukan Warna\n\n    // Destrukturisasi tuple struct bekerja seperti tuple biasa\n    let Titik(x, y, z) = asal;\n    println!(\"titik asal: ({}, {}, {})\", x, y, z);\n}\n",
    "quiz": {
      "question": "Dengan definisi `struct Kilometer(f64);` dan `struct Mil(f64);`, fungsi `fn tempuh(jarak: Kilometer)`. Apa yang terjadi bila kita memanggil `tempuh(Mil(10.0))`?",
      "options": [
        "Panic saat runtime karena satuan tidak cocok",
        "Error kompilasi (mismatched types) karena Kilometer dan Mil adalah tipe yang berbeda",
        "Nilai Mil otomatis dikonversi ke Kilometer saat runtime",
        "Program berjalan normal karena isi keduanya sama-sama f64"
      ],
      "correct": 1,
      "explanation": "Itulah inti pola newtype: tuple struct menciptakan tipe baru yang berbeda di mata compiler meskipun isinya sama-sama f64. Miskalkulasi satuan yang di bahasa lain lolos menjadi bug runtime, di Rust berhenti sebagai error kompilasi — tanpa biaya runtime apa pun."
    }
  },
  {
    "id": 15,
    "slug": "M03-L03",
    "title": "Method Syntax & Associated Functions (impl)",
    "module": "Structs, Enums, & Pattern Matching",
    "moduleId": 3,
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M03-L03.md",
    "code": "#[derive(Debug)]\nstruct PersegiPanjang {\n    lebar: u32,\n    tinggi: u32,\n}\n\nimpl PersegiPanjang {\n    // &self: hanya membaca field\n    fn luas(&self) -> u32 {\n        self.lebar * self.tinggi\n    }\n\n    fn bisa_muat(&self, lain: &PersegiPanjang) -> bool {\n        self.lebar > lain.lebar && self.tinggi > lain.tinggi\n    }\n\n    // &mut self: mengubah instance\n    fn skala(&mut self, faktor: u32) {\n        self.lebar *= faktor;\n        self.tinggi *= faktor;\n    }\n}\n\nfn main() {\n    let mut p = PersegiPanjang { lebar: 30, tinggi: 50 };\n    let kecil = PersegiPanjang { lebar: 10, tinggi: 40 };\n\n    println!(\"luas: {}\", p.luas());          // 1500\n    println!(\"muat kecil? {}\", p.bisa_muat(&kecil)); // true\n\n    p.skala(2);\n    println!(\"setelah diskala: {:?}\", p);     // lebar 60, tinggi 100\n}\n",
    "quiz": {
      "question": "Di dalam `impl PersegiPanjang` terdapat associated function `fn persegi(ukuran: u32) -> Self`. Bagaimana cara memanggilnya dengan benar dari `main`?",
      "options": [
        "PersegiPanjang.persegi(15) — melalui nama tipe dengan titik",
        "new PersegiPanjang(15) — memakai kata kunci new",
        "p.persegi(15) — melalui instance yang sudah ada",
        "PersegiPanjang::persegi(15) — melalui nama tipe dengan sintaks jalur ::"
      ],
      "correct": 3,
      "explanation": "Associated function tidak memiliki parameter self, jadi tidak bisa dipanggil lewat instance dengan sintaks titik. Ia dipanggil melalui nama tipenya memakai sintaks jalur `Tipe::fungsi()`, sama seperti `String::from(\"...\")`. Rust tidak memiliki kata kunci `new`; `new` hanyalah nama konvensional untuk associated function konstruktor."
    }
  },
  {
    "id": 16,
    "slug": "M03-L04",
    "title": "Rich Enums: Membawa Data di Tiap Varian",
    "module": "Structs, Enums, & Pattern Matching",
    "moduleId": 3,
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M03-L04.md",
    "code": "enum AlamatIp {\n    V4(u8, u8, u8, u8),\n    V6(String),\n}\n\nfn main() {\n    let lokal = AlamatIp::V4(127, 0, 0, 1);\n    let loopback_v6 = AlamatIp::V6(String::from(\"::1\"));\n\n    match lokal {\n        AlamatIp::V4(a, b, c, d) => println!(\"IPv4: {}.{}.{}.{}\", a, b, c, d),\n        AlamatIp::V6(s) => println!(\"IPv6: {}\", s),\n    }\n    match loopback_v6 {\n        AlamatIp::V4(a, b, c, d) => println!(\"IPv4: {}.{}.{}.{}\", a, b, c, d),\n        AlamatIp::V6(s) => println!(\"IPv6: {}\", s),\n    }\n}\n",
    "quiz": {
      "question": "Enum memiliki varian struct-like `Pindah { x: i32, y: i32 }`. Pola match yang benar untuk membongkar kedua field-nya adalah…",
      "options": [
        "Pesan::Pindah => x, y — memakai panah lengan match",
        "Pesan::Pindah[x, y] — kurung siku seperti indeks array",
        "Pesan::Pindah { x, y } — kurung kurawal dengan nama field yang diikat",
        "Pesan::Pindah(x, y) — kurung biasa seperti tuple variant"
      ],
      "correct": 2,
      "explanation": "Varian struct-like dibongkar dengan kurung kurawal dan nama field: `Pesan::Pindah { x, y }` mengikat field x dan y ke variabel lokal. Kurung biasa `(x, y)` hanya untuk tuple variant; mencampur keduanya menghasilkan error kompilasi."
    }
  },
  {
    "id": 17,
    "slug": "M03-L05",
    "title": "Option<T>: Pengganti Aman untuk Null",
    "module": "Structs, Enums, & Pattern Matching",
    "moduleId": 3,
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M03-L05.md",
    "code": "enum Option<T> {\n    None,\n    Some(T),\n}\n",
    "quiz": {
      "question": "Kita punya `nama: Option<String>` dan ingin mendapatkan huruf pertamanya sebagai `Option<char>` memakai `nama.chars().next()` pada isinya. Method Option yang tepat agar hasilnya tidak menjadi `Option<Option<char>>` adalah…",
      "options": [
        "and_then, karena fungsi yang diberikan mengembalikan Option dan hasilnya diratakan",
        "unwrap_or, karena ia mengganti None dengan nilai cadangan",
        "map, karena ia menerapkan fungsi apa pun pada isi Some",
        "filter, karena ia membuang nilai yang tidak memenuhi predikat"
      ],
      "correct": 0,
      "explanation": "chars().next() sendiri mengembalikan Option<char>. Memakai map akan membungkusnya lagi menjadi Option<Option<char>>. and_then dirancang untuk fungsi yang mengembalikan Option: ia meratakan hasilnya menjadi satu lapis Option<char>, dan None dari langkah mana pun merambat sebagai None."
    }
  },
  {
    "id": 18,
    "slug": "M03-L06",
    "title": "Pattern Matching: match Exhaustive & if let",
    "module": "Structs, Enums, & Pattern Matching",
    "moduleId": 3,
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M03-L06.md",
    "code": "#[derive(Debug)]\nenum Koin {\n    Sen,\n    LimaPuluh,\n    Seratus,\n    Kertas(u32), // nominal uang kertas\n}\n\nfn nilai_rupiah(koin: Koin) -> u32 {\n    match koin {\n        Koin::Sen => 100,\n        Koin::LimaPuluh => 50_000,\n        Koin::Seratus => 100_000,\n        Koin::Kertas(nominal) => nominal,\n    }\n}\n\nfn main() {\n    let total = nilai_rupiah(Koin::Seratus) + nilai_rupiah(Koin::Kertas(75_000));\n    println!(\"total: Rp{}\", total); // Rp175000\n}\n",
    "quiz": {
      "question": "Sebuah enum yang dipakai di banyak `match` ditambah satu varian baru, tetapi ada satu fungsi `match` yang lupa diperbarui dan tidak memiliki lengan `_`. Apa yang terjadi?",
      "options": [
        "Error kompilasi karena pola match tidak exhaustive — compiler menunjukkan varian yang belum tertangani",
        "Compiler menambahkan lengan kosong secara otomatis",
        "Program terkompilasi tetapi panic saat varian baru muncul di runtime",
        "Program tetap terkompilasi; varian baru diam-diam diabaikan"
      ],
      "correct": 0,
      "explanation": "match di Rust wajib exhaustive: compiler memeriksa semua kemungkinan nilai tercakup pola. Menambah varian enum akan memicu error kompilasi di setiap match yang belum menanganinya (dan tidak punya wildcard), sehingga titik-titik yang perlu diperbarui ditemukan sejak kompilasi, bukan sebagai bug runtime."
    }
  },
  {
    "id": 19,
    "slug": "M04-L01",
    "title": "Vector (Vec<T>): List Dinamis di Heap",
    "module": "Collections & Error Handling",
    "moduleId": 4,
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M04-L01.md",
    "code": "fn main() {\n    // Cara 1: Vec::new + anotasi tipe\n    let mut skor: Vec<i32> = Vec::new();\n    skor.push(80);\n    skor.push(95);\n    skor.push(70);\n\n    // Cara 2: makro vec! (tipe disimpulkan dari elemen)\n    let bahasa = vec![\"Rust\", \"Go\", \"Kotlin\"];\n\n    println!(\"skor = {:?}\", skor);       // skor = [80, 95, 70]\n    println!(\"bahasa = {:?}\", bahasa);   // bahasa = [\"Rust\", \"Go\", \"Kotlin\"]\n\n    // pop() mengeluarkan elemen terakhir sebagai Option<T>\n    let terakhir = skor.pop();\n    println!(\"pop = {:?}, sisa = {:?}\", terakhir, skor);\n    // pop = Some(70), sisa = [80, 95]\n}\n",
    "quiz": {
      "question": "Apa perbedaan perilaku antara `v[10]` dan `v.get(10)` pada sebuah `Vec` yang hanya memiliki 3 elemen?",
      "options": [
        "Keduanya menyebabkan panic",
        "`v[10]` mengembalikan nilai default, sedangkan `v.get(10)` menyebabkan panic",
        "`v[10]` menyebabkan panic, sedangkan `v.get(10)` mengembalikan `None`",
        "Keduanya mengembalikan None"
      ],
      "correct": 2,
      "explanation": "Indexing dengan [] bersifat tegas: indeks di luar batas memicu panic. Method get dirancang aman untuk indeks yang tidak pasti karena mengembalikan Option<&T>, sehingga get(10) menghasilkan None tanpa menghentikan program."
    }
  },
  {
    "id": 20,
    "slug": "M04-L02",
    "title": "String & &str: Manipulasi Teks UTF-8",
    "module": "Collections & Error Handling",
    "moduleId": 4,
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M04-L02.md",
    "code": "fn sapa(nama: &str) -> String {\n    // format! membuat String baru tanpa mengambil kepemilikan argumen\n    format!(\"Halo, {nama}!\")\n}\n\nfn main() {\n    let mut s = String::from(\"halo\"); // String dari literal\n    s.push_str(\", dunia\");            // menambahkan &str, meminjam saja\n    s.push('!');                      // push menambahkan satu char\n    println!(\"{s}\");                  // halo, dunia!\n\n    let literal: &str = \"Rust\";       // &str pinjaman\n    println!(\"{}\", sapa(literal));    // Halo, Rust!\n    println!(\"{}\", sapa(&s));         // &String otomatis menjadi &str (deref coercion)\n}\n",
    "quiz": {
      "question": "Mengapa kode `let c = &teks[0];` ditolak oleh compiler Rust untuk sebuah `String`?",
      "options": [
        "Karena &str dan String tidak boleh dicampur dalam satu program",
        "Karena string adalah byte UTF-8 dengan karakter berukuran variabel, sehingga indeks tunggal tidak selalu menunjuk ke satu karakter yang utuh",
        "Karena String tidak mendukung operasi slice sama sekali",
        "Karena indeks String di Rust dimulai dari 1, bukan 0"
      ],
      "correct": 1,
      "explanation": "Karakter Unicode dalam UTF-8 memakan 1 sampai 4 byte, jadi indeks byte tidak setara dengan indeks karakter. Rust melarang indexing langsung agar programmer tidak secara diam-diam memotong karakter multibyte; gunakan chars() untuk iterasi per karakter."
    }
  },
  {
    "id": 21,
    "slug": "M04-L03",
    "title": "HashMap<K, V>: Koleksi Key-Value Asosiatif",
    "module": "Collections & Error Handling",
    "moduleId": 4,
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M04-L03.md",
    "code": "use std::collections::HashMap;\n\nfn main() {\n    let mut skor = HashMap::new();\n    skor.insert(String::from(\"Biru\"), 10);\n    skor.insert(String::from(\"Kuning\"), 50);\n\n    // get mengembalikan Option<&V>; .copied() mengubahnya menjadi Option<V>\n    let tim = String::from(\"Biru\");\n    let nilai = skor.get(&tim).copied().unwrap_or(0);\n    println!(\"skor Biru = {nilai}\"); // skor Biru = 10\n\n    // Iterasi: urutan TIDAK dijamin\n    for (kunci, nilai) in &skor {\n        println!(\"{kunci}: {nilai}\");\n    }\n}\n",
    "quiz": {
      "question": "Apa yang dilakukan pola `let c = hitung.entry(kata).or_insert(0); *c += 1;` pada sebuah HashMap?",
      "options": [
        "Menghapus key lalu menyisipkannya kembali",
        "Mengambil referensi mutable ke nilai key tersebut — menyisipkan 0 dulu bila key belum ada — lalu menaikkannya satu",
        "Selalu menimpa nilai lama dengan 0 lalu menambahkannya",
        "Menyisipkan 0 hanya jika key sudah ada sebelumnya"
      ],
      "correct": 1,
      "explanation": "entry memeriksa keberadaan key dalam satu kali pencarian hash. or_insert mengembalikan &mut V: nilai yang sudah ada bila key terdaftar, atau nilai default yang baru disisipkan bila belum. Mendereferensi dan menaikkan nilai itulah pola penghitung frekuensi kata."
    }
  },
  {
    "id": 22,
    "slug": "M04-L04",
    "title": "Unrecoverable Errors dengan panic!",
    "module": "Collections & Error Handling",
    "moduleId": 4,
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M04-L04.md",
    "code": "fn main() {\n    let v = vec![1, 2, 3];\n\n    // Indexing di luar batas memicu panic secara implisit\n    let elemen = v[99];\n    println!(\"{elemen}\");\n}\n",
    "quiz": {
      "question": "Kapan `panic!` merupakan respons yang tepat dalam program Rust?",
      "options": [
        "Ketika file yang diminta pengguna tidak ditemukan",
        "Ketika koneksi jaringan terputus di tengah permintaan",
        "Ketika input pengguna gagal diparse menjadi angka",
        "Ketika invariant program dilanggar atau terjadi bug yang membuat kelanjutan eksekusi tidak bermakna"
      ],
      "correct": 3,
      "explanation": "Panic menandakan keadaan yang tidak seharusnya terjadi — bug atau invariant yang dilanggar — dan menghentikan thread sambil meng-unwind stack. Kegagalan yang dapat diperkirakan seperti file tidak ada, input buruk, atau jaringan putus adalah recoverable error yang harus dimodelkan dengan Result."
    }
  },
  {
    "id": 23,
    "slug": "M04-L05",
    "title": "Result<T, E>: Penanganan Recoverable Error",
    "module": "Collections & Error Handling",
    "moduleId": 4,
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M04-L05.md",
    "code": "enum Result<T, E> {\n    Ok(T),\n    Err(E),\n}\n",
    "quiz": {
      "question": "Sebuah fungsi membuka berkas dan hanya ingin membuat berkas baru bila kegagalannya karena berkas belum ada. Mekanisme apa yang dipakai untuk membedakan jenis kegagalan itu?",
      "options": [
        "Memeriksa `error.kind()` dan mencocokkannya dengan `ErrorKind::NotFound`",
        "Membandingkan pesan error sebagai string",
        "Memanggil unwrap() lalu menangkap panic-nya",
        "Mencoba File::create terlebih dahulu sebelum File::open"
      ],
      "correct": 0,
      "explanation": "io::Error menyediakan method kind() yang mengembalikan enum ErrorKind. Dengan mencocokkan ErrorKind::NotFound, program dapat membuat berkas baru khusus untuk kasus itu, sementara jenis error lain seperti PermissionDenied diteruskan sebagai kegagalan."
    }
  },
  {
    "id": 24,
    "slug": "M04-L06",
    "title": "Error Propagation & Operator Tanda Tanya (?)",
    "module": "Collections & Error Handling",
    "moduleId": 4,
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M04-L06.md",
    "code": "use std::fs::File;\nuse std::io::{self, Read};\n\nfn baca_username_dari_file() -> Result<String, io::Error> {\n    let hasil_buka = File::open(\"username.txt\");\n\n    let mut berkas = match hasil_buka {\n        Ok(file) => file,\n        Err(e) => return Err(e), // teruskan error ke pemanggil\n    };\n\n    let mut nama = String::new();\n    match berkas.read_to_string(&mut nama) {\n        Ok(_) => Ok(nama),\n        Err(e) => Err(e),\n    }\n}\n\nfn main() {\n    match baca_username_dari_file() {\n        Ok(nama) => println!(\"username: {nama}\"),\n        Err(e) => println!(\"tidak dapat membaca username: {e}\"),\n    }\n}\n",
    "quiz": {
      "question": "Apa yang terjadi saat operator `?` diterapkan pada ekspresi yang bernilai `Err(e)` di dalam fungsi yang mengembalikan `Result<T, io::Error>`?",
      "options": [
        "Program langsung panic dengan pesan e",
        "Fungsi segera return dengan `Err(e)` — setelah e dikonversi ke tipe error fungsi bila perlu melalui trait `From`",
        "Nilai e diabaikan dan eksekusi berlanjut dengan nilai default T",
        "Error ditulis ke log lalu fungsi mencoba ulang operasi tersebut"
      ],
      "correct": 1,
      "explanation": "Operator ? adalah singkatan dari pola match propagasi: Ok diekstrak isinya, sedangkan Err membuat fungsi langsung mengembalikan error itu ke pemanggil. Bila tipe error sumber berbeda, ? mengonversinya secara otomatis menggunakan implementasi trait From."
    }
  },
  {
    "id": 25,
    "slug": "M05-L01",
    "title": "Generic Data Types pada Fungsi & Struct",
    "module": "Generics, Traits, & Lifetimes",
    "moduleId": 5,
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M05-L01.md",
    "code": "fn largest<T: PartialOrd>(list: &[T]) -> &T {\n    let mut terbesar = &list[0];\n\n    for item in list {\n        if item > terbesar {\n            terbesar = item;\n        }\n    }\n\n    terbesar\n}\n\nfn main() {\n    let angka = vec![34, 50, 25, 100, 65];\n    println!(\"Angka terbesar: {}\", largest(&angka)); // 100\n\n    let karakter = vec!['y', 'm', 'a', 'q'];\n    println!(\"Karakter terbesar: {}\", largest(&karakter)); // y\n}\n",
    "quiz": {
      "question": "Mengapa fungsi `fn terbesar<T>(list: &[T]) -> &T` yang membandingkan elemen dengan operator `>` ditolak kompiler, dan bagaimana memperbaikinya?",
      "options": [
        "Karena slice tidak bisa diiterasi secara generik; ubah parameter menjadi `Vec<T>`",
        "Karena kompiler tidak tahu apakah `T` bisa dibandingkan; tambahkan trait bound `T: PartialOrd` pada deklarasi fungsi",
        "Karena fungsi generik tidak boleh mengembalikan referensi; ubah nilai kembalian menjadi `T`",
        "Karena parameter tipe harus selalu berupa huruf `T`; ganti dengan nama tipe konkret seperti `i32`"
      ],
      "correct": 1,
      "explanation": "Di dalam fungsi generik, operasi hanya boleh dilakukan bila dijamin trait bound. Operator `>` disediakan oleh trait `PartialOrd`, jadi tanda tangannya harus `fn terbesar<T: PartialOrd>(list: &[T]) -> &T`. Bound diperiksa saat definisi fungsi ditulis, bukan saat pemanggilan."
    }
  },
  {
    "id": 26,
    "slug": "M05-L02",
    "title": "Traits: Mendefinisikan Shared Behavior",
    "module": "Generics, Traits, & Lifetimes",
    "moduleId": 5,
    "duration": "25 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M05-L02.md",
    "code": "pub trait Summary {\n    fn summarize(&self) -> String;\n}\n\npub struct NewsArticle {\n    pub headline: String,\n    pub location: String,\n    pub author: String,\n    pub content: String,\n}\n\nimpl Summary for NewsArticle {\n    fn summarize(&self) -> String {\n        format!(\"{}, oleh {} ({})\", self.headline, self.author, self.location)\n    }\n}\n\npub struct Tweet {\n    pub username: String,\n    pub content: String,\n    pub reply: bool,\n    pub retweet: bool,\n}\n\nimpl Summary for Tweet {\n    fn summarize(&self) -> String {\n        format!(\"{}: {}\", self.username, self.content)\n    }\n}\n\nfn main() {\n    let artikel = NewsArticle {\n        headline: String::from(\"Rust 1.85 Rilis dengan Edition 2024\"),\n        location: String::from(\"Jakarta\"),\n        author: String::from(\"Sari\"),\n        content: String::from(\"Isi berita lengkap...\"),\n    };\n    let cuitan = Tweet {\n        username: String::from(\"rustacean_id\"),\n        content: String::from(\"Traits itu keren!\"),\n        reply: false,\n        retweet: false,\n    };\n\n    println!(\"{}\", artikel.summarize());\n    println!(\"{}\", cuitan.summarize());\n}\n",
    "quiz": {
      "question": "Trait `Summary` memiliki method `summarize_author(&self) -> String` tanpa badan dan method `summarize(&self) -> String` dengan badan default yang memanggil `summarize_author`. Apa kewajiban tipe yang mengimplementasikan `Summary`?",
      "options": [
        "Tidak wajib mengimplementasikan apa pun karena trait sudah punya method default",
        "Wajib mengimplementasikan kedua method karena method default tidak pernah dipakai otomatis",
        "Wajib mengimplementasikan `summarize`; `summarize_author` akan dibuat otomatis oleh kompiler",
        "Wajib mengimplementasikan `summarize_author`; `summarize` boleh tidak ditulis dan akan memakai implementasi default"
      ],
      "correct": 3,
      "explanation": "Method tanpa badan default wajib diisi oleh setiap pengimplementasi, sedangkan method dengan badan default otomatis tersedia dan hanya ditulis ulang bila ingin ditimpa. Di sini `summarize` default memanggil `summarize_author`, jadi mengisi `summarize_author` saja sudah membuat keduanya berfungsi."
    }
  },
  {
    "id": 27,
    "slug": "M05-L03",
    "title": "Trait Bounds & Klausa where",
    "module": "Generics, Traits, & Lifetimes",
    "moduleId": 5,
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M05-L03.md",
    "code": "pub fn notify<T: Summary>(item: &T) {\n    println!(\"Berita hangat! {}\", item.summarize());\n}\n",
    "quiz": {
      "question": "Sebuah struct didefinisikan sebagai `struct Pair<T> { x: T, y: T }` dengan blok `impl<T: Display + PartialOrd> Pair<T>` yang berisi method `tampilkan_terbesar`. Kapan method itu tersedia?",
      "options": [
        "Hanya bila tipe konkret yang mengisi `T` mengimplementasikan `Display` dan `PartialOrd`; untuk tipe lain method tersebut tidak ada",
        "Hanya untuk `Pair<i32>` dan `Pair<f64>` karena hanya tipe numerik yang bisa dibandingkan",
        "Tidak pernah tersedia, karena trait bound tidak boleh ditaruh pada blok `impl`",
        "Selalu tersedia untuk semua `Pair<T>`, karena bound hanya diperiksa saat method dipanggil dan diabaikan bila tidak memenuhi"
      ],
      "correct": 0,
      "explanation": "Ini adalah implementasi bersyarat (conditionally implement methods): blok `impl` dengan bound membuat method-nya hanya eksis untuk instans yang parameter tipenya memenuhi bound. `Pair::new` dari blok `impl<T>` tanpa bound tetap tersedia untuk semua `T`, tetapi `tampilkan_terbesar` hanya untuk `T: Display + PartialOrd`."
    }
  },
  {
    "id": 28,
    "slug": "M05-L04",
    "title": "Traits Standar: Debug, Clone, Copy, Display",
    "module": "Generics, Traits, & Lifetimes",
    "moduleId": 5,
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M05-L04.md",
    "code": "#[derive(Debug)]\nstruct Transaksi {\n    id: u64,\n    nominal: i64,\n    berhasil: bool,\n}\n\nfn main() {\n    let t = Transaksi { id: 7, nominal: 250_000, berhasil: true };\n\n    println!(\"{:?}\", t);\n    // Transaksi { id: 7, nominal: 250000, berhasil: true }\n\n    println!(\"{:#?}\", t);\n    // Transaksi {\n    //     id: 7,\n    //     nominal: 250000,\n    //     berhasil: true,\n    // }\n}\n",
    "quiz": {
      "question": "Manakah pernyataan yang BENAR tentang hubungan `Clone`, `Copy`, dan `Display` pada tipe standar Rust?",
      "options": [
        "Struct yang berisi `String` boleh menjadi `Copy` karena `String` sendiri mengimplementasikan `Copy`",
        "`Display` bisa di-derive seperti `Debug`, tetapi hasilnya hanya untuk debugging",
        "Tipe hanya boleh menjadi `Copy` bila semua field-nya `Copy` dan ia juga `Clone`; sedangkan `Display` tidak bisa di-derive dan harus diimplementasikan manual",
        "`Copy` dan `Clone` adalah trait yang sama; derive salah satu otomatis memberi yang lain tanpa syarat"
      ],
      "correct": 2,
      "explanation": "`Copy` mensyaratkan `Clone` dan hanya sah bila seluruh field bertipe `Copy` — `String` mengelola heap dan bukan `Copy`, jadi struct berisi `String` tidak bisa `Copy`. `Debug` dapat di-derive, tetapi `Display` adalah format resmi untuk pengguna akhir sehingga wajib ditulis manual lewat `impl fmt::Display`."
    }
  },
  {
    "id": 29,
    "slug": "M05-L05",
    "title": "Lifetime Annotations ('a) & Validasi Referensi",
    "module": "Generics, Traits, & Lifetimes",
    "moduleId": 5,
    "duration": "25 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M05-L05.md",
    "code": "fn main() {\n    let r;\n\n    {\n        let x = 5;\n        r = &x; // ERROR: x tidak hidup cukup lama\n    } // x dibebaskan di sini\n\n    println!(\"r: {}\", r);\n}\n",
    "quiz": {
      "question": "Fungsi ditulis sebagai `fn longest<'a>(x: &'a str, y: &'a str) -> &'a str`. Pemanggil menyimpan hasil `longest` ke variabel yang dipakai setelah salah satu string masukan (yang lebih pendek umurnya) keluar dari cakupan. Apa yang terjadi?",
      "options": [
        "Kompiler mengubah nilai kembalian menjadi `String` owned agar tetap aman",
        "Kompiler menolak program: lifetime nilai kembalian dibatasi irisan lifetime kedua masukan, sehingga hasilnya ikut tidak valid setelah masukan berumur pendek dibebaskan",
        "Program mengalami panic saat runtime ketika hasil yang sudah tidak valid dibaca",
        "Program berjalan normal karena anotasi `'a` memperpanjang umur string masukan secara otomatis"
      ],
      "correct": 1,
      "explanation": "Anotasi `'a` menyatakan nilai kembalian hidup selama irisan (yang terpendek) dari lifetime `x` dan `y`. Anotasi tidak memperpanjang umur data apa pun — ia hanya memberi borrow checker informasi untuk membuktikan keamanan, dan bukti itu gagal di sini sehingga kode ditolak saat kompilasi, bukan gagal di runtime."
    }
  },
  {
    "id": 30,
    "slug": "M05-L06",
    "title": "Lifetime Elision Rules & 'static Lifetime",
    "module": "Generics, Traits, & Lifetimes",
    "moduleId": 5,
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M05-L06.md",
    "code": "fn kata_pertama(s: &str) -> &str {\n    let bytes = s.as_bytes();\n\n    for (i, &item) in bytes.iter().enumerate() {\n        if item == b' ' {\n            return &s[0..i];\n        }\n    }\n\n    &s[..]\n}\n\nfn main() {\n    let kalimat = String::from(\"halo dunia rust\");\n    println!(\"{}\", kata_pertama(&kalimat)); // halo\n}\n",
    "quiz": {
      "question": "Mengapa fungsi `fn kata_pertama(s: &str) -> &str` dapat dikompilasi tanpa anotasi lifetime, sedangkan `fn longest(x: &str, y: &str) -> &str` tidak bisa?",
      "options": [
        "Karena `longest` memakai dua parameter bernama berbeda, dan elision hanya bekerja bila nama parameter sama",
        "Karena aturan elision kedua: bila hanya ada satu lifetime masukan, lifetime itu diberikan ke nilai kembalian; `longest` punya dua lifetime masukan tanpa `&self`, jadi kompiler tidak bisa menentukan keluaran terikat ke masukan yang mana",
        "Karena `kata_pertama` mengembalikan potongan dari parameternya, sedangkan `longest` mengembalikan nilai baru",
        "Karena nama parameter `s` dikenali kompiler sebagai pola khusus yang bebas lifetime"
      ],
      "correct": 1,
      "explanation": "Tiga aturan elision diterapkan berurutan: setiap referensi masukan mendapat lifetime sendiri; satu lifetime masukan tunggal diwariskan ke keluaran (kasus `kata_pertama`); dan pada method, lifetime `&self` diwariskan ke keluaran. `longest` tidak memenuhi aturan kedua maupun ketiga, sehingga anotasi `<'a>` eksplisit wajib ditulis."
    }
  },
  {
    "id": 31,
    "slug": "M06-L01",
    "title": "Closures: Anonymous Functions & Scope Capture",
    "module": "Functional Features & Smart Pointers",
    "moduleId": 6,
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M06-L01.md",
    "code": "fn main() {\n    let faktor = 3;\n\n    // Closure menangkap `faktor` dari scope sekitarnya.\n    // Tipe parameter dan kembalian disimpulkan otomatis oleh compiler.\n    let kali = |x: i32| x * faktor;\n\n    println!(\"5 x {} = {}\", faktor, kali(5)); // 5 x 3 = 15\n\n    // Fungsi biasa TIDAK bisa mengakses `faktor`:\n    // fn kali_fn(x: i32) -> i32 { x * faktor } // ERROR: tidak dikenal\n}\n",
    "quiz": {
      "question": "Sebuah closure memindahkan nilai String yang ditangkapnya keluar dari badan closure (misalnya mengembalikannya). Trait paling longgar apa yang dijamin diimplementasikan closure tersebut, dan berapa kali ia boleh dipanggil?",
      "options": [
        "FnOnce — hanya dijamin bisa dipanggil satu kali",
        "Fn — boleh dipanggil berulang kali tanpa mengubah tangkapannya",
        "Tidak mengimplementasikan trait Fn mana pun karena menangkap berdasarkan nilai",
        "FnMut — boleh dipanggil berulang kali sambil mengubah tangkapannya"
      ],
      "correct": 0,
      "explanation": "Semua closure mengimplementasikan FnOnce. Closure yang memindahkan nilai tangkapannya keluar dari badan tidak bisa dipanggil kedua kalinya karena nilainya sudah pergi, jadi ia hanya FnOnce — bukan FnMut apalagi Fn."
    }
  },
  {
    "id": 32,
    "slug": "M06-L02",
    "title": "Iterators & Zero-Cost Pipeline Adapters",
    "module": "Functional Features & Smart Pointers",
    "moduleId": 6,
    "duration": "25 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M06-L02.md",
    "code": "trait Iterator {\n    type Item;\n    fn next(&mut self) -> Option<Self::Item>;\n    // ... puluhan metode bawaan lainnya\n}\n",
    "quiz": {
      "question": "Kode berikut dijalankan: let hasil = vec![1, 2, 3].iter().map(|x| x * 10); — tanpa ada pemanggilan berikutnya pada `hasil`. Apa yang terjadi pada closure di dalam map?",
      "options": [
        "Closure berjalan tiga kali dan hasilnya dibuang",
        "Program panic karena iterator tidak dikonsumsi",
        "Closure berjalan satu kali untuk elemen pertama sebagai pemeriksaan",
        "Closure tidak berjalan sama sekali karena iterator bersifat lazy dan tidak ada consumer"
      ],
      "correct": 3,
      "explanation": "Adapter seperti map hanya membangun iterator baru; tidak ada pekerjaan yang dilakukan sampai consumer seperti collect, sum, atau loop for menarik nilai lewat next(). Tanpa consumer, closure tidak pernah dieksekusi (compiler bahkan memberi peringatan unused must_use)."
    }
  },
  {
    "id": 33,
    "slug": "M06-L03",
    "title": "Box<T>: Smart Pointer untuk Alokasi Heap",
    "module": "Functional Features & Smart Pointers",
    "moduleId": 6,
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M06-L03.md",
    "code": "fn main() {\n    // Nilai kecil pun bisa di-box; data-nya hidup di heap,\n    // yang tinggal di stack hanya pointer-nya (8 byte di platform 64-bit).\n    let b = Box::new(42);\n    println!(\"nilai di heap: {}\", b); // deref otomatis saat dibaca\n\n    // Ukuran membuktikan perbedaan stack vs heap untuk array besar:\n    let tumpukan: [i64; 4] = [1, 2, 3, 4];\n    let heap: Box<[i64; 4]> = Box::new([1, 2, 3, 4]);\n    println!(\"array stack: {:?}\", tumpukan);\n    println!(\"array heap : {:?}\", heap);\n\n    // Memindahkan Box hanya menyalin pointer, bukan 1 MB data.\n    let besar = Box::new([0u8; 1_000_000]);\n    let dipindah = besar; // move murah: 8 byte\n    println!(\"byte pertama: {}\", dipindah[0]);\n} // `dipindah` keluar scope -> 1 MB di heap dibebaskan di sini\n",
    "quiz": {
      "question": "Mengapa definisi enum List { Cons(i32, List), Nil } ditolak compiler, dan bagaimana Box memperbaikinya?",
      "options": [
        "Karena List memerlukan lifetime eksplisit, dan Box menyediakannya secara otomatis",
        "Karena i32 tidak bisa disimpan di dalam enum, dan Box memindahkannya ke stack",
        "Karena ukurannya tak hingga: Cons mengandung List lain tanpa batas; Box memutus rantai itu karena yang disimpan inline hanya pointer berukuran tetap",
        "Karena enum tidak boleh memiliki varian rekursif dalam kondisi apa pun, dan Box mengubahnya menjadi struct"
      ],
      "correct": 2,
      "explanation": "Tipe rekursif langsung berukuran tak hingga sehingga compiler tidak bisa menghitung ukurannya (recursive type has infinite size). Membungkus lanjutan list dengan Box<List> membuat ukuran Cons terhitung: i32 ditambah satu pointer yang ukurannya selalu tetap."
    }
  },
  {
    "id": 34,
    "slug": "M06-L04",
    "title": "Deref Coercion & Drop Trait",
    "module": "Functional Features & Smart Pointers",
    "moduleId": 6,
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M06-L04.md",
    "code": "use std::ops::Deref;\n\nstruct KotakSaya<T>(T);\n\nimpl<T> KotakSaya<T> {\n    fn new(x: T) -> Self {\n        KotakSaya(x)\n    }\n}\n\nimpl<T> Deref for KotakSaya<T> {\n    type Target = T;\n\n    fn deref(&self) -> &Self::Target {\n        &self.0\n    }\n}\n\nfn main() {\n    let x = 5;\n    let y = KotakSaya::new(5);\n\n    assert_eq!(5, x);\n    // `*y` sebenarnya `*(y.deref())` -> mengarah ke i32 di dalamnya.\n    assert_eq!(5, *y);\n    println!(\"deref bekerja: {} == {}\", x, *y);\n\n    let b = Box::new(String::from(\"Rust\"));\n    // Method milik String langsung bisa dipanggil pada Box<String>.\n    println!(\"panjang: {}\", b.len()); // 4\n}\n",
    "quiz": {
      "question": "Anda memegang sebuah nilai yang mengimplementasikan trait Drop dan ingin membebaskannya sekarang, bukan menunggu akhir scope. Cara yang benar adalah…",
      "options": [
        "Memanggil nilai = None agar compiler men-drop-nya",
        "Memakai std::mem::drop(nilai) yang mengambil kepemilikan nilai lalu membiarkannya keluar scope",
        "Mengikatnya ke variabel bernama underscore: let _x = nilai;",
        "Memanggil metodenya langsung: nilai.drop();"
      ],
      "correct": 1,
      "explanation": "Memanggil drop() secara manual dilarang compiler karena akan menyebabkan double free saat drop otomatis tetap dijalankan. Fungsi std::mem::drop mengambil kepemilikan nilai dan men-drop-nya di dalam fungsi itu — itulah cara resmi membebaskan nilai lebih awal."
    }
  },
  {
    "id": 35,
    "slug": "M06-L05",
    "title": "Rc<T>: Reference Counting Single-Threaded",
    "module": "Functional Features & Smart Pointers",
    "moduleId": 6,
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M06-L05.md",
    "code": "use std::rc::Rc;\n\nfn main() {\n    let a = Rc::new(String::from(\"data bersama\"));\n    println!(\"count setelah dibuat : {}\", Rc::strong_count(&a)); // 1\n\n    let b = Rc::clone(&a); // bukan clone data, hanya +1 referensi\n    println!(\"count setelah clone b: {}\", Rc::strong_count(&a)); // 2\n\n    {\n        let c = Rc::clone(&a);\n        println!(\"count di dalam blok : {}\", Rc::strong_count(&a)); // 3\n        println!(\"c membaca: {}\", c);\n    } // c di-drop di sini, count turun lagi\n\n    println!(\"count setelah blok   : {}\", Rc::strong_count(&a)); // 2\n    println!(\"a dan b sama-sama membaca: {} | {}\", a, b);\n} // b lalu a di-drop; saat count menyentuh 0, String dibebaskan\n",
    "quiz": {
      "question": "Apa yang sebenarnya dilakukan Rc::clone(&a), dan kapan data di dalam Rc dibebaskan?",
      "options": [
        "Hanya menaikkan penghitung referensi tanpa menyalin data; data bebas saat penghitung strong mencapai nol",
        "Memindahkan kepemilikan dari a sehingga a tidak valid lagi; data bebas saat clone di-drop",
        "Membuat referensi lemah (Weak) yang tidak memengaruhi umur data sama sekali",
        "Menyalin seluruh data sehingga setiap Rc punya salinan independen; data bebas saat pemiliknya keluar scope"
      ],
      "correct": 0,
      "explanation": "Rc::clone murah karena hanya menaikkan strong count dan mengembalikan pointer baru ke data yang sama — data tidak disalin. Nilai di heap baru dibebaskan ketika Rc terakhir di-drop dan hitungan mencapai nol. Referensi lemah dibuat dengan Rc::downgrade, bukan clone."
    }
  },
  {
    "id": 36,
    "slug": "M06-L06",
    "title": "RefCell<T> & Pola Interior Mutability",
    "module": "Functional Features & Smart Pointers",
    "moduleId": 6,
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M06-L06.md",
    "code": "use std::cell::RefCell;\n\nfn main() {\n    // Nilai ini tidak dideklarasikan `mut`, tetapi isinya bisa berubah\n    // karena RefCell menegakkan aturan pinjam secara internal.\n    let saldo = RefCell::new(100);\n\n    // Pinjam berubah secara runtime untuk mengubah isi.\n    *saldo.borrow_mut() += 50;\n    println!(\"saldo setelah setor: {}\", saldo.borrow()); // 150\n\n    // Ref dan RefMut adalah smart pointer sementara:\n    // pinjam berakhir otomatis saat keduanya di-drop.\n    let bacaan = saldo.borrow();\n    println!(\"dibaca lewat Ref: {}\", *bacaan);\n    drop(bacaan); // akhiri pinjam bersama secara eksplisit\n\n    *saldo.borrow_mut() -= 30;\n    println!(\"saldo akhir: {}\", saldo.borrow()); // 120\n}\n",
    "quiz": {
      "question": "Program memakai RefCell<Vec<i32>>. Sebuah RefMut hasil borrow_mut() masih hidup, lalu kode memanggil borrow() pada RefCell yang sama. Apa yang terjadi?",
      "options": [
        "Error kompilasi, karena borrow checker menolaknya seperti referensi biasa",
        "Panic saat runtime dengan pesan 'already borrowed: BorrowMutError'",
        "borrow() berhasil tetapi membaca salinan lama data (snapshot)",
        "borrow() menunggu sampai RefMut dilepas, seperti mutex"
      ],
      "correct": 1,
      "explanation": "RefCell memindahkan penegakan aturan pinjam ke runtime. Meminjam secara bersama saat pinjam eksklusif masih aktif melanggar aturan itu, sehingga program panic dengan BorrowMutError. RefCell tidak memblokir seperti mutex, dan compiler tidak bisa menolaknya karena dari sudut pandang tipe, yang dipinjam hanyalah &RefCell itu sendiri."
    }
  },
  {
    "id": 37,
    "slug": "M07-L01",
    "title": "Native OS Threads dengan thread::spawn",
    "module": "Fearless Concurrency",
    "moduleId": 7,
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M07-L01.md",
    "code": "use std::thread;\nuse std::time::Duration;\n\nfn main() {\n    // Thread baru berjalan bersamaan dengan thread utama\n    let handle = thread::spawn(|| {\n        for i in 1..5 {\n            println!(\"thread spawn: hitungan {i}\");\n            thread::sleep(Duration::from_millis(1));\n        }\n    });\n\n    for i in 1..3 {\n        println!(\"thread utama: hitungan {i}\");\n        thread::sleep(Duration::from_millis(1));\n    }\n\n    // Tanpa join(), program bisa berakhir sebelum thread spawn selesai.\n    handle.join().unwrap();\n    println!(\"semua thread selesai\");\n}\n",
    "quiz": {
      "question": "Apa yang dikembalikan oleh `thread::spawn`, dan apa yang terjadi bila Anda memanggil `join()` pada nilai tersebut?",
      "options": [
        "Mengembalikan channel penerima; `join()` menutup channel agar thread berhenti",
        "Mengembalikan `JoinHandle<T>`; `join()` memblokir thread pemanggil sampai thread selesai dan mengembalikan nilai kembalian closure sebagai `Ok(T)`, atau `Err` bila thread tersebut panic",
        "Mengembalikan `Result<(), ()>`; `join()` menghentikan paksa thread yang sedang berjalan",
        "Mengembalikan `ThreadId`; `join()` hanya memeriksa apakah thread masih berjalan tanpa memblokir"
      ],
      "correct": 1,
      "explanation": "`thread::spawn` mengembalikan `JoinHandle<T>` dengan `T` adalah tipe nilai kembalian closure. `join()` memblokir pemanggil, lalu menghasilkan `Ok(T)` berisi nilai kembalian closure, atau `Err` bila thread mengalami panic — panic di satu thread tidak otomatis meruntuhkan thread lain."
    }
  },
  {
    "id": 38,
    "slug": "M07-L02",
    "title": "Transfer Kepemilikan Data dengan Closure move",
    "module": "Fearless Concurrency",
    "moduleId": 7,
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M07-L02.md",
    "code": "use std::thread;\n\nfn main() {\n    let pesan = String::from(\"halo dari thread utama\");\n\n    // ERROR E0373: closure mungkin hidup lebih lama dari fungsi saat ini,\n    // tetapi ia meminjam `pesan`\n    let handle = thread::spawn(|| {\n        println!(\"{pesan}\");\n    });\n\n    handle.join().unwrap();\n}\n",
    "quiz": {
      "question": "Closure pada `thread::spawn` yang memakai variabel `Vec<i32>` dari thread utama ditolak dengan error E0373. Perbaikan yang benar adalah…",
      "options": [
        "Menyalin vektor dengan `clone()` di dalam closure tanpa mengubah cara penangkapan variabel",
        "Mengubah `Vec<i32>` menjadi referensi `&'static Vec<i32>` dengan membocorkan memori lewat `Box::leak` di semua kasus",
        "Menambahkan `unsafe` di depan `thread::spawn` agar kompiler melewati pemeriksaan masa hidup",
        "Menambahkan kata kunci `move` sebelum closure agar kepemilikan variabel berpindah ke thread baru, dengan konsekuensi variabel asal tidak bisa dipakai lagi di thread utama"
      ],
      "correct": 3,
      "explanation": "`thread::spawn` menuntut closure `'static` karena masa hidup thread tidak dapat dibuktikan kompiler. Kata kunci `move` memindahkan kepemilikan variabel yang ditangkap ke dalam closure, sehingga tidak ada referensi yang menggantung. Konsekuensinya, variabel asal menjadi tidak valid di thread utama (error E0382 bila tetap dipakai)."
    }
  },
  {
    "id": 39,
    "slug": "M07-L03",
    "title": "Message Passing: Komunikasi via mpsc Channel",
    "module": "Fearless Concurrency",
    "moduleId": 7,
    "duration": "25 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M07-L03.md",
    "code": "use std::sync::mpsc;\nuse std::thread;\n\nfn main() {\n    let (tx, rx) = mpsc::channel();\n\n    thread::spawn(move || {\n        let pesan = String::from(\"halo dari thread pengirim\");\n        // send() mengambil kepemilikan `pesan`\n        tx.send(pesan).unwrap();\n        // println!(\"{pesan}\"); // ERROR: pesan sudah berpindah lewat channel\n    });\n\n    // recv() memblokir thread utama sampai pesan tiba\n    let diterima = rx.recv().unwrap();\n    println!(\"diterima: {diterima}\");\n}\n",
    "quiz": {
      "question": "Sebuah program memakai pola multi-producer: transmitter di-*clone* untuk 3 thread pekerja, lalu thread utama mengiterasi `for pesan in rx`. Program menggantung di akhir dan tidak pernah selesai. Penyebab paling mungkin adalah…",
      "options": [
        "Pesan dari transmitter hasil kloning tidak pernah sampai ke receiver",
        "Receiver hanya bisa menerima tepat 3 pesan karena ada 3 transmitter",
        "Transmitter asli di thread utama belum di-*drop*, sehingga channel tidak pernah tertutup dan iterasi terus menunggu pesan berikutnya",
        "Iterasi atas `rx` tidak diizinkan; receiver harus selalu dibaca dengan `recv()` satu per satu"
      ],
      "correct": 2,
      "explanation": "Iterasi atas receiver berhenti hanya ketika channel tertutup DAN antrean kosong. Channel tertutup ketika semua transmitter — termasuk yang asli di thread utama — telah di-drop. Lupa men-drop transmitter asli setelah mengkloningnya adalah penyebab klasik program menggantung di akhir."
    }
  },
  {
    "id": 40,
    "slug": "M07-L04",
    "title": "Shared State Concurrency: Mutex<T> & Arc<T>",
    "module": "Fearless Concurrency",
    "moduleId": 7,
    "duration": "25 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M07-L04.md",
    "code": "use std::sync::Mutex;\n\nfn main() {\n    let m = Mutex::new(5);\n\n    {\n        // lock() memblokir sampai kunci didapat,\n        // lalu mengembalikan MutexGuard (smart pointer ke data)\n        let mut angka = m.lock().unwrap();\n        *angka = 6;\n    } // guard di-drop di sini -> kunci otomatis terbuka\n\n    println!(\"m = {m:?}\"); // m = Mutex { data: 6, poisoned: false, .. }\n}\n",
    "quiz": {
      "question": "Mengapa pola berbagi penghitung ke banyak thread ditulis sebagai `Arc<Mutex<T>>`, dan bukan `Rc<Mutex<T>>` atau `Mutex<T>` saja?",
      "options": [
        "Karena `Arc<Mutex<T>>` membuat penguncian tidak diperlukan lagi; data bisa diakses langsung",
        "Karena `Rc` mengunci data secara otomatis sehingga tidak boleh digabung dengan `Mutex`",
        "`Arc` menyediakan kepemilikan bersama antar-thread dengan penghitung referensi atomik, sedangkan `Rc` bukan `Send`; `Mutex` saja hanya mengatur akses eksklusif tetapi tidak memecahkan kepemilikan bersama oleh banyak thread",
        "Karena `Mutex<T>` tidak bisa dipakai lebih dari satu thread menurut aturan kompiler"
      ],
      "correct": 2,
      "explanation": "Dua masalah berbeda diselesaikan dua alat berbeda: `Mutex<T>` menjamin akses eksklusif (satu thread pada satu waktu), sedangkan `Arc<T>` memungkinkan banyak thread sama-sama memiliki mutex tersebut karena penghitung referensinya atomik dan aman antar-thread. `Rc<T>` ditolak karena penghitung referensinya tidak atomik sehingga bukan `Send`."
    }
  },
  {
    "id": 41,
    "slug": "M07-L05",
    "title": "Pencegahan Deadlock & Sinkronisasi Aman",
    "module": "Fearless Concurrency",
    "moduleId": 7,
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M07-L05.md",
    "code": "use std::sync::Mutex;\n\nfn main() {\n    let data = Mutex::new(vec![1, 2, 3]);\n\n    let mut guard1 = data.lock().unwrap();\n    guard1.push(4);\n\n    // DEADLOCK: guard1 belum di-drop, kunci masih dipegang thread ini sendiri.\n    // Baris berikut tidak akan pernah kembali.\n    let guard2 = data.lock().unwrap();\n    println!(\"{guard2:?}\");\n\n    drop(guard1);\n}\n",
    "quiz": {
      "question": "Thread A mengunci rekening X lalu rekening Y; thread B mengunci rekening Y lalu rekening X, dan program sesekali deadlock. Perbaikan struktural yang paling tepat adalah…",
      "options": [
        "Mengabaikan hasil `lock()` dengan tidak memanggil `unwrap()` agar thread tidak ikut berhenti",
        "Menetapkan urutan penguncian global yang sama di semua thread (misalnya selalu kunci rekening ber-id lebih kecil dulu), sehingga penantian melingkar menjadi mustahil",
        "Mengganti kedua `Mutex` menjadi `RwLock` agar penguncian bisa dilakukan bersamaan",
        "Menambah `thread::sleep` yang lebih lama di antara kedua penguncian agar urutan eksekusi lebih stabil"
      ],
      "correct": 1,
      "explanation": "Deadlock pada pola ini berasal dari penantian melingkar: A memegang X menunggu Y, B memegang Y menunggu X. Urutan penguncian global yang konsisten membuat semua thread menunggu ke arah yang sama, sehingga lingkaran tidak pernah terbentuk. `sleep` hanya mengubah peluang, bukan menghilangkan penyebabnya."
    }
  },
  {
    "id": 42,
    "slug": "M07-L06",
    "title": "Extensible Concurrency: Trait Send & Sync",
    "module": "Fearless Concurrency",
    "moduleId": 7,
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M07-L06.md",
    "code": "// Penyederhanaan tanda tangan asli std::thread::spawn:\n// pub fn spawn<F, T>(f: F) -> JoinHandle<T>\n// where\n//     F: FnOnce() -> T,\n//     F: Send + 'static,\n//     T: Send + 'static,\n",
    "quiz": {
      "question": "Mengapa `Rc<T>` tidak mengimplementasikan trait `Send` maupun `Sync`, sedangkan `Arc<T>` mengimplementasikan keduanya?",
      "options": [
        "Karena ukuran `Rc<T>` lebih besar dari `Arc<T>` sehingga tidak muat dikirim antar-thread",
        "Karena `Rc<T>` tidak bisa dikloning, sedangkan `Arc<T>` bisa",
        "Karena `Rc<T>` hanya tersedia di crate eksternal, sedangkan `Arc<T>` bagian dari pustaka standar",
        "Karena penghitung referensi `Rc<T>` adalah operasi biasa yang tidak atomik — pengkloningan bersamaan dari dua thread dapat merusak hitungan dan menyebabkan use-after-free — sedangkan `Arc<T>` memakai operasi atomik yang aman antar-thread"
      ],
      "correct": 3,
      "explanation": "`Send` menandai tipe yang kepemilikannya aman berpindah thread, dan `Sync` menandai tipe yang referensinya aman dibagikan antar-thread. Penghitung referensi `Rc` yang tidak atomik akan rusak bila diubah bersamaan dari banyak thread, jadi `Rc` sengaja bukan `Send`/`Sync`. `Arc` membayar sedikit biaya operasi atomik untuk menjadi keduanya."
    }
  },
  {
    "id": 43,
    "slug": "M08-L01",
    "title": "Pengenalan Asynchronous Rust: Future & Polling",
    "module": "Async/Await & Ekosistem Tokio",
    "moduleId": 8,
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M08-L01.md",
    "code": "use std::future::Future;\nuse std::pin::Pin;\nuse std::task::{Context, Poll};\n\npub trait FutureSederhana {\n    type Output;\n    fn poll(self: Pin<&mut Self>, cx: &mut Context<'_>) -> Poll<Self::Output>;\n}\n",
    "quiz": {
      "question": "Sebuah future mengembalikan Poll::Pending tanpa pernah mengatur agar Waker yang diterimanya dipanggil ketika pekerjaan siap dilanjutkan. Apa yang terjadi?",
      "options": [
        "Executor akan mem-poll future itu secara berkala dengan sendirinya sampai siap",
        "Kompiler menolak future tersebut karena melanggar trait Future",
        "Future tidak akan pernah di-poll lagi, sehingga program menggantung tanpa error",
        "Executor mengganti future itu dengan thread OS baru agar tetap berjalan"
      ],
      "correct": 2,
      "explanation": "Kontrak trait Future menyatakan bahwa sebelum mengembalikan Pending, future wajib memastikan waker pada Context akan dipanggil saat ia layak di-poll ulang. Executor tidak melakukan polling berkala; tanpa wake, future tidak pernah dibangunkan lagi dan program menggantung."
    }
  },
  {
    "id": 44,
    "slug": "M08-L02",
    "title": "Runtime Tokio: Setup, #[tokio::main] & Executor",
    "module": "Async/Await & Ekosistem Tokio",
    "moduleId": 8,
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M08-L02.md",
    "code": "[package]\nname = \"belajar-tokio\"\nversion = \"0.1.0\"\nedition = \"2021\"\n\n[dependencies]\ntokio = { version = \"1\", features = [\"full\"] }\n",
    "quiz": {
      "question": "Kode async Anda memakai tokio::time::sleep, tetapi runtime dibangun manual dengan Builder tanpa memanggil enable_all() atau enable_time(). Apa akibatnya dan apa peran #[tokio::main] terkait hal ini?",
      "options": [
        "sleep tetap bekerja karena timer adalah bagian dari pustaka standar Rust",
        "Kompilasi gagal karena sleep hanya tersedia lewat atribut #[tokio::main]",
        "Program panic saat sleep pertama kali dipoll, karena driver waktu tidak aktif; #[tokio::main] sebenarnya membangun runtime multi-thread dengan enable_all() lalu memanggil block_on",
        "sleep berjalan tetapi selalu terlambat karena tidak ada driver waktu"
      ],
      "correct": 2,
      "explanation": "Tokio memisahkan executor dari driver I/O dan waktu. Tanpa enable_all()/enable_time() pada Builder, driver waktu tidak dibuat dan sleep akan panic. Atribut #[tokio::main] adalah gula sintaksis yang membangun runtime multi-thread, mengaktifkan semua driver, dan memanggil block_on pada fungsi Anda."
    }
  },
  {
    "id": 45,
    "slug": "M08-L03",
    "title": "Async/Await Syntax & Eksekusi Non-blocking",
    "module": "Async/Await & Ekosistem Tokio",
    "moduleId": 8,
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M08-L03.md",
    "code": "use std::time::{Duration, Instant};\nuse tokio::time::sleep;\n\nasync fn tugas(nama: &str, ms: u64) -> String {\n    sleep(Duration::from_millis(ms)).await;\n    format!(\"{nama} selesai\")\n}\n\n#[tokio::main]\nasync fn main() {\n    // Cara 1: berurutan — tugas B baru dibuat setelah A selesai.\n    let mulai = Instant::now();\n    let a = tugas(\"A\", 300).await;\n    let b = tugas(\"B\", 300).await;\n    println!(\"berurutan: [{a}, {b}] dalam {:?}\", mulai.elapsed());\n\n    // Cara 2: konkuren — kedua future digerakkan bergantian oleh executor.\n    let mulai = Instant::now();\n    let (a, b) = tokio::join!(tugas(\"A\", 300), tugas(\"B\", 300));\n    println!(\"konkuren:  [{a}, {b}] dalam {:?}\", mulai.elapsed());\n}\n",
    "quiz": {
      "question": "Dua fungsi async masing-masing melakukan tokio::time::sleep selama 300 ms. Anda menjalankan keduanya pertama dengan dua .await berurutan, lalu dengan tokio::join!. Berapa perkiraan total waktu masing-masing dan mengapa?",
      "options": [
        "Keduanya ±300 ms, karena .await selalu menjalankan future secara konkuren otomatis",
        "Berurutan ±300 ms dan join! ±600 ms, karena join! menjalankan future satu per satu",
        "Keduanya ±600 ms, karena async tidak pernah bisa menumpang-tindihkan waktu tunggu",
        "Berurutan ±600 ms dan join! ±300 ms, karena join! mem-poll kedua future bergantian dalam satu task sehingga masa tunggunya tumpang tindih"
      ],
      "correct": 3,
      "explanation": "Dengan .await berurutan, future kedua bahkan belum dibuat saat yang pertama berjalan, sehingga waktu tunggu dijumlahkan (±600 ms). tokio::join! menggerakkan kedua future secara konkuren dalam task yang sama: saat satu tertidur menunggu timer, yang lain juga ditidurkan, dan keduanya selesai dalam ±300 ms."
    }
  },
  {
    "id": 46,
    "slug": "M08-L04",
    "title": "Concurrent Tasks dengan tokio::spawn",
    "module": "Async/Await & Ekosistem Tokio",
    "moduleId": 8,
    "duration": "25 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M08-L04.md",
    "code": "use std::time::Duration;\nuse tokio::time::sleep;\n\n#[tokio::main]\nasync fn main() {\n    let mut handles = Vec::new();\n\n    for i in 1..=3u64 {\n        // async move: i disalin ke dalam task, memenuhi syarat 'static.\n        handles.push(tokio::spawn(async move {\n            sleep(Duration::from_millis(i * 100)).await;\n            i * i\n        }));\n    }\n\n    for h in handles {\n        // Meng-await JoinHandle menghasilkan Result, bukan nilai langsung.\n        match h.await {\n            Ok(nilai) => println!(\"task selesai: {nilai}\"),\n            Err(e) => println!(\"task gagal: {e}\"),\n        }\n    }\n}\n",
    "quiz": {
      "question": "Pernyataan mana yang BENAR tentang tokio::spawn dan pekerjaan blocking?",
      "options": [
        "Task berhenti otomatis begitu JoinHandle-nya di-drop, sama seperti future pada join!",
        "Future yang di-spawn boleh meminjam variabel lokal pemanggil karena task selalu selesai lebih dulu",
        "Panic di dalam task membuat seluruh program ikut crash seperti panic di main",
        "Task bersifat detached dan tetap berjalan walau JoinHandle di-drop; future-nya wajib 'static dan Send, panic ditangkap sebagai JoinError, dan pekerjaan blocking sebaiknya memakai spawn_blocking (block_in_place hanya untuk runtime multi-thread)"
      ],
      "correct": 3,
      "explanation": "Berbeda dengan join!, task hasil spawn terlepas dari handle-nya: ia terus berjalan walau JoinHandle di-drop (gunakan abort() untuk membatalkan). Karena task bisa bermigrasi antar-thread dan hidup lebih lama dari pemanggil, future-nya harus 'static dan Send. Panic tidak meruntuhkan program melainkan muncul sebagai JoinError saat handle di-await, dan pekerjaan blocking dipindahkan ke spawn_blocking; block_in_place hanya tersedia di runtime multi-thread."
    }
  },
  {
    "id": 47,
    "slug": "M08-L05",
    "title": "Tokio Async Channels & Primitif Sinkronisasi",
    "module": "Async/Await & Ekosistem Tokio",
    "moduleId": 8,
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M08-L05.md",
    "code": "use tokio::sync::mpsc;\n\n#[tokio::main]\nasync fn main() {\n    // Antrean maksimal 8 pesan; send() memberi backpressure bila penuh.\n    let (tx, mut rx) = mpsc::channel::<String>(8);\n\n    for id in 0..3 {\n        let tx = tx.clone(); // setiap produsen memegang salinan sender-nya\n        tokio::spawn(async move {\n            for i in 0..2 {\n                tx.send(format!(\"produsen {id} pesan {i}\"))\n                    .await\n                    .expect(\"receiver sudah ditutup\");\n            }\n        });\n    }\n    drop(tx); // sender asli dilepas; tanpa ini rx.recv() tidak pernah None\n\n    while let Some(pesan) = rx.recv().await {\n        println!(\"diterima: {pesan}\");\n    }\n    println!(\"semua produsen selesai, channel tertutup\");\n}\n",
    "quiz": {
      "question": "Sebuah task konsumen membaca mpsc::channel dengan while let Some(pesan) = rx.recv().await, tetapi program tidak pernah keluar dari loop itu padahal semua task produsen sudah selesai. Penyebab paling mungkin adalah...",
      "options": [
        "Konsumen harus memakai recv_timeout karena recv biasa tidak mendukung penutupan channel",
        "Sender asli (atau clone-nya) masih ada yang belum di-drop, sehingga channel belum dianggap tertutup dan recv() terus menunggu",
        "Kapasitas channel terlalu kecil sehingga pesan terakhir tersangkut di antrean",
        "mpsc Tokio memang tidak pernah mengembalikan None dan loop harus diakhiri dengan break manual berdasarkan hitungan"
      ],
      "correct": 1,
      "explanation": "Channel mpsc baru tertutup ketika SEMUA Sender — termasuk clone di tiap produsen dan sender asli di tangan pembuat — telah di-drop. Selama satu sender masih hidup, recv() mengembalikan None tidak akan pernah terjadi. Lupa menulis drop(tx) setelah men-clone sender ke semua produsen adalah penyebab klasik gejala ini."
    }
  },
  {
    "id": 48,
    "slug": "M08-L06",
    "title": "Membangun REST API Asynchronous Cepat dengan Axum",
    "module": "Async/Await & Ekosistem Tokio",
    "moduleId": 8,
    "duration": "30 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M08-L06.md",
    "code": "[package]\nname = \"api-axum\"\nversion = \"0.1.0\"\nedition = \"2021\"\n\n[dependencies]\naxum = \"0.8\"\ntokio = { version = \"1\", features = [\"full\"] }\nserde = { version = \"1\", features = [\"derive\"] }\nserde_json = \"1\"\n",
    "quiz": {
      "question": "Pada Axum 0.8, potongan mana yang merupakan cara yang BENAR untuk mendaftarkan route dengan parameter path dan state bersama?",
      "options": [
        "Router::new().route(\"/users/{id}\", get(get_user)), dengan state dibaca dari variabel global tanpa extractor",
        "Router::new().path(\"/users/:id\", get(get_user)).with_state(state), karena sintaks :id masih wajib di 0.8",
        "Router::new().route(\"/users/{id}\", get(get_user)).with_state(state), dengan handler menerima State(state): State<Arc<AppState>> dan Path(id): Path<u64>",
        "Router::new().route(\"/users/:id\", get(get_user)).state(state)"
      ],
      "correct": 2,
      "explanation": "Axum 0.8 mengganti sintaks parameter path dari :id (versi ≤ 0.7, yang kini menyebabkan panic) menjadi {id} mengikuti konvensi OpenAPI. State bersama didaftarkan sekali lewat .with_state(...) pada Router dan diambil di handler melalui extractor State dengan tipe yang persis sama, sementara Path mengekstrak dan memvalidasi parameter URL secara type-safe."
    }
  },
  {
    "id": 49,
    "slug": "M09-L01",
    "title": "Declarative Macros dengan macro_rules!",
    "module": "Advanced Rust (Macros, Unsafe, FFI)",
    "moduleId": 9,
    "duration": "25 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M09-L01.md",
    "code": "macro_rules! buat_vec {\n    // Lengan 1: satu atau lebih ekspresi dipisah koma, koma ekor opsional\n    ( $( $x:expr ),+ $(,)? ) => {\n        {\n            let mut v = Vec::new();\n            $(\n                v.push($x);\n            )*\n            v\n        }\n    };\n    // Lengan 2: tanpa argumen sama sekali\n    () => {\n        Vec::new()\n    };\n}\n\nfn main() {\n    let a: Vec<i32> = buat_vec![1, 2, 3];\n    let b = buat_vec![\"satu\", \"dua\",];\n    let c: Vec<u8> = buat_vec![];\n    assert_eq!(a, vec![1, 2, 3]);\n    assert_eq!(b.len(), 2);\n    assert!(c.is_empty());\n    println!(\"{a:?} {b:?} {c:?}\");\n}\n",
    "quiz": {
      "question": "Dalam pola makro `macro_rules! buat_vec { ( $( $x:expr ),+ $(,)? ) => { ... } }`, apa fungsi fragmen `$(,)?` di akhir matcher?",
      "options": [
        "Mengizinkan satu koma ekor (trailing comma) setelah elemen terakhir",
        "Menandai bahwa seluruh daftar argumen bersifat opsional",
        "Mengubah pemisah daftar dari koma menjadi titik koma",
        "Membatasi repetisi hanya sampai satu elemen tambahan"
      ],
      "correct": 0,
      "explanation": "`$(,)?` adalah repetisi nol-atau-satu tanpa pemisah yang khusus menampung koma ekor, sehingga `buat_vec![1, 2, 3,]` tetap diterima. Pemisah antar elemen diatur oleh `,` di dalam `$( $x:expr ),+`, bukan oleh fragmen ini."
    }
  },
  {
    "id": 50,
    "slug": "M09-L02",
    "title": "Procedural Macros (Derive, Attribute, Function)",
    "module": "Advanced Rust (Macros, Unsafe, FFI)",
    "moduleId": 9,
    "duration": "25 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M09-L02.md",
    "code": "// M09-L02 - Procedural Macros (Derive, Attribute, Function)\nfn main() {\n    println!(\"=== Procedural Macros (Derive, Attribute, Function) ===\");\n}",
    "quiz": {
      "question": "Mengapa procedural macro tidak boleh didefinisikan di crate aplikasi biasa, melainkan wajib di crate tersendiri dengan `proc-macro = true` pada Cargo.toml?",
      "options": [
        "Karena proc macro dikompilasi untuk mesin host dan dimuat oleh kompiler saat kompilasi, dan crate semacam itu hanya boleh mengekspor fungsi proc macro",
        "Karena proc macro berjalan di thread terpisah dari aplikasi utama",
        "Karena nama fungsi proc macro harus sama dengan nama crate-nya",
        "Karena proc macro hanya boleh ditulis memakai crate syn dan quote"
      ],
      "correct": 0,
      "explanation": "Proc macro adalah program yang dieksekusi kompiler, bukan bagian dari binary hasil. Ia harus dikompilasi untuk host dan dimuat sebagai pustaka oleh rustc; konsekuensinya crate `proc-macro = true` tidak dapat mengekspor tipe/fungsi biasa — API runtime (seperti trait yang di-derive) harus tinggal di crate pendamping, pola yang dipakai pasangan serde dan serde_derive."
    }
  },
  {
    "id": 51,
    "slug": "M09-L03",
    "title": "Unsafe Rust: Batasan, Kekuatan & Safety Invariants",
    "module": "Advanced Rust (Macros, Unsafe, FFI)",
    "moduleId": 9,
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M09-L03.md",
    "code": "use std::slice;\n\nfn split_at_mut<T>(values: &mut [T], mid: usize) -> (&mut [T], &mut [T]) {\n    let len = values.len();\n    assert!(mid <= len);\n    let ptr = values.as_mut_ptr();\n    // SAFETY: `mid <= len` baru saja ditegakkan oleh assert di atas,\n    // sehingga kedua rentang [0, mid) dan [mid, len) berada di dalam\n    // alokasi yang sama, tidak tumpang tindih, dan berasal dari satu\n    // pinjaman &mut yang unik — tidak ada aliasing mutable lain.\n    unsafe {\n        (\n            slice::from_raw_parts_mut(ptr, mid),\n            slice::from_raw_parts_mut(ptr.add(mid), len - mid),\n        )\n    }\n}\n\nfn main() {\n    let mut v = vec![1, 2, 3, 4, 5, 6];\n    let (kiri, kanan) = split_at_mut(&mut v, 3);\n    kiri[0] = 10;\n    kanan[0] = 40;\n    assert_eq!(v, [10, 2, 3, 40, 5, 6]);\n    println!(\"{v:?}\");\n}\n",
    "quiz": {
      "question": "Manakah dari daftar berikut yang merupakan himpunan lengkap lima kekuatan yang dibuka oleh `unsafe` di Rust?",
      "options": [
        "Mematikan borrow checker, menonaktifkan pemeriksaan batas array, dereferensi raw pointer, memanggil fungsi unsafe, dan mengakses static mut",
        "Dereferensi raw pointer, memakai transmute, mengalokasikan memori tanpa inisialisasi, memanggil fungsi unsafe, dan mematikan Drop",
        "Mengakses static mut, mengimplementasikan trait unsafe, memakai inline assembly, melewati lifetime, dan dereferensi raw pointer",
        "Dereferensi raw pointer, memanggil fungsi/method unsafe, mengakses atau memodifikasi static mut, mengimplementasikan trait unsafe, dan mengakses field union"
      ],
      "correct": 3,
      "explanation": "Tepat lima kekuatan unsafe: (1) dereferensi raw pointer, (2) memanggil fungsi/method unsafe, (3) mengakses/memodifikasi static mut, (4) mengimplementasikan trait unsafe, (5) mengakses field union. Borrow checker dan pemeriksaan lainnya tetap aktif di dalam blok unsafe — unsafe hanya memindahkan beban pembuktian invariant ke programmer."
    }
  },
  {
    "id": 52,
    "slug": "M09-L04",
    "title": "Raw Pointers (*const T, *mut T) & Manual Dereference",
    "module": "Advanced Rust (Macros, Unsafe, FFI)",
    "moduleId": 9,
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M09-L04.md",
    "code": "fn main() {\n    let mut data = [10, 20, 30, 40];\n    let ptr: *mut i32 = data.as_mut_ptr();\n    let baca_saja: *const i32 = ptr;\n\n    unsafe {\n        // Dereferensi manual: membaca elemen pertama lewat *const.\n        assert_eq!(*baca_saja, 10);\n\n        // Menulis lewat *mut dengan ptr::write (tanpa membaca nilai lama).\n        ptr.add(1).write(99);\n        assert_eq!(data[1], 99);\n\n        // Aritmetika pointer: add(2) bergeser dua elemen (2 * size_of::<i32>() byte).\n        let ketiga = ptr.add(2).read();\n        assert_eq!(ketiga, 30);\n\n        // Menukar dua elemen memakai ptr::swap.\n        std::ptr::swap(ptr, ptr.add(3));\n    }\n    assert_eq!(data, [40, 99, 30, 10]);\n    println!(\"{data:?}\");\n}\n",
    "quiz": {
      "question": "Sebuah `Box` diubah menjadi raw pointer dengan `Box::into_raw`. Apa kewajiban yang timbul agar tidak terjadi kebocoran memori maupun double free?",
      "options": [
        "Pointer harus segera diubah menjadi `usize` agar kepemilikan tercatat",
        "Kepemilikan harus diambil kembali tepat satu kali, misalnya dengan `Box::from_raw`, yang saat di-drop akan membebaskan memori tersebut",
        "Raw pointer boleh dibebaskan dengan `free()` milik C kapan saja",
        "Memori otomatis dibebaskan saat raw pointer keluar dari lingkup"
      ],
      "correct": 1,
      "explanation": "`Box::into_raw` menyerahkan kepemilikan alokasi ke raw pointer sehingga tidak ada Drop otomatis. Pasangannya adalah tepat satu kali `Box::from_raw` (atau pembebasan manual yang setara): nol kali berarti memory leak, dua kali berarti double free — keduanya (yang kedua adalah UB) adalah tanggung jawab programmer."
    }
  },
  {
    "id": 53,
    "slug": "M09-L05",
    "title": "FFI (Foreign Function Interface): Interop C",
    "module": "Advanced Rust (Macros, Unsafe, FFI)",
    "moduleId": 9,
    "duration": "25 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M09-L05.md",
    "code": "use std::os::raw::c_int;\n\n// Edition 2021: blok extern biasa.\n// Edition 2024: wajib `unsafe extern \"C\" { ... }`.\nextern \"C\" {\n    fn abs(input: c_int) -> c_int;\n}\n\nfn main() {\n    // SAFETY: `abs` adalah fungsi C murni tanpa prasyarat khusus;\n    // tanda tangan di atas cocok dengan deklarasi di <stdlib.h>.\n    let hasil = unsafe { abs(-42) };\n    assert_eq!(hasil, 42);\n    println!(\"abs(-42) = {hasil}\");\n}\n",
    "quiz": {
      "question": "Agar fungsi Rust `pub extern \"C\" fn tambah(a: c_int, b: c_int) -> c_int` dapat ditemukan dan dipanggil oleh program C, atribut apa yang wajib menyertainya dan mengapa?",
      "options": [
        "`#[no_mangle]`, agar kompiler tidak mengubah nama fungsi menjadi simbol internal Rust sehingga nama persisnya dikenal linker C",
        "`#[repr(C)]`, agar tata letak fungsi mengikuti konvensi C",
        "`#[export_name]`, agar fungsi ditulis ke tabel ekspor dynamic linker",
        "`#[inline]`, agar fungsi tersedia di semua unit translasi C"
      ],
      "correct": 0,
      "explanation": "Secara bawaan Rust melakukan name mangling pada simbolnya. `#[no_mangle]` mempertahankan nama fungsi persis seperti tertulis (`tambah`) sehingga deklarasi header C dan linker dapat menemukannya. Di edition 2024 atribut ini termasuk atribut unsafe dan ditulis `#[unsafe(no_mangle)]`. `#[repr(C)]` berlaku untuk tata letak tipe, bukan penamaan fungsi."
    }
  },
  {
    "id": 54,
    "slug": "M09-L06",
    "title": "Advanced Traits: Associated Types & Syntax",
    "module": "Advanced Rust (Macros, Unsafe, FFI)",
    "moduleId": 9,
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M09-L06.md",
    "code": "pub trait Iterator {\n    type Item;\n    fn next(&mut self) -> Option<Self::Item>;\n    // ... puluhan method bawaan lain\n}\n",
    "quiz": {
      "question": "Sebuah tipe mengimplementasikan dua trait yang sama-sama memiliki method `fn nama(&self) -> String`, dan juga memiliki method bawaan bernama sama. Bagaimana cara memanggil versi milik trait pertama secara eksplisit?",
      "options": [
        "Cukup panggil `objek.nama()` karena method trait selalu didahulukan",
        "Impor trait dengan alias memakai `use ... as ...` lalu panggil seperti biasa",
        "Gunakan fully qualified syntax: `<Tipe as TraitPertama>::nama(&objek)`",
        "Tidak bisa; salah satu trait harus dihapus implementasinya"
      ],
      "correct": 2,
      "explanation": "Pemanggilan `objek.nama()` akan memilih method bawaan tipe itu sendiri (dan akan ambigu/error bila hanya trait yang bertabrakan). Fully qualified syntax `<Tipe as Trait>::metode(&objek)` menyebut trait secara eksplisit sehingga tidak ada ambiguitas — sintaks ini juga satu-satunya cara memanggil associated function trait tanpa penerima self."
    }
  },
  {
    "id": 55,
    "slug": "M10-L01",
    "title": "Testing Komprehensif: Unit, Integrasi, & Doc-Tests",
    "module": "Ekosistem, Testing, & Capstone Project",
    "moduleId": 10,
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M10-L01.md",
    "code": "pub fn bagi(a: i32, b: i32) -> Option<i32> {\n    if b == 0 {\n        None\n    } else {\n        Some(a / b)\n    }\n}\n\n#[cfg(test)]\nmod tests {\n    use super::*;\n\n    #[test]\n    fn bagi_normal_menghasilkan_hasil_bagi() {\n        assert_eq!(bagi(10, 2), Some(5));\n    }\n\n    #[test]\n    fn bagi_dengan_nol_menghasilkan_none() {\n        assert_eq!(bagi(10, 0), None);\n    }\n\n    #[test]\n    fn pesan_error_kustom_saat_gagal() {\n        let hasil = bagi(7, 2);\n        assert_eq!(hasil, Some(3), \"pembagian integer harus memotong sisa, dapat {hasil:?}\");\n    }\n}\n",
    "quiz": {
      "question": "Sebuah fungsi publik memiliki contoh kode di dalam komentar dokumentasi `///`. Apa yang terjadi pada contoh kode tersebut saat Anda menjalankan `cargo test`?",
      "options": [
        "Contoh kode diekstrak, dikompilasi, dan dijalankan sebagai doc-test, sehingga test gagal bila contohnya rusak atau hasilnya salah",
        "Contoh kode hanya dirender menjadi HTML di docs.rs dan tidak pernah diperiksa kompiler",
        "Contoh kode dijalankan sebagai integration test di direktori `tests/`",
        "Contoh kode dikompilasi hanya bila crate dibangun dalam mode rilis"
      ],
      "correct": 0,
      "explanation": "Doc-test adalah lapis ketiga pengujian Rust: Cargo mengekstrak blok kode dari komentar `///`, mengompilasinya, dan menjalankannya. Baris berawalan `# ` disembunyikan dari dokumentasi yang dirender tetapi tetap dieksekusi. Inilah yang menjamin contoh di dokumentasi tidak pernah basi."
    }
  },
  {
    "id": 56,
    "slug": "M10-L02",
    "title": "Benchmarking Performa dengan Criterion.rs",
    "module": "Ekosistem, Testing, & Capstone Project",
    "moduleId": 10,
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M10-L02.md",
    "code": "# Cargo.toml\n[dev-dependencies]\ncriterion = \"0.5\"\n\n[[bench]]\nname = \"benchmark_saya\"\nharness = false\n",
    "quiz": {
      "question": "Sebuah benchmark Criterion melaporkan waktu 0,2 ns untuk operasi pencarian yang seharusnya memakan puluhan nanodetik. Penyebab paling mungkin adalah...",
      "options": [
        "Criterion salah mengkalibrasi timer pada mesin tersebut",
        "Sampel yang diambil Criterion terlalu sedikit sehingga hasilnya bias",
        "Kompiler mengeliminasi kode yang diukur karena hasilnya tidak pernah dipakai dan input tidak dibungkus `black_box`",
        "Benchmark dijalankan dalam mode debug, bukan rilis"
      ],
      "correct": 2,
      "explanation": "Kompiler Rust boleh menghapus perhitungan yang hasilnya dibuang. Tanpa `std::hint::black_box` pada input/hasil, fungsi yang diukur bisa dikonstankan atau dieliminasi seluruhnya sehingga yang terukur adalah kehampaan. Criterion sendiri selalu memakai profil rilis dan mengambil banyak sampel secara statistik, jadi dua opsi itu bukan penyebabnya."
    }
  },
  {
    "id": 57,
    "slug": "M10-L03",
    "title": "WebAssembly (WASM): Kompilasi Rust ke Browser",
    "module": "Ekosistem, Testing, & Capstone Project",
    "moduleId": 10,
    "duration": "25 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M10-L03.md",
    "code": "rustup target add wasm32-unknown-unknown\ncargo install wasm-pack\n",
    "quiz": {
      "question": "Manakah konfigurasi yang BENAR agar sebuah crate Rust dapat dikompilasi menjadi modul WebAssembly yang diekspos ke JavaScript dengan `wasm-bindgen`?",
      "options": [
        "Menetapkan `crate-type = [\"staticlib\"]` dan mengekspor semua fungsi sebagai `extern \"C\"` manual",
        "Mengubah edition crate menjadi 2021 dan memasang target `wasm64-unknown-unknown`",
        "Menambahkan fitur `wasm` pada crate `std` dan membangun dengan `cargo build --release` biasa",
        "Menetapkan `crate-type = [\"cdylib\", \"rlib\"]` pada bagian `[lib]` di Cargo.toml dan menganotasi fungsi dengan `#[wasm_bindgen]`"
      ],
      "correct": 3,
      "explanation": "Target `wasm32-unknown-unknown` membutuhkan crate bertipe `cdylib` agar menghasilkan modul WASM yang bisa dimuat; `rlib` dipertahankan agar crate tetap bisa dipakai sebagai library Rust biasa. Atribut `#[wasm_bindgen]` menghasilkan glue code JavaScript untuk menerjemahkan tipe lintas batas. Target yang benar adalah wasm32, bukan wasm64, dan tidak ada ekspor `extern \"C\"` manual yang diperlukan."
    }
  },
  {
    "id": 58,
    "slug": "M10-L04",
    "title": "Membangun Tool CLI Profesional dengan Clap",
    "module": "Ekosistem, Testing, & Capstone Project",
    "moduleId": 10,
    "duration": "25 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M10-L04.md",
    "code": "# Cargo.toml\n[dependencies]\nclap = { version = \"4\", features = [\"derive\"] }\n",
    "quiz": {
      "question": "Pada Clap 4 derive API, sebuah struct `Args` memiliki field `catatan: Option<String>` dengan atribut `#[arg(short, long)]`. Bagaimana perilaku argumen tersebut?",
      "options": [
        "Argumen menjadi flag boolean yang bernilai `true` bila hadir",
        "Argumen wajib diisi; program menolak berjalan tanpanya",
        "Argumen hanya bisa diisi lewat variabel lingkungan",
        "Argumen tidak wajib; nilainya `None` bila tidak diberikan dan `Some(...)` bila pengguna mengisinya"
      ],
      "correct": 3,
      "explanation": "Di Clap 4, tipe field menentukan perilaku argumen: `Option<T>` berarti opsional (None saat tidak diberikan), `bool` menjadi flag, `Vec<T>` menerima banyak nilai, dan tipe biasa seperti `u64` berarti wajib sekaligus tervalidasi tipenya. Nilai default hanya muncul bila ditambah `default_value`."
    }
  },
  {
    "id": 59,
    "slug": "M10-L05",
    "title": "CI/CD GitHub Actions & Publikasi ke Crates.io",
    "module": "Ekosistem, Testing, & Capstone Project",
    "moduleId": 10,
    "duration": "20 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M10-L05.md",
    "code": "# .github/workflows/ci.yml\nname: CI\n\non:\n  push:\n    branches: [main]\n  pull_request:\n\nenv:\n  CARGO_TERM_COLOR: always\n\njobs:\n  test:\n    name: Test (${{ matrix.os }})\n    runs-on: ${{ matrix.os }}\n    strategy:\n      fail-fast: false\n      matrix:\n        os: [ubuntu-latest, windows-latest, macos-latest]\n    steps:\n      - uses: actions/checkout@v4\n\n      - name: Pasang toolchain Rust\n        uses: dtolnay/rust-toolchain@stable\n        with:\n          components: rustfmt, clippy\n\n      - name: Cache dependensi Cargo\n        uses: Swatinem/rust-cache@v2\n\n      - name: Cek format\n        run: cargo fmt --all -- --check\n\n      - name: Clippy (warning = error)\n        run: cargo clippy --all-targets --all-features -- -D warnings\n\n      - name: Jalankan test\n        run: cargo test --all-features --workspace\n\n      - name: Build rilis\n        run: cargo build --release\n",
    "quiz": {
      "question": "Dalam workflow GitHub Actions untuk proyek Rust, apa fungsi langkah `uses: Swatinem/rust-cache@v2` dan mengapa ia hampir selalu dipasang?",
      "options": [
        "Mengunci versi toolchain Rust agar sama dengan versi di mesin pengembang",
        "Menyimpan registry, cache git, dan artefak build Cargo antar-run agar dependensi tidak dikompilasi ulang dari nol, sehingga CI jauh lebih cepat",
        "Menerbitkan artefak build secara otomatis ke GitHub Releases",
        "Menjalankan `cargo audit` untuk memindai kerentanan dependensi sebelum build"
      ],
      "correct": 1,
      "explanation": "Tanpa caching, setiap run CI mengompilasi seluruh dependensi dari awal dan bisa 3–5 kali lebih lambat. Swatinem/rust-cache menyimpan direktori registry Cargo dan artefak kompilasi dengan kunci yang cerdas per toolchain dan lockfile. Penguncian toolchain adalah tugas action seperti `dtolnay/rust-toolchain`, sedangkan audit dan rilis adalah langkah terpisah."
    }
  },
  {
    "id": 60,
    "slug": "M10-L06",
    "title": "Capstone: In-Memory Key-Value Store",
    "module": "Ekosistem, Testing, & Capstone Project",
    "moduleId": 10,
    "duration": "35 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M10-L06.md",
    "code": "use std::collections::HashMap;\nuse std::io::{BufRead, Write};\n\n/// Penyimpanan kunci-nilai di memori.\n#[derive(Debug, Default)]\npub struct Store {\n    data: HashMap<String, String>,\n}\n\nimpl Store {\n    pub fn new() -> Self {\n        Store {\n            data: HashMap::new(),\n        }\n    }\n\n    /// Menyimpan pasangan kunci-nilai. Mengembalikan nilai lama\n    /// bila kunci sudah ada (perilaku standar `HashMap::insert`).\n    pub fn set(&mut self, kunci: String, nilai: String) -> Option<String> {\n        self.data.insert(kunci, nilai)\n    }\n\n    /// Mengambil nilai berdasarkan kunci, tanpa mengkloning bila\n    /// pemanggil cukup memakai referensi.\n    pub fn get(&self, kunci: &str) -> Option<&String> {\n        self.data.get(kunci)\n    }\n\n    /// Menghapus kunci. Mengembalikan nilai yang terhapus.\n    pub fn delete(&mut self, kunci: &str) -> Option<String> {\n        self.data.remove(kunci)\n    }\n\n    pub fn len(&self) -> usize {\n        self.data.len()\n    }\n}\n\n/// Memproses satu baris perintah dan mengembalikan teks respons.\n/// Fungsi murni terhadap `store`: tidak membaca stdin/stdout,\n/// sehingga mudah diuji.\npub fn proses_perintah(store: &mut Store, baris: &str) -> String {\n    // splitn(3) agar NILAI boleh mengandung spasi:\n    // \"SET moto belajar rust itu seru\" -> [\"SET\", \"moto\", \"belajar rust itu seru\"]\n    let mut bagian = baris.trim().splitn(3, ' ');\n    let perintah = match bagian.next() {\n        Some(p) => p.to_ascii_uppercase(),\n        None => return String::new(),\n    };\n\n    match perintah.as_str() {\n        \"SET\" => match (bagian.next(), bagian.next()) {\n            (Some(kunci), Some(nilai)) => {\n                store.set(kunci.to_string(), nilai.to_string());\n                \"OK\".to_string()\n            }\n            _ => \"ERR format: SET <kunci> <nilai>\".to_string(),\n        },\n        \"GET\" => match bagian.next() {\n            Some(kunci) => match store.get(kunci) {\n                Some(nilai) => nilai.clone(),\n                None => \"(nil)\".to_string(),\n            },\n            None => \"ERR format: GET <kunci>\".to_string(),\n        },\n        \"DEL\" => match bagian.next() {\n            Some(kunci) => match store.delete(kunci) {\n                Some(_) => \"OK\".to_string(),\n                None => \"(nil)\".to_string(),\n            },\n            None => \"ERR format: DEL <kunci>\".to_string(),\n        },\n        \"LEN\" => store.len().to_string(),\n        \"EXIT\" | \"QUIT\" => \"BYE\".to_string(),\n        \"\" => String::new(),\n        lain => format!(\"ERR perintah tidak dikenal: {lain}\"),\n    }\n}\n\nfn main() {\n    let stdin = std::io::stdin();\n    let mut masukan = stdin.lock();\n    let mut stdout = std::io::stdout();\n    let mut store = Store::new();\n\n    println!(\"KV Store siap. Perintah: SET / GET / DEL / LEN / EXIT\");\n    loop {\n        print!(\"> \");\n        stdout.flush().expect(\"gagal flush stdout\");\n\n        let mut baris = String::new();\n        match masukan.read_line(&mut baris) {\n            Ok(0) => break, // EOF (Ctrl+D) — keluar dengan bersih\n            Ok(_) => {}\n            Err(e) => {\n                eprintln!(\"ERR membaca input: {e}\");\n                break;\n            }\n        }\n\n        let respons = proses_perintah(&mut store, &baris);\n        if respons == \"BYE\" {\n            println!(\"BYE\");\n            break;\n        }\n        if !respons.is_empty() {\n            println!(\"{respons}\");\n        }\n    }\n}\n\n#[cfg(test)]\nmod tests {\n    use super::*;\n\n    #[test]\n    fn set_lalu_get_mengembalikan_nilai() {\n        let mut s = Store::new();\n        assert_eq!(proses_perintah(&mut s, \"SET nama Rust\"), \"OK\");\n        assert_eq!(proses_perintah(&mut s, \"GET nama\"), \"Rust\");\n    }\n\n    #[test]\n    fn get_kunci_hilang_menghasilkan_nil() {\n        let mut s = Store::new();\n        assert_eq!(proses_perintah(&mut s, \"GET tidakada\"), \"(nil)\");\n    }\n\n    #[test]\n    fn del_menghapus_kunci_dan_nilai_berisi_spasi_utuh() {\n        let mut s = Store::new();\n        proses_perintah(&mut s, \"SET moto belajar rust itu seru\");\n        assert_eq!(proses_perintah(&mut s, \"GET moto\"), \"belajar rust itu seru\");\n        assert_eq!(proses_perintah(&mut s, \"DEL moto\"), \"OK\");\n        assert_eq!(proses_perintah(&mut s, \"GET moto\"), \"(nil)\");\n    }\n}\n",
    "quiz": {
      "question": "Pada capstone key-value store, parser memakai `splitn(3, ' ')` (bukan `split(' ')`) untuk memproses baris `SET moto belajar rust itu seru`. Apa alasannya?",
      "options": [
        "Perintah harus dikenali tanpa peduli huruf besar dan kecil",
        "`splitn(3, ...)` membatasi pemecahan hanya pada dua spasi pertama, sehingga nilai (bagian ketiga) tetap utuh beserta spasinya",
        "`split` tidak tersedia untuk tipe `&str` di pustaka standar",
        "`splitn` lebih cepat daripada `split` untuk semua ukuran input"
      ],
      "correct": 1,
      "explanation": "Baris perintah memiliki tiga komponen logis: perintah, kunci, dan nilai — dan nilai boleh mengandung spasi. `splitn(3, ' ')` berhenti membelah setelah menghasilkan tiga potongan, jadi \"belajar rust itu seru\" tetap satu kesatuan. Memakai `split(' ')` biasa akan memecah nilai menjadi kata-kata terpisah dan merusak data. Pengenalan perintah yang tidak peka huruf ditangani oleh `to_ascii_uppercase`, bukan oleh parser ini."
    }
  }
];

window.MODULES = MODULES;
window.lessons = lessons;
window.LESSONS = lessons;


// ======== Fix for missing renderNav, loadLesson, etc. ========

// Global state
let currentLesson = 0;
let filterQuery = '';
let progress = {};  // {lessonId: true} map

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function closeSidebar() {
    try {
        const sidebar = document.getElementById('sidebar');
        const overlay = document.getElementById('sidebar-overlay');
        if (sidebar) sidebar.classList.remove('translate-x-0');
        if (overlay) overlay.classList.add('hidden');
    } catch (e) {}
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
    if (statDone) statDone.textContent = doneLessons + '/' + totalLessons;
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
        localStorage.setItem('rust_progress', JSON.stringify(progress));
    } catch (e) {}
    updateProgress();
    updateCompleteButtons();
}

function resetProgress() {
    if (!confirm('Reset semua progress?')) return;
    progress = {};
    try {
        localStorage.removeItem('rust_progress');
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
            (l.slug || '').includes(q)
        ) : modLessons;
        if (q && filtered.length === 0) return '';
        
        const doneCount = modLessons.filter(l => !!progress[l.id]).length;
        const isCurrentModule = q ? true : mod.id === curModId;
        const lessonRows = filtered.map(l => {
            const idx = lessons.findIndex(x => x.id === l.id);
            const isActive = idx === currentLesson;
            const isDone = !!progress[l.id];
            const cls = isActive ? 'lesson-active font-semibold' : 'text-slate-400 hover:text-slate-200 hover:bg-white/5';
            return `<button onclick="loadLesson(${idx}); if(typeof closeSidebar==='function')closeSidebar();" class="w-full text-left px-3 py-2 rounded-lg text-xs transition flex items-center gap-2.5 ${cls}">
                <span class="text-[11px] shrink-0">${isDone ? '✅' : '○'}</span>
                <span class="truncate flex-1">${escapeHtml(l.title)}</span>
            </button>`;
        }).join('');
        
        const badgeCls = doneCount === modLessons.length ? 'bg-emerald-500/20 text-emerald-300' : 'bg-white/5 text-slate-500';
        return `<div class="mb-1">
            <button onclick="toggleModule(${mod.id})" class="w-full flex items-center justify-between px-4 py-2.5 text-xs font-semibold text-slate-300 hover:text-white hover:bg-white/5 transition rounded-lg text-left">
                <span class="flex items-center gap-2 truncate">
                    ${mod.icon ? `<i class="${mod.icon} text-cyan-400 text-sm w-4 text-center"></i>` : ''}
                    <span class="truncate">${escapeHtml(mod.title)}</span>
                </span>
                <span class="text-[10px] font-mono px-2 py-0.5 rounded-full ${badgeCls}">${doneCount}/${modLessons.length}</span>
            </button>
            <div id="module-${mod.id}" class="space-y-0.5 mt-0.5 px-2 ${isCurrentModule ? '' : 'hidden'}">${lessonRows}</div>
        </div>`;
    }).join('');
    
    nav.innerHTML = html;
    updateProgress();
}

async function loadLesson(index) {
    if (index < 0 || index >= lessons.length) return;
    try { localStorage.setItem('rust_last_lesson', String(index)); } catch (e) {}
    currentLesson = index;
    const lesson = lessons[index];
    
    // Close sidebar on mobile
    if (typeof closeSidebar === 'function') closeSidebar();
    
    // Update header
    const bc = document.getElementById('breadcrumb');
    const lt = document.getElementById('lesson-title');
    const ld = document.getElementById('lesson-duration');
    const ll = document.getElementById('lesson-level');
    const li = document.getElementById('lesson-id');
    if (bc) bc.textContent = lesson.module + ' • ' + lesson.duration;
    if (lt) lt.textContent = lesson.title.replace(/^\d+\.\s*/, '');
    if (ld) {
        ld.innerHTML = `<i class="fa-regular fa-clock"></i> ${lesson.duration}`;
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
    
    // Set content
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
            } catch(e) {}
        }
        try {
            const res = await fetch(mdCandidate);
            if (res.ok) md = await res.text();
        } catch (err) {}
        
        if (!md && lesson.mdFile) {
            try {
                const res = await fetch(lesson.mdFile);
                if (res.ok) md = await res.text();
            } catch (err) {}
        }
        
        if (!md && lesson.slug) {
            try {
                const res = await fetch('lessons/' + lesson.slug + '.md');
                if (res.ok) md = await res.text();
            } catch (err) {}
        }
        
        const rawContent = lesson.content || lesson.content_md || lesson.description || '';
        if (!md && rawContent) {
            md = rawContent;
        }
        
        if (md) {
            if (typeof marked !== 'undefined') {
                marked.setOptions({gfm: true, breaks: true});
                html = marked.parse(md);
            } else {
                html = '<pre>' + escapeHtml(md) + '</pre>';
            }
        } else {
            html = '<h2>' + escapeHtml(lesson.title) + '</h2><p>Materi sedang diperbarui. Silakan gunakan editor di bawah.</p>';
        }
    } catch (e) {
        html = `<div style="color:var(--text-muted);font-size:.8rem;margin-top:8px">Gagal memuat materi: ${escapeHtml(e.message)}</div>`;
    }
    
    if (contentEl) contentEl.innerHTML = '<div class="prose max-w-none">' + html + '</div>';
    
    // Update code editor if exists
    const codeEditor = document.getElementById('code-editor');
    if (codeEditor && lesson.code) {
        codeEditor.value = lesson.code.replace(/\\n/g, '\n');
    }
    
    // Quiz
    const quizSection = document.getElementById('quiz-section');
    const quizContent = document.getElementById('quiz-content');
    if (lesson.quiz && quizContent && quizSection) {
        quizSection.classList.remove('hidden');
        quizContent.innerHTML = 
            `<p class="text-slate-200 text-sm font-medium mb-3">${escapeHtml(lesson.quiz.question)}</p>
             <div class="space-y-2">${lesson.quiz.options.map((opt, i) => 
                `<label class="flex items-center gap-3 p-3 rounded-xl bg-slate-800/60 hover:bg-white/5 border border-white/5 cursor-pointer transition text-xs sm:text-sm text-slate-300">
                    <input type="radio" name="quiz-opt" value="${i}" class="accent-cyan-500">
                    <span>${escapeHtml(opt)}</span>
                </label>`
             ).join('')}</div>`;
    } else if (quizSection) {
        quizSection.classList.add('hidden');
    }
    
    // Update navigation buttons
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    if (prevBtn) prevBtn.disabled = index === 0;
    if (nextBtn) nextBtn.disabled = index === lessons.length - 1;
    
    updateCompleteButtons();
    renderNav();
    
    // Scroll to top
    const contentScroll = document.getElementById('content-scroll');
    if (contentScroll && typeof contentScroll.scrollTo === 'function') contentScroll.scrollTo({top: 0, behavior: 'smooth'});
}

// Initialize progress from localStorage
try {
    const saved = localStorage.getItem('rust_progress');
    if (saved) progress = JSON.parse(saved);
} catch (e) {
    progress = {};
}


document.addEventListener('DOMContentLoaded', function() {
    renderNav();
    const savedLast = parseInt(localStorage.getItem('rust_last_lesson') || '0', 10);
    loadLesson(!isNaN(savedLast) && savedLast >= 0 && savedLast < lessons.length ? savedLast : 0);
    updateProgress();
});

// ================= Interactive Handlers (RUST) =================
function nextLesson() {
    if (typeof currentLesson !== 'undefined' && typeof lessons !== 'undefined' && currentLesson < lessons.length - 1) {
        loadLesson(currentLesson + 1);
    }
}

function prevLesson() {
    if (typeof currentLesson !== 'undefined' && currentLesson > 0) {
        loadLesson(currentLesson - 1);
    }
}

function checkQuiz() {
    const lesson = lessons[currentLesson];
    if (!lesson || !lesson.quiz) return;
    const selected = document.querySelector('input[name="quiz_option"]:checked') || document.querySelector('input[name="quiz-opt"]:checked');
    const resultEl = document.getElementById('quiz-result');
    if (!resultEl) return;
    if (!selected) {
        resultEl.innerHTML = '<span class="text-amber-400 text-xs">Pilih salah satu jawaban terlebih dahulu.</span>';
        return;
    }
    const val = parseInt(selected.value, 10);
    const correctVal = lesson.quiz.answer !== undefined ? lesson.quiz.answer : (lesson.quiz.correct !== undefined ? lesson.quiz.correct : 0);
    if (val === correctVal) {
        resultEl.innerHTML = '<div class="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs">' +
            '<i class="fas fa-check-circle mr-1"></i> Benar! ' + escapeHtml(lesson.quiz.explanation || '') +
        '</div>';
        markComplete();
    } else {
        resultEl.innerHTML = '<div class="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs">' +
            '<i class="fas fa-times-circle mr-1"></i> Kurang tepat. ' + escapeHtml(lesson.quiz.explanation || 'Silakan tinjau kembali materi.') +
        '</div>';
    }
}

async function runCode() {
    const editor = document.getElementById('code-editor');
    const out = document.getElementById('output');
    if (!editor || !out) return;
    const code = editor.value;
    out.innerHTML = '<span class="text-orange-400"><i class="fa-solid fa-spinner fa-spin"></i> Menjalankan kode Rust...</span>';
    
    // Attempt Judge0 or playground execution if applicable
    try {
        const langIds = { cpp: 54, rust: 73, go: 60 };
        const langId = langIds['rust'] || 73;
        const res = await fetch('https://ce.judge0.com/submissions?base64_encoded=false&wait=true', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                source_code: code,
                language_id: langId
            })
        });
        if (res.ok) {
            const data = await res.json();
            const stdout = data.stdout || '';
            const stderr = data.stderr || data.compile_output || '';
            if (stderr) {
                out.innerHTML = '<div class="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 font-mono text-xs whitespace-pre-wrap">' + escapeHtml(stderr) + '</div>';
            } else if (stdout) {
                out.innerHTML = '<pre class="text-xs text-orange-300 font-mono whitespace-pre-wrap">' + escapeHtml(stdout) + '</pre>';
            } else {
                out.innerHTML = '<pre class="text-xs text-slate-400 font-mono">// Program sukses dieksekusi tanpa output.</pre>';
            }
            return;
        }
    } catch (e) {}
    
    // Fallback simulation
    out.innerHTML = '<div class="p-3 rounded-xl bg-white/5 border border-white/10 text-slate-300 font-mono text-xs">' +
        '// Eksekusi kode Rust lokal (Simulasi):\n\n' + escapeHtml(code) +
    '</div>';
}

function resetCode() {
    if (typeof lessons !== 'undefined' && lessons[currentLesson]) {
        const editor = document.getElementById('code-editor');
        if (editor) editor.value = (lessons[currentLesson].code || '').replace(/\\n/g, '\n');
        const out = document.getElementById('output');
        if (out) out.innerHTML = '<span class="text-slate-500">// Editor di-reset ke kode awal materi.</span>';
    }
}

function clearOutput() {
    const out = document.getElementById('output');
    if (out) out.innerHTML = '<span class="text-slate-500">// Output dibersihkan.</span>';
}

function copyCode() {
    const editor = document.getElementById('code-editor');
    if (editor && navigator.clipboard) {
        navigator.clipboard.writeText(editor.value).then(() => {
            alert('Kode berhasil disalin!');
        });
    }
}

// Certificate helpers
function openCertificateModal() {
    const modal = document.getElementById('certificate-modal');
    if (!modal) return;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    const tot = typeof lessons !== 'undefined' ? lessons.length : 60;
    const done = Object.keys(progress).filter(k => !!progress[k]).length;
    const isCompleted = done >= tot;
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
        const pct = Math.round((done / tot) * 100);
        if (pText) pText.textContent = pct + '%';
        if (pBar) pBar.style.width = pct + '%';
        if (pRem) pRem.textContent = 'Tersisa ' + (tot - done) + ' pelajaran lagi.';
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
    const studentName = (nameInput && nameInput.value.trim()) ? nameInput.value.trim() : 'Peserta Rust Learning Path';
    
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    ctx.strokeStyle = '#f97316';
    ctx.lineWidth = 10;
    ctx.strokeRect(20, 20, canvas.width - 40, canvas.height - 40);
    
    ctx.fillStyle = '#f97316';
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
    ctx.fillText('Telah berhasil menyelesaikan seluruh 60 kurikulum pelajaran', canvas.width / 2, 360);
    ctx.fillText('Rust Learning Path Standar Industri', canvas.width / 2, 400);
    
    ctx.fillStyle = '#f97316';
    ctx.font = 'bold 20px monospace';
    ctx.fillText('STATUS: VERIFIED & COMPLETED (100%)', canvas.width / 2, 480);
    
    ctx.fillStyle = '#64748b';
    ctx.font = '14px monospace';
    ctx.fillText('Verifikasi: https://learning-path.syamsulbahri.dev/rust/', canvas.width / 2, 570);
}

function downloadCertificatePNG() {
    const canvas = document.getElementById('cert-canvas');
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = 'Sertifikat-Rust-Learning-Path.png';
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

// Window global exports
window.nextLesson = nextLesson;
window.prevLesson = prevLesson;
window.checkQuiz = checkQuiz;
window.runCode = runCode;
window.resetCode = resetCode;
window.clearOutput = clearOutput;
window.copyCode = copyCode;
window.openCertificateModal = openCertificateModal;
window.closeCertificateModal = closeCertificateModal;
window.drawCertificate = drawCertificate;
window.downloadCertificatePNG = downloadCertificatePNG;
window.printCertificate = printCertificate;
