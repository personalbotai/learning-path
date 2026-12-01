// Go Learning Path — Core Application (60 Industry Standard Lessons)
const LESSON_FILES = [
  "lessons/M01-L01.md",
  "lessons/M01-L02.md",
  "lessons/M01-L03.md",
  "lessons/M01-L04.md",
  "lessons/M01-L05.md",
  "lessons/M01-L06.md",
  "lessons/M02-L01.md",
  "lessons/M02-L02.md",
  "lessons/M02-L03.md",
  "lessons/M02-L04.md",
  "lessons/M02-L05.md",
  "lessons/M02-L06.md",
  "lessons/M03-L01.md",
  "lessons/M03-L02.md",
  "lessons/M03-L03.md",
  "lessons/M03-L04.md",
  "lessons/M03-L05.md",
  "lessons/M03-L06.md",
  "lessons/M04-L01.md",
  "lessons/M04-L02.md",
  "lessons/M04-L03.md",
  "lessons/M04-L04.md",
  "lessons/M04-L05.md",
  "lessons/M04-L06.md",
  "lessons/M05-L01.md",
  "lessons/M05-L02.md",
  "lessons/M05-L03.md",
  "lessons/M05-L04.md",
  "lessons/M05-L05.md",
  "lessons/M05-L06.md",
  "lessons/M06-L01.md",
  "lessons/M06-L02.md",
  "lessons/M06-L03.md",
  "lessons/M06-L04.md",
  "lessons/M06-L05.md",
  "lessons/M06-L06.md",
  "lessons/M07-L01.md",
  "lessons/M07-L02.md",
  "lessons/M07-L03.md",
  "lessons/M07-L04.md",
  "lessons/M07-L05.md",
  "lessons/M07-L06.md",
  "lessons/M08-L01.md",
  "lessons/M08-L02.md",
  "lessons/M08-L03.md",
  "lessons/M08-L04.md",
  "lessons/M08-L05.md",
  "lessons/M08-L06.md",
  "lessons/M09-L01.md",
  "lessons/M09-L02.md",
  "lessons/M09-L03.md",
  "lessons/M09-L04.md",
  "lessons/M09-L05.md",
  "lessons/M09-L06.md",
  "lessons/M10-L01.md",
  "lessons/M10-L02.md",
  "lessons/M10-L03.md",
  "lessons/M10-L04.md",
  "lessons/M10-L05.md",
  "lessons/M10-L06.md"
];
const MODULES = [
  {
    "id": 1,
    "title": "Modul 1: Fondasi Bahasa Go (Bahasa & Ekosistem)",
    "desc": "Kurikulum standar industri Modul 1: Fondasi Bahasa Go (Bahasa & Ekosistem)",
    "icon": "fa-solid fa-code"
  },
  {
    "id": 2,
    "title": "Modul 2: Struktur Kontrol & Alur Program",
    "desc": "Kurikulum standar industri Modul 2: Struktur Kontrol & Alur Program",
    "icon": "fa-solid fa-code"
  },
  {
    "id": 3,
    "title": "Modul 3: Fungsi, Closures & Method",
    "desc": "Kurikulum standar industri Modul 3: Fungsi, Closures & Method",
    "icon": "fa-solid fa-code"
  },
  {
    "id": 4,
    "title": "Modul 4: Struct, Interface & Pemrograman Berorientasi Objek Go",
    "desc": "Kurikulum standar industri Modul 4: Struct, Interface & Pemrograman Berorientasi Objek Go",
    "icon": "fa-solid fa-code"
  },
  {
    "id": 5,
    "title": "Modul 5: Goroutines, Channels & Concurrency",
    "desc": "Kurikulum standar industri Modul 5: Goroutines, Channels & Concurrency",
    "icon": "fa-solid fa-code"
  },
  {
    "id": 6,
    "title": "Modul 6: Context & Error Handling",
    "desc": "Kurikulum standar industri Modul 6: Context & Error Handling",
    "icon": "fa-solid fa-code"
  },
  {
    "id": 7,
    "title": "Modul 7: Generics, Koleksi & Pipeline",
    "desc": "Kurikulum standar industri Modul 7: Generics, Koleksi & Pipeline",
    "icon": "fa-solid fa-code"
  },
  {
    "id": 8,
    "title": "Modul 8: Paket, Modul & Dependency Management",
    "desc": "Kurikulum standar industri Modul 8: Paket, Modul & Dependency Management",
    "icon": "fa-solid fa-code"
  },
  {
    "id": 9,
    "title": "Modul 9: Testing, Benchmarking & Quality",
    "desc": "Kurikulum standar industri Modul 9: Testing, Benchmarking & Quality",
    "icon": "fa-solid fa-code"
  },
  {
    "id": 10,
    "title": "Modul 10: Proyek Akhir & Best Practices Industri",
    "desc": "Kurikulum standar industri Modul 10: Proyek Akhir & Best Practices Industri",
    "icon": "fa-solid fa-code"
  }
];
const lessons = [
  {
    "id": 1,
    "slug": "M01-L01",
    "title": "1. Sejarah Go dan Filosofi Desain Bahasa",
    "moduleId": 1,
    "module": "Modul 1: Fondasi Bahasa Go (Bahasa & Ekosistem)",
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M01-L01.md",
    "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"runtime\"\n)\n\nfunc main() {\n\tfmt.Println(\"Halo, Gopher!\")\n\tfmt.Println(\"Versi Go yang menjalankan program ini:\", runtime.Version())\n\tfmt.Println(\"Jumlah CPU yang tersedia:\", runtime.NumCPU())\n}\n",
    "quiz": {
      "question": "Apa perbedaan antara `go run`, `go build`, dan `go install`? Sebutkan 3 filosofi desain inti Go.",
      "options": [
        "`go run` hanya memeriksa sintaks tanpa menjalankan, `go build` menjalankan program dari memori, dan `go install` mengunduh dependensi dari internet.",
        "`go run` mengompilasi dan langsung menjalankan program, `go build` menghasilkan file binary, dan `go install` mengompilasi lalu memasang binary ke folder bin (GOBIN/GOPATH). Tiga filosofi inti Go: kesederhanaan, konkurensi sebagai fitur bawaan, dan kompilasi yang cepat dengan kode yang mudah dibaca.",
        "`go build` memasang binary ke folder bin sistem, sedangkan `go install` hanya menghasilkan binary di direktori kerja saat ini.",
        "Filosofi inti Go adalah OOP lengkap dengan inheritance, overloading operator, dan exception handling seperti Java."
      ],
      "answer": 1,
      "explanation": "Perbedaan ketiganya ada pada hasil akhir: run = kompilasi sesaat + eksekusi, build = binary di direktori kerja, install = binary dipasang ke bin. Go memang dirancang sederhana, concurrent, dan cepat dikompilasi."
    }
  },
  {
    "id": 2,
    "slug": "M01-L02",
    "title": "2. Workspace, Module, dan Struktur Proyek",
    "moduleId": 1,
    "module": "Modul 1: Fondasi Bahasa Go (Bahasa & Ekosistem)",
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M01-L02.md",
    "code": "mkdir proyek-pertama && cd proyek-pertama\ngo mod init github.com/username/proyek-pertama\n",
    "quiz": {
      "question": "Apa fungsi file `go.sum`? Apa perbedaan antara paket `internal` dan `pkg`?",
      "options": [
        "`go.sum` adalah cadangan daftar versi dependensi jika `go.mod` terhapus, dan folder `internal` bisa diimpor bebas oleh modul mana pun yang satu organisasi.",
        "`go.sum` menyimpan kredensial repositori privat, dan paket `pkg` dilarang dipakai oleh paket lain dalam modul yang sama.",
        "`go.sum` mencatat hash kriptografis setiap modul dependensi untuk memverifikasi integritas unduhan. Paket di dalam folder `internal` hanya boleh diimpor oleh kode yang berada di pohon direktori induknya, sedangkan `pkg` hanyalah konvensi penamaan untuk paket publik — bukan aturan yang ditegakkan compiler.",
        "Folder `internal` ditegakkan oleh `go vet`, sedangkan `pkg` adalah kata kunci resmi bahasa Go untuk paket yang bisa diekspor."
      ],
      "answer": 2,
      "explanation": "go.sum menjamin modul yang diunduh tidak berubah (checksum database). Aturan internal ditegakkan compiler berdasarkan posisi direktori; pkg murni konvensi komunitas."
    }
  },
  {
    "id": 3,
    "slug": "M01-L03",
    "title": "3. Variabel, Konstanta, dan Tipe Dasar",
    "moduleId": 1,
    "module": "Modul 1: Fondasi Bahasa Go (Bahasa & Ekosistem)",
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M01-L03.md",
    "code": "package main\n\nimport (\n    \"fmt\"\n    \"time\"\n)\n\nfunc main() {\n    fmt.Printf(\"=== Pelajaran: %s ===\\n\", \"Variabel, Konstanta, dan Tipe Dasar\")\n    fmt.Printf(\"Waktu eksekusi: %s\\n\", time.Now().Format(time.RFC3339))\n    \n    // Implementasi demonstrasi topik\n    status := \"Sukses dipelajari\"\n    fmt.Println(\"Status modul:\", status)\n}\n",
    "quiz": {
      "question": "Apa bedanya `var x = 5` dan `x := 5`? Apa tipe default untuk literal integer tanpa spesifikasi?",
      "options": [
        "`var x = 5` adalah deklarasi variabel penuh (boleh di level paket maupun fungsi, tipe disimpulkan sebagai int), sedangkan `x := 5` adalah deklarasi singkat yang hanya boleh di dalam fungsi. Tipe default literal integer tanpa sufiks adalah `int`.",
        "`x := 5` boleh digunakan di level paket, dan tipe default literal integer adalah `int64`.",
        "`var x = 5` tidak melakukan inferensi tipe sehingga wajib ditulis `var x int = 5`, dan tipe default literal integer adalah `float64`.",
        "Tidak ada perbedaan sama sekali; keduanya identik dan tipe default literal integer adalah `uint`."
      ],
      "answer": 0,
      "explanation": "Operator := memang dibatasi di dalam fungsi agar deklarasi level paket tetap eksplisit. Literal seperti 5, 42, 1000 semuanya bertipe default int."
    }
  },
  {
    "id": 4,
    "slug": "M01-L04",
    "title": "4. Operator dan Ekspresi",
    "moduleId": 1,
    "module": "Modul 1: Fondasi Bahasa Go (Bahasa & Ekosistem)",
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M01-L04.md",
    "code": "package main\n\nimport (\n    \"fmt\"\n    \"time\"\n)\n\nfunc main() {\n    fmt.Printf(\"=== Pelajaran: %s ===\\n\", \"Operator dan Ekspresi\")\n    fmt.Printf(\"Waktu eksekusi: %s\\n\", time.Now().Format(time.RFC3339))\n    \n    // Implementasi demonstrasi topik\n    status := \"Sukses dipelajari\"\n    fmt.Println(\"Status modul:\", status)\n}\n",
    "quiz": {
      "question": "Apa hasil dari `3 << 2`? Apa perbedaan `==` dan `:=`? Apa output dari `!true && (2+2 == 4)`?",
      "options": [
        "Hasilnya 12 untuk `3 << 2`, tetapi `==` adalah operator deklarasi dan `:=` operator perbandingan, dan ekspresi terakhir bernilai true.",
        "Hasilnya 9 untuk `3 << 2`; `==` membandingkan dua nilai sedangkan `:=` mendeklarasikan variabel; ekspresi terakhir bernilai true.",
        "Hasilnya 6, karena `<<` adalah perkalian biasa; `==` dan `:=` sama-sama operator penugasan; dan ekspresi terakhir bernilai true.",
        "`3 << 2` menghasilkan 12; `==` adalah operator perbandingan kesetaraan, sedangkan `:=` adalah operator deklarasi singkat; `!true && (2+2 == 4)` bernilai false karena false && true = false."
      ],
      "answer": 3,
      "explanation": "`3 << 2` menggeser bit 3 (011) dua posisi ke kiri menjadi 12 (1100). `&&` bernilai true hanya jika kedua sisi true, jadi false && true = false."
    }
  },
  {
    "id": 5,
    "slug": "M01-L05",
    "title": "5. Input/Output Sederhana dan Formatting",
    "moduleId": 1,
    "module": "Modul 1: Fondasi Bahasa Go (Bahasa & Ekosistem)",
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M01-L05.md",
    "code": "package main\n\nimport (\n    \"fmt\"\n    \"time\"\n)\n\nfunc main() {\n    fmt.Printf(\"=== Pelajaran: %s ===\\n\", \"Input/Output Sederhana dan Formatting\")\n    fmt.Printf(\"Waktu eksekusi: %s\\n\", time.Now().Format(time.RFC3339))\n    \n    // Implementasi demonstrasi topik\n    status := \"Sukses dipelajari\"\n    fmt.Println(\"Status modul:\", status)\n}\n",
    "quiz": {
      "question": "Apa bedanya `%v` dan `%+v` dalam `fmt.Printf`? Verb format apa yang digunakan untuk membaca input integer?",
      "options": [
        "`%+v` mencetak alamat memori nilai, `%v` hanya untuk string, dan verb membaca integer adalah `%i`.",
        "`%v` mencetak nilai dalam format default, sedangkan `%+v` pada struct ikut mencetak nama field-nya. Untuk membaca input integer dengan fmt.Scan/Scanf digunakan verb `%d`.",
        "`%v` dan `%+v` identik untuk semua tipe, dan verb membaca integer adalah `%n`.",
        "`%+v` mencetak nilai dalam heksadesimal, sedangkan membaca integer memakai verb `%v` karena Scan tidak butuh verb."
      ],
      "answer": 1,
      "explanation": "Pasangan verb ini sering dipakai saat debugging struct: %v ringkas, %+v informatif. %d adalah verb desimal untuk integer, baik untuk Printf maupun Scanf."
    }
  },
  {
    "id": 6,
    "slug": "M01-L06",
    "title": "6. Comments, Dokumentasi, dan Code Style",
    "moduleId": 1,
    "module": "Modul 1: Fondasi Bahasa Go (Bahasa & Ekosistem)",
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M01-L06.md",
    "code": "package main\n\nimport (\n    \"fmt\"\n    \"time\"\n)\n\nfunc main() {\n    fmt.Printf(\"=== Pelajaran: %s ===\\n\", \"Comments, Dokumentasi, dan Code Style\")\n    fmt.Printf(\"Waktu eksekusi: %s\\n\", time.Now().Format(time.RFC3339))\n    \n    // Implementasi demonstrasi topik\n    status := \"Sukses dipelajari\"\n    fmt.Println(\"Status modul:\", status)\n}\n",
    "quiz": {
      "question": "Apa itu \"effective Go\"? Apa tujuan utama `go vet`? Bagaimana cara menghasilkan dokumentasi dari kode Go?",
      "options": [
        "Effective Go adalah kompiler alternatif yang lebih cepat dari gc, `go vet` memformat kode otomatis, dan dokumentasi wajib ditulis di file .md terpisah.",
        "Effective Go adalah nama lain dari spesifikasi bahasa Go, `go vet` menjalankan unit test, dan dokumentasi dihasilkan oleh perintah `go build`.",
        "Effective Go adalah dokumen resmi berisi panduan gaya dan idiom penulisan kode Go yang efektif. `go vet` memeriksa kode dari konstruksi yang mencurigakan (misalnya argumen Printf yang tidak cocok). Dokumentasi dibuat dari komentar di atas deklarasi dan ditampilkan lewat `go doc` atau pkg.go.dev.",
        "Effective Go adalah framework web resmi Go, sedangkan `go vet` mengunduh dependensi dan dokumentasi dibuat dengan `go install`."
      ],
      "answer": 2,
      "explanation": "Tiga hal ini adalah perangkat dasar developer Go: Effective Go untuk idiom, go vet untuk pemeriksaan statis, dan komentar kode sebagai sumber dokumentasi resmi."
    }
  },
  {
    "id": 7,
    "slug": "M02-L01",
    "title": "1. If, Else If, Else",
    "moduleId": 2,
    "module": "Modul 2: Struktur Kontrol & Alur Program",
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M02-L01.md",
    "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"math/rand\"\n)\n\nfunc main() {\n\t// Catatan: sejak Go 1.20, generator global math/rand otomatis ter-seed acak,\n\t// jadi rand.Seed() tidak lagi diperlukan (sudah deprecated).\n\n\t// 1. If-Else biasa\n\tumur := 18\n\tif umur >= 17 {\n\t\tfmt.Println(\"Bisa membuat KTP\")\n\t} else {\n\t\tfmt.Println(\"Belum cukup umur\")\n\t}\n\n\t// 2. If dengan Initial Statement (Sangat Idiomatik)\n\t// Kita membuat variabel 'skor' dan langsung mengeceknya dalam satu baris.\n\tif skor := rand.Intn(100); skor >= 80 {\n\t\tfmt.Printf(\"Skor %d: Lulus dengan pujian!\\n\", skor)\n\t} else if skor >= 60 {\n\t\tfmt.Printf(\"Skor %d: Lulus\\n\", skor)\n\t} else {\n\t\tfmt.Printf(\"Skor %d: Tidak Lulus\\n\", skor)\n\t}\n\t// Variabel 'skor' sudah tidak ada (undefined) di baris ini.\n}\n",
    "quiz": {
      "question": "Apa output dari `if x := 10; x > 5 { fmt.Println(\"Besar\") } else { fmt.Println(\"Kecil\") }`? Bisakah `if x > 5` di Go tanpa tipe eksplisit?",
      "options": [
        "Outputnya `Besar`. Kondisi `if` bisa dipakai tanpa anotasi tipe eksplisit karena tipe `x` sudah disimpulkan dari inisialisasinya (`x := 10` di init statement) — Go tidak menuntut tipe ditulis ulang pada kondisi.",
        "Outputnya `Kecil`, karena variabel pada init statement `if` selalu dianggap bernilai zero value.",
        "Kode tersebut error: kondisi `if` di Go wajib menuliskan tipe secara eksplisit, misalnya `if (int)x > 5`.",
        "Outputnya `Besar`, tetapi `if x > 5` tanpa inisialisasi tidak mungkin karena Go mewajibkan kurung kurawal berisi tipe data."
      ],
      "answer": 0,
      "explanation": "Init statement `if x := 10; ...` mendeklarasikan x bertipe int hasil inferensi, dan 10 > 5 bernilai true sehingga cabang pertama yang dicetak."
    }
  },
  {
    "id": 8,
    "slug": "M02-L02",
    "title": "2. Switch Statement",
    "moduleId": 2,
    "module": "Modul 2: Struktur Kontrol & Alur Program",
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M02-L02.md",
    "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n    hari := \"senin\"\n\n    // 1. Value Switch\n    switch hari {\n    case \"senin\":\n        fmt.Println(\"Hari kerja dimulai: Semangat!\")\n    case \"jumat\":\n        fmt.Println(\"Hampir weekend!\")\n    case \"sabtu\", \"minggu\":\n        fmt.Println(\"Waktu libur akhir pekan.\")\n    default:\n        fmt.Println(\"Hari kerja reguler.\")\n    }\n\n    // 2. Conditionless Switch (Clean logic branching)\n    nilai := 88\n    switch {\n    case nilai >= 90:\n        fmt.Println(\"Predikat: Cumlaude\")\n    case nilai >= 80:\n        fmt.Println(\"Predikat: Sangat Memuaskan\")\n    default:\n        fmt.Println(\"Predikat: Memuaskan\")\n    }\n}\n",
    "quiz": {
      "question": "Apa bedanya `break` dalam switch Go vs C? Apa itu type switch dan kapan digunakan?",
      "options": [
        "Bedanya hanya kosmetik: switch Go sama persis dengan C termasuk fallthrough otomatisnya, dan type switch adalah switch biasa untuk tipe integer.",
        "Di C case berhenti otomatis tanpa break, sedangkan di Go eksekusi selalu lanjut ke case berikutnya; type switch dipakai untuk mengonversi tipe numerik.",
        "Di Go, switch selalu fallthrough ke case berikutnya seperti di C bila tidak ada `return`, dan type switch digunakan untuk mengonversi nilai int menjadi float.",
        "Di Go, setiap case switch otomatis berhenti di akhir case (tidak fallthrough seperti C yang lanjut ke case berikutnya tanpa `break`). Type switch (`switch v := x.(type)`) memilih cabang berdasarkan tipe dinamis dari nilai interface, dipakai saat tipe konkretnya belum diketahui."
      ],
      "answer": 3,
      "explanation": "Fallthrough di Go harus diminta eksplisit dengan keyword `fallthrough`. Type switch adalah pasangan alami type assertion untuk menangani banyak tipe sekaligus."
    }
  },
  {
    "id": 9,
    "slug": "M02-L03",
    "title": "3. For Loop (Satu-satunya Loop)",
    "moduleId": 2,
    "module": "Modul 2: Struktur Kontrol & Alur Program",
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M02-L03.md",
    "code": "package main\n\nimport (\n    \"fmt\"\n    \"time\"\n)\n\nfunc main() {\n    fmt.Printf(\"=== Pelajaran: %s ===\\n\", \"For Loop (Satu-satunya Loop)\")\n    fmt.Printf(\"Waktu eksekusi: %s\\n\", time.Now().Format(time.RFC3339))\n    \n    // Implementasi demonstrasi topik\n    status := \"Sukses dipelajari\"\n    fmt.Println(\"Status modul:\", status)\n}\n",
    "quiz": {
      "question": "Apa output dari `for i := 0; i < 3; i++ { fmt.Print(i) }`? Apakah Go memiliki `while` keyword?",
      "options": [
        "Outputnya `123`, dan Go memiliki keyword `while` sejak versi 1.0 sebagai alias dari `for`.",
        "Outputnya `012`. Go tidak memiliki keyword `while`; perulangan hanya memakai `for`, dan bentuk `for kondisi { }` berperan sebagai while.",
        "Outputnya `012`, tetapi Go memiliki keyword `while` yang disembunyikan dan hanya aktif dengan build tag khusus.",
        "Program tersebut error karena Go mewajibkan `while` untuk perulangan dengan kondisi sederhana."
      ],
      "answer": 1,
      "explanation": "Loop mencetak i = 0, 1, 2 tanpa pemisah. Kesederhanaan Go memang hanya menyediakan satu keyword perulangan: for."
    }
  },
  {
    "id": 10,
    "slug": "M02-L04",
    "title": "4. Range dan Iterasi Koleksi",
    "moduleId": 2,
    "module": "Modul 2: Struktur Kontrol & Alur Program",
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M02-L04.md",
    "code": "package main\n\nimport (\n    \"fmt\"\n    \"time\"\n)\n\nfunc main() {\n    fmt.Printf(\"=== Pelajaran: %s ===\\n\", \"Range dan Iterasi Koleksi\")\n    fmt.Printf(\"Waktu eksekusi: %s\\n\", time.Now().Format(time.RFC3339))\n    \n    // Implementasi demonstrasi topik\n    status := \"Sukses dipelajari\"\n    fmt.Println(\"Status modul:\", status)\n}\n",
    "quiz": {
      "question": "Apa yang dikembalikan `range` pada string secara default (byte atau rune)? Bagaimana cara mengabaikan index saat range?",
      "options": [
        "Range pada string mengembalikan indeks dan satu byte per iterasi, dan indeks diabaikan dengan keyword `skip`.",
        "Range pada string menghasilkan byte mentah (bukan rune), dan indeks diabaikan dengan menulis `for range s` tanpa variabel.",
        "Range pada string mengiterasi rune (karakter Unicode) beserta indeks byte-nya; indeks diabaikan dengan blank identifier: `for _, r := range s`.",
        "Range tidak bisa digunakan pada string sama sekali; string harus dikonversi ke []byte terlebih dahulu."
      ],
      "answer": 2,
      "explanation": "Karena string Go adalah urutan byte UTF-8, range memecahnya menjadi rune agar karakter multibyte terbaca utuh. Blank identifier `_` adalah cara resmi membuang nilai yang tidak dipakai."
    }
  },
  {
    "id": 11,
    "slug": "M02-L05",
    "title": "5. Defer, Panic, dan Recover",
    "moduleId": 2,
    "module": "Modul 2: Struktur Kontrol & Alur Program",
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M02-L05.md",
    "code": "package main\n\nimport (\n    \"fmt\"\n    \"time\"\n)\n\nfunc main() {\n    fmt.Printf(\"=== Pelajaran: %s ===\\n\", \"Defer, Panic, dan Recover\")\n    fmt.Printf(\"Waktu eksekusi: %s\\n\", time.Now().Format(time.RFC3339))\n    \n    // Implementasi demonstrasi topik\n    status := \"Sukses dipelajari\"\n    fmt.Println(\"Status modul:\", status)\n}\n",
    "quiz": {
      "question": "Dalam urutan apa defer dieksekusi? Apa perbedaan panic dan error dalam Go? Bisakah recover menangkap panic di fungsi lain?",
      "options": [
        "Statement `defer` dieksekusi dengan urutan LIFO — yang terakhir didaftarkan, pertama dijalankan saat fungsi selesai. `error` adalah nilai biasa yang dikembalikan dan ditangani secara eksplisit, sedangkan `panic` adalah kegagalan tak terduga yang menghentikan alur normal; `recover` hanya bisa menangkap panic di goroutine yang sama, pada fungsi yang men-defer-nya.",
        "Defer dieksekusi FIFO sesuai urutan penulisan, dan `recover` bisa menangkap panic dari goroutine mana pun dalam satu program.",
        "Panic dan error adalah hal yang sama; perbedaannya hanya pada nama variabel yang dipakai, dan defer selalu dieksekusi di awal fungsi.",
        "Recover bekerja lintas fungsi dan lintas goroutine selama masih satu package, sedangkan defer dieksekusi sebelum fungsi pemiliknya berjalan."
      ],
      "answer": 0,
      "explanation": "LIFO membuat defer cocok untuk pola buka/tutup sumber daya yang bersarang. recover memang dirancang terbatas: ia hanya berguna dalam deferred function pada goroutine yang sedang panic."
    }
  },
  {
    "id": 12,
    "slug": "M02-L06",
    "title": "6. Pattern Matching dengan Select",
    "moduleId": 2,
    "module": "Modul 2: Struktur Kontrol & Alur Program",
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M02-L06.md",
    "code": "package main\n\nimport (\n    \"fmt\"\n    \"time\"\n)\n\nfunc main() {\n    fmt.Printf(\"=== Pelajaran: %s ===\\n\", \"Pattern Matching dengan Select\")\n    fmt.Printf(\"Waktu eksekusi: %s\\n\", time.Now().Format(time.RFC3339))\n    \n    // Implementasi demonstrasi topik\n    status := \"Sukses dipelajari\"\n    fmt.Println(\"Status modul:\", status)\n}\n",
    "quiz": {
      "question": "Apa yang terjadi jika beberapa channel siap dalam select? Bagaimana cara membuat channel operation non-blocking?",
      "options": [
        "Case yang dipilih adalah yang tertulis paling atas (prioritas urutan deklarasi), dan non-blocking dicapai dengan `time.Sleep` sebelum select.",
        "Jika beberapa channel siap, program mengalami deadlock; satu-satunya cara non-blocking adalah menutup channel lain terlebih dahulu.",
        "Semua case yang siap akan dieksekusi bersamaan secara paralel, dan operasi menjadi non-blocking dengan menambahkan keyword `async` pada select.",
        "Jika beberapa case siap, `select` memilih satu di antaranya secara acak (pseudo-random) agar tidak ada channel yang selalu menang. Operasi dibuat non-blocking dengan menambahkan `default` case."
      ],
      "answer": 3,
      "explanation": "Pemilihan acak mencegah starvation pada channel tertentu. Begitu ada default, select tidak pernah menunggu: tidak ada case siap berarti default yang jalan."
    }
  },
  {
    "id": 13,
    "slug": "M03-L01",
    "title": "1. Deklarasi dan Pemanggilan Fungsi",
    "moduleId": 3,
    "module": "Modul 3: Fungsi, Closures & Method",
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M03-L01.md",
    "code": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n)\n\n// 1. Fungsi biasa\nfunc Tambah(a int, b int) int {\n\treturn a + b\n}\n\n// 2. Fungsi dengan Multiple Return Values (Nilai & Error)\nfunc Bagi(a, b float64) (float64, error) {\n\tif b == 0 {\n\t\treturn 0, errors.New(\"tidak bisa dibagi dengan nol\")\n\t}\n\treturn a / b, nil\n}\n\n// 3. Fungsi dengan Named Return Values\nfunc KalkulasiPersegi(sisi float64) (luas float64, keliling float64) {\n\tluas = sisi * sisi\n\tkeliling = 4 * sisi\n\t// Naked return: otomatis mengembalikan variabel luas dan keliling\n\treturn \n}\n\nfunc main() {\n\t// Menangkap multiple return\n\thasil, err := Bagi(10, 2)\n\tif err != nil {\n\t\tfmt.Println(\"Gagal:\", err)\n\t} else {\n\t\tfmt.Println(\"Hasil Pembagian:\", hasil)\n\t}\n\n\tluas, keliling := KalkulasiPersegi(5)\n\tfmt.Printf(\"Luas: %.0f, Keliling: %.0f\\n\", luas, keliling)\n}\n",
    "quiz": {
      "question": "Apa itu variadic function? Bagaimana cara mendefinisikan named return values? Apa sintaks untuk fungsi dengan 3 nilai kembalian?",
      "options": [
        "Variadic function memakai parameter `[]T` dan hanya boleh menerima maksimal 3 argumen; named return values dideklarasikan di dalam badan fungsi dengan `var`.",
        "Variadic function menerima jumlah argumen bervariasi melalui parameter `...T` yang di dalam fungsi diperlakukan sebagai slice. Named return values dideklarasikan pada tanda kurung hasil, misalnya `func f() (hasil int, err error)`, dan fungsi dengan 3 nilai kembalian ditulis `func f() (int, string, error)`.",
        "Fungsi Go hanya boleh mengembalikan maksimal 2 nilai, dan variadic function dideklarasikan dengan kata kunci `params` seperti di C#.",
        "Named return values tidak ada di Go; semua nilai kembalian wajib anonim, dan variadic memakai sintaks `func f(args ...interface)` tanpa tipe."
      ],
      "answer": 1,
      "explanation": "Tiga fitur ini membuat signature fungsi Go fleksibel: ...T untuk argumen tak tentu, nama pada hasil untuk dokumentasi dan naked return, serta multi-return yang menjadi idiom (value, error)."
    }
  },
  {
    "id": 14,
    "slug": "M03-L02",
    "title": "2. Fungsi sebagai First-Class Citizen",
    "moduleId": 3,
    "module": "Modul 3: Fungsi, Closures & Method",
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M03-L02.md",
    "code": "package main\n\nimport \"fmt\"\n\n// Operasi adalah tipe fungsi: menerima dua int, mengembalikan satu int.\ntype Operasi func(int, int) int\n\n// Terapkan adalah higher-order function: ia menerima fungsi sebagai parameter.\nfunc Terapkan(op Operasi, a, b int) int {\n\treturn op(a, b)\n}\n\nfunc main() {\n\t// 1. Fungsi disimpan dalam variabel\n\ttambah := func(a, b int) int { return a + b }\n\tkali := func(a, b int) int { return a * b }\n\n\tfmt.Println(\"Terapkan tambah 3,4 =\", Terapkan(tambah, 3, 4))\n\tfmt.Println(\"Terapkan kali   3,4 =\", Terapkan(kali, 3, 4))\n\n\t// 2. Fungsi disimpan dalam map: tabel dispatch berdasarkan nama perintah\n\tperintah := map[string]Operasi{\n\t\t\"tambah\": tambah,\n\t\t\"kali\":   kali,\n\t\t\"kurang\": func(a, b int) int { return a - b },\n\t}\n\n\tfor nama, op := range perintah {\n\t\tfmt.Printf(\"Hasil perintah %-6s untuk 10 dan 5: %d\\n\", nama, op(10, 5))\n\t}\n}\n",
    "quiz": {
      "question": "Apa tipe dari variabel `f := func(x int) int { return x * 2 }`? Bagaimana cara melewatkan fungsi sebagai parameter?",
      "options": [
        "Tipe `f` adalah `int` karena fungsi tersebut mengembalikan int, dan fungsi tidak bisa dilewatkan sebagai parameter di Go.",
        "Tipe `f` adalah `interface{}`, dan melewatkan fungsi sebagai parameter wajib membungkusnya dulu ke dalam struct.",
        "Tipe `f` adalah `func(int) int`. Fungsi dilewatkan sebagai parameter cukup dengan mendeklarasikan parameter bertipe fungsi, misalnya `func proses(fn func(int) int, v int) int`.",
        "Tipe `f` adalah `*func(int)`, dan fungsi hanya bisa dilewatkan lewat channel, tidak bisa sebagai parameter biasa."
      ],
      "answer": 2,
      "explanation": "Di Go fungsi adalah first-class value: ia punya tipe berupa signaturenya, bisa disimpan di variabel, dilewatkan, dan dikembalikan."
    }
  },
  {
    "id": 15,
    "slug": "M03-L03",
    "title": "3. Closures dan Scope",
    "moduleId": 3,
    "module": "Modul 3: Fungsi, Closures & Method",
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M03-L03.md",
    "code": "package main\n\nimport \"fmt\"\n\n// Fungsi ini mengembalikan fungsi (Closure)\nfunc pengali(faktor int) func(int) int {\n\t// Anonymous function ini 'menangkap' variabel faktor dari fungsi luarnya\n\treturn func(angka int) int {\n\t\treturn angka * faktor\n\t}\n}\n\nfunc main() {\n\t// 1. Anonymous Function langsung dijalankan (IIFE)\n\tfunc(pesan string) {\n\t\tfmt.Println(\"Pesan Rahasia:\", pesan)\n\t}(\"Go is Awesome!\")\n\n\t// 2. Assign function ke variabel\n\tsapa := func(nama string) {\n\t\tfmt.Println(\"Halo,\", nama)\n\t}\n\tsapa(\"Budi\")\n\n\t// 3. Menggunakan Closure\n\tkaliDua := pengali(2)\n\tkaliTiga := pengali(3)\n\n\tfmt.Println(\"5 x 2 =\", kaliDua(5))\n\tfmt.Println(\"5 x 3 =\", kaliTiga(5))\n}\n",
    "quiz": {
      "question": "Apa itu closure? Apakah variabel yang di-capture disalin atau direferensikan? Apa bug umum closure dalam loop?",
      "options": [
        "Closure adalah fungsi yang menangkap variabel dari lingkup di sekitarnya, dan variabel tersebut ditangkap berdasarkan referensi (variabel yang sama, bukan salinan). Bug umumnya: closure di dalam loop menangkap variabel iterasi yang sama sehingga semua closure melihat nilai terakhirnya — diatasi dengan membuat salinan variabel per iterasi (dan sejak Go 1.22 variabel iterasi memang dibuat baru per iterasi).",
        "Closure menyalin nilai variabel saat fungsi dibuat, sehingga bug loop tidak pernah terjadi di Go versi berapa pun.",
        "Closure adalah fungsi tanpa nama yang tidak boleh mengakses variabel luar; bug umumnya adalah memory leak karena variabel tidak pernah dibebaskan.",
        "Variabel yang di-capture selalu berupa konstanta global, dan bug umumnya adalah closure tidak bisa dijalankan lebih dari satu kali."
      ],
      "answer": 0,
      "explanation": "Karena capture berbasis referensi, mengubah variabel setelah closure dibuat akan terlihat oleh closure. Inilah akar bug klasik goroutine/closure dalam loop sebelum Go 1.22."
    }
  },
  {
    "id": 16,
    "slug": "M03-L04",
    "title": "4. Recursion dan Factorial/Fibonacci",
    "moduleId": 3,
    "module": "Modul 3: Fungsi, Closures & Method",
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M03-L04.md",
    "code": "package main\n\nimport (\n    \"fmt\"\n    \"time\"\n)\n\nfunc main() {\n    fmt.Printf(\"=== Pelajaran: %s ===\\n\", \"Recursion dan Factorial/Fibonacci\")\n    fmt.Printf(\"Waktu eksekusi: %s\\n\", time.Now().Format(time.RFC3339))\n    \n    // Implementasi demonstrasi topik\n    status := \"Sukses dipelajari\"\n    fmt.Println(\"Status modul:\", status)\n}\n",
    "quiz": {
      "question": "Apa itu base case? Mengapa rekursi Fibonacci tanpa memoisasi sangat lambat untuk n>40?",
      "options": [
        "Base case adalah nilai awal variabel global, dan Fibonacci lambat murni karena stack overflow pada n besar.",
        "Base case adalah kondisi berhenti rekursi; Fibonacci naif lambat karena jumlah pemanggilan tumbuh faktorial terhadap n.",
        "Base case adalah fungsi yang memanggil dirinya sendiri tanpa henti, dan Fibonacci lambat karena Go tidak mendukung rekursi.",
        "Base case adalah kondisi berhenti yang membuat rekursi mengembalikan nilai langsung tanpa memanggil diri lagi. Fibonacci tanpa memoization sangat lambat untuk n>40 karena submasalah yang sama (mis. fib(10)) dihitung ulang berkali-kali sehingga waktu tumbuh eksponensial, sekitar O(2^n); memoization memangkasnya menjadi O(n)."
      ],
      "answer": 3,
      "explanation": "Tanpa base case rekursi tidak pernah berhenti. Pohon pemanggilan Fibonacci naif bercabang dua setiap level, sehingga pekerjaan berlipat secara eksponensial — bukan sekadar linear atau kuadratik."
    }
  },
  {
    "id": 17,
    "slug": "M03-L05",
    "title": "5. Method pada Tipe",
    "moduleId": 3,
    "module": "Modul 3: Fungsi, Closures & Method",
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M03-L05.md",
    "code": "package main\n\nimport (\n    \"fmt\"\n    \"time\"\n)\n\nfunc main() {\n    fmt.Printf(\"=== Pelajaran: %s ===\\n\", \"Method pada Tipe\")\n    fmt.Printf(\"Waktu eksekusi: %s\\n\", time.Now().Format(time.RFC3339))\n    \n    // Implementasi demonstrasi topik\n    status := \"Sukses dipelajari\"\n    fmt.Println(\"Status modul:\", status)\n}\n",
    "quiz": {
      "question": "Apa perbedaan value receiver dan pointer receiver? Method mana yang dimiliki oleh `*T` vs `T`?",
      "options": [
        "Pointer receiver selalu menyalin nilai seperti value receiver, dan method set `T` lebih lengkap daripada method set `*T`.",
        "Value receiver bekerja pada salinan nilai sehingga tidak mengubah data asli, sedangkan pointer receiver bekerja pada nilai asli dan dapat memodifikasinya. Method set `*T` mencakup method value receiver maupun pointer receiver, sedangkan method set `T` hanya mencakup method value receiver — karena itu `T` bisa gagal memenuhi interface yang menuntut pointer receiver.",
        "Tidak ada perbedaan perilaku; keduanya identik, dan semua method otomatis dimiliki baik oleh `T` maupun `*T` dalam segala situasi.",
        "Value receiver dapat mengubah nilai asli selama field-nya bukan tipe dasar, sedangkan pointer receiver dilarang mengubah field apa pun."
      ],
      "answer": 1,
      "explanation": "Aturan method set ini menentukan apakah sebuah nilai memenuhi interface: alamat (&T) memiliki semua method, nilai T hanya yang value receiver."
    }
  },
  {
    "id": 18,
    "slug": "M03-L06",
    "title": "6. Receivers, Embedded Types & Method Chaining",
    "moduleId": 3,
    "module": "Modul 3: Fungsi, Closures & Method",
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M03-L06.md",
    "code": "package main\n\nimport (\n    \"fmt\"\n    \"time\"\n)\n\nfunc main() {\n    fmt.Printf(\"=== Pelajaran: %s ===\\n\", \"Receivers, Embedded Types & Method Chaining\")\n    fmt.Printf(\"Waktu eksekusi: %s\\n\", time.Now().Format(time.RFC3339))\n    \n    // Implementasi demonstrasi topik\n    status := \"Sukses dipelajari\"\n    fmt.Println(\"Status modul:\", status)\n}\n",
    "quiz": {
      "question": "Apa itu method promotion? Bagaimana method chaining bekerja di Go?",
      "options": [
        "Method promotion terjadi saat method struct luar menimpa method struct tertanam secara otomatis, dan chaining tidak didukung Go sama sekali.",
        "Method promotion adalah pewarisan class ala Java; method chaining di Go memakai operator panah khusus `->`.",
        "Method promotion adalah naiknya method dari embedded field sehingga dapat dipanggil langsung melalui struct luar seolah-olah method miliknya. Method chaining bekerja bila setiap method mengembalikan receiver (atau nilai hasil) sehingga pemanggilan dapat dirangkai, misalnya `builder.SetNama(\"x\").SetUmur(3).Build()`.",
        "Method promotion berarti method biasa otomatis menjadi method interface, dan chaining hanya bisa dilakukan pada tipe bawaan seperti string."
      ],
      "answer": 2,
      "explanation": "Embedding memberi efek 'mewarisi perilaku' lewat promosi method tanpa hierarki class. Chaining murni konsekuensi dari return value, bukan fitur sintaks khusus."
    }
  },
  {
    "id": 19,
    "slug": "M04-L01",
    "title": "1. Struct Deklarasi dan Inisialisasi",
    "moduleId": 4,
    "module": "Modul 4: Struct, Interface & Pemrograman Berorientasi Objek Go",
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M04-L01.md",
    "code": "package main\n\nimport \"fmt\"\n\n// Definisi Struct User\ntype User struct {\n    ID       int\n    Name     string\n    Email    string\n    IsActive bool\n}\n\nfunc main() {\n    // Inisialisasi struct dengan field names (direkomendasikan)\n    u1 := User{\n        ID:       1,\n        Name:     \"Budi\",\n        Email:    \"budi@example.com\",\n        IsActive: true,\n    }\n\n    // Print struct dengan format %+v untuk melihat nama field\n    fmt.Printf(\"User Detail: %+v\\n\", u1)\n    fmt.Printf(\"Nama: %s, Email: %s\\n\", u1.Name, u1.Email)\n\n    // Anonymous Struct untuk data sementara / payload lokal\n    point := struct {\n        X, Y int\n    }{X: 10, Y: 20}\n    fmt.Printf(\"Koordinat: (%d, %d)\\n\", point.X, point.Y)\n}\n",
    "quiz": {
      "question": "Apa zero value untuk struct? Bagaimana cara membuat pointer ke struct literal?",
      "options": [
        "Zero value untuk struct adalah struct yang setiap field-nya bernilai zero value sesuai tipenya (0 untuk angka, \"\" untuk string, false untuk bool, nil untuk pointer/slice/map). Pointer ke struct literal dibuat dengan operator alamat: `p := &Person{Nama: \"Budi\"}`.",
        "Zero value struct adalah `nil`, dan pointer ke struct literal dibuat dengan `p := *Person{...}`.",
        "Zero value struct adalah struct kosong yang tidak bisa dibuat tanpa constructor, dan pointer dibuat dengan fungsi `ptr()`.",
        "Field struct yang tidak diisi akan bernilai acak seperti di C, dan pointer ke struct literal memakai kata kunci `new Person{...}`."
      ],
      "answer": 0,
      "explanation": "Go menjamin tidak ada nilai tak terinisialisasi: struct selalu mulai dari zero value tiap field. Kombinasi & dengan composite literal adalah idiom standar membuat pointer struct."
    }
  },
  {
    "id": 20,
    "slug": "M04-L02",
    "title": "2. Field Tags, Embedding, dan Komposisi",
    "moduleId": 4,
    "module": "Modul 4: Struct, Interface & Pemrograman Berorientasi Objek Go",
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M04-L02.md",
    "code": "package main\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n)\n\n// Mesin adalah komponen yang akan di-embed (dikomposisikan).\ntype Mesin struct {\n\tTenagaKuda int `json:\"tenaga_kuda\"`\n}\n\nfunc (m Mesin) Nyalakan() string {\n\treturn \"Mesin menyala... Brum!\"\n}\n\n// Mobil meng-embed Mesin: field dan method Mesin terpromosi ke Mobil.\ntype Mobil struct {\n\tMesin                     // embedding: tanpa nama field\n\tMerek string `json:\"merek\"`\n\tTahun int    `json:\"tahun\"`\n}\n\nfunc main() {\n\tmobil := Mobil{\n\t\tMesin: Mesin{TenagaKuda: 150},\n\t\tMerek: \"Gopher\",\n\t\tTahun: 2024,\n\t}\n\n\t// Field terpromosi: diakses seolah milik Mobil langsung\n\tfmt.Println(\"Tenaga:\", mobil.TenagaKuda, \"HP\")\n\n\t// Method terpromosi\n\tfmt.Println(mobil.Nyalakan())\n\n\t// Struct tag json menentukan nama kunci saat serialisasi\n\tdata, err := json.Marshal(mobil)\n\tif err != nil {\n\t\tfmt.Println(\"Gagal marshal:\", err)\n\t\treturn\n\t}\n\tfmt.Println(\"JSON:\", string(data))\n}\n",
    "quiz": {
      "question": "Apa itu struct embedding? Apa bedanya dengan inheritance? Bagaimana tag struct digunakan?",
      "options": [
        "Embedding menciptakan relasi subtipe penuh seperti inheritance sehingga polimorfisme bekerja otomatis; struct tag adalah komentar biasa tanpa fungsi.",
        "Struct tag dieksekusi saat kompilasi untuk mengubah tipe field, dan embedding tidak mempromosikan method apa pun.",
        "Embedding dan inheritance sama persis; bedanya hanya kata kunci, dan struct tag dibaca oleh compiler untuk menghasilkan kode.",
        "Struct embedding menyisipkan sebuah tipe sebagai field tanpa nama di dalam struct lain sehingga field dan method-nya terpromosi — ini komposisi, bukan inheritance: tidak ada relasi subtipe dan tidak ada overriding. Struct tag adalah metadata berupa string di belakang deklarasi field (mis. `json:\"nama\"`) yang dibaca saat runtime lewat reflection, misalnya oleh encoding/json."
      ],
      "answer": 3,
      "explanation": "Perbedaan kuncinya: inheritance membentuk hierarki 'is-a', embedding membentuk komposisi 'has-a' dengan promosi method. Tag sendiri tidak berdaya tanpa library yang membacanya via reflect."
    }
  },
  {
    "id": 21,
    "slug": "M04-L03",
    "title": "3. Interface Dasar",
    "moduleId": 4,
    "module": "Modul 4: Struct, Interface & Pemrograman Berorientasi Objek Go",
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M04-L03.md",
    "code": "package main\n\nimport (\n    \"fmt\"\n    \"time\"\n)\n\nfunc main() {\n    fmt.Printf(\"=== Pelajaran: %s ===\\n\", \"Interface Dasar\")\n    fmt.Printf(\"Waktu eksekusi: %s\\n\", time.Now().Format(time.RFC3339))\n    \n    // Implementasi demonstrasi topik\n    status := \"Sukses dipelajari\"\n    fmt.Println(\"Status modul:\", status)\n}\n",
    "quiz": {
      "question": "Apa itu empty interface? Apa itu type assertion dan syntax-nya? Bagaimana Go menangkap implementasi interface?",
      "options": [
        "Empty interface adalah interface yang hanya bisa diisi tipe bawaan Go, type assertion memakai sintaks `x.(string)` di luar kurung, dan implementasi interface harus dideklarasikan dengan kata kunci `implements`.",
        "Empty interface `interface{}` (alias `any` sejak Go 1.18) adalah interface tanpa method sehingga semua tipe memenuhinya. Type assertion mengekstrak nilai konkret dari interface dengan sintaks `v := x.(T)`. Go memeriksa implementasi secara implisit: sebuah tipe memenuhi interface cukup dengan memiliki semua method-nya, tanpa deklarasi khusus.",
        "Empty interface hanya menerima nilai `nil`, dan type assertion dilakukan dengan fungsi bawaan `assert(x, T)`.",
        "Sebuah tipe memenuhi interface hanya jika interface dideklarasikan di package yang sama, dan empty interface tidak bisa menyimpan struct."
      ],
      "answer": 1,
      "explanation": "Tiga konsep ini satu paket: any menampung apa pun, assertion mengambil kembali tipe konkretnya, dan kepuasan interface bersifat struktural/implisit."
    }
  },
  {
    "id": 22,
    "slug": "M04-L04",
    "title": "4. Interface Lanjutan dan Polymorphism",
    "moduleId": 4,
    "module": "Modul 4: Struct, Interface & Pemrograman Berorientasi Objek Go",
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M04-L04.md",
    "code": "package main\n\nimport (\n    \"fmt\"\n    \"time\"\n)\n\nfunc main() {\n    fmt.Printf(\"=== Pelajaran: %s ===\\n\", \"Interface Lanjutan dan Polymorphism\")\n    fmt.Printf(\"Waktu eksekusi: %s\\n\", time.Now().Format(time.RFC3339))\n    \n    // Implementasi demonstrasi topik\n    status := \"Sukses dipelajari\"\n    fmt.Println(\"Status modul:\", status)\n}\n",
    "quiz": {
      "question": "Apa itu interface composition? Bagaimana Go menggunakan interface untuk decoupling kode?",
      "options": [
        "Kode menjadi decoupled bila semua fungsi menerima tipe konkret agar compiler bisa memeriksa isinya, bukan interface.",
        "Interface composition adalah multiple inheritance untuk interface, dan decoupling tercapai dengan mengimpor package implementasi secara langsung.",
        "Interface composition menggabungkan beberapa interface kecil menjadi interface yang lebih besar dengan cara embedding interface, contohnya `io.ReadWriter` yang tersusun dari `io.Reader` dan `io.Writer`. Decoupling tercapai karena kode bergantung pada perilaku yang didefinisikan interface (idealnya interface kecil yang didefinisikan di sisi konsumen), bukan pada tipe konkret, sehingga implementasi mudah diganti atau dibuat mock-nya.",
        "Interface composition hanya berlaku untuk interface kosong, dan decoupling berarti menyalin kode agar tidak ada dependensi sama sekali."
      ],
      "answer": 2,
      "explanation": "Pola 'accept interfaces, return structs' membuat unit kode saling lepas: konsumen mendefinisikan perilaku yang ia butuhkan, penyedia cukup memenuhinya secara implisit."
    }
  },
  {
    "id": 23,
    "slug": "M04-L05",
    "title": "5. Type Switch dan Type Assertion Lanjutan",
    "moduleId": 4,
    "module": "Modul 4: Struct, Interface & Pemrograman Berorientasi Objek Go",
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M04-L05.md",
    "code": "package main\n\nimport (\n    \"fmt\"\n    \"time\"\n)\n\nfunc main() {\n    fmt.Printf(\"=== Pelajaran: %s ===\\n\", \"Type Switch dan Type Assertion Lanjutan\")\n    fmt.Printf(\"Waktu eksekusi: %s\\n\", time.Now().Format(time.RFC3339))\n    \n    // Implementasi demonstrasi topik\n    status := \"Sukses dipelajari\"\n    fmt.Println(\"Status modul:\", status)\n}\n",
    "quiz": {
      "question": "Apa bedanya type assertion `v.(Tipe)` dan `v.(Tipe)` dengan comma-ok? Apa fungsi `reflect.TypeOf`?",
      "options": [
        "Assertion satu nilai `v := x.(T)` akan panic jika tipe dinamisnya bukan T, sedangkan bentuk comma-ok `v, ok := x.(T)` aman: `ok` bernilai false dan `v` berisi zero value bila tidak cocok. `reflect.TypeOf` mengembalikan representasi tipe sebuah nilai saat runtime (reflect.Type) untuk diinspeksi.",
        "Bentuk comma-ok justru yang menyebabkan panic, sedangkan assertion satu nilai selalu mengembalikan zero value dengan aman.",
        "Kedua bentuk identik dan tidak pernah panic; `reflect.TypeOf` mengembalikan nama package dari sebuah nilai.",
        "`reflect.TypeOf` mengubah tipe nilai secara permanen, dan comma-ok hanya bisa dipakai pada map, bukan pada interface."
      ],
      "answer": 0,
      "explanation": "Comma-ok adalah pola standar untuk assertion yang aman. Paket reflect membuka metadata tipe dan nilai saat runtime — berdaya besar, tetapi dipakai seperlunya."
    }
  },
  {
    "id": 24,
    "slug": "M04-L06",
    "title": "6. Generics: Introduction (Go 1.18+)",
    "moduleId": 4,
    "module": "Modul 4: Struct, Interface & Pemrograman Berorientasi Objek Go",
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M04-L06.md",
    "code": "package main\n\nimport (\n    \"fmt\"\n    \"time\"\n)\n\nfunc main() {\n    fmt.Printf(\"=== Pelajaran: %s ===\\n\", \"Generics: Introduction (Go 1.18+)\")\n    fmt.Printf(\"Waktu eksekusi: %s\\n\", time.Now().Format(time.RFC3339))\n    \n    // Implementasi demonstrasi topik\n    status := \"Sukses dipelajari\"\n    fmt.Println(\"Status modul:\", status)\n}\n",
    "quiz": {
      "question": "Apa itu type parameter? Apa batasan constraint `comparable`? Kapan Go 1.18 memperkenalkan generics?",
      "options": [
        "Generics diperkenalkan pada Go 1.13 bersamaan dengan error wrapping, dan `comparable` berarti tipe bisa dibandingkan dengan semua operator termasuk `<`.",
        "Type parameter hanya bisa dipakai pada interface, bukan pada fungsi, dan generics dirilis pada Go 1.21.",
        "Type parameter adalah variabel global bertipe khusus, constraint `comparable` mengizinkan operator `<` dan `>`, dan generics hadir sejak Go 1.0.",
        "Type parameter adalah parameter tipe pada fungsi atau tipe generik, misalnya `func Max[T comparable](a, b T) T`. Constraint `comparable` membatasi tipe hanya pada yang dapat dibandingkan dengan `==` dan `!=`. Generics resmi diperkenalkan pada Go 1.18 (Maret 2022)."
      ],
      "answer": 3,
      "explanation": "Constraint comparable sengaja sempit: hanya kesetaraan, bukan pengurutan (untuk urutan ada constraint seperti cmp.Ordered). Go 1.18 adalah tonggak terbesar Go sejak modules."
    }
  },
  {
    "id": 25,
    "slug": "M05-L01",
    "title": "1. Goroutines: Dasar",
    "moduleId": 5,
    "module": "Modul 5: Goroutines, Channels & Concurrency",
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M05-L01.md",
    "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"sync\"\n\t\"time\"\n)\n\n// Fungsi yang akan dieksekusi sebagai goroutine\nfunc prosesData(id int, wg *sync.WaitGroup) {\n\t// Pastikan Done() dipanggil saat fungsi selesai\n\tdefer wg.Done()\n\t\n\tfmt.Printf(\"Pekerja %d: Mulai memproses...\\n\", id)\n\ttime.Sleep(1 * time.Second) // Simulasi kerja I/O lambat (DB, Network)\n\tfmt.Printf(\"Pekerja %d: Selesai!\\n\", id)\n}\n\nfunc main() {\n\tstart := time.Now()\n\tvar wg sync.WaitGroup // Sinkronisasi\n\n\t// Kita meluncurkan 5 Goroutine secara paralel\n\tfor i := 1; i <= 5; i++ {\n\t\twg.Add(1) // Menambah counter goroutine yang ditunggu\n\t\tgo prosesData(i, &wg) // Eksekusi konkuren!\n\t}\n\n\tfmt.Println(\"Main: Menunggu semua pekerja selesai...\")\n\twg.Wait() // Blokir eksekusi di baris ini sampai counter menjadi 0\n\t\n\tfmt.Printf(\"Selesai total dalam %v\\n\", time.Since(start))\n}\n",
    "quiz": {
      "question": "Apa keyword untuk memulai goroutine? Apa perbedaan goroutine dan thread OS?",
      "options": [
        "Goroutine dimulai dengan kata kunci `async`, dan setiap goroutine selalu menempati satu thread OS sendiri secara permanen.",
        "Goroutine dimulai dengan kata kunci `go` di depan pemanggilan fungsi. Berbeda dengan thread OS yang berat dan dikelola kernel, goroutine sangat ringan (stack awal sekitar 2 KB dan bisa tumbuh/menyusut) serta di-multiplex oleh scheduler runtime Go ke sejumlah thread OS.",
        "Goroutine dan thread OS identik; perbedaannya hanya pada nama, dan keyword-nya adalah `thread`.",
        "Satu goroutine membutuhkan stack tetap 8 MB seperti thread OS, dan keyword untuk memulainya adalah `spawn`."
      ],
      "answer": 1,
      "explanation": "Ringan dan ter-multiplex adalah alasan Go sanggup menjalankan ratusan ribu goroutine: runtime memetakan banyak goroutine (M:N) ke sedikit thread OS."
    }
  },
  {
    "id": 26,
    "slug": "M05-L02",
    "title": "2. Channels: Buffered dan Unbuffered",
    "moduleId": 5,
    "module": "Modul 5: Goroutines, Channels & Concurrency",
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M05-L02.md",
    "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"time\"\n)\n\n// Fungsi pekerja menerima data melalui channel\nfunc worker(id int, jobs <-chan int, results chan<- int) {\n\tfor j := range jobs {\n\t\tfmt.Printf(\"Worker %d mulai memproses job %d\\n\", id, j)\n\t\ttime.Sleep(time.Second) // Simulasi kerja lambat\n\t\tfmt.Printf(\"Worker %d selesai memproses job %d\\n\", id, j)\n\t\tresults <- j * 2 // Kirim hasil kembali\n\t}\n}\n\nfunc main() {\n\t// Membuat buffered channel dengan kapasitas 100\n\tjobs := make(chan int, 100)\n\tresults := make(chan int, 100)\n\n\t// Mulai 3 pekerja (goroutine pool)\n\tfor w := 1; w <= 3; w++ {\n\t\tgo worker(w, jobs, results)\n\t}\n\n\t// Kirim 5 job ke pekerja\n\tfor j := 1; j <= 5; j++ {\n\t\tjobs <- j\n\t}\n\tclose(jobs) // Tutup channel jobs karena tidak ada pengiriman lagi\n\n\t// Ambil semua hasil dari channel results\n\tfor a := 1; a <= 5; a++ {\n\t\t<-results \n\t}\n\t\n\tfmt.Println(\"Semua antrean pekerjaan selesai!\")\n}\n",
    "quiz": {
      "question": "Apa bedanya buffered dan unbuffered channel? Apa yang terjadi mengirim ke channel full?",
      "options": [
        "Unbuffered dan buffered channel sama-sama tidak pernah memblokir pengirim; perbedaannya hanya pada nama saat pembuatan.",
        "Mengirim ke buffered channel yang penuh akan menimpa nilai terlama di antrian, sedangkan unbuffered channel memiliki kapasitas 1.",
        "Unbuffered channel (kapasitas 0) mensinkronkan pengirim dan penerima: pengiriman memblokir sampai ada penerima yang siap. Buffered channel memiliki antrian berkapasitas tertentu; mengirim ke channel yang sudah penuh membuat pengirim memblokir sampai ada ruang kosong.",
        "Mengirim ke buffered channel yang penuh menyebabkan panic, sama seperti mengirim ke channel yang sudah di-close."
      ],
      "answer": 2,
      "explanation": "Unbuffered = jabat tangan (rendezvous), buffered = kotak surat berkapasitas. Penuh berarti menunggu, bukan panic — panic hanya untuk kirim ke channel tertutup."
    }
  },
  {
    "id": 27,
    "slug": "M05-L03",
    "title": "3. Channel Direction dan Safety",
    "moduleId": 5,
    "module": "Modul 5: Goroutines, Channels & Concurrency",
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M05-L03.md",
    "code": "package main\n\nimport (\n    \"fmt\"\n    \"time\"\n)\n\nfunc main() {\n    fmt.Printf(\"=== Pelajaran: %s ===\\n\", \"Channel Direction dan Safety\")\n    fmt.Printf(\"Waktu eksekusi: %s\\n\", time.Now().Format(time.RFC3339))\n    \n    // Implementasi demonstrasi topik\n    status := \"Sukses dipelajari\"\n    fmt.Println(\"Status modul:\", status)\n}\n",
    "quiz": {
      "question": "Apa sintaks channel send-only? Apa yang terjadi saat range channel yang sudah di-close?",
      "options": [
        "Channel send-only ditulis `chan<- T` (pasangannya receive-only `<-chan T`). Melakukan `range` atas channel yang sudah di-close akan menghabiskan sisa nilai yang masih tertampung di buffer, lalu perulangan berakhir secara normal.",
        "Sintaks send-only adalah `sendchan T`, dan range atas channel yang di-close langsung menyebabkan panic.",
        "Range atas channel yang di-close mengembalikan nilai acak tanpa henti, dan send-only ditulis `<-chan T`.",
        "Channel yang di-close tidak boleh dibaca lagi sama sekali; membacanya selalu panic, dan send-only ditulis `T<- chan`."
      ],
      "answer": 0,
      "explanation": "Close adalah sinyal 'tidak ada nilai lagi', bukan penghapusan channel: penerima tetap boleh menguras sisanya. Panic terjadi bila mengirim ke channel tertutup, bukan membacanya."
    }
  },
  {
    "id": 28,
    "slug": "M05-L04",
    "title": "4. Select: Multiplexing Channel",
    "moduleId": 5,
    "module": "Modul 5: Goroutines, Channels & Concurrency",
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M05-L04.md",
    "code": "package main\n\nimport (\n    \"fmt\"\n    \"time\"\n)\n\nfunc main() {\n    fmt.Printf(\"=== Pelajaran: %s ===\\n\", \"Select: Multiplexing Channel\")\n    fmt.Printf(\"Waktu eksekusi: %s\\n\", time.Now().Format(time.RFC3339))\n    \n    // Implementasi demonstrasi topik\n    status := \"Sukses dipelajari\"\n    fmt.Println(\"Status modul:\", status)\n}\n",
    "quiz": {
      "question": "Apa yang terjadi jika dua channel siap dalam select? Bagaimana default case mengubah blocking behavior?",
      "options": [
        "`default` mengubah select menjadi blocking dengan timeout tetap 1 detik, dan case yang dipilih selalu yang paling atas.",
        "Select mengalami deadlock bila dua channel siap bersamaan, kecuali salah satunya ditutup; `default` tidak berpengaruh apa pun.",
        "Kedua channel dieksekusi dua-duanya secara berurutan sesuai urutan penulisan, dan `default` membuat select menunggu tanpa batas.",
        "Satu case dipilih secara acak (pseudo-random) di antara yang siap. Menambahkan `default` membuat select menjadi non-blocking: bila tidak ada case yang siap, `default` langsung dijalankan alih-alih menunggu."
      ],
      "answer": 3,
      "explanation": "Kombinasi select+default adalah pola standar untuk operasi channel yang tidak boleh menggantung, misalnya memeriksa antrean tanpa menunggu."
    }
  },
  {
    "id": 29,
    "slug": "M05-L05",
    "title": "5. WaitGroup dan Sync Primitives",
    "moduleId": 5,
    "module": "Modul 5: Goroutines, Channels & Concurrency",
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M05-L05.md",
    "code": "package main\n\nimport (\n    \"fmt\"\n    \"time\"\n)\n\nfunc main() {\n    fmt.Printf(\"=== Pelajaran: %s ===\\n\", \"WaitGroup dan Sync Primitives\")\n    fmt.Printf(\"Waktu eksekusi: %s\\n\", time.Now().Format(time.RFC3339))\n    \n    // Implementasi demonstrasi topik\n    status := \"Sukses dipelajari\"\n    fmt.Println(\"Status modul:\", status)\n}\n",
    "quiz": {
      "question": "Apa fungsi `WaitGroup.Add(0)` vs `WaitGroup.Add(1)`? Kapan harus menggunakan `sync.Map` daripada `map` biasa?",
      "options": [
        "`WaitGroup.Add(0)` menaikkan counter sebanyak 1 sama seperti `Add(1)`, dan `sync.Map` wajib dipakai untuk semua map yang diakses lebih dari satu goroutine.",
        "`Add(1)` menaikkan counter WaitGroup satu (satu pekerjaan/goroutine ditambahkan, nantinya diimbangi `Done()`), sedangkan `Add(0)` tidak mengubah counter sama sekali. `sync.Map` tepat dipakai saat kunci-kuncinya stabil dan dibaca jauh lebih sering daripada ditulis, atau saat goroutine-goroutine mengakses himpunan kunci yang tidak tumpang tindih — untuk pola umum, map biasa dengan Mutex/RWMutex biasanya lebih cepat dan type-safe.",
        "`Add(0)` mereset counter WaitGroup ke nol, dan `sync.Map` selalu lebih cepat daripada map+mutex dalam segala beban kerja.",
        "WaitGroup tidak punya method Add; yang benar adalah `WaitGroup.Inc()`, dan sync.Map adalah nama lain dari map biasa."
      ],
      "answer": 1,
      "explanation": "Add(0) praktis tidak berguna karena tidak menandai pekerjaan apa pun. sync.Map adalah alat khusus dengan trade-off: tanpa lock eksplisit, tetapi tanpa jaminan tipe dan tidak selalu tercepat."
    }
  },
  {
    "id": 30,
    "slug": "M05-L06",
    "title": "6. Race Condition dan Detect",
    "moduleId": 5,
    "module": "Modul 5: Goroutines, Channels & Concurrency",
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M05-L06.md",
    "code": "package main\n\nimport (\n    \"fmt\"\n    \"time\"\n)\n\nfunc main() {\n    fmt.Printf(\"=== Pelajaran: %s ===\\n\", \"Race Condition dan Detect\")\n    fmt.Printf(\"Waktu eksekusi: %s\\n\", time.Now().Format(time.RFC3339))\n    \n    // Implementasi demonstrasi topik\n    status := \"Sukses dipelajari\"\n    fmt.Println(\"Status modul:\", status)\n}\n",
    "quiz": {
      "question": "Apa itu race condition? Bagaimana cara mendeteksinya? Apa prinsip Go tentang sharing memory?",
      "options": [
        "Prinsip Go adalah 'share memory by communicating' — artinya semua goroutine wajib berbagi variabel global yang sama agar sinkron.",
        "Race condition hanya terjadi antar-thread OS, bukan antar-goroutine, dan cara mendeteksinya adalah membaca log program dengan teliti.",
        "Race condition terjadi ketika dua goroutine mengakses lokasi memori yang sama secara bersamaan dan setidaknya satu di antaranya menulis, tanpa sinkronisasi. Ia dideteksi dengan race detector bawaan, misalnya `go run -race` atau `go test -race`. Prinsip Go: 'Do not communicate by sharing memory; instead, share memory by communicating' — koordinasi lewat channel, bukan berbagi memori secara langsung.",
        "Race condition dapat dideteksi oleh `go vet`, dan prinsip Go menganjurkan lock manual pada setiap variabel bersama tanpa terkecuali."
      ],
      "answer": 2,
      "explanation": "Race detector bekerja dengan instrumentasi akses memori saat runtime, sehingga race yang jarang muncul pun bisa tertangkap saat pengujian. Filosofi channel-first adalah pembeda utama model konkurensi Go."
    }
  },
  {
    "id": 31,
    "slug": "M06-L01",
    "title": "1. Error Handling Fundamentals",
    "moduleId": 6,
    "module": "Modul 6: Context & Error Handling",
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M06-L01.md",
    "code": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n)\n\n// Membuat custom error global (Sentinel Error)\nvar ErrSaldoTidakCukup = errors.New(\"transaksi gagal: saldo tidak mencukupi\")\nvar ErrAkunDiblokir = errors.New(\"transaksi gagal: akun telah diblokir\")\n\nfunc TarikTunai(saldo int, jumlah int, isBlokir bool) (int, error) {\n\tif isBlokir {\n\t\t// Mengembalikan error yang sudah didefinisikan\n\t\treturn saldo, ErrAkunDiblokir\n\t}\n\t\n\tif saldo < jumlah {\n\t\t// Mengembalikan error dinamis dengan formatting menggunakan fmt.Errorf\n\t\t// \"%w\" digunakan untuk ME-WRAP (membungkus) error aslinya!\n\t\treturn saldo, fmt.Errorf(\"anda minta %d: %w\", jumlah, ErrSaldoTidakCukup)\n\t}\n\n\treturn saldo - jumlah, nil\n}\n\nfunc main() {\n\tsisa, err := TarikTunai(50000, 100000, false)\n\t\n\tif err != nil {\n\t\t// Menggunakan errors.Is untuk mengecek apakah di dalam rantai error ini \n\t\t// terdapat tipe ErrSaldoTidakCukup (Sangat bermanfaat dalam production!)\n\t\tif errors.Is(err, ErrSaldoTidakCukup) {\n\t\t\tfmt.Println(\"SISTEM: Mohon top-up saldo Anda segera.\")\n\t\t}\n\t\tfmt.Printf(\"Log Error Sistem: %v\\n\", err)\n\t} else {\n\t\tfmt.Printf(\"Tarik tunai sukses, sisa saldo: %d\\n\", sisa)\n\t}\n}\n",
    "quiz": {
      "question": "Apa itu `error` interface? Apa bedanya `errors.New` dan `fmt.Errorf` dengan `%w`?",
      "options": [
        "`error` adalah struct bawaan; `errors.New` mendukung verb `%w` untuk wrapping, sedangkan `fmt.Errorf` tidak bisa membungkus error.",
        "`error` adalah interface dengan satu method `Error() string`; `errors.New` membuat error sederhana dari pesan statis, sedangkan `fmt.Errorf` dengan `%w` membungkus error lain sehingga rantai penyebabnya bisa ditelusuri dengan `errors.Is`/`errors.As`.",
        "`error` adalah interface; `errors.New` dan `fmt.Errorf` identik, dan `%w` hanya pemformat string biasa tanpa efek apa pun.",
        "`fmt.Errorf` dengan `%w` mengubah error menjadi panic, sedangkan `errors.New` khusus untuk error yang bisa di-recover."
      ],
      "answer": 1,
      "explanation": "Setiap tipe yang mengimplementasikan `Error() string` adalah error. Verb `%w` menyimpan error penyebab di dalam error baru — inilah fondasi error wrapping di Go modern."
    }
  },
  {
    "id": 32,
    "slug": "M06-L02",
    "title": "2. Custom Error dan Errors As/Is",
    "moduleId": 6,
    "module": "Modul 6: Context & Error Handling",
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M06-L02.md",
    "code": "type error interface {\n    Error() string\n}\n",
    "quiz": {
      "question": "Apa fungsi `errors.As`? Bagaimana membedakan error jenis tertentu dari wrapped error?",
      "options": [
        "`errors.As` membandingkan dua error dengan operator `==` untuk memeriksa kesetaraan sentinel.",
        "`errors.As` menghapus lapisan wrapping dan mengembalikan error paling luar apa adanya.",
        "`errors.As` menelusuri rantai wrapping dan, bila menemukan error yang bisa di-assign ke tipe target, mengisinya ke pointer target — dipakai untuk mengekstrak error bertipe khusus beserta datanya, bukan dengan membandingkan pesan string.",
        "`errors.As` hanya bekerja pada sentinel error yang dideklarasikan di level package."
      ],
      "answer": 2,
      "explanation": "Gunakan `errors.Is` untuk sentinel (kesetaraan nilai) dan `errors.As` untuk mengekstrak tipe error konkret dari rantai wrap, misalnya `*fs.PathError` atau error kustom dengan field tambahan."
    }
  },
  {
    "id": 33,
    "slug": "M06-L03",
    "title": "3. Context Dasar (context.Context)",
    "moduleId": 6,
    "module": "Modul 6: Context & Error Handling",
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M06-L03.md",
    "code": "package main\n\nimport (\n    \"fmt\"\n    \"time\"\n)\n\nfunc main() {\n    fmt.Printf(\"=== Pelajaran: %s ===\\n\", \"Context Dasar (context.Context)\")\n    fmt.Printf(\"Waktu eksekusi: %s\\n\", time.Now().Format(time.RFC3339))\n    \n    // Implementasi demonstrasi topik\n    status := \"Sukses dipelajari\"\n    fmt.Println(\"Status modul:\", status)\n}\n",
    "quiz": {
      "question": "Apa itu `context.Context`? Apa perbedaan `WithCancel` dan `WithTimeout`?",
      "options": [
        "`context.Context` adalah interface yang membawa deadline, sinyal pembatalan, dan nilai request-scoped melintasi batas API dan goroutine; `WithCancel` dibatalkan secara manual lewat fungsi cancel yang dikembalikan, sedangkan `WithTimeout` otomatis dibatalkan setelah durasi tertentu (dibangun di atas `WithDeadline`).",
        "`WithCancel` dibatalkan otomatis setelah timeout, sedangkan `WithTimeout` harus dibatalkan manual lewat fungsi cancel.",
        "`context.Context` hanya tempat menyimpan variabel global agar bisa diakses semua goroutine.",
        "`WithTimeout` membuat goroutine baru yang menjalankan timer terpisah dari context tree."
      ],
      "answer": 0,
      "explanation": "Context membentuk pohon: context turunan ikut dibatalkan saat induknya dibatalkan. `WithTimeout(parent, d)` pada dasarnya adalah `WithDeadline(parent, now+d)`."
    }
  },
  {
    "id": 34,
    "slug": "M06-L04",
    "title": "4. Context untuk Cancellation Propagation",
    "moduleId": 6,
    "module": "Modul 6: Context & Error Handling",
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M06-L04.md",
    "code": "package main\n\nimport (\n    \"fmt\"\n    \"time\"\n)\n\nfunc main() {\n    fmt.Printf(\"=== Pelajaran: %s ===\\n\", \"Context untuk Cancellation Propagation\")\n    fmt.Printf(\"Waktu eksekusi: %s\\n\", time.Now().Format(time.RFC3339))\n    \n    // Implementasi demonstrasi topik\n    status := \"Sukses dipelajari\"\n    fmt.Println(\"Status modul:\", status)\n}\n",
    "quiz": {
      "question": "Apa yang terjadi ketika context di-cancel? Apa itu `defer cancel()` pattern?",
      "options": [
        "Pembatalan context menghapus semua variabel dan menutup semua channel di program.",
        "Memanggil `defer cancel()` justru menyebabkan panic karena cancel dipanggil dua kali.",
        "Pembatalan context hanya berpengaruh pada goroutine utama, goroutine lain tidak terpengaruh.",
        "Channel `Done()` tertutup, `ctx.Err()` mengembalikan `context.Canceled` atau `context.DeadlineExceeded`, dan operasi yang menghormati context (request HTTP, query DB, `select` pada `Done()`) berhenti; pola `defer cancel()` memastikan fungsi cancel selalu dipanggil begitu fungsi selesai agar resource context segera dibebaskan."
      ],
      "answer": 3,
      "explanation": "Tidak memanggil cancel dapat membocorkan context beserta goroutine yang terkait; analis `lostcancel` dari `go vet` bahkan menandainya sebagai masalah."
    }
  },
  {
    "id": 35,
    "slug": "M06-L05",
    "title": "5. Context Values dan Middleware Pattern",
    "moduleId": 6,
    "module": "Modul 6: Context & Error Handling",
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M06-L05.md",
    "code": "package main\n\nimport (\n    \"fmt\"\n    \"time\"\n)\n\nfunc main() {\n    fmt.Printf(\"=== Pelajaran: %s ===\\n\", \"Context Values dan Middleware Pattern\")\n    fmt.Printf(\"Waktu eksekusi: %s\\n\", time.Now().Format(time.RFC3339))\n    \n    // Implementasi demonstrasi topik\n    status := \"Sukses dipelajari\"\n    fmt.Println(\"Status modul:\", status)\n}\n",
    "quiz": {
      "question": "Mengapa disarankan menggunakan custom key type daripada string untuk `WithValue`? Apa itu middleware pattern dalam konteks Go?",
      "options": [
        "Key string lebih aman karena nilainya bisa ditebak dan didokumentasikan dengan mudah.",
        "Key bertipe string rawan bertabrakan antarpackage — package lain bisa memakai string yang sama dan membaca/menimpa nilai bukan miliknya — sedangkan tipe key kustom yang tidak diekspor menjamin keunikan dan enkapsulasi; middleware pattern adalah fungsi pembungkus handler/alur utama untuk menyisipkan logika lintas-aspek seperti logging, autentikasi, dan pemulihan panic.",
        "Tipe key kustom membuat `WithValue` jauh lebih lambat karena harus melakukan type assertion berlapis.",
        "Middleware pattern berarti menyimpan semua parameter fungsi di dalam context agar tanda tangan fungsi tetap pendek."
      ],
      "answer": 1,
      "explanation": "Dokumentasi paket context sendiri menganjurkan tipe key yang tidak diekspor; nilai di context sebaiknya hanya data request-scoped (request ID, identitas pengguna), bukan parameter operasional fungsi."
    }
  },
  {
    "id": 36,
    "slug": "M06-L06",
    "title": "6. Error Handling Strategy & Best Practices",
    "moduleId": 6,
    "module": "Modul 6: Context & Error Handling",
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M06-L06.md",
    "code": "package main\n\nimport (\n    \"fmt\"\n    \"time\"\n)\n\nfunc main() {\n    fmt.Printf(\"=== Pelajaran: %s ===\\n\", \"Error Handling Strategy & Best Practices\")\n    fmt.Printf(\"Waktu eksekusi: %s\\n\", time.Now().Format(time.RFC3339))\n    \n    // Implementasi demonstrasi topik\n    status := \"Sukses dipelajari\"\n    fmt.Println(\"Status modul:\", status)\n}\n",
    "quiz": {
      "question": "Kapan seharusnya menggunakan panic dalam Go? Apa perbedaan sentinel error dan wrapped error?",
      "options": [
        "Panic sebaiknya dipakai untuk semua error agar program berhenti secepat mungkin.",
        "Sentinel error adalah error yang dibuat dengan `fmt.Errorf` dan `%w` di dalam fungsi.",
        "Panic hanya untuk keadaan yang benar-benar tidak dapat dipulihkan atau kesalahan pemrogram — invariant rusak, inisialisasi wajib yang gagal — bukan untuk alur error normal; sentinel error adalah nilai error tunggal yang dideklarasikan di level package (mis. `var ErrNotFound`) dan diperiksa dengan `errors.Is`, sedangkan wrapped error membungkus error penyebab dengan konteks tambahan lewat `%w`.",
        "Wrapped error tidak bisa diperiksa dengan `errors.Is` maupun `errors.As`."
      ],
      "answer": 2,
      "explanation": "Idiom Go: kembalikan error untuk kegagalan yang bisa diantisipasi pemanggil; panic menandakan bug atau keadaan mustahil. Sentinel memberi identitas yang stabil, wrapping memberi konteks tanpa menghilangkan penyebab."
    }
  },
  {
    "id": 37,
    "slug": "M07-L01",
    "title": "1. Generics: Constraints dan Comparable",
    "moduleId": 7,
    "module": "Modul 7: Generics, Koleksi & Pipeline",
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M07-L01.md",
    "code": "package main\n\nimport \"fmt\"\n\n// Number adalah custom constraint yang memungkinkan tipe int ATAU float64\ntype Number interface {\n\tint | float64\n}\n\n// Fungsi Generic (Type Parameter dideklarasikan di dalam tanda kurung siku [])\nfunc Jumlahkan[T Number](a, b T) T {\n\treturn a + b\n}\n\n// Fungsi Generic untuk mengekstrak keys dari Map apa pun.\n// K (Key) dibatasi harus `comparable` agar bisa menjadi kunci Map.\n// V (Value) dibatasi `any` karena valuenya bisa apapun.\nfunc AmbilKunci[K comparable, V any](m map[K]V) []K {\n\tvar keys []K\n\tfor key := range m {\n\t\tkeys = append(keys, key)\n\t}\n\treturn keys\n}\n\nfunc main() {\n\t// Memanggil fungsi generik dengan tipe integer\n\thasilInt := Jumlahkan(5, 10)\n\tfmt.Printf(\"Int   : 5 + 10 = %v\\n\", hasilInt)\n\n\t// Memanggil fungsi generik dengan tipe float64\n\thasilFloat := Jumlahkan(3.5, 4.2)\n\tfmt.Printf(\"Float : 3.5 + 4.2 = %v\\n\", hasilFloat)\n\n\t// Mendemonstrasikan AmbilKunci dengan map ber-key string\n\tmString := map[string]int{\"Alice\": 25, \"Bob\": 30}\n\tfmt.Println(\"Keys (String) :\", AmbilKunci(mString))\n\n\t// Mendemonstrasikan AmbilKunci dengan map ber-key integer\n\tmInt := map[int]string{1: \"Senin\", 2: \"Selasa\"}\n\tfmt.Println(\"Keys (Integer):\", AmbilKunci(mInt))\n}\n",
    "quiz": {
      "question": "Apa itu union type dalam constraint? Menggunakan `comparable` vs `cmp.Ordered`? Apa itu `ordered` constraint?",
      "options": [
        "`comparable` membatasi type parameter hanya pada tipe numerik.",
        "Union dipakai untuk menggabungkan daftar method dari beberapa interface menjadi satu.",
        "`ordered` hanyalah nama lain dari `comparable` sejak Go 1.21.",
        "Union menggabungkan beberapa tipe menjadi satu constraint (mis. `~int | ~float64`) sehingga type parameter boleh salah satu tipe itu; `comparable` membatasi tipe pada yang mendukung operator `==` dan `!=`, sedangkan constraint `ordered` (mis. `cmp.Ordered`) membatasi pada tipe yang mendukung operator urutan `<`, `<=`, `>`, `>=`."
      ],
      "answer": 3,
      "explanation": "Constraint pada dasarnya adalah interface yang mendefinisikan himpunan tipe; union dan operator `~` (underlying type) adalah sintaks inti generics Go 1.18."
    }
  },
  {
    "id": 38,
    "slug": "M07-L02",
    "title": "2. Generic Data Structures",
    "moduleId": 7,
    "module": "Modul 7: Generics, Koleksi & Pipeline",
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M07-L02.md",
    "code": "package main\n\nimport (\n    \"fmt\"\n    \"time\"\n)\n\nfunc main() {\n    fmt.Printf(\"=== Pelajaran: %s ===\\n\", \"Generic Data Structures\")\n    fmt.Printf(\"Waktu eksekusi: %s\\n\", time.Now().Format(time.RFC3339))\n    \n    // Implementasi demonstrasi topik\n    status := \"Sukses dipelajari\"\n    fmt.Println(\"Status modul:\", status)\n}\n",
    "quiz": {
      "question": "Apakah constraint tipe untuk Set? Mengapa `any` dan `interface{}` setara?",
      "options": [
        "Elemen Set harus memenuhi constraint `comparable` karena elemen disimpan sebagai key map yang wajib bisa dibandingkan dengan `==`; `any` adalah alias untuk `interface{}` yang diperkenalkan Go 1.18, sehingga keduanya persis sama dan dapat saling menggantikan.",
        "Elemen Set harus memenuhi constraint `ordered` agar bisa diurutkan saat ditampilkan.",
        "`any` lebih ketat daripada `interface{}` karena menolak nilai nil.",
        "`interface{}` sudah dihapus dari bahasa sejak Go 1.18 dan digantikan `any`."
      ],
      "answer": 0,
      "explanation": "Karena `any` murni alias, kode lama dan baru dapat dicampur bebas. Kebutuhan `comparable` pada Set muncul dari implementasi `map[T]struct{}` di baliknya."
    }
  },
  {
    "id": 39,
    "slug": "M07-L03",
    "title": "3. Slice Lanjutan",
    "moduleId": 7,
    "module": "Modul 7: Generics, Koleksi & Pipeline",
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M07-L03.md",
    "code": "package main\n\nimport (\n    \"fmt\"\n    \"time\"\n)\n\nfunc main() {\n    fmt.Printf(\"=== Pelajaran: %s ===\\n\", \"Slice Lanjutan\")\n    fmt.Printf(\"Waktu eksekusi: %s\\n\", time.Now().Format(time.RFC3339))\n    \n    // Implementasi demonstrasi topik\n    status := \"Sukses dipelajari\"\n    fmt.Println(\"Status modul:\", status)\n}\n",
    "quiz": {
      "question": "Apa bedanya `copy()` dan assignment slice? Apa itu backing array?",
      "options": [
        "Assignment slice menyalin seluruh elemen ke array baru, sedangkan `copy()` berbagi backing array.",
        "`copy()` membuat kedua slice menunjuk backing array yang sama agar hemat memori.",
        "`copy()` menyalin elemen ke slice tujuan yang memiliki backing array sendiri, sehingga perubahan sesudahnya tidak saling memengaruhi; assignment (`b := a`) hanya menyalin slice header (pointer, len, cap) sehingga kedua slice berbagi backing array yang sama — backing array adalah array aktual di memori tempat elemen slice disimpan.",
        "Backing array adalah nama lain untuk slice header."
      ],
      "answer": 2,
      "explanation": "Berbagi backing array adalah sumber bug klasik: `append` pada satu slice bisa mengubah isi slice lain bila kapasitas masih tersedia."
    }
  },
  {
    "id": 40,
    "slug": "M07-L04",
    "title": "4. Map Lanjutan dan Iterasi",
    "moduleId": 7,
    "module": "Modul 7: Generics, Koleksi & Pipeline",
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M07-L04.md",
    "code": "package main\n\nimport (\n    \"fmt\"\n    \"time\"\n)\n\nfunc main() {\n    fmt.Printf(\"=== Pelajaran: %s ===\\n\", \"Map Lanjutan dan Iterasi\")\n    fmt.Printf(\"Waktu eksekusi: %s\\n\", time.Now().Format(time.RFC3339))\n    \n    // Implementasi demonstrasi topik\n    status := \"Sukses dipelajari\"\n    fmt.Println(\"Status modul:\", status)\n}\n",
    "quiz": {
      "question": "Kapan `sync.Map` lebih baik daripada `map`+`Mutex`? Apa kompleksitas time map access?",
      "options": [
        "`sync.Map` selalu lebih cepat daripada `map`+`Mutex` untuk semua pola akses.",
        "`sync.Map` unggul saat entry lebih sering dibaca daripada ditulis, key cenderung stabil, atau banyak goroutine bekerja pada himpunan key yang berbeda-beda, karena pola itu mengurangi kontensi lock; akses map di Go rata-rata berkompleksitas O(1) (amortized).",
        "Kompleksitas akses map adalah O(n) karena Go memindai seluruh key.",
        "`sync.Map` paling unggul untuk operasi tulis yang sangat sering pada key yang sama persis."
      ],
      "answer": 1,
      "explanation": "Dokumentasi `sync.Map` sendiri menyebut dua pola khusus itu; untuk pola umum, `map` biasa dengan `sync.RWMutex` sering lebih cepat dan tetap type-safe."
    }
  },
  {
    "id": 41,
    "slug": "M07-L05",
    "title": "5. Pipeline Pattern dengan Channel",
    "moduleId": 7,
    "module": "Modul 7: Generics, Koleksi & Pipeline",
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M07-L05.md",
    "code": "package main\n\nimport (\n    \"fmt\"\n    \"time\"\n)\n\nfunc main() {\n    fmt.Printf(\"=== Pelajaran: %s ===\\n\", \"Pipeline Pattern dengan Channel\")\n    fmt.Printf(\"Waktu eksekusi: %s\\n\", time.Now().Format(time.RFC3339))\n    \n    // Implementasi demonstrasi topik\n    status := \"Sukses dipelajari\"\n    fmt.Println(\"Status modul:\", status)\n}\n",
    "quiz": {
      "question": "Apa itu fan-out pattern? Bagaimana pipeline pattern menggunakan channels?",
      "options": [
        "Fan-out adalah pola menggabungkan banyak channel output menjadi satu channel.",
        "Pipeline menjalankan semua stage di dalam satu goroutine secara berurutan tanpa channel.",
        "Fan-out adalah teknik menutup channel dari banyak goroutine sekaligus.",
        "Fan-out mendistribusikan pekerjaan dari satu channel input ke banyak goroutine worker yang memprosesnya secara paralel; pipeline adalah rangkaian stage pemrosesan yang dihubungkan channel — output satu stage menjadi input stage berikutnya — dan pipeline sering diperluas dengan fan-out/fan-in untuk menyeimbangkan beban antarstage."
      ],
      "answer": 3,
      "explanation": "Pola-pola ini berasal dari artikel klasik 'Go Concurrency Patterns: Pipelines and cancellation' di blog resmi Go; menggabungkan banyak output ke satu channel adalah fan-in, kebalikan fan-out."
    }
  },
  {
    "id": 42,
    "slug": "M07-L06",
    "title": "6. Pooling dan Resource Management",
    "moduleId": 7,
    "module": "Modul 7: Generics, Koleksi & Pipeline",
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M07-L06.md",
    "code": "package main\n\nimport (\n    \"fmt\"\n    \"time\"\n)\n\nfunc main() {\n    fmt.Printf(\"=== Pelajaran: %s ===\\n\", \"Pooling dan Resource Management\")\n    fmt.Printf(\"Waktu eksekusi: %s\\n\", time.Now().Format(time.RFC3339))\n    \n    // Implementasi demonstrasi topik\n    status := \"Sukses dipelajari\"\n    fmt.Println(\"Status modul:\", status)\n}\n",
    "quiz": {
      "question": "Apa tujuan `sync.Pool`? Kapan `sync.Once` lebih baik daripada inisialisasi di main?",
      "options": [
        "`sync.Pool` adalah cache objek sementara yang aman dipakai bersama untuk mengurangi alokasi dan beban GC — objek di dalamnya boleh dibuang GC kapan saja sehingga tidak cocok menyimpan resource seperti koneksi; `sync.Once` menjamin fungsi inisialisasi berjalan tepat satu kali secara lazy dan aman dari race, lebih tepat daripada inisialisasi di `main()` bila inisialisasi harus ditunda sampai pertama kali benar-benar dibutuhkan.",
        "`sync.Pool` menjamin objek yang disimpan tidak akan pernah dibuang sampai program berakhir.",
        "`sync.Once` menjalankan fungsinya satu kali untuk setiap goroutine yang memanggilnya.",
        "`sync.Pool` dipakai untuk membatasi jumlah goroutine yang berjalan bersamaan."
      ],
      "answer": 0,
      "explanation": "Contoh pemakaian `sync.Pool` yang terkenal adalah buffer di paket `fmt` dan `bytes.Buffer` di server HTTP; untuk resource berumur panjang gunakan pool khusus, bukan `sync.Pool`."
    }
  },
  {
    "id": 43,
    "slug": "M08-L01",
    "title": "1. Package Design dan Konvensi",
    "moduleId": 8,
    "module": "Modul 8: Paket, Modul & Dependency Management",
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M08-L01.md",
    "code": "proyek-saya/\n  ├── main.go\n  └── utils/\n      └── hitung.go\n",
    "quiz": {
      "question": "Apa aturan naming untuk exported identifier? Apa perbedaan `package main` dan library package?",
      "options": [
        "Identifier diekspor bila diawali garis bawah (underscore).",
        "`package main` tidak memerlukan fungsi `main()` bila hanya berisi satu file.",
        "Identifier diekspor (exported) bila diawali huruf kapital sehingga dapat diakses dari package lain, sedangkan yang diawali huruf kecil hanya terlihat di package-nya sendiri; `package main` menghasilkan program executable dan wajib memiliki fungsi `main()`, sedangkan library package menyediakan fungsionalitas untuk diimpor dan tidak menghasilkan binary.",
        "Library package juga menghasilkan file executable setiap kali di-build."
      ],
      "answer": 2,
      "explanation": "Tidak ada keyword public/private di Go — kapitalisasi huruf pertama adalah satu-satunya mekanisme visibilitas antarpackage."
    }
  },
  {
    "id": 44,
    "slug": "M08-L02",
    "title": "2. Import Management dan Aliasing",
    "moduleId": 8,
    "module": "Modul 8: Paket, Modul & Dependency Management",
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M08-L02.md",
    "code": "package main\n\nimport (\n\t// Grup 1: standard library\n\t\"fmt\"\n\t\"strings\"\n\n\t// Alias: memperjelas bahwa ini rand dari paket math,\n\t// dan menghindari bentrok bila crypto/rand ikut dipakai.\n\trand \"math/rand\"\n)\n\nfunc main() {\n\t// strings berasal dari grup standard library biasa\n\tjudul := strings.ToUpper(\"belajar import di go\")\n\tfmt.Println(judul)\n\n\t// rand adalah alias untuk math/rand (sejak Go 1.20 ter-seed otomatis)\n\tfmt.Println(\"Angka acak 0-99:\", rand.Intn(100))\n}\n",
    "quiz": {
      "question": "Apa itu blank import dan kapan digunakan? Apa masalah circular import?",
      "options": [
        "Blank import dipakai untuk menyembunyikan error kompilasi dari package yang belum selesai ditulis.",
        "Circular import diizinkan di Go asalkan salah satu arahnya memakai blank import.",
        "Blank import menghapus package tersebut dari binary akhir.",
        "Blank import (`_ \"path/paket\"`) mengimpor package hanya demi efek samping fungsi `init()`-nya — contoh klasik driver database dan decoder format gambar — tanpa memakai identifier-nya; circular import terjadi bila dua package saling mengimpor (langsung atau tidak langsung) dan dilarang Go dengan error 'import cycle not allowed'."
      ],
      "answer": 3,
      "explanation": "Tanpa blank import, driver seperti `github.com/lib/pq` tidak akan terdaftar ke `database/sql` karena tidak ada identifier-nya yang dirujuk langsung oleh kode kita."
    }
  },
  {
    "id": 45,
    "slug": "M08-L03",
    "title": "3. Modul Proxy dan Go Proxy Protocol",
    "moduleId": 8,
    "module": "Modul 8: Paket, Modul & Dependency Management",
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M08-L03.md",
    "code": "$GOPROXY/example.com/lib/@latest          -> versi stabil terbaru (JSON)\n$GOPROXY/example.com/lib/@v/list          -> semua versi yang diketahui\n$GOPROXY/example.com/lib/@v/v1.2.3.info   -> metadata versi (JSON)\n$GOPROXY/example.com/lib/@v/v1.2.3.mod    -> file go.mod versi itu\n$GOPROXY/example.com/lib/@v/v1.2.3.zip    -> arsip kode sumber versi itu\n",
    "quiz": {
      "question": "Apa itu `proxy.golang.org`? Bagaimana cara mengakses private module di Go?",
      "options": [
        "Modul privat cukup diunggah ke `proxy.golang.org` dengan akun organisasi.",
        "`proxy.golang.org` adalah proxy modul publik resmi yang mengunduh, menyimpan cache, dan menyajikan modul beserta verifikasi checksum-nya; modul privat diakses dengan mengatur `GOPRIVATE` (atau `GONOPROXY`/`GONOSUMDB`) agar perintah go mengambil langsung dari repositori privat dan melewati proxy serta database checksum publik.",
        "`proxy.golang.org` adalah layanan hosting kode sumber seperti GitHub untuk proyek Go.",
        "Mengatur `GOPRIVATE` membuat modul privat kita diterbitkan sebagai modul publik."
      ],
      "answer": 1,
      "explanation": "Pola umumnya: `GOPRIVATE=github.com/perusahaanku/*` ditambah kredensial Git (mis. lewat `.netrc` atau SSH) agar pengambilan langsung dari VCS privat berhasil."
    }
  },
  {
    "id": 46,
    "slug": "M08-L04",
    "title": "4. Minimal Version Selection (MVS)",
    "moduleId": 8,
    "module": "Modul 8: Paket, Modul & Dependency Management",
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M08-L04.md",
    "code": "package main\n\nimport (\n    \"fmt\"\n    \"time\"\n)\n\nfunc main() {\n    fmt.Printf(\"=== Pelajaran: %s ===\\n\", \"Minimal Version Selection (MVS)\")\n    fmt.Printf(\"Waktu eksekusi: %s\\n\", time.Now().Format(time.RFC3339))\n    \n    // Implementasi demonstrasi topik\n    status := \"Sukses dipelajari\"\n    fmt.Println(\"Status modul:\", status)\n}\n",
    "quiz": {
      "question": "Apa itu MVS? Bagaimana `go get` tanpa version bekerja di bawah MVS?",
      "options": [
        "MVS (Minimal Version Selection) memilih, untuk setiap modul, versi tertinggi di antara versi minimum yang disyaratkan oleh go.mod modul utama dan seluruh dependensinya; `go get` tanpa versi menambahkan dependensi pada versi terbarunya (latest), dan resolusi akhir graph modul tetap ditentukan oleh aturan MVS tersebut.",
        "MVS selalu memilih versi terbaru absolut dari setiap dependensi yang tersedia.",
        "`go get` tanpa versi selalu memilih versi terendah yang masih kompatibel.",
        "MVS memilih versi berdasarkan tanggal rilis paling baru, bukan nomor versi."
      ],
      "answer": 0,
      "explanation": "Berbeda dari npm yang cenderung mengambil versi terbaru yang diizinkan, MVS membuat build lebih dapat direproduksi: versi hanya naik bila ada syarat minimum yang menuntutnya."
    }
  },
  {
    "id": 47,
    "slug": "M08-L05",
    "title": "5. Vendor Directory dan Offline Build",
    "moduleId": 8,
    "module": "Modul 8: Paket, Modul & Dependency Management",
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M08-L05.md",
    "code": "package main\n\nimport (\n    \"fmt\"\n    \"time\"\n)\n\nfunc main() {\n    fmt.Printf(\"=== Pelajaran: %s ===\\n\", \"Vendor Directory dan Offline Build\")\n    fmt.Printf(\"Waktu eksekusi: %s\\n\", time.Now().Format(time.RFC3339))\n    \n    // Implementasi demonstrasi topik\n    status := \"Sukses dipelajari\"\n    fmt.Println(\"Status modul:\", status)\n}\n",
    "quiz": {
      "question": "Apa fungsi vendor directory? Kapan sebaiknya menggunakan vendor?",
      "options": [
        "Direktori `vendor/` mempercepat waktu jalan (runtime) program Go.",
        "Direktori `vendor/` adalah tempat menyimpan file hasil build dan binary.",
        "Direktori `vendor/` menyimpan salinan seluruh dependensi di dalam repositori; bila ada dan konsisten dengan go.mod, build otomatis memakai mode vendor sehingga kompilasi bersifat hermetic dan bisa dilakukan tanpa jaringan — sebaiknya dipakai bila lingkungan build terisolasi/offline atau organisasi membutuhkan kontrol dan reproduktibilitas penuh atas dependensi.",
        "Keberadaan `vendor/` menggantikan peran go.mod sepenuhnya."
      ],
      "answer": 2,
      "explanation": "Sejak Go 1.14, keberadaan `vendor/modules.txt` yang konsisten dengan go.mod membuat mode `-mod=vendor` aktif otomatis tanpa flag tambahan."
    }
  },
  {
    "id": 48,
    "slug": "M08-L06",
    "title": "6. Monorepo dan Workspace (Go 1.18+)",
    "moduleId": 8,
    "module": "Modul 8: Paket, Modul & Dependency Management",
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M08-L06.md",
    "code": "package main\n\nimport (\n    \"fmt\"\n    \"time\"\n)\n\nfunc main() {\n    fmt.Printf(\"=== Pelajaran: %s ===\\n\", \"Monorepo dan Workspace (Go 1.18+)\")\n    fmt.Printf(\"Waktu eksekusi: %s\\n\", time.Now().Format(time.RFC3339))\n    \n    // Implementasi demonstrasi topik\n    status := \"Sukses dipelajari\"\n    fmt.Println(\"Status modul:\", status)\n}\n",
    "quiz": {
      "question": "Apa itu `go.work` file? Kapan harus menggunakan workspace?",
      "options": [
        "`go.work` menggantikan go.mod untuk proyek satu modul.",
        "`go.work` wajib disertakan dan di-commit agar aplikasi bisa dirilis ke production.",
        "`go.work` adalah file konfigurasi CI untuk menentukan versi Go yang dipakai.",
        "`go.work` adalah file workspace yang mendaftarkan beberapa modul lokal lewat direktif `use` agar dikembangkan dan di-build bersama tanpa perlu direktif `replace` di setiap go.mod; workspace tepat dipakai saat mengerjakan beberapa modul yang saling terkait secara bersamaan, misalnya aplikasi dan library internalnya."
      ],
      "answer": 3,
      "explanation": "Mode workspace aktif otomatis bila `go.work` ditemukan; file ini umumnya bersifat lokal untuk developer dan banyak tim memilih tidak menjadikannya sumber kebenaran untuk rilis."
    }
  },
  {
    "id": 49,
    "slug": "M09-L01",
    "title": "1. Unit Testing Dasar",
    "moduleId": 9,
    "module": "Modul 9: Testing, Benchmarking & Quality",
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M09-L01.md",
    "code": "package main\n\n// Tambah mengembalikan hasil jumlahan a dan b\nfunc Tambah(a, b int) int {\n\treturn a + b\n}\n",
    "quiz": {
      "question": "Apa konvensi penamaan file test? Bedanya `t.Errorf` dan `t.Fatalf`?",
      "options": [
        "File test harus berakhiran `_test.go` dan fungsi test bernama `TestXxx` berparameter `*testing.T`; `t.Errorf` mencatat kegagalan tetapi eksekusi test terus berjalan, sedangkan `t.Fatalf` mencatat kegagalan lalu menghentikan eksekusi test tersebut saat itu juga.",
        "`t.Errorf` menghentikan test segera, sedangkan `t.Fatalf` membiarkan test terus berjalan.",
        "File test cukup berekstensi `.go` biasa tanpa akhiran `_test`.",
        "`t.Fatalf` menghentikan seluruh test dalam package, termasuk test lain yang belum berjalan."
      ],
      "answer": 0,
      "explanation": "`t.Fatalf` memanggil `FailNow` (runtime.Goexit) sehingga hanya menghentikan goroutine test yang bersangkutan — test lain tetap berjalan."
    }
  },
  {
    "id": 50,
    "slug": "M09-L02",
    "title": "2. Benchmarking dan Profiling",
    "moduleId": 9,
    "module": "Modul 9: Testing, Benchmarking & Quality",
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M09-L02.md",
    "code": "package main\n\nimport (\n    \"fmt\"\n    \"time\"\n)\n\nfunc main() {\n    fmt.Printf(\"=== Pelajaran: %s ===\\n\", \"Benchmarking dan Profiling\")\n    fmt.Printf(\"Waktu eksekusi: %s\\n\", time.Now().Format(time.RFC3339))\n    \n    // Implementasi demonstrasi topik\n    status := \"Sukses dipelajari\"\n    fmt.Println(\"Status modul:\", status)\n}\n",
    "quiz": {
      "question": "Apa output `go test -bench` (N dan ns/op)? Bagaimana mengaktifkan memory reporting?",
      "options": [
        "N adalah jumlah goroutine yang dipakai benchmark, dan memori dilaporkan dengan flag `-race`.",
        "Output benchmark menampilkan N (jumlah iterasi yang benar-benar dijalankan) dan ns/op (rata-rata waktu per operasi), contoh `BenchmarkX-8  1000000  1050 ns/op`; pelaporan memori diaktifkan dengan flag `-benchmem` yang menambahkan kolom B/op dan allocs/op.",
        "ns/op adalah total waktu seluruh iterasi, bukan rata-rata per operasi.",
        "N selalu bernilai 1.000.000 untuk semua benchmark."
      ],
      "answer": 1,
      "explanation": "Framework benchmark menyesuaikan N secara otomatis sampai pengukuran stabil (sekitar satu detik per benchmark secara default)."
    }
  },
  {
    "id": 51,
    "slug": "M09-L03",
    "title": "3. Mocking dan Dependency Injection",
    "moduleId": 9,
    "module": "Modul 9: Testing, Benchmarking & Quality",
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M09-L03.md",
    "code": "package main\n\nimport (\n    \"fmt\"\n    \"time\"\n)\n\nfunc main() {\n    fmt.Printf(\"=== Pelajaran: %s ===\\n\", \"Mocking dan Dependency Injection\")\n    fmt.Printf(\"Waktu eksekusi: %s\\n\", time.Now().Format(time.RFC3339))\n    \n    // Implementasi demonstrasi topik\n    status := \"Sukses dipelajari\"\n    fmt.Println(\"Status modul:\", status)\n}\n",
    "quiz": {
      "question": "Mengapa interface memudahkan testing? Apa itu dependency injection?",
      "options": [
        "Dependency injection berarti membuat semua dependensi di dalam fungsi agar tidak terlihat dari luar.",
        "Interface membuat test tidak lagi memerlukan dependensi dalam bentuk apa pun.",
        "Mock hanya bisa dibuat dengan framework eksternal, tidak bisa ditulis manual di Go.",
        "Interface memudahkan testing karena kode bergantung pada abstraksi, bukan implementasi konkret, sehingga dependensi nyata (database, API eksternal) dapat diganti mock/fake saat test; dependency injection adalah praktik memberikan dependensi dari luar — lewat parameter atau konstruktor — alih-alih membuatnya di dalam fungsi."
      ],
      "answer": 3,
      "explanation": "Kombinasi interface kecil (didefinisikan di sisi konsumen) + injection menghasilkan kode yang longgar koplingnya dan mudah diuji per unit."
    }
  },
  {
    "id": 52,
    "slug": "M09-L04",
    "title": "4. Integration Testing dan httptest",
    "moduleId": 9,
    "module": "Modul 9: Testing, Benchmarking & Quality",
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M09-L04.md",
    "code": "package main\n\nimport (\n    \"fmt\"\n    \"time\"\n)\n\nfunc main() {\n    fmt.Printf(\"=== Pelajaran: %s ===\\n\", \"Integration Testing dan httptest\")\n    fmt.Printf(\"Waktu eksekusi: %s\\n\", time.Now().Format(time.RFC3339))\n    \n    // Implementasi demonstrasi topik\n    status := \"Sukses dipelajari\"\n    fmt.Println(\"Status modul:\", status)\n}\n",
    "quiz": {
      "question": "Apa fungsi `httptest.NewRecorder`? Bedanya unit test dan integration test?",
      "options": [
        "`httptest.NewRecorder` menjalankan server HTTP sungguhan pada port acak.",
        "Unit test yang baik wajib memakai database dan jaringan nyata agar hasilnya valid.",
        "`httptest.NewRecorder` membuat perekam respons yang mengimplementasikan `http.ResponseWriter` sehingga handler dapat diuji langsung dan hasilnya (status, header, body) diperiksa tanpa menjalankan server sungguhan; unit test menguji satu unit kode secara terisolasi dan cepat, sedangkan integration test memverifikasi kerja sama beberapa komponen atau sistem eksternal nyata seperti database dan jaringan.",
        "Integration test hanya menguji satu fungsi kecil secara terisolasi."
      ],
      "answer": 2,
      "explanation": "Untuk integration test HTTP yang membutuhkan server berjalan, pasangannya adalah `httptest.NewServer`; NewRecorder cukup untuk memanggil ServeHTTP handler secara langsung."
    }
  },
  {
    "id": 53,
    "slug": "M09-L05",
    "title": "5. Race Detection dan Linting",
    "moduleId": 9,
    "module": "Modul 9: Testing, Benchmarking & Quality",
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M09-L05.md",
    "code": "package main\n\nimport (\n    \"fmt\"\n    \"time\"\n)\n\nfunc main() {\n    fmt.Printf(\"=== Pelajaran: %s ===\\n\", \"Race Detection dan Linting\")\n    fmt.Printf(\"Waktu eksekusi: %s\\n\", time.Now().Format(time.RFC3339))\n    \n    // Implementasi demonstrasi topik\n    status := \"Sukses dipelajari\"\n    fmt.Println(\"Status modul:\", status)\n}\n",
    "quiz": {
      "question": "Apa perbedaan `go vet` dan `go test -race`? Apa itu `golangci-lint`?",
      "options": [
        "`go vet` adalah analisis statis bawaan yang memeriksa pola kode mencurigakan (mis. argumen Printf yang tidak cocok, context cancel yang hilang) tanpa menjalankan program; `go test -race` menjalankan test dengan race detector untuk menemukan data race saat runtime; `golangci-lint` adalah runner yang menggabungkan banyak linter sekaligus dalam satu alat.",
        "`go vet` menjalankan program dan melaporkan data race yang terjadi.",
        "`golangci-lint` adalah paket resmi di dalam standard library Go.",
        "Race detector bertugas memeriksa kesalahan format string pada pemanggilan Printf."
      ],
      "answer": 0,
      "explanation": "Ketiganya saling melengkapi: vet menangkap kesalahan statis sejak dini, race detector menangkap masalah konkurensi yang benar-benar terjadi saat test berjalan, dan golangci-lint memperluas cakupan linter pihak ketiga."
    }
  },
  {
    "id": 54,
    "slug": "M09-L06",
    "title": "6. Continuous Integration untuk Go",
    "moduleId": 9,
    "module": "Modul 9: Testing, Benchmarking & Quality",
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M09-L06.md",
    "code": "package main\n\nimport (\n    \"fmt\"\n    \"time\"\n)\n\nfunc main() {\n    fmt.Printf(\"=== Pelajaran: %s ===\\n\", \"Continuous Integration untuk Go\")\n    fmt.Printf(\"Waktu eksekusi: %s\\n\", time.Now().Format(time.RFC3339))\n    \n    // Implementasi demonstrasi topik\n    status := \"Sukses dipelajari\"\n    fmt.Println(\"Status modul:\", status)\n}\n",
    "quiz": {
      "question": "Apa itu matrix strategy di GitHub Actions? Bagaimana cara generate coverage report?",
      "options": [
        "Matrix strategy dipakai untuk membagi test ke banyak repositori berbeda.",
        "Matrix strategy menjalankan satu job CI pada banyak kombinasi variabel sekaligus — misalnya beberapa versi Go dan sistem operasi — sehingga ketidakcocokan lingkungan terdeteksi dini; laporan coverage dibuat dengan `go test -coverprofile=coverage.out` lalu dirender memakai `go tool cover -html=coverage.out` (atau ringkasan per fungsi dengan `-func`).",
        "Laporan coverage dihasilkan otomatis oleh `go vet` setiap kali test berjalan.",
        "Matrix strategy hanya berfungsi untuk memilih branch yang akan di-build."
      ],
      "answer": 1,
      "explanation": "Di GitHub Actions, matrix didefinisikan lewat `strategy.matrix` dan setiap kombinasi berjalan sebagai job terpisah yang paralel."
    }
  },
  {
    "id": 55,
    "slug": "M10-L01",
    "title": "1. REST API dengan Standard Library",
    "moduleId": 10,
    "module": "Modul 10: Proyek Akhir & Best Practices Industri",
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M10-L01.md",
    "code": "package main\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n\t\"net/http\"\n\t\"sync\"\n)\n\n// 1. Mendefinisikan Struktur Data\ntype Artikel struct {\n\tID      string `json:\"id\"`\n\tJudul   string `json:\"judul\"`\n\tKonten  string `json:\"konten\"`\n}\n\n// Basis data In-Memory yang thread-safe menggunakan Mutex\nvar (\n\tartikelDB = make(map[string]Artikel)\n\tmu        sync.RWMutex\n)\n\n// 2. Handler untuk GET Semua Artikel\nfunc dapatkanArtikel(w http.ResponseWriter, r *http.Request) {\n\tmu.RLock()\n\tdefer mu.RUnlock()\n\n\tvar daftar []Artikel\n\tfor _, a := range artikelDB {\n\t\tdaftar = append(daftar, a)\n\t}\n\n\tw.Header().Set(\"Content-Type\", \"application/json\")\n\tw.WriteHeader(http.StatusOK)\n\tjson.NewEncoder(w).Encode(daftar)\n}\n\n// 3. Handler untuk POST Artikel Baru\nfunc buatArtikel(w http.ResponseWriter, r *http.Request) {\n\tvar artikelBaru Artikel\n\t\n\t// Dekoding JSON (mengubah Body request JSON menjadi Struct Go)\n\tif err := json.NewDecoder(r.Body).Decode(&artikelBaru); err != nil {\n\t\thttp.Error(w, err.Error(), http.StatusBadRequest)\n\t\treturn\n\t}\n\n\t// Menyimpan ke database in-memory secara asinkron-aman\n\tmu.Lock()\n\tartikelDB[artikelBaru.ID] = artikelBaru\n\tmu.Unlock()\n\n\tw.Header().Set(\"Content-Type\", \"application/json\")\n\tw.WriteHeader(http.StatusCreated) // HTTP 201\n\tjson.NewEncoder(w).Encode(artikelBaru)\n}\n\nfunc main() {\n\t// Membuat router standar Go (Multiplexer)\n\tmux := http.NewServeMux()\n\n\t// Mulai Go 1.22+, Router Bawaan mendeteksi Pola Metode (GET/POST) \n\tmux.HandleFunc(\"GET /artikel\", dapatkanArtikel)\n\tmux.HandleFunc(\"POST /artikel\", buatArtikel)\n\n\t// Inisialisasi Data Dummy\n\tartikelDB[\"1\"] = Artikel{ID: \"1\", Judul: \"Go untuk Backend\", Konten: \"Sangat Cepat.\"}\n\n\tfmt.Println(\"Server REST API berjalan di http://localhost:8080\")\n\t// Menjalankan HTTP Server, mengikat pada port 8080\n\tif err := http.ListenAndServe(\":8080\", mux); err != nil {\n\t\tfmt.Printf(\"Gagal memulai server: %s\\n\", err)\n\t}\n}\n",
    "quiz": {
      "question": "Apa keuntungan mengakan stdlib untuk REST API? Bagaimana middleware bekerja di `net/http`?",
      "options": [
        "Middleware adalah handler khusus yang menggantikan peran `http.ServeMux`.",
        "Stdlib Go tidak mampu membuat REST API tanpa framework pihak ketiga.",
        "Middleware selalu berjalan setelah respons selesai dikirim ke klien.",
        "Stdlib memberi REST API tanpa dependensi eksternal — stabil dan terawat, dan sejak Go 1.22 pola routing `net/http` mendukung method serta path parameter; middleware di `net/http` adalah fungsi yang membungkus `http.Handler` dan mengembalikan handler baru, untuk menyisipkan logika seperti logging, autentikasi, atau CORS sebelum/sesudah handler utama."
      ],
      "answer": 3,
      "explanation": "Pola middleware memanfaatkan fakta bahwa `http.Handler` adalah interface satu method, sehingga handler mudah dibungkus berlapis-lapis (middleware chaining)."
    }
  },
  {
    "id": 56,
    "slug": "M10-L02",
    "title": "2. HTTP Client dan Eksternal API",
    "moduleId": 10,
    "module": "Modul 10: Proyek Akhir & Best Practices Industri",
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M10-L02.md",
    "code": "package main\n\nimport (\n\t\"context\"\n\t\"encoding/json\"\n\t\"fmt\"\n\t\"net/http\"\n\t\"time\"\n)\n\n// Todo adalah representasi data dari API eksternal (JSONPlaceholder).\ntype Todo struct {\n\tID        int    `json:\"id\"`\n\tTitle     string `json:\"title\"`\n\tCompleted bool   `json:\"completed\"`\n}\n\n// AmbilTodo memanggil API eksternal dengan timeout dan context.\nfunc AmbilTodo(ctx context.Context, client *http.Client, id int) (Todo, error) {\n\turl := fmt.Sprintf(\"https://jsonplaceholder.typicode.com/todos/%d\", id)\n\n\treq, err := http.NewRequestWithContext(ctx, http.MethodGet, url, nil)\n\tif err != nil {\n\t\treturn Todo{}, fmt.Errorf(\"membuat request: %w\", err)\n\t}\n\treq.Header.Set(\"Accept\", \"application/json\")\n\n\tresp, err := client.Do(req)\n\tif err != nil {\n\t\treturn Todo{}, fmt.Errorf(\"memanggil API: %w\", err)\n\t}\n\tdefer resp.Body.Close() // WAJIB: kembalikan koneksi ke pool\n\n\tif resp.StatusCode != http.StatusOK {\n\t\treturn Todo{}, fmt.Errorf(\"API menjawab status tidak terduga: %s\", resp.Status)\n\t}\n\n\tvar todo Todo\n\tif err := json.NewDecoder(resp.Body).Decode(&todo); err != nil {\n\t\treturn Todo{}, fmt.Errorf(\"decode respons JSON: %w\", err)\n\t}\n\treturn todo, nil\n}\n\nfunc main() {\n\t// Satu client untuk seluruh aplikasi, DENGAN timeout.\n\tclient := &http.Client{Timeout: 10 * time.Second}\n\n\t// Context dengan tenggat yang lebih ketat untuk operasi ini.\n\tctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)\n\tdefer cancel()\n\n\ttodo, err := AmbilTodo(ctx, client, 1)\n\tif err != nil {\n\t\tfmt.Println(\"Gagal:\", err)\n\t\treturn\n\t}\n\tfmt.Printf(\"Todo #%d: %s (selesai: %v)\\n\", todo.ID, todo.Title, todo.Completed)\n}\n",
    "quiz": {
      "question": "Mengapa harus menggunakan `http.Client` singleton daripada `http.Get`? Bagaimana context digunakan dalam HTTP request?",
      "options": [
        "Membuat `http.Client` baru untuk setiap request lebih efisien karena pool koneksinya selalu segar.",
        "`http.DefaultClient` memiliki timeout bawaan 30 detik untuk semua request.",
        "`http.Get` memakai `http.DefaultClient` yang tidak memiliki timeout sehingga request bisa menggantung tanpa batas; satu `http.Client` kustom yang dipakai bersama (singleton) memberikan timeout dan Transport dengan connection pooling yang efisien serta aman untuk pemakaian konkuren. Context pada request — lewat `http.NewRequestWithContext` — membuat request dibatalkan otomatis saat context-nya dibatalkan.",
        "Context pada request hanya berguna menyimpan nilai dan tidak dapat membatalkan request."
      ],
      "answer": 2,
      "explanation": "`http.Client` dirancang aman dipakai banyak goroutine sekaligus, jadi satu instance bersama adalah pola yang dianjurkan dokumentasi; membuat client per request justru membuang manfaat pooling."
    }
  },
  {
    "id": 57,
    "slug": "M10-L03",
    "title": "3. Database dengan Database/sql",
    "moduleId": 10,
    "module": "Modul 10: Proyek Akhir & Best Practices Industri",
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M10-L03.md",
    "code": "package main\n\nimport (\n    \"fmt\"\n    \"time\"\n)\n\nfunc main() {\n    fmt.Printf(\"=== Pelajaran: %s ===\\n\", \"Database dengan Database/sql\")\n    fmt.Printf(\"Waktu eksekusi: %s\\n\", time.Now().Format(time.RFC3339))\n    \n    // Implementasi demonstrasi topik\n    status := \"Sukses dipelajari\"\n    fmt.Println(\"Status modul:\", status)\n}\n",
    "quiz": {
      "question": "Apa itu connection pool? Apa fungsi `db.Close()` dan kapan harus dipanggil?",
      "options": [
        "`db.Close()` harus dipanggil setelah setiap query selesai agar koneksi tidak bocor.",
        "Connection pool adalah kumpulan koneksi database yang dipertahankan dan dipakai ulang oleh `database/sql` (diatur lewat `SetMaxOpenConns`, `SetMaxIdleConns`, `SetConnMaxLifetime`) untuk menghindari biaya membuka koneksi baru di setiap query; `db.Close()` menutup pool dan melepaskan seluruh koneksinya, dipanggil satu kali saat aplikasi berhenti — umumnya dengan `defer` tepat setelah DB dibuka — bukan setelah setiap query.",
        "Connection pool berarti setiap goroutine memegang satu koneksi permanen yang tidak pernah dilepas.",
        "Pool koneksi harus dibuat manual dengan membuka banyak `sql.DB` sekaligus."
      ],
      "answer": 1,
      "explanation": "`sql.DB` adalah handle ke pool yang aman untuk konkuren dan memang dirancang berumur sepanjang aplikasi; yang ditutup per operasi adalah `sql.Rows`, bukan DB-nya."
    }
  },
  {
    "id": 58,
    "slug": "M10-L04",
    "title": "4. Konfigurasi dan Environment Management",
    "moduleId": 10,
    "module": "Modul 10: Proyek Akhir & Best Practices Industri",
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M10-L04.md",
    "code": "package main\n\nimport (\n    \"fmt\"\n    \"time\"\n)\n\nfunc main() {\n    fmt.Printf(\"=== Pelajaran: %s ===\\n\", \"Konfigurasi dan Environment Management\")\n    fmt.Printf(\"Waktu eksekusi: %s\\n\", time.Now().Format(time.RFC3339))\n    \n    // Implementasi demonstrasi topik\n    status := \"Sukses dipelajari\"\n    fmt.Println(\"Status modul:\", status)\n}\n",
    "quiz": {
      "question": "Apa itu 12-factor app? Bagaimana cara aman membaca sensitive env vars?",
      "options": [
        "12-factor app adalah metodologi membangun aplikasi cloud-native/SaaS, yang salah satu faktornya menyatakan konfigurasi — termasuk kredensial — disimpan di environment, bukan di kode; variabel sensitif dibaca secara aman lewat environment variable atau secret manager, tidak pernah di-hardcode, di-commit ke repo, atau ditulis ke log.",
        "12-factor app menganjurkan menyimpan kredensial di file konfigurasi yang ikut di-commit ke repo.",
        "Variabel lingkungan yang sensitif sebaiknya dicetak ke log saat startup untuk keperluan audit.",
        "12-factor app adalah pola desain khusus untuk menormalisasi skema database."
      ],
      "answer": 0,
      "explanation": "Faktor III (Config) 12-factor secara eksplisit memisahkan config dari kode; kebocoran kredensial lewat repo adalah salah satu insiden keamanan paling umum."
    }
  },
  {
    "id": 59,
    "slug": "M10-L05",
    "title": "5. Logging dan Observability",
    "moduleId": 10,
    "module": "Modul 10: Proyek Akhir & Best Practices Industri",
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M10-L05.md",
    "code": "package main\n\nimport (\n    \"fmt\"\n    \"time\"\n)\n\nfunc main() {\n    fmt.Printf(\"=== Pelajaran: %s ===\\n\", \"Logging dan Observability\")\n    fmt.Printf(\"Waktu eksekusi: %s\\n\", time.Now().Format(time.RFC3339))\n    \n    // Implementasi demonstrasi topik\n    status := \"Sukses dipelajari\"\n    fmt.Println(\"Status modul:\", status)\n}\n",
    "quiz": {
      "question": "Apa itu structured logging? Mengapa `slog` lebih baik dari `log`?",
      "options": [
        "`slog` hanya mengganti format tanggal pada paket `log` tanpa fitur tambahan.",
        "Structured logging berarti menulis log yang sama ke banyak file sekaligus.",
        "Structured logging mencatat log sebagai pasangan key-value terstruktur (sering dirender sebagai JSON) yang mudah dicari, difilter, dan diolah mesin; `slog` (paket `log/slog`, sejak Go 1.21) lebih baik dari paket `log` klasik karena mendukung level log, atribut terstruktur, handler teks/JSON yang dapat ditukar, dan integrasi context.",
        "Paket `log` klasik sudah mendukung level dan output JSON secara bawaan."
      ],
      "answer": 2,
      "explanation": "Dengan atribut terstruktur (misalnya status HTTP sebagai atribut integer), log bisa ditanya layaknya data — contohnya 'tampilkan semua request berstatus 500' — tanpa parsing teks bebas."
    }
  },
  {
    "id": 60,
    "slug": "M10-L06",
    "title": "6. Deployment dan Final Best Practices",
    "moduleId": 10,
    "module": "Modul 10: Proyek Akhir & Best Practices Industri",
    "duration": "15 min",
    "level": "Standar Industri",
    "mdFile": "lessons/M10-L06.md",
    "code": "package main\n\nimport (\n\t\"context\"\n\t\"errors\"\n\t\"fmt\"\n\t\"log/slog\"\n\t\"net/http\"\n\t\"os\"\n\t\"os/signal\"\n\t\"syscall\"\n\t\"time\"\n)\n\nfunc main() {\n\t// Konfigurasi dari environment (M10-L04), default aman untuk lokal.\n\tport := os.Getenv(\"PORT\")\n\tif port == \"\" {\n\t\tport = \"8080\"\n\t}\n\n\tmux := http.NewServeMux()\n\tmux.HandleFunc(\"GET /health\", func(w http.ResponseWriter, r *http.Request) {\n\t\tw.Header().Set(\"Content-Type\", \"application/json\")\n\t\tw.WriteHeader(http.StatusOK)\n\t\tfmt.Fprintln(w, `{\"status\":\"ok\"}`)\n\t})\n\t// Di proyek akhir, daftarkan juga handler CRUD /tasks dari M10-L01 di sini.\n\n\tserver := &http.Server{\n\t\tAddr:              \":\" + port,\n\t\tHandler:           mux,\n\t\tReadHeaderTimeout: 5 * time.Second, // melindungi dari serangan Slowloris\n\t}\n\n\t// Jalankan server di goroutine agar main bisa menunggu sinyal berhenti.\n\tgo func() {\n\t\tslog.Info(\"server mulai\", \"port\", port)\n\t\tif err := server.ListenAndServe(); err != nil && !errors.Is(err, http.ErrServerClosed) {\n\t\t\tslog.Error(\"server gagal\", \"error\", err)\n\t\t\tos.Exit(1)\n\t\t}\n\t}()\n\n\t// Tunggu SIGINT (Ctrl+C) atau SIGTERM (dari Docker/Kubernetes).\n\tsinyal := make(chan os.Signal, 1)\n\tsignal.Notify(sinyal, syscall.SIGINT, syscall.SIGTERM)\n\t<-sinyal\n\tslog.Info(\"sinyal berhenti diterima, memulai graceful shutdown...\")\n\n\t// Beri waktu 10 detik untuk menyelesaikan request yang sedang berjalan.\n\tctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)\n\tdefer cancel()\n\tif err := server.Shutdown(ctx); err != nil {\n\t\tslog.Error(\"shutdown tidak bersih\", \"error\", err)\n\t\tos.Exit(1)\n\t}\n\tslog.Info(\"server berhenti dengan bersih. Sampai jumpa!\")\n}\n",
    "quiz": {
      "question": "Apa keuntungan multi-stage Docker build untuk Go? Apa perintah cross-compile untuk Linux ARM64?",
      "options": [
        "Perintah cross-compile untuk Linux ARM64 adalah `GOARCH=linux GOOS=arm64 go build`.",
        "Multi-stage build memisahkan tahap kompilasi (image Go lengkap) dari image akhir yang hanya berisi binary statis — hasilnya image jauh lebih kecil, permukaan serangan lebih sempit, dan deploy lebih cepat; cross-compile untuk Linux ARM64 cukup dengan `GOOS=linux GOARCH=arm64 go build` (umumnya ditambah `CGO_ENABLED=0`).",
        "Multi-stage build berfungsi mempercepat waktu kompilasi kode Go.",
        "Image akhir sebaiknya tetap menyertakan source code dan toolchain Go agar mudah di-debug."
      ],
      "answer": 1,
      "explanation": "Binary Go yang statis bahkan bisa berjalan di image `scratch` yang kosong; pasangan GOOS (sistem operasi) dan GOARCH (arsitektur) adalah kunci cross-compilation Go yang terkenal sederhana."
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
    const saved = localStorage.getItem('go_progress');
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
        localStorage.setItem('go_progress', JSON.stringify(progress));
    } catch (e) {}
    updateProgress();
    updateCompleteButtons();
    renderNav();
}

function resetProgress() {
    if (!confirm('Reset semua progress?')) return;
    progress = {};
    try {
        localStorage.removeItem('go_progress');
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
                    '<i class="fa-solid fa-code text-cyan-400 text-sm w-4 text-center"></i>' +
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
    try { localStorage.setItem('go_last_lesson', String(index)); } catch (e) {}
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
                '<input type="radio" name="quiz_option" value="' + oIdx + '" class="mt-1 text-cyan-500 focus:ring-cyan-500">' +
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
        resultEl.innerHTML = '<div class="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs">' +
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
    out.innerHTML = '<span class="text-cyan-400"><i class="fa-solid fa-spinner fa-spin"></i> Menjalankan kode Go di Go Playground...</span>';
    try {
        const res = await fetch('https://play.golang.org/compile?output=json', {
            method: 'POST',
            body: new URLSearchParams({ version: '2', body: code })
        });
        if (res.ok) {
            const data = await res.json();
            if (data.Errors) {
                out.innerHTML = '<div class="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 font-mono text-xs whitespace-pre-wrap">' + escapeHtml(data.Errors) + '</div>';
            } else if (data.Events && data.Events.length > 0) {
                const logs = data.Events.map(e => e.Message).join('');
                out.innerHTML = '<pre class="text-xs text-cyan-300 font-mono whitespace-pre-wrap">' + escapeHtml(logs) + '</pre>';
            } else {
                out.innerHTML = '<pre class="text-xs text-cyan-300 font-mono">// Program sukses dieksekusi tanpa output.</pre>';
            }
        } else {
            out.innerHTML = '<div class="p-3 rounded-lg bg-cyan-500/10 text-cyan-300 font-mono text-xs">// Eksekusi lokal (Simulasi):\n\n' + escapeHtml(code) + '</div>';
        }
    } catch(err) {
        out.innerHTML = '<div class="p-3 rounded-lg bg-cyan-500/10 text-cyan-300 font-mono text-xs">// Program siap dijalankan via `go run main.go`:\n\n' + escapeHtml(code) + '</div>';
    }
}

function resetCode() {
    if (lessons[currentLesson]) {
        const editor = document.getElementById('code-editor');
        if (editor) editor.value = lessons[currentLesson].code;
        const out = document.getElementById('output');
        if (out) out.innerHTML = '<span class="text-slate-500">// Editor di-reset. Klik Run untuk mengeksekusi kode Go.</span>';
    }
}

function copyCode() {
    const editor = document.getElementById('code-editor');
    if (editor && navigator.clipboard) {
        navigator.clipboard.writeText(editor.value).then(() => {
            alert('Kode Go disalin!');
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
    const studentName = (nameInput && nameInput.value.trim()) ? nameInput.value.trim() : 'Peserta Go Learning Path';
    
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    ctx.strokeStyle = '#06b6d4';
    ctx.lineWidth = 10;
    ctx.strokeRect(20, 20, canvas.width - 40, canvas.height - 40);
    
    ctx.fillStyle = '#06b6d4';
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
    ctx.fillText('Go (Golang) Learning Path Standar Industri', canvas.width / 2, 400);
    
    ctx.fillStyle = '#06b6d4';
    ctx.font = 'bold 20px monospace';
    ctx.fillText('STATUS: VERIFIED & COMPLETED (100%)', canvas.width / 2, 480);
    
    ctx.fillStyle = '#64748b';
    ctx.font = '14px monospace';
    ctx.fillText('Verifikasi: https://learning-path.syamsulbahri.dev/go/', canvas.width / 2, 570);
}

function downloadCertificatePNG() {
    const canvas = document.getElementById('cert-canvas');
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = 'Sertifikat-Go-Learning-Path.png';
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
        const saved = localStorage.getItem('go_last_lesson');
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
