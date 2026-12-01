// SQL Learning Path — Core Application & SQLite WASM Engine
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
    "title": "Modul 1: Fondasi Database Relasional & Dasar SQL",
    "desc": "Kurikulum intensif SQL & database relasional untuk Modul 1: Fondasi Database Relasional & Dasar SQL",
    "icon": "fa-solid fa-database"
  },
  {
    "id": 2,
    "title": "Modul 2: Manipulasi & Integritas Data (DML)",
    "desc": "Kurikulum intensif SQL & database relasional untuk Modul 2: Manipulasi & Integritas Data (DML)",
    "icon": "fa-solid fa-database"
  },
  {
    "id": 3,
    "title": "Modul 3: Fungsi Agregasi & Pengelompokan Data",
    "desc": "Kurikulum intensif SQL & database relasional untuk Modul 3: Fungsi Agregasi & Pengelompokan Data",
    "icon": "fa-solid fa-database"
  },
  {
    "id": 4,
    "title": "Modul 4: Penggabungan Tabel (Relasi & Joins)",
    "desc": "Kurikulum intensif SQL & database relasional untuk Modul 4: Penggabungan Tabel (Relasi & Joins)",
    "icon": "fa-solid fa-database"
  },
  {
    "id": 5,
    "title": "Modul 5: Desain Skema & DDL (Data Definition Language)",
    "desc": "Kurikulum intensif SQL & database relasional untuk Modul 5: Desain Skema & DDL (Data Definition Language)",
    "icon": "fa-solid fa-database"
  },
  {
    "id": 6,
    "title": "Modul 6: Subquery & Common Table Expressions (CTE)",
    "desc": "Kurikulum intensif SQL & database relasional untuk Modul 6: Subquery & Common Table Expressions (CTE)",
    "icon": "fa-solid fa-database"
  },
  {
    "id": 7,
    "title": "Modul 7: Analitik Modern dengan Window Functions",
    "desc": "Kurikulum intensif SQL & database relasional untuk Modul 7: Analitik Modern dengan Window Functions",
    "icon": "fa-solid fa-database"
  },
  {
    "id": 8,
    "title": "Modul 8: Performa, Indexing & Internal Arsitektur",
    "desc": "Kurikulum intensif SQL & database relasional untuk Modul 8: Performa, Indexing & Internal Arsitektur",
    "icon": "fa-solid fa-database"
  },
  {
    "id": 9,
    "title": "Modul 9: Administrasi, Keamanan & Observabilitas",
    "desc": "Kurikulum intensif SQL & database relasional untuk Modul 9: Administrasi, Keamanan & Observabilitas",
    "icon": "fa-solid fa-database"
  },
  {
    "id": 10,
    "title": "Modul 10: Ekosistem Modern: Cloud, AI, & SQLite WASM",
    "desc": "Kurikulum intensif SQL & database relasional untuk Modul 10: Ekosistem Modern: Cloud, AI, & SQLite WASM",
    "icon": "fa-solid fa-database"
  }
];
const lessons = [
  {
    "id": 1,
    "slug": "M01-L01",
    "title": "Sejarah SQL & Model Relasional",
    "moduleId": 1,
    "module": "Modul 1: Fondasi Database Relasional & Dasar SQL",
    "duration": "15 Menit",
    "level": "Menengah",
    "mdFile": "lessons/M01-L01.md",
    "code": "Pendekatan Prosedural (CODASYL/Hierarki):\nAplikasi ---> Mengetahui Struktur Pointer Fisik File ---> Data di Disk\n(Perubahan fisik merusak aplikasi)\n\nPendekatan Deklaratif Relasional (Codd):\nAplikasi ---> Query Deklaratif (SQL) ---> RDBMS Engine (Optimizer) ---> Data di Disk\n(Physical Data Independence terjamin)\n",
    "quiz": {
      "question": "Dalam Three-Valued Logic (3VL) yang diadopsi SQL untuk menangani NULL, apa hasil evaluasi ekspresi `NULL = NULL`?",
      "options": [
        "TRUE, karena dua nilai yang sama selalu bernilai sama",
        "FALSE, karena NULL dianggap sebagai nilai kosong",
        "UNKNOWN, karena NULL menandakan nilai yang tidak diketahui sehingga perbandingan tidak bisa dipastikan",
        "Error, karena SQL melarang perbandingan yang melibatkan NULL"
      ],
      "answer": 2,
      "explanation": "NULL adalah penanda 'tidak diketahui', bukan sebuah nilai; setiap perbandingan dengan NULL menghasilkan UNKNOWN. Karena itu pengecekan NULL harus memakai IS NULL / IS NOT NULL, bukan operator =."
    }
  },
  {
    "id": 2,
    "slug": "M01-L02",
    "title": "Sintaks Dasar & Statement SELECT",
    "moduleId": 1,
    "module": "Modul 1: Fondasi Database Relasional & Dasar SQL",
    "duration": "15 Menit",
    "level": "Menengah",
    "mdFile": "lessons/M01-L02.md",
    "code": "-- 1. Basic Projection: Mengambil kolom spesifik (Best Practice)\nSELECT \n    employee_id, \n    first_name, \n    last_name, \n    department_id \nFROM employees;\n\n-- 2. Scalar Expressions & Math: Melakukan komputasi on-the-fly\nSELECT \n    product_name,\n    base_price,\n    tax_rate,\n    (base_price * tax_rate) AS tax_amount,           -- Menggunakan operator aritmatika\n    base_price + (base_price * tax_rate) AS final_price -- Kolom virtual (Alias)\nFROM products;\n\n-- 3. String Manipulation & Constants\nSELECT \n    'INV-' || invoice_id AS formatted_invoice_id,    -- Concatenation (Standar ANSI SQL)\n    CURRENT_DATE AS report_generated_at,             -- Fungsi built-in / Konstanta\n    status\nFROM invoices;\n",
    "quiz": {
      "question": "Pada query materi `SELECT 'INV-' || invoice_id AS formatted_invoice_id FROM invoices;`, jika invoice_id bernilai 7, apa isi kolom formatted_invoice_id?",
      "options": [
        "7, karena operator || mengabaikan bagian teks",
        "INV-7, karena || menggabungkan string dengan nilai kolom",
        "INV7, karena tanda '-' diperlakukan sebagai operator pengurangan",
        "Error, karena || tidak bisa mencampur string dan angka"
      ],
      "answer": 1,
      "explanation": "Operator || adalah operator konkatenasi standar ANSI SQL; nilai invoice_id diubah menjadi teks lalu digabungkan dengan 'INV-', menghasilkan 'INV-7'."
    }
  },
  {
    "id": 3,
    "slug": "M01-L03",
    "title": "Memfilter Data dengan WHERE",
    "moduleId": 1,
    "module": "Modul 1: Fondasi Database Relasional & Dasar SQL",
    "duration": "15 Menit",
    "level": "Menengah",
    "mdFile": "lessons/M01-L03.md",
    "code": "1. FROM / JOIN      -> Membentuk cartesian product / working dataset\n2. WHERE            -> Mengeliminasi baris berdasarkan predikat (3VL)\n3. GROUP BY         -> Mengelompokkan data yang lolos filter\n4. HAVING           -> Memfilter hasil agregasi kelompok\n5. SELECT           -> Menentukan proyeksi kolom dan ekspresi\n6. DISTINCT         -> Menghapus duplikasi baris\n7. ORDER BY         -> Mengurutkan baris\n8. LIMIT / OFFSET   -> Membatasi jumlah output\n",
    "quiz": {
      "question": "Sebuah baris memiliki kolom discount bernilai NULL. Apa yang terjadi pada baris tersebut ketika query memakai `WHERE discount > 0`?",
      "options": [
        "Baris ditampilkan, karena NULL diperlakukan sebagai 0",
        "Baris ditampilkan, karena kondisi dianggap TRUE",
        "Query error karena membandingkan NULL dengan angka",
        "Baris tidak ditampilkan, karena hasil perbandingan adalah UNKNOWN dan WHERE hanya meloloskan kondisi TRUE"
      ],
      "answer": 3,
      "explanation": "Perbandingan apa pun dengan NULL menghasilkan UNKNOWN, dan WHERE hanya mempertahankan baris yang kondisinya TRUE; baris dengan hasil FALSE maupun UNKNOWN sama-sama disingkirkan."
    }
  },
  {
    "id": 4,
    "slug": "M01-L04",
    "title": "Logika Majemuk (AND, OR, NOT)",
    "moduleId": 1,
    "module": "Modul 1: Fondasi Database Relasional & Dasar SQL",
    "duration": "15 Menit",
    "level": "Menengah",
    "mdFile": "lessons/M01-L04.md",
    "code": "       Tabel Kebenaran SQL (Three-Valued Logic)\n+---------+---------+---------+---------+---------+\n|    P    |    Q    | P AND Q | P OR Q  |  NOT P  |\n+---------+---------+---------+---------+---------+\n| TRUE    | TRUE    | TRUE    | TRUE    | FALSE   |\n| TRUE    | FALSE   | FALSE   | TRUE    | FALSE   |\n| TRUE    | UNKNOWN | UNKNOWN | TRUE    | FALSE   |\n| FALSE   | FALSE   | FALSE   | FALSE   | TRUE    |\n| FALSE   | UNKNOWN | FALSE   | UNKNOWN | TRUE    |\n| UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN |\n+---------+---------+---------+---------+---------+\n",
    "quiz": {
      "question": "Tanpa tanda kurung, bagaimana SQL mengevaluasi kondisi `WHERE status = 'PAID' OR status = 'PENDING' AND total > 1000`?",
      "options": [
        "Sebagai status = 'PAID' OR (status = 'PENDING' AND total > 1000), karena AND terikat lebih kuat daripada OR",
        "Sebagai (status = 'PAID' OR status = 'PENDING') AND total > 1000, karena evaluasi selalu berjalan dari kiri ke kanan",
        "Sebagai status = 'PAID' OR status = 'PENDING' AND total dievaluasi terakhir setelah semua perbandingan",
        "Query tidak valid karena AND dan OR tidak boleh dicampur tanpa tanda kurung"
      ],
      "answer": 0,
      "explanation": "Presedensi operator logika di SQL adalah NOT, lalu AND, lalu OR; jadi AND dievaluasi lebih dulu sebelum OR. Tanda kurung tetap dianjurkan agar maksud query eksplisit dan tidak disalahartikan pembaca."
    }
  },
  {
    "id": 5,
    "slug": "M01-L05",
    "title": "Operator IN, BETWEEN, & LIKE",
    "moduleId": 1,
    "module": "Modul 1: Fondasi Database Relasional & Dasar SQL",
    "duration": "15 Menit",
    "level": "Menengah",
    "mdFile": "lessons/M01-L05.md",
    "code": "-- DDL Skema Contoh\nCREATE TABLE products (\n    product_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n    sku VARCHAR(64) NOT NULL,\n    category_id INT NOT NULL,\n    price NUMERIC(12, 2) NOT NULL,\n    status VARCHAR(20) NOT NULL,\n    created_at TIMESTAMPTZ NOT NULL,\n    metadata JSONB\n);\n\nCREATE INDEX idx_products_sku ON products(sku);\nCREATE INDEX idx_products_category ON products(category_id);\nCREATE INDEX idx_products_price ON products(price);\nCREATE INDEX idx_products_created_at ON products(created_at);\n\n-- 1. Penggunaan IN: Filter status diskrit & Subquery Sizing\nSELECT product_id, sku, status \nFROM products\nWHERE status IN ('ACTIVE', 'PENDING_APPROVAL', 'BACKORDER')\n  AND category_id IN (101, 102, 108);\n\n-- 2. Penggunaan BETWEEN: Filter Nilai Numerik (Inklusif)\nSELECT product_id, sku, price \nFROM products\nWHERE price BETWEEN 150000.00 AND 500000.00;\n\n-- 3. Penggunaan LIKE: SARGable Prefix Match\n-- Mencari SKU elektronik yang diawali 'ELEC-'\nSELECT product_id, sku \nFROM products\nWHERE sku LIKE 'ELEC-%';\n\n-- 4. Penggunaan LIKE dengan Karakter ESCAPE\n-- Mencari string literal yang mengandung karakter wildcard '%' atau '_'\n-- Misalnya mencari SKU yang secara literal mengandung '_V2'\nSELECT product_id, sku \nFROM products\nWHERE sku LIKE '%!_V2' ESCAPE '!';\n",
    "quiz": {
      "question": "Mengapa filter `WHERE created_at BETWEEN '2023-01-01' AND '2023-12-31'` pada kolom TIMESTAMPTZ berisiko kehilangan data, seperti diperingatkan di materi?",
      "options": [
        "Karena BETWEEN bersifat eksklusif sehingga tanggal terakhir tidak pernah ikut",
        "Karena BETWEEN tidak bisa dipakai pada kolom bertipe timestamp",
        "Karena literal '2023-12-31' diartikan sebagai 2023-12-31 00:00:00, sehingga record pada 31 Desember setelah tengah malam tidak terambil",
        "Karena BETWEEN hanya membandingkan tanggal tanpa memperhatikan tahun"
      ],
      "answer": 2,
      "explanation": "BETWEEN memang inklusif di kedua ujung, tetapi literal tanggal tanpa jam setara dengan tengah malam (00:00:00), sehingga semua record 31 Desember setelah pukul 00:00 terlewat. Pola yang aman: created_at >= '2023-01-01' AND created_at < '2024-01-01'."
    }
  },
  {
    "id": 6,
    "slug": "M01-L06",
    "title": "Sorting & Pagination (ORDER BY, LIMIT, OFFSET)",
    "moduleId": 1,
    "module": "Modul 1: Fondasi Database Relasional & Dasar SQL",
    "duration": "15 Menit",
    "level": "Menengah",
    "mdFile": "lessons/M01-L06.md",
    "code": "+-----------------------------------------------------------------------+\n| SQL Execution Pipeline (Simplified)                                   |\n|                                                                       |\n| FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY -> LIMIT    |\n+-----------------------------------------------------------------------+\n                                                         |\n                   +-------------------------------------+\n                   v\n    +------------------------------+\n    | Ada Index yang Cocok?        |\n    +------------------------------+\n          |                  |\n     (YA) |             (TIDAK)\n          v                  v\n+--------------------+   +----------------------------------------------+\n| B-Tree Index Scan  |   | Materialize ke Buffer (work_mem/sort_buffer) |\n| (Data sudah urut)  |   | -> Jalankan Algoritma Sort                   |\n| Cost: Rendah       |   | -> Jika over: Spill ke Disk (Temporary File) |\n+--------------------+   +----------------------------------------------+\n",
    "quiz": {
      "question": "Pada keyset (cursor-based) pagination materi dengan `ORDER BY created_at DESC, id DESC`, baris terakhir halaman sebelumnya adalah (created_at = '2026-03-29 10:15:30', id = 48921). Kondisi WHERE yang benar untuk mengambil halaman berikutnya adalah...",
      "options": [
        "WHERE id > 48921",
        "WHERE (created_at, id) < ('2026-03-29 10:15:30', 48921)",
        "WHERE created_at > '2026-03-29 10:15:30'",
        "Tidak perlu WHERE, cukup naikkan OFFSET menjadi 20"
      ],
      "answer": 1,
      "explanation": "Keyset pagination membandingkan row-value terhadap kursor terakhir sesuai arah urutan (DESC memakai '<'), sehingga database melompat langsung lewat indeks tanpa memindai dan membuang ribuan baris seperti pada OFFSET besar."
    }
  },
  {
    "id": 7,
    "slug": "M02-L01",
    "title": "Memasukkan Data (INSERT)",
    "moduleId": 2,
    "module": "Modul 2: Manipulasi & Integritas Data (DML)",
    "duration": "15 Menit",
    "level": "Menengah",
    "mdFile": "lessons/M02-L01.md",
    "code": "-- 1. Standard Single-Row Insert\n-- Selalu sebutkan nama kolom secara eksplisit untuk mencegah error jika skema tabel berubah.\nINSERT INTO users (username, email, status, created_at)\nVALUES ('johndoe', 'john@example.com', 'active', CURRENT_TIMESTAMP);\n\n-- 2. Bulk Insert (Multi-row)\n-- Jauh lebih efisien daripada melakukan single insert berulang kali (mengurangi network round-trips).\nINSERT INTO products (sku, name, price, stock)\nVALUES \n    ('SKU-001', 'Mechanical Keyboard', 150.00, 50),\n    ('SKU-002', 'Wireless Mouse', 45.50, 120),\n    ('SKU-003', 'USB-C Hub', 30.00, 200);\n\n-- 3. INSERT INTO ... SELECT (Data Migration / Aggregation)\n-- Memasukkan data dari hasil query lain. Sangat berguna untuk proses ETL atau archiving.\nINSERT INTO inactive_users_archive (user_id, username, archived_at)\nSELECT id, username, CURRENT_TIMESTAMP\nFROM users\nWHERE last_login < CURRENT_DATE - INTERVAL '1 year';\n\n-- 4. UPSERT (Insert or Update) - Sintaks PostgreSQL (ON CONFLICT) / MySQL (ON DUPLICATE KEY)\n-- Menangani konflik jika data dengan Unique/Primary Key yang sama sudah ada.\nINSERT INTO daily_page_views (page_url, view_count, last_viewed)\nVALUES ('/home', 1, CURRENT_TIMESTAMP)\nON CONFLICT (page_url) \nDO UPDATE SET \n    view_count = daily_page_views.view_count + 1,\n    last_viewed = EXCLUDED.last_viewed;\n\n-- 5. INSERT dengan RETURNING (PostgreSQL / SQLite / Oracle)\n-- Mengembalikan data yang baru saja di-insert, sangat berguna untuk mendapatkan Auto-Increment ID.\nINSERT INTO orders (user_id, total_amount)\nVALUES (105, 250.00)\nRETURNING id, created_at;\n",
    "quiz": {
      "question": "Query materi `INSERT INTO daily_page_views (page_url, view_count, last_viewed) VALUES ('/home', 1, CURRENT_TIMESTAMP) ON CONFLICT (page_url) DO UPDATE SET view_count = daily_page_views.view_count + 1` dijalankan saat page_url '/home' sudah ada di tabel. Apa yang terjadi?",
      "options": [
        "Baris yang sudah ada diperbarui: view_count bertambah 1, bukan menyisipkan baris baru",
        "Baris baru tetap disisipkan sehingga page_url menjadi ganda",
        "Query gagal dengan error pelanggaran constraint UNIQUE",
        "Baris lama dihapus lalu diganti baris baru dengan view_count = 1"
      ],
      "answer": 0,
      "explanation": "ON CONFLICT ... DO UPDATE adalah pola upsert PostgreSQL: konflik pada kolom unik page_url dialihkan menjadi UPDATE terhadap baris yang sudah ada, dalam contoh ini menaikkan view_count."
    }
  },
  {
    "id": 8,
    "slug": "M02-L02",
    "title": "Memperbarui Data (UPDATE)",
    "moduleId": 2,
    "module": "Modul 2: Manipulasi & Integritas Data (DML)",
    "duration": "15 Menit",
    "level": "Menengah",
    "mdFile": "lessons/M02-L02.md",
    "code": "-- 1. Setup Skema & Data Dummy\nCREATE TABLE accounts (\n    account_id INT PRIMARY KEY,\n    owner_name VARCHAR(100) NOT NULL,\n    balance DECIMAL(15, 2) NOT NULL CHECK (balance >= 0),\n    tier VARCHAR(20) DEFAULT 'STANDARD',\n    version INT DEFAULT 1, -- Untuk Optimistic Locking\n    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP\n);\n\nINSERT INTO accounts (account_id, owner_name, balance, tier) VALUES\n(1, 'Alice', 15000000.00, 'STANDARD'),\n(2, 'Bob', 500000.00, 'STANDARD'),\n(3, 'Charlie', 75000000.00, 'VIP');\n\n-- ==========================================================\n-- KASUS A: Pembaruan Terkondisi Tunggal dengan Validasi State\n-- ==========================================================\n-- Menerapkan transfer balance dengan menjaga data integrity:\nUPDATE accounts\nSET \n    balance = balance - 2000000.00,\n    version = version + 1,\n    updated_at = CURRENT_TIMESTAMP\nWHERE account_id = 1 \n  AND balance >= 2000000.00; -- Guard clause untuk mencegah race condition saldo negatif\n\n-- ==========================================================\n-- KASUS B: Pembaruan Massal dengan CASE Expression (Batch Update)\n-- ==========================================================\n-- Menaikkan tier pelanggan secara dinamis berdasarkan ambang saldo:\nUPDATE accounts\nSET \n    tier = CASE \n        WHEN balance >= 50000000.00 THEN 'VIP'\n        WHEN balance >= 10000000.00 THEN 'PREMIUM'\n        ELSE 'STANDARD'\n    END,\n    version = version + 1,\n    updated_at = CURRENT_TIMESTAMP\nWHERE tier <> 'VIP'; -- Memfilter tuple yang sudah berada di tier target\n\n-- ==========================================================\n-- KASUS C: UPDATE Menggunakan Klausa RETURNING (PostgreSQL Native)\n-- ==========================================================\n-- Mengambil nilai setelah modifikasi secara atomic tanpa query SELECT terpisah:\nUPDATE accounts\nSET \n    balance = balance + 100000.00,\n    version = version + 1,\n    updated_at = CURRENT_TIMESTAMP\nWHERE account_id = 2\nRETURNING account_id, balance AS new_balance, version;\n",
    "quiz": {
      "question": "Pada contoh UPDATE transfer saldo di materi, klausa WHERE ditulis `WHERE account_id = 1 AND balance >= 2000000`. Apa tujuan syarat tambahan `balance >= 2000000` tersebut?",
      "options": [
        "Agar UPDATE berjalan lebih cepat karena memanfaatkan indeks pada kolom balance",
        "Agar hanya akun bertier VIP yang dapat melakukan transfer",
        "Sebagai guard clause atomik: pemotongan hanya terjadi jika saldo mencukupi, sehingga saldo tidak bisa menjadi negatif akibat race condition",
        "Agar kolom version otomatis bertambah setiap kali UPDATE berjalan"
      ],
      "answer": 2,
      "explanation": "Pemeriksaan saldo dan pemotongannya dilakukan dalam satu statement atomik; bila saldo tidak mencukupi, tidak ada baris yang cocok sehingga UPDATE tidak mengubah apa pun dan saldo negatif tercegah tanpa lock terpisah."
    }
  },
  {
    "id": 9,
    "slug": "M02-L03",
    "title": "Menghapus Data (DELETE vs TRUNCATE)",
    "moduleId": 2,
    "module": "Modul 2: Manipulasi & Integritas Data (DML)",
    "duration": "15 Menit",
    "level": "Menengah",
    "mdFile": "lessons/M02-L03.md",
    "code": "+-------------------------------------------------------------------------+\n|                               DELETE (DML)                              |\n| Engine: [Scan Row] -> [Eval WHERE] -> [Check FK/Trigger] -> [Write Log] |\n| Storage: Menandai tuple sebagai \"dead\" / Update Undo -> Baris dihapus   |\n+-------------------------------------------------------------------------+\n                                    vs\n+-------------------------------------------------------------------------+\n|                              TRUNCATE (DDL)                             |\n| Engine: [Acquire Exclusive Lock] -> [Bypass Rows/Triggers]              |\n| Storage: Deallokasi B-Tree Extents / Swap Relfilenode -> Reset Metadata |\n+-------------------------------------------------------------------------+\n",
    "quiz": {
      "question": "Setelah `TRUNCATE TABLE staging_events RESTART IDENTITY;` dijalankan pada tabel yang sebelumnya berisi 100.000 baris, apa hasilnya?",
      "options": [
        "Semua baris terhapus, tetapi sequence identity tetap melanjutkan dari nilai terakhir",
        "Semua baris terhapus dan sequence identity direset ke nilai awal",
        "Hanya baris yang memenuhi kondisi WHERE yang terhapus",
        "Tabel beserta struktur kolomnya ikut terhapus dari database"
      ],
      "answer": 1,
      "explanation": "TRUNCATE mengosongkan seluruh tabel sekaligus dan opsi RESTART IDENTITY mereset sequence/auto-increment ke awal. Berbeda dengan DELETE yang menghapus per baris, dapat memakai WHERE, dan tidak mereset sequence."
    }
  },
  {
    "id": 10,
    "slug": "M02-L04",
    "title": "Tipe Data & SQLite Affinity",
    "moduleId": 2,
    "module": "Modul 2: Manipulasi & Integritas Data (DML)",
    "duration": "15 Menit",
    "level": "Menengah",
    "mdFile": "lessons/M02-L04.md",
    "code": "-- 1. Setup Tabel Standar dengan Berbagai Affinity\nCREATE TABLE transactions (\n    id INTEGER PRIMARY KEY,           -- INTEGER affinity\n    reference_code VARCHAR(32),        -- TEXT affinity\n    amount NUMERIC,                   -- NUMERIC affinity\n    payload BLOB                      -- BLOB affinity\n);\n\n-- 2. Memasukkan Data dengan Tipe Campuran\n-- SQLite akan menerapkan aturan Type Coercion sesuai affinity\nINSERT INTO transactions (id, reference_code, amount, payload) VALUES\n  (1, 'TXN-001', '500.50', X'DEADBEEF'),    -- '500.50' (TEXT) dikonversi ke REAL oleh NUMERIC affinity\n  (2, 123456, 1000, 'Raw string'),          -- 123456 (INTEGER) dikonversi ke TEXT oleh TEXT affinity\n  (3, 'TXN-003', 'InvalidNumber', 42);      -- 'InvalidNumber' gagal dikonversi ke angka, tetap disimpan sebagai TEXT\n\n-- 3. Introspeksi Storage Class Aktual Menggunakan typeof()\nSELECT \n    id,\n    reference_code, \n    typeof(reference_code) AS ref_type,\n    amount, \n    typeof(amount)         AS amount_type,\n    payload, \n    typeof(payload)        AS payload_type\nFROM transactions;\n\n/* Output:\nid | reference_code | ref_type | amount        | amount_type | payload     | payload_type\n---+----------------+----------+---------------+-------------+-------------+-------------\n1  | TXN-001        | text     | 500.5         | real        | <BLOB>      | blob\n2  | 123456         | text     | 1000          | integer     | Raw string  | text\n3  | TXN-003        | text     | InvalidNumber | text        | 42          | integer\n*/\n\n-- 4. Perbandingan Berbahaya (Affinity Comparison Pitfall)\n-- String comparison vs Numeric comparison\nSELECT \n    ('40' < '5') AS str_compare,   -- 1 (True), evaluasi leksikografis ('4' < '5')\n    (40 < 5)     AS num_compare,   -- 0 (False), evaluasi numerik\n    ('40' < 5)   AS mixed_compare; -- 0 (False), aturan SQLite: NUMERIC/INTEGER selalu < TEXT\n\n-- 5. Solusi Modern: Mode STRICT (SQLite >= 3.37.0)\nCREATE TABLE strict_accounts (\n    account_id INT PRIMARY KEY,\n    holder_name TEXT NOT NULL,\n    balance REAL\n) STRICT;\n\n-- Berhasil: Tipe data cocok\nINSERT INTO strict_accounts VALUES (101, 'Alice', 1500.75);\n\n-- Gagal: Result code SQLITE_CONSTRAINT_DATATYPE\n-- SQLite menolak memasukkan String acak ke kolom balance bertipe REAL\n-- INSERT INTO strict_accounts VALUES (102, 'Bob', 'Seribu Rupiah');\n",
    "quiz": {
      "question": "Di SQLite, kolom `amount` dideklarasikan bertipe NUMERIC lalu diisi string 'InvalidNumber' seperti pada contoh materi. Apa yang terjadi?",
      "options": [
        "INSERT ditolak karena tipe data tidak cocok",
        "Nilai otomatis diubah menjadi 0",
        "Nilai disimpan sebagai NULL",
        "Nilai tetap disimpan sebagai TEXT, karena affinity NUMERIC hanya mengonversi bila string dapat diubah menjadi angka"
      ],
      "answer": 3,
      "explanation": "SQLite memakai type affinity yang fleksibel: affinity NUMERIC berusaha mengonversi nilai menjadi INTEGER/REAL, tetapi bila konversi gagal, nilai disimpan apa adanya sebagai TEXT — terlihat dari typeof(amount) yang menghasilkan 'text'."
    }
  },
  {
    "id": 11,
    "slug": "M02-L05",
    "title": "Penanganan NULL & COALESCE",
    "moduleId": 2,
    "module": "Modul 2: Manipulasi & Integritas Data (DML)",
    "duration": "15 Menit",
    "level": "Menengah",
    "mdFile": "lessons/M02-L05.md",
    "code": "-- COALESCE(a, b, c) diinterpretasikan setara dengan:\nCASE \n    WHEN a IS NOT NULL THEN a \n    WHEN b IS NOT NULL THEN b \n    ELSE c \nEND\n",
    "quiz": {
      "question": "Kolom discount_amount pada tabel orders boleh bernilai NULL (tidak ada promo). Mengapa perhitungan `base_amount - discount_amount` bisa menghasilkan NULL, dan bagaimana COALESCE memperbaikinya?",
      "options": [
        "Karena operasi aritmetika dengan NULL selalu menghasilkan NULL; COALESCE(discount_amount, 0) mengganti NULL menjadi 0 sebelum dihitung",
        "Karena kolom yang boleh NULL tidak boleh ikut perhitungan dan harus dihapus dari tabel",
        "Karena COALESCE mengubah definisi kolom menjadi NOT NULL secara permanen",
        "Karena hasil pengurangan selalu NULL bila salah satu kolom bertipe NUMERIC"
      ],
      "answer": 0,
      "explanation": "Dalam SQL, ekspresi apa pun yang melibatkan NULL akan menghasilkan NULL. COALESCE mengembalikan argumen pertama yang tidak NULL, sehingga diskon yang kosong diperlakukan sebagai 0 dan total tetap dapat dihitung."
    }
  },
  {
    "id": 12,
    "slug": "M02-L06",
    "title": "Logika Kondisional (CASE WHEN)",
    "moduleId": 2,
    "module": "Modul 2: Manipulasi & Integritas Data (DML)",
    "duration": "15 Menit",
    "level": "Menengah",
    "mdFile": "lessons/M02-L06.md",
    "code": "-- Skenario: Database E-Commerce (Tabel: orders)\n\n-- 1. Transformasi Data Sederhana (Data Categorization)\nSELECT \n    order_id,\n    customer_id,\n    total_amount,\n    CASE \n        WHEN total_amount >= 1000000 THEN 'VIP'\n        WHEN total_amount >= 500000 THEN 'Regular'\n        ELSE 'Basic' \n    END AS customer_tier\nFROM orders;\n\n-- 2. Conditional Aggregation (Pivoting Data) - SANGAT PENTING DI INDUSTRI\n-- Menghitung jumlah pesanan berdasarkan status untuk setiap pelanggan dalam 1 query\nSELECT \n    customer_id,\n    COUNT(order_id) AS total_orders,\n    SUM(CASE WHEN status = 'COMPLETED' THEN 1 ELSE 0 END) AS completed_count,\n    SUM(CASE WHEN status = 'PENDING' THEN 1 ELSE 0 END) AS pending_count,\n    SUM(CASE WHEN status = 'CANCELLED' THEN 1 ELSE 0 END) AS cancelled_count\nFROM orders\nGROUP BY customer_id;\n\n-- 3. Custom Sorting (ORDER BY)\n-- Mengurutkan agar status 'PENDING' selalu muncul di atas, \n-- diikuti 'COMPLETED', lalu sisanya diurutkan berdasarkan tanggal.\nSELECT order_id, status, created_at\nFROM orders\nORDER BY \n    CASE status\n        WHEN 'PENDING' THEN 1\n        WHEN 'COMPLETED' THEN 2\n        ELSE 3\n    END ASC,\n    created_at DESC;\n\n-- 4. Conditional Update (Menghindari Multiple UPDATE Statements)\nUPDATE inventory\nSET stock = CASE \n    WHEN category = 'Electronics' THEN stock + 10\n    WHEN category = 'Clothing' THEN stock + 50\n    ELSE stock -- Penting: Jika tidak ada ELSE, nilai akan menjadi NULL\nEND\nWHERE warehouse_id = 1;\n",
    "quiz": {
      "question": "Dengan ekspresi materi `CASE WHEN total_amount >= 1000000 THEN 'VIP' WHEN total_amount >= 500000 THEN 'Regular' ELSE 'Basic' END`, pesanan dengan total_amount = 750000 masuk kategori apa?",
      "options": [
        "VIP",
        "Basic",
        "Regular",
        "NULL, karena 750000 tidak sama persis dengan batas mana pun"
      ],
      "answer": 2,
      "explanation": "CASE dievaluasi dari atas ke bawah dan berhenti pada WHEN pertama yang bernilai TRUE. Nilai 750000 tidak mencapai 1000000, tetapi memenuhi >= 500000, sehingga hasilnya 'Regular'."
    }
  },
  {
    "id": 13,
    "slug": "M03-L01",
    "title": "Pengenalan Agregasi (COUNT, SUM)",
    "moduleId": 3,
    "module": "Modul 3: Fungsi Agregasi & Pengelompokan Data",
    "duration": "15 Menit",
    "level": "Menengah",
    "mdFile": "lessons/M03-L01.md",
    "code": "                  Input: N Rows                      Output: 1 Value\n┌─────────────────────────────────────────────────┐\n│ Row 1: amount = 100                             │\n│ Row 2: amount = NULL                            │  ───>  SUM(amount)   ───>  350\n│ Row 3: amount = 250                             │  ───>  COUNT(amount) ───>  2\n└─────────────────────────────────────────────────┘  ───>  COUNT(*)      ───>  3\n",
    "quiz": {
      "question": "Tabel transactions pada materi berisi 5 baris dan kolom amount pada 2 baris di antaranya bernilai NULL. Berapa hasil `COUNT(*)` dan `COUNT(amount)`?",
      "options": [
        "5 dan 5",
        "5 dan 3",
        "3 dan 3",
        "5 dan 0"
      ],
      "answer": 1,
      "explanation": "COUNT(*) menghitung semua baris termasuk yang berisi NULL, sedangkan COUNT(amount) hanya menghitung baris yang nilai amount-nya tidak NULL, sehingga hasilnya 5 dan 3."
    }
  },
  {
    "id": 14,
    "slug": "M03-L02",
    "title": "Fungsi Statistik (AVG, MIN, MAX)",
    "moduleId": 3,
    "module": "Modul 3: Fungsi Agregasi & Pengelompokan Data",
    "duration": "15 Menit",
    "level": "Menengah",
    "mdFile": "lessons/M03-L02.md",
    "code": "          +-------------------------------------------------------------+\n          |             QUERY EXECUTION ENGINE (AGGREGATION)            |\n          +-------------------------------------------------------------+\n                                         |\n         +-------------------------------+-------------------------------+\n         |                                                               |\n  [ Algebraic Aggregate ]                                     [ Distributive Aggregate ]\n         AVG(x)                                                      MIN(x) / MAX(x)\n  State: {sum, count}                                         State: {current_extremum}\n  Requires 2 accumulators.                                    Requires 1 accumulator.\n  Cannot leverage B-Tree directly                             B-Tree Index Scan:\n  (requires full set evaluation).                             Direct seek to Leftmost/Rightmost leaf (O(1)).\n",
    "quiz": {
      "question": "Kolom transit_duration_hours berisi nilai 10, 20, dan NULL. Berapa hasil `AVG(transit_duration_hours)`?",
      "options": [
        "10, karena NULL dihitung sebagai 0 lalu total dibagi 3",
        "30, karena AVG menjumlahkan semua nilai termasuk NULL",
        "NULL, karena keberadaan satu nilai NULL membatalkan hasil",
        "15, karena AVG mengabaikan NULL dan membagi jumlah (30) dengan banyaknya nilai valid (2)"
      ],
      "answer": 3,
      "explanation": "Fungsi agregat seperti AVG mengabaikan NULL sepenuhnya: NULL tidak dianggap 0 dan tidak masuk hitungan penyebut, sehingga rata-ratanya adalah (10 + 20) / 2 = 15."
    }
  },
  {
    "id": 15,
    "slug": "M03-L03",
    "title": "Mengelompokkan Data (GROUP BY)",
    "moduleId": 3,
    "module": "Modul 3: Fungsi Agregasi & Pengelompokan Data",
    "duration": "15 Menit",
    "level": "Menengah",
    "mdFile": "lessons/M03-L03.md",
    "code": "-- DDL & Dummy Data Setup\nCREATE TABLE orders (\n    order_id BIGSERIAL PRIMARY KEY,\n    customer_id BIGINT NOT NULL,\n    category_id INT NOT NULL,\n    status VARCHAR(20) NOT NULL,\n    total_amount NUMERIC(12, 2) NOT NULL,\n    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP\n);\n\nINSERT INTO orders (customer_id, category_id, status, total_amount, created_at)\nVALUES \n    (101, 1, 'COMPLETED', 150000.00, NOW() - INTERVAL '2 days'),\n    (102, 1, 'COMPLETED', 350000.00, NOW() - INTERVAL '1 day'),\n    (103, 1, 'CANCELLED', 200000.00, NOW() - INTERVAL '1 day'),\n    (101, 2, 'COMPLETED', 500000.00, NOW() - INTERVAL '3 days'),\n    (104, 2, 'PENDING',   120000.00, NOW()),\n    (105, 3, 'COMPLETED', 750000.00, NOW() - INTERVAL '4 days'),\n    (102, 2, 'COMPLETED', 250000.00, NOW() - INTERVAL '2 hours');\n\n-- Query Analisis Multi-Level Grouping dengan Filter Pra dan Pasca Agregasi\nSELECT \n    category_id,\n    status,\n    COUNT(order_id) AS total_orders,\n    COUNT(DISTINCT customer_id) AS unique_buyers,\n    SUM(total_amount) AS gross_revenue,\n    ROUND(AVG(total_amount), 2) AS average_order_value,\n    MIN(total_amount) AS lowest_sale,\n    MAX(total_amount) AS highest_sale\nFROM orders\nWHERE created_at >= NOW() - INTERVAL '30 days' -- Filter pra-agregasi (mengurangi beban memory)\nGROUP BY \n    category_id, \n    status\nHAVING \n    COUNT(order_id) >= 1                      -- Filter pasca-agregasi\nORDER BY \n    category_id ASC, \n    gross_revenue DESC;\n",
    "quiz": {
      "question": "Pada query `SELECT status, COUNT(*) FROM orders GROUP BY status`, mengapa kolom customer_id tidak boleh ditambahkan begitu saja ke daftar SELECT?",
      "options": [
        "Karena kolom di SELECT harus merupakan kolom GROUP BY atau dibungkus fungsi agregat; customer_id tidak memenuhi keduanya",
        "Karena GROUP BY hanya boleh dipakai bila SELECT berisi tepat satu kolom",
        "Karena customer_id bertipe BIGINT sehingga tidak bisa ditampilkan bersama COUNT",
        "Karena urutan kolom di SELECT harus selalu sama dengan urutan GROUP BY"
      ],
      "answer": 0,
      "explanation": "Dalam SQL standar, setiap kolom non-agregat di SELECT wajib tercantum di GROUP BY. customer_id bernilai bermacam-macam di dalam satu grup status, sehingga nilainya tidak terdefinisi untuk baris hasil grup."
    }
  },
  {
    "id": 16,
    "slug": "M03-L04",
    "title": "Memfilter Hasil Agregasi (HAVING)",
    "moduleId": 3,
    "module": "Modul 3: Fungsi Agregasi & Pengelompokan Data",
    "duration": "15 Menit",
    "level": "Menengah",
    "mdFile": "lessons/M03-L04.md",
    "code": "[Raw Rows] ──► WHERE ──► [Filtered Rows] ──► GROUP BY ──► [Aggregated Buckets] ──► HAVING ──► [Final Groups]\n",
    "quiz": {
      "question": "Kita ingin menampilkan hanya merchant yang total volumenya lebih dari 1.000.000 dari query yang dikelompokkan per merchant. Klausa yang benar adalah...",
      "options": [
        "WHERE SUM(amount) > 1000000 yang ditulis sebelum GROUP BY",
        "WHERE total_volume > 1000000 yang ditulis setelah SELECT",
        "HAVING SUM(amount) > 1000000 yang ditulis setelah GROUP BY",
        "ORDER BY SUM(amount) > 1000000"
      ],
      "answer": 2,
      "explanation": "WHERE bekerja pada baris mentah sebelum pengelompokan dan tidak boleh berisi fungsi agregat. Filter atas hasil agregasi dilakukan dengan HAVING yang dievaluasi setelah GROUP BY."
    }
  },
  {
    "id": 17,
    "slug": "M03-L05",
    "title": "GROUP_CONCAT & String Aggregation",
    "moduleId": 3,
    "module": "Modul 3: Fungsi Agregasi & Pengelompokan Data",
    "duration": "15 Menit",
    "level": "Menengah",
    "mdFile": "lessons/M03-L05.md",
    "code": "-- Contoh 1: MySQL / MariaDB menggunakan GROUP_CONCAT\nSELECT \n    p.post_id,\n    p.title,\n    -- Menggabungkan nama tag, memastikan unik, diurutkan abjad, dipisah koma\n    GROUP_CONCAT(\n        DISTINCT t.tag_name \n        ORDER BY t.tag_name ASC \n        SEPARATOR ', '\n    ) AS tags_list\nFROM posts p\nLEFT JOIN post_tags pt ON p.post_id = pt.post_id\nLEFT JOIN tags t ON pt.tag_id = t.tag_id\nGROUP BY \n    p.post_id, p.title;\n\n-- Contoh 2: PostgreSQL menggunakan STRING_AGG\nSELECT \n    p.post_id,\n    p.title,\n    -- PostgreSQL menempatkan separator sebagai argumen kedua\n    STRING_AGG(\n        DISTINCT t.tag_name, \n        ', ' \n        ORDER BY t.tag_name ASC\n    ) AS tags_list\nFROM posts p\nLEFT JOIN post_tags pt ON p.post_id = pt.post_id\nLEFT JOIN tags t ON pt.tag_id = t.tag_id\nGROUP BY \n    p.post_id, p.title;\n",
    "quiz": {
      "question": "Di MySQL/SQLite, GROUP_CONCAT menggabungkan tag-tag sebuah post menjadi satu string. Apa nama fungsi yang setara di PostgreSQL, seperti dipakai pada contoh materi?",
      "options": [
        "GROUP_STRING",
        "STRING_AGG",
        "CONCAT_AGG",
        "AGG_CONCAT"
      ],
      "answer": 1,
      "explanation": "PostgreSQL menyediakan STRING_AGG(ekspresi, pemisah) sebagai padanan GROUP_CONCAT di MySQL/SQLite untuk menggabungkan nilai-nilai satu grup menjadi satu string; Oracle memakai nama LISTAGG."
    }
  },
  {
    "id": 18,
    "slug": "M03-L06",
    "title": "Pitfall Agregasi & Aturan Skema SQL",
    "moduleId": 3,
    "module": "Modul 3: Fungsi Agregasi & Pengelompokan Data",
    "duration": "15 Menit",
    "level": "Menengah",
    "mdFile": "lessons/M03-L06.md",
    "code": "-- Ilegal secara logika deterministik jika id bukan penentu unik untuk department:\nSELECT department, employee_name, MAX(salary)\nFROM employees\nGROUP BY department;\n",
    "quiz": {
      "question": "Mengapa query `SELECT department, employee_name, MAX(salary) FROM employees GROUP BY department;` dianggap pitfall dalam SQL standar?",
      "options": [
        "Karena MAX tidak boleh dipakai bersamaan dengan GROUP BY",
        "Karena kolom department harus diurutkan terlebih dahulu dengan ORDER BY",
        "Karena hasilnya selalu mengambil gaji terkecil dari tiap departemen",
        "Karena employee_name adalah bare column: tidak jelas ia milik baris yang mana dalam grup, dan SQL standar melarangnya (SQLite longgar dan mengambilnya dari baris MAX)"
      ],
      "answer": 3,
      "explanation": "Kolom non-agregat yang tidak tercantum di GROUP BY (bare column) nilainya ambigu untuk sebuah grup. SQL standar dan mode ONLY_FULL_GROUP_BY di MySQL menolaknya; SQLite secara khusus mengizinkannya dan mengambil nilai dari baris yang memuat MAX — perilaku yang tidak portabel."
    }
  },
  {
    "id": 19,
    "slug": "M04-L01",
    "title": "Konsep PK/FK & INNER JOIN",
    "moduleId": 4,
    "module": "Modul 4: Penggabungan Tabel (Relasi & Joins)",
    "duration": "15 Menit",
    "level": "Menengah",
    "mdFile": "lessons/M04-L01.md",
    "code": "[ orders ]                              [ customers ]\n+----+-------------+--------+           +----+---------------+\n| id | customer_id | amount |           | id | name          |\n+----+-------------+--------+           +----+---------------+\n| 1  | 101 (FK)----|--------+---------->| 101| Alice Smith   | (PK: B-Tree Index)\n| 2  | 102 (FK)    |        |           | 102| Bob Johnson   |\n+----+-------------+--------+           +----+---------------+\n",
    "quiz": {
      "question": "Query materi menggabungkan tabel customers dan orders dengan INNER JOIN. Bagaimana nasib pelanggan yang belum pernah membuat pesanan dalam hasil query tersebut?",
      "options": [
        "Tetap muncul dengan kolom-kolom order berisi NULL",
        "Tetap muncul dengan total_amount bernilai 0",
        "Muncul dua kali, sekali untuk setiap kemungkinan order",
        "Tidak muncul sama sekali, karena INNER JOIN hanya mempertahankan baris yang berpasangan di kedua tabel"
      ],
      "answer": 3,
      "explanation": "INNER JOIN hanya menghasilkan baris yang memiliki pasangan cocok di kedua sisi. Pelanggan tanpa order tersingkir dari hasil; untuk tetap mempertahankannya digunakan LEFT JOIN."
    }
  },
  {
    "id": 20,
    "slug": "M04-L02",
    "title": "Mempertahankan Data dengan LEFT JOIN",
    "moduleId": 4,
    "module": "Modul 4: Penggabungan Tabel (Relasi & Joins)",
    "duration": "15 Menit",
    "level": "Menengah",
    "mdFile": "lessons/M04-L02.md",
    "code": "Tabel Kiri (Users)              Tabel Kanan (Orders)\n+----+-------+                  +----+---------+--------+\n| id | name  |                  | id | user_id | amount |\n+----+-------+                  +----+---------+--------+\n| 1  | Alice |                  | 10 | 1       | 150.00 |\n| 2  | Bob   |                  | 11 | 1       |  75.00 |\n| 3  | Charlie| (tidak ada order)+----+---------+--------+\n+----+-------+\n                        │\n                        ▼ LEFT JOIN users.id = orders.user_id\n+---------+------------+----------+---------------+\n| user_id | name       | order_id | amount        |\n+---------+------------+----------+---------------+\n| 1       | Alice      | 10       | 150.00        |\n| 1       | Alice      | 11       |  75.00        |\n| 2       | Bob        | NULL     | NULL          | <── Dipertahankan\n| 3       | Charlie    | NULL     | NULL          | <── Dipertahankan\n+---------+------------+----------+---------------+\n",
    "quiz": {
      "question": "Dengan LEFT JOIN dari customers ke orders, mengapa jumlah order per pelanggan harus dihitung dengan `COUNT(o.order_id)` dan bukan `COUNT(*)`?",
      "options": [
        "Karena COUNT(*) menghitung baris hasil join (pelanggan tanpa order tetap menyumbang 1), sedangkan COUNT(o.order_id) mengabaikan NULL sehingga pelanggan tanpa order terhitung 0",
        "Karena COUNT(*) tidak dapat dipakai bersama LEFT JOIN",
        "Karena COUNT(o.order_id) selalu lebih cepat daripada COUNT(*)",
        "Karena COUNT(*) akan menghitung setiap pelanggan sebanyak dua kali"
      ],
      "answer": 0,
      "explanation": "LEFT JOIN tetap menghasilkan satu baris untuk pelanggan tanpa order, dengan kolom orders bernilai NULL. COUNT(*) menghitung baris itu sebagai 1, sedangkan COUNT(o.order_id) melewatkan NULL sehingga hasilnya 0 — sesuai kenyataan."
    }
  },
  {
    "id": 21,
    "slug": "M04-L03",
    "title": "RIGHT, FULL OUTER JOIN & Emulasi SQLite",
    "moduleId": 4,
    "module": "Modul 4: Penggabungan Tabel (Relasi & Joins)",
    "duration": "15 Menit",
    "level": "Menengah",
    "mdFile": "lessons/M04-L03.md",
    "code": "       LEFT JOIN                 RIGHT JOIN              FULL OUTER JOIN\n    +-----+                 +-----+                 +-----+       +-----+\n    |  A  |                 |     |  B  |           |  A  |  A∩B  |  B  |\n    +-----+                 +-----+                 +-----+       +-----+\n (Semua A + Match B)     (Semua B + Match A)        (Semua A + Semua B)\n",
    "quiz": {
      "question": "SQLite versi lama tidak mendukung RIGHT JOIN dan FULL OUTER JOIN. Bagaimana FULL OUTER JOIN antara invoices dan bank_transactions diemulasikan pada materi?",
      "options": [
        "Dengan CROSS JOIN lalu menghapus baris-baris yang tidak cocok",
        "Dengan INNER JOIN ditambah ORDER BY pada kedua tabel",
        "Dengan menggabungkan (UNION) hasil LEFT JOIN dan hasil LEFT JOIN arah sebaliknya, sehingga baris yatim dari kedua sisi tetap tampil",
        "Dengan NATURAL JOIN karena otomatis bersifat outer"
      ],
      "answer": 2,
      "explanation": "Emulasi FULL OUTER JOIN dilakukan dengan UNION antara LEFT JOIN (semua invoice beserta transaksi yang cocok) dan LEFT JOIN arah sebaliknya dari sisi bank_transactions (termasuk transaksi yatim tanpa invoice), sehingga baris tak berpasangan dari kedua tabel tetap tampil dengan NULL di sisi lawannya."
    }
  },
  {
    "id": 22,
    "slug": "M04-L04",
    "title": "CROSS JOIN (Cartesian Product)",
    "moduleId": 4,
    "module": "Modul 4: Penggabungan Tabel (Relasi & Joins)",
    "duration": "15 Menit",
    "level": "Menengah",
    "mdFile": "lessons/M04-L04.md",
    "code": "-- 1. Membuat tabel referensi\nCREATE TABLE sizes (\n    size_code VARCHAR(5) PRIMARY KEY,\n    description VARCHAR(20)\n);\n\nCREATE TABLE colors (\n    color_code VARCHAR(5) PRIMARY KEY,\n    color_name VARCHAR(20)\n);\n\n-- 2. Insert data master\nINSERT INTO sizes (size_code, description) VALUES \n('S', 'Small'), ('M', 'Medium'), ('L', 'Large');\n\nINSERT INTO colors (color_code, color_name) VALUES \n('BLK', 'Black'), ('WHT', 'White'), ('RED', 'Red');\n\n-- 3. Implementasi CROSS JOIN (Sintaks Eksplisit Modern)\nSELECT \n    s.size_code,\n    c.color_code,\n    CONCAT('TSHIRT-', s.size_code, '-', c.color_code) AS generated_sku\nFROM \n    sizes s\nCROSS JOIN \n    colors c\nORDER BY \n    s.size_code, c.color_code;\n\n/* \nHASIL (3 ukuran x 3 warna = 9 baris):\nsize_code | color_code | generated_sku\n--------------------------------------\nL         | BLK        | TSHIRT-L-BLK\nL         | RED        | TSHIRT-L-RED\nL         | WHT        | TSHIRT-L-WHT\nM         | BLK        | TSHIRT-M-BLK\n... (dan seterusnya)\n*/\n\n-- 4. Sintaks Implisit (TIDAK DISARANKAN, namun sering ditemui di legacy code)\nSELECT * \nFROM sizes s, colors c;\n",
    "quiz": {
      "question": "Tabel sizes berisi 3 baris dan tabel colors berisi 4 baris. Berapa jumlah baris hasil `SELECT * FROM sizes CROSS JOIN colors;`?",
      "options": [
        "7 baris, hasil penjumlahan baris kedua tabel",
        "12 baris, hasil perkalian 3 × 4",
        "4 baris, mengikuti tabel yang jumlah barisnya lebih besar",
        "1 baris, karena CROSS JOIN melebur semua baris menjadi satu"
      ],
      "answer": 1,
      "explanation": "CROSS JOIN menghasilkan Cartesian product: setiap baris tabel pertama dipasangkan dengan semua baris tabel kedua, sehingga jumlah baris hasilnya adalah perkalian kardinalitas kedua tabel (3 × 4 = 12)."
    }
  },
  {
    "id": 23,
    "slug": "M04-L05",
    "title": "Self Join (Relasi Hirarki)",
    "moduleId": 4,
    "module": "Modul 4: Penggabungan Tabel (Relasi & Joins)",
    "duration": "15 Menit",
    "level": "Menengah",
    "mdFile": "lessons/M04-L05.md",
    "code": "+-------------------------------------------------------------+\n|                     Tabel: employees                        |\n+----+-------------------+------------+-----------------------+\n| id | name              | manager_id | ...                   |\n+----+-------------------+------------+-----------------------+\n|  1 | Alice (CEO)       | NULL       |                       |\n|  2 | Bob (VP Eng)      | 1          | -----> Mereferensikan |\n|  3 | Charlie (Dev Sr)  | 2          | -----> id pada tabel  |\n+----+-------------------+------------+ -----> yang sama      |\n",
    "quiz": {
      "question": "Pada self join materi, `employees e JOIN employees m ON e.manager_id = m.employee_id`, CEO (employee_id = 1) memiliki manager_id NULL. Apa yang terjadi pada baris CEO dalam hasil INNER JOIN ini?",
      "options": [
        "CEO muncul dengan nama manajer yang sama dengan namanya sendiri",
        "CEO muncul dua kali karena ia menjadi manajer bagi banyak karyawan",
        "CEO tidak muncul, karena manager_id NULL tidak pernah cocok dengan employee_id mana pun",
        "Query error karena sebuah tabel tidak boleh di-join dengan dirinya sendiri"
      ],
      "answer": 2,
      "explanation": "Perbandingan dengan NULL tidak pernah bernilai TRUE, jadi baris CEO tidak menemukan pasangan manajer dan tersingkir dari INNER JOIN. Agar CEO tetap tampil, self join yang sama perlu memakai LEFT JOIN."
    }
  },
  {
    "id": 24,
    "slug": "M04-L06",
    "title": "Operasi Himpunan (UNION, INTERSECT, EXCEPT)",
    "moduleId": 4,
    "module": "Modul 4: Penggabungan Tabel (Relasi & Joins)",
    "duration": "15 Menit",
    "level": "Menengah",
    "mdFile": "lessons/M04-L06.md",
    "code": "UNION:               INTERSECT:          EXCEPT:\n+-------+-------+    +-------+-------+   +-------+-------+\n|   A   | A ∩ B |    |       | A ∩ B |   | A \\ B |       |\n|       |   B   |    |       |       |   |       |       |\n+-------+-------+    +-------+-------+   +-------+-------+\nSemua baris unik     Hanya baris yang    Hanya baris di A\ndari A dan B.        ada di A DAN B.     yang TIDAK ada di B.\n",
    "quiz": {
      "question": "Dua daftar email dari retail_customers dan online_customers saling tumpang tindih. Apa perbedaan hasil `UNION` dan `UNION ALL` pada kedua daftar itu?",
      "options": [
        "UNION menghilangkan baris duplikat (dengan biaya operasi sortir/hash), sedangkan UNION ALL mempertahankan semua baris termasuk duplikat",
        "UNION mempertahankan duplikat, sedangkan UNION ALL yang menghilangkannya",
        "Tidak ada perbedaan; keduanya selalu menghasilkan kumpulan baris yang sama",
        "UNION hanya bisa menggabungkan tabel yang jumlah kolomnya berbeda"
      ],
      "answer": 0,
      "explanation": "UNION melakukan deduplikasi atas seluruh hasil gabungan — tepat bila daftar unik yang diinginkan, tetapi lebih mahal karena operasi sortir/hash. UNION ALL sekadar menggabungkan, lebih cepat, dan mempertahankan duplikat."
    }
  },
  {
    "id": 25,
    "slug": "M05-L01",
    "title": "Prinsip Normalisasi Database",
    "moduleId": 5,
    "module": "Modul 5: Desain Skema & DDL (Data Definition Language)",
    "duration": "15 Menit",
    "level": "Menengah",
    "mdFile": "lessons/M05-L01.md",
    "code": "+-------------------------------------------------------------------------------+\n|                            Tingkatan Normalisasi                              |\n+-------------------------------------------------------------------------------+\n|  UNF   : Data mentah dengan multi-value dan repeating groups                  |\n|   │                                                                           |\n|   ▼                                                                           |\n|  1NF   : Nilai skalar atomik, baris unik (Primary Key eksplisit)              |\n|   │                                                                           |\n|   ▼                                                                           |\n|  2NF   : 1NF + Tidak ada Partial Dependency (semua atribut non-kunci          |\n|   │      bergantung penuh pada SELURUH Primary Key komposit)                  |\n|   ▼                                                                           |\n|  3NF   : 2NF + Tidak ada Transitive Dependency (atribut non-kunci             |\n|   │      TIDAK bergantung pada atribut non-kunci lainnya)                     |\n|   ▼                                                                           |\n|  BCNF  : Untuk setiap FD X -> Y, X HARUS berupa Superkey                      |\n+-------------------------------------------------------------------------------+\n",
    "quiz": {
      "question": "Pada tabel orders_unnormalized di materi, kolom product_ids menyimpan nilai 'P1,P2,P3' dalam satu sel. Pelanggaran bentuk normal apa ini dan mengapa?",
      "options": [
        "Melanggar 2NF, karena terdapat dependensi parsial pada kunci komposit",
        "Melanggar 1NF, karena nilai kolom harus atomik dan tidak boleh berisi banyak nilai sekaligus",
        "Melanggar 3NF, karena terdapat dependensi transitif antar kolom",
        "Tidak melanggar apa pun selama tipe kolomnya VARCHAR"
      ],
      "answer": 1,
      "explanation": "1NF mewajibkan setiap sel berisi satu nilai atomik. Menyimpan daftar CSV dalam satu kolom melanggar 1NF serta menyulitkan query, join, dan constraint; solusinya adalah tabel detail terpisah seperti order_items."
    }
  },
  {
    "id": 26,
    "slug": "M05-L02",
    "title": "Membuat Tabel (CREATE TABLE)",
    "moduleId": 5,
    "module": "Modul 5: Desain Skema & DDL (Data Definition Language)",
    "duration": "15 Menit",
    "level": "Menengah",
    "mdFile": "lessons/M05-L02.md",
    "code": "-- Pastikan extension pgcrypto/uuid tersedia jika menggunakan UUID v4\n-- CREATE EXTENSION IF NOT EXISTS \"pgcrypto\";\n\nCREATE TABLE orders (\n    -- 1. Primary Key: Penggunaan BIGINT GENERATED ALWAYS AS IDENTITY (ANSI Standard modern)\n    -- Lebih disukai dibanding tipe SERIAL non-standar.\n    id BIGINT GENERATED ALWAYS AS IDENTITY,\n    \n    -- 2. UUID publik untuk eksposur API (mencegah enumerasi ID sequential di publik)\n    order_uuid UUID NOT NULL DEFAULT gen_random_uuid(),\n    \n    -- 3. Foreign Key relasional\n    customer_id BIGINT NOT NULL,\n    \n    -- 4. Variabel finansial: JANGAN PERNAH gunakan FLOAT/DOUBLE. \n    -- NUMERIC/DECIMAL menggunakan representasi fixed-point exact.\n    total_amount NUMERIC(12, 4) NOT NULL,\n    discount_amount NUMERIC(12, 4) NOT NULL DEFAULT 0.0000,\n    \n    -- 5. Tipe data terbatas & CHECK constraint untuk validasi status\n    status VARCHAR(20) NOT NULL DEFAULT 'PENDING',\n    \n    -- 6. Audit timestamp menggunakan UTC eksplisit (TIMESTAMPTZ)\n    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,\n    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,\n\n    -- CONSTRAINT DEFINITIONS (Didefinisikan eksplisit dengan penamaan standar)\n    CONSTRAINT pk_orders PRIMARY KEY (id),\n    CONSTRAINT uq_orders_uuid UNIQUE (order_uuid),\n    CONSTRAINT chk_orders_total_positive CHECK (total_amount >= 0),\n    CONSTRAINT chk_orders_discount_valid CHECK (discount_amount >= 0 AND discount_amount <= total_amount),\n    CONSTRAINT chk_orders_status_enum CHECK (status IN ('PENDING', 'PAID', 'SHIPPED', 'CANCELLED', 'REFUNDED')),\n    CONSTRAINT fk_orders_customer FOREIGN KEY (customer_id) \n        REFERENCES customers (id) \n        ON DELETE RESTRICT \n        ON UPDATE CASCADE\n);\n",
    "quiz": {
      "question": "Kolom `id BIGINT GENERATED ALWAYS AS IDENTITY` pada CREATE TABLE di materi berarti...",
      "options": [
        "Nilai id harus selalu diisi manual oleh aplikasi",
        "Nilai id dihasilkan dari gabungan beberapa kolom lain",
        "Nilai id boleh diubah bebas melalui UPDATE sewaktu-waktu",
        "Nilai id dibuat otomatis oleh database dan INSERT tidak boleh menyuplai nilainya secara eksplisit"
      ],
      "answer": 3,
      "explanation": "GENERATED ALWAYS AS IDENTITY adalah surrogate key standar SQL: database menghasilkan nilai unik secara otomatis dan upaya menyisipkan nilai sendiri pada INSERT akan ditolak (berbeda dengan BY DEFAULT yang masih mengizinkan nilai eksplisit)."
    }
  },
  {
    "id": 27,
    "slug": "M05-L03",
    "title": "Modifikasi Skema (ALTER, DROP)",
    "moduleId": 5,
    "module": "Modul 5: Desain Skema & DDL (Data Definition Language)",
    "duration": "15 Menit",
    "level": "Menengah",
    "mdFile": "lessons/M05-L03.md",
    "code": "-- ==========================================\n-- 1. ALTER TABLE: Menambah Kolom Baru\n-- ==========================================\n-- Praktik terbaik: Gunakan DEFAULT yang konstan jika memungkinkan\nALTER TABLE users \nADD COLUMN is_active BOOLEAN DEFAULT TRUE NOT NULL;\n\n-- ==========================================\n-- 2. ALTER TABLE: Memodifikasi Tipe Data & Constraint\n-- ==========================================\n-- PostgreSQL: Menggunakan klausa USING untuk konversi data eksplisit\nALTER TABLE users \nALTER COLUMN phone_number TYPE VARCHAR(20) USING phone_number::VARCHAR,\nALTER COLUMN phone_number SET NOT NULL;\n\n-- MySQL: Menggunakan klausa MODIFY\n-- ALTER TABLE users MODIFY COLUMN phone_number VARCHAR(20) NOT NULL;\n\n-- ==========================================\n-- 3. ALTER TABLE: Menambah & Menghapus Index/Constraint\n-- ==========================================\n-- Menambah constraint unik\nALTER TABLE users \nADD CONSTRAINT uq_users_email UNIQUE (email);\n\n-- Menghapus constraint\nALTER TABLE users \nDROP CONSTRAINT uq_users_email;\n\n-- ==========================================\n-- 4. DROP: Menghapus Objek Database\n-- ==========================================\n-- Menghapus kolom (Hati-hati: Data di kolom ini akan hilang permanen)\nALTER TABLE users \nDROP COLUMN IF EXISTS phone_number;\n\n-- Menghapus tabel secara aman\n-- CASCADE (PostgreSQL) akan otomatis menghapus objek yang bergantung pada tabel ini (misal: Views)\nDROP TABLE IF EXISTS old_audit_logs CASCADE;\n",
    "quiz": {
      "question": "Tabel old_audit_logs direferensikan oleh beberapa view dan foreign key. Perintah PostgreSQL yang tepat untuk tetap menghapus tabel itu beserta objek-objek yang bergantung padanya adalah...",
      "options": [
        "DROP TABLE old_audit_logs CASCADE;",
        "DROP TABLE old_audit_logs RESTRICT;",
        "TRUNCATE TABLE old_audit_logs;",
        "DELETE FROM old_audit_logs;"
      ],
      "answer": 0,
      "explanation": "CASCADE pada DROP TABLE ikut menghapus objek-objek dependen seperti view dan constraint yang merujuk tabel tersebut. RESTRICT justru menolak penghapusan bila masih ada dependensi, sedangkan TRUNCATE dan DELETE hanya menyentuh isi data."
    }
  },
  {
    "id": 28,
    "slug": "M05-L04",
    "title": "Constraint Kolom (UNIQUE, CHECK, DEFAULT)",
    "moduleId": 5,
    "module": "Modul 5: Desain Skema & DDL (Data Definition Language)",
    "duration": "15 Menit",
    "level": "Menengah",
    "mdFile": "lessons/M05-L04.md",
    "code": "-- Pastikan ekstensi UUID aktif jika menggunakan PostgreSQL\nCREATE EXTENSION IF NOT EXISTS \"pgcrypto\";\n\n-- Enum status akun\nCREATE TYPE account_status AS ENUM ('active', 'suspended', 'closed');\n\n-- Pembuatan tabel dengan variasi UNIQUE, CHECK, dan DEFAULT\nCREATE TABLE user_wallets (\n    wallet_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),\n    \n    -- UNIQUE: Nomor rekening tidak boleh kembar\n    account_number VARCHAR(20) NOT NULL,\n    \n    -- DEFAULT: Literal string, CHECK: Format string dengan regex (POSISIX)\n    currency_code VARCHAR(3) DEFAULT 'IDR' NOT NULL,\n    \n    -- CHECK: Saldo riil tidak boleh bernilai negatif (mencegah overdraft yang tak diinginkan)\n    balance NUMERIC(15, 2) DEFAULT 0.00 NOT NULL,\n    \n    -- CHECK: Hold balance tidak boleh melebihi total balance\n    hold_balance NUMERIC(15, 2) DEFAULT 0.00 NOT NULL,\n    \n    status account_status DEFAULT 'active' NOT NULL,\n    \n    -- DEFAULT: Dinamis berbasis fungsi waktu sistem\n    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP NOT NULL,\n    updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP NOT NULL,\n\n    -- Table-level UNIQUE: Satu user hanya boleh memiliki satu jenis currency tertentu\n    user_id UUID NOT NULL,\n    CONSTRAINT uq_user_currency UNIQUE (user_id, currency_code),\n\n    -- Table-level CHECK: Menjamin hubungan multi-kolom yang valid\n    CONSTRAINT chk_balances_logic CHECK (\n        balance >= 0 AND \n        hold_balance >= 0 AND \n        hold_balance <= balance\n    ),\n    \n    -- Table-level CHECK: Currency code harus 3 huruf kapital\n    CONSTRAINT chk_currency_format CHECK (currency_code ~ '^[A-Z]{3}$')\n);\n\n-- Pengujian Constraint:\n-- 1. Berhasil: Menggunakan DEFAULT untuk wallet_id, currency_code, balance, hold_balance, timestamps\nINSERT INTO user_wallets (user_id, account_number)\nVALUES ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 'ACC-IDR-0001');\n\n-- 2. Gagal: CHECK Violation (hold_balance > balance)\n-- Error: new row for relation \"user_wallets\" violates check constraint \"chk_balances_logic\"\nINSERT INTO user_wallets (user_id, account_number, balance, hold_balance)\nVALUES ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 'ACC-IDR-0002', 1000.00, 2000.00);\n\n-- 3. Gagal: UNIQUE Violation (user_id dan currency_code 'IDR' sudah ada)\n-- Error: duplicate key value violates unique constraint \"uq_user_currency\"\nINSERT INTO user_wallets (user_id, account_number, currency_code)\nVALUES ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 'ACC-IDR-0003', 'IDR');\n",
    "quiz": {
      "question": "Tabel user_wallets memiliki `CONSTRAINT uq_user_currency UNIQUE (user_id, currency_code)`. Apa arti constraint komposit ini?",
      "options": [
        "Setiap user hanya boleh memiliki tepat satu baris wallet",
        "currency_code harus unik di seluruh tabel",
        "Kombinasi (user_id, currency_code) harus unik, tetapi satu user boleh punya banyak wallet selama mata uangnya berbeda",
        "user_id dan currency_code masing-masing harus unik secara terpisah"
      ],
      "answer": 2,
      "explanation": "UNIQUE pada banyak kolom menilai kombinasi nilainya, bukan tiap kolom sendiri-sendiri. Pasangan (user, 'IDR') hanya boleh muncul sekali, tetapi user yang sama tetap dapat memiliki wallet 'USD', 'SGD', dan seterusnya."
    }
  },
  {
    "id": 29,
    "slug": "M05-L05",
    "title": "Foreign Keys & ON DELETE CASCADE",
    "moduleId": 5,
    "module": "Modul 5: Desain Skema & DDL (Data Definition Language)",
    "duration": "15 Menit",
    "level": "Menengah",
    "mdFile": "lessons/M05-L05.md",
    "code": "+------------------------+             +------------------------+\n|      users (Parent)    |             |    profiles (Child)    |\n+------------------------+             +------------------------+\n| PK  id: BIGINT         |<---+        | PK  id: BIGINT         |\n|     email: VARCHAR     |    +--------| FK  user_id: BIGINT    |\n+------------------------+             |     bio: TEXT          |\n                                       +------------------------+\n   [DELETE parent row] ---> triggers ---> [CASCADE: DELETE child row]\n",
    "quiz": {
      "question": "Pada skema materi, projects merujuk organizations dengan ON DELETE CASCADE, dan tasks merujuk projects juga dengan ON DELETE CASCADE. Apa yang terjadi saat satu baris organizations dihapus?",
      "options": [
        "Penghapusan ditolak karena masih ada projects yang terkait",
        "Seluruh projects milik organisasi itu ikut terhapus, dan tasks pada projects tersebut juga ikut terhapus secara berantai",
        "Hanya organizations yang terhapus; projects menjadi yatim dengan org_id bernilai NULL",
        "Projects ikut terhapus, tetapi tasks selalu dipertahankan oleh database"
      ],
      "answer": 1,
      "explanation": "ON DELETE CASCADE menular mengikuti rantai foreign key: menghapus parent menghapus child-nya, dan penghapusan child itu memicu cascade ke level berikutnya (tasks). Perilaku ini kuat, tetapi dampak berantainya harus disadari sebelum dipakai."
    }
  },
  {
    "id": 30,
    "slug": "M05-L06",
    "title": "Desain Relasi Many-to-Many",
    "moduleId": 5,
    "module": "Modul 5: Desain Skema & DDL (Data Definition Language)",
    "duration": "15 Menit",
    "level": "Menengah",
    "mdFile": "lessons/M05-L06.md",
    "code": "+---------------+        +----------------------+        +---------------+\n|     USERS     |        |      USER_ROLES      |        |     ROLES     |\n+---------------+        +----------------------+        +---------------+\n| PK  user_id   |<---1--N| PK,FK1 user_id       |        |               |\n|     username  |        | PK,FK2 role_id       |N--1--->| PK  role_id   |\n|     email     |        |        assigned_at   |        |     role_name |\n+---------------+        +----------------------+        +---------------+\n                         (Junction / Bridge Table)\n",
    "quiz": {
      "question": "Untuk memodelkan relasi many-to-many antara users dan roles, desain yang benar menurut materi adalah...",
      "options": [
        "Menambah kolom role_id sebagai foreign key di tabel users",
        "Menyimpan daftar role dalam satu kolom roles berisi CSV di tabel users",
        "Menduplikasi baris user untuk setiap role yang dimilikinya",
        "Membuat tabel penghubung user_roles berisi foreign key ke users dan roles, dengan primary key komposit (user_id, role_id)"
      ],
      "answer": 3,
      "explanation": "Relasi many-to-many selalu dipecah menjadi tabel junction (user_roles). Primary key komposit (user_id, role_id) sekaligus mencegah pasangan yang sama tercatat dua kali, dan atribut relasi seperti granted_at serta granted_by dapat disimpan pada tabel penghubung ini."
    }
  },
  {
    "id": 31,
    "slug": "M06-L01",
    "title": "Scalar Subquery di Klausa WHERE/SELECT",
    "moduleId": 6,
    "module": "Modul 6: Subquery & Common Table Expressions (CTE)",
    "duration": "15 Menit",
    "level": "Menengah",
    "mdFile": "lessons/M06-L01.md",
    "code": "+-------------------------------------------------------------+\n| Outer Query Execution Engine                                |\n|                                                             |\n|   Baris 1 ──> [ Eksekusi Subquery dengan Param Baris 1 ] ──> Nilai A\n|   Baris 2 ──> [ Eksekusi Subquery dengan Param Baris 2 ] ──> Nilai B\n|   Baris N ──> [ Eksekusi Subquery dengan Param Baris N ] ──> Nilai N\n|                                                             |\n| * Riset Optimizer modern: CBO mencoba mentransformasi        |\n|   pola ini menjadi HASH JOIN / MERGE JOIN via Decorrelation |\n+-------------------------------------------------------------+\n",
    "quiz": {
      "question": "Apa syarat hasil yang WAJIB dipenuhi oleh sebuah scalar subquery?",
      "options": [
        "Mengembalikan tepat satu kolom, tetapi boleh banyak baris",
        "Mengembalikan tepat satu baris dan satu kolom (satu nilai tunggal)",
        "Mengembalikan maksimal satu baris, tetapi boleh banyak kolom",
        "Mengembalikan himpunan nilai yang kemudian dibandingkan dengan operator IN"
      ],
      "answer": 1,
      "explanation": "Scalar subquery dibatasi mengembalikan tepat satu nilai atomik: satu baris dan satu kolom, sehingga posisinya setara literal atau ekspresi tunggal. Jika mengembalikan lebih dari itu, query akan error."
    }
  },
  {
    "id": 32,
    "slug": "M06-L02",
    "title": "Multi-row Subquery (IN, ANY, ALL)",
    "moduleId": 6,
    "module": "Modul 6: Subquery & Common Table Expressions (CTE)",
    "duration": "15 Menit",
    "level": "Menengah",
    "mdFile": "lessons/M06-L02.md",
    "code": "-- 1. Menggunakan IN: \n-- Mencari karyawan yang bekerja di departemen yang berlokasi di 'Jakarta'\nSELECT nama, gaji, departemen_id\nFROM karyawan\nWHERE departemen_id IN (\n    SELECT id \n    FROM departemen \n    WHERE lokasi = 'Jakarta'\n);\n\n-- 2. Menggunakan ANY:\n-- Mencari karyawan yang gajinya LEBIH BESAR dari setidaknya satu karyawan di departemen IT (id = 1)\n-- (Artinya: Gajinya lebih besar dari gaji minimum di departemen IT)\nSELECT nama, gaji\nFROM karyawan\nWHERE gaji > ANY (\n    SELECT gaji \n    FROM karyawan \n    WHERE departemen_id = 1\n)\nAND departemen_id != 1; -- Mengecualikan karyawan IT itu sendiri\n\n-- 3. Menggunakan ALL:\n-- Mencari karyawan yang gajinya LEBIH BESAR dari SEMUA karyawan di departemen Sales (id = 2)\n-- (Artinya: Gajinya lebih besar dari gaji maksimum di departemen Sales)\nSELECT nama, gaji\nFROM karyawan\nWHERE gaji > ALL (\n    SELECT gaji \n    FROM karyawan \n    WHERE departemen_id = 2\n);\n",
    "quiz": {
      "question": "Perhatikan query: SELECT nama FROM karyawan WHERE gaji > ANY (SELECT gaji FROM karyawan WHERE departemen_id = 1). Karyawan seperti apa yang akan lolos filter ini?",
      "options": [
        "Karyawan yang gajinya lebih besar dari gaji maksimum departemen 1",
        "Karyawan yang gajinya sama persis dengan salah satu gaji di departemen 1",
        "Karyawan yang gajinya lebih besar dari setidaknya satu gaji di departemen 1 (lebih besar dari gaji minimumnya)",
        "Karyawan yang gajinya lebih besar dari rata-rata gaji departemen 1"
      ],
      "answer": 2,
      "explanation": "Operator ANY bernilai TRUE jika perbandingan benar untuk setidaknya satu nilai hasil subquery, sehingga gaji > ANY(...) setara dengan gaji lebih besar dari nilai minimum himpunan tersebut. Untuk melampaui semua nilai, gunakan ALL."
    }
  },
  {
    "id": 33,
    "slug": "M06-L03",
    "title": "Correlated Subquery & EXISTS",
    "moduleId": 6,
    "module": "Modul 6: Subquery & Common Table Expressions (CTE)",
    "duration": "15 Menit",
    "level": "Menengah",
    "mdFile": "lessons/M06-L03.md",
    "code": "Independent Subquery:\n[Inner Query] Evaluasi 1x ───> Menghasilkan Result Set ───> [Outer Query] Evaluasi 1x\n\nCorrelated Subquery:\n[Outer Query] Ambil Row_i ───> Oper Nilai ke Inner ───> [Inner Query] Evaluasi Row_i ───> Kembali ke Outer\n       ^                                                                                      │\n       └────────────────────────── Ulangi untuk setiap baris ─────────────────────────────────┘\n",
    "quiz": {
      "question": "Mengapa NOT EXISTS lebih aman daripada NOT IN ketika kolom pada subquery berpotensi berisi nilai NULL?",
      "options": [
        "NOT IN akan mengevaluasi ke UNKNOWN jika subquery menghasilkan satu saja NULL, sehingga hasil query menjadi kosong, sedangkan NOT EXISTS hanya mengembalikan TRUE/FALSE dan kebal terhadap anomali NULL",
        "NOT EXISTS selalu dieksekusi sebagai JOIN, sedangkan NOT IN selalu memakai full scan",
        "NOT IN tidak didukung pada subquery yang berkorelasi dengan query utama",
        "NOT EXISTS mengabaikan indeks, sedangkan NOT IN selalu memanfaatkan indeks"
      ],
      "answer": 0,
      "explanation": "IN bekerja dengan logika tiga nilai (TRUE/FALSE/UNKNOWN); satu NULL dalam himpunan membuat NOT IN menjadi UNKNOWN dan baris tidak lolos WHERE. EXISTS bersifat biner dan berhenti di baris pertama yang cocok, sehingga tidak terpengaruh NULL."
    }
  },
  {
    "id": 34,
    "slug": "M06-L04",
    "title": "CTE Dasar (Klausa WITH)",
    "moduleId": 6,
    "module": "Modul 6: Subquery & Common Table Expressions (CTE)",
    "duration": "15 Menit",
    "level": "Menengah",
    "mdFile": "lessons/M06-L04.md",
    "code": "        +-------------------------------------------------------+\n        |                 Kueri Utama (Outer Query)             |\n        |                                                       |\n        |   WITH Cte_A AS ( ... ),                              |\n        |        Cte_B AS ( ... referensi Cte_A ... )           |\n        |   SELECT * FROM Cte_B JOIN Cte_A ON ...               |\n        +-------------------------------------------------------+\n                                  |\n               Parsing & Ast Generation (Logical Plan)\n                                  |\n                                  v\n              Query Optimizer (Inlining vs Materialization)\n                     /                          \\\n                    v                            v\n       [ Inline Expansion ]             [ Temporary Spool ]\n       Subtree digabung ke kueri        Materialisasi ke memory/disk\n       induk, predicate pushdown        Dieksekusi sekali, di-scan ulang\n       berjalan optimal.                (Cache-like behavior).\n",
    "quiz": {
      "question": "Manakah pernyataan yang BENAR tentang Common Table Expression (CTE) yang didefinisikan dengan klausa WITH?",
      "options": [
        "CTE adalah tabel fisik sementara yang tersimpan di disk sampai sesi koneksi berakhir",
        "CTE hanya dapat digunakan bersama perintah SELECT, tidak bisa untuk UPDATE atau DELETE",
        "Nama CTE dapat dipakai berulang kali di banyak query berbeda selama satu sesi",
        "CTE adalah result set sementara bernama yang masa hidupnya hanya selama satu statement utama (SELECT, INSERT, UPDATE, DELETE, atau MERGE)"
      ],
      "answer": 3,
      "explanation": "CTE diperkenalkan pada SQL:1999 sebagai result set sementara bernama dengan lifetime terbatas pada satu eksekusi statement utama; ia tidak disimpan sebagai tabel fisik dan tidak bertahan antar-query."
    }
  },
  {
    "id": 35,
    "slug": "M06-L05",
    "title": "Multiple CTE & Chaining",
    "moduleId": 6,
    "module": "Modul 6: Subquery & Common Table Expressions (CTE)",
    "duration": "15 Menit",
    "level": "Menengah",
    "mdFile": "lessons/M06-L05.md",
    "code": "   [Tabel Fisik]\n         │\n         ▼\n  ┌──────────────┐\n  │ CTE 1: Raw   │\n  └──────┬───────┘\n         │\n         ▼\n  ┌──────────────┐      ┌──────────────┐\n  │ CTE 2: Clean │      │ CTE 3: Dim   │ ◄── [Tabel Fisik]\n  └──────┬───────┘      └──────┬───────┘\n         │                     │\n         └──────────┬──────────┘\n                    ▼\n          ┌───────────────────┐\n          │  CTE 4: Enriched  │\n          └─────────┬─────────┘\n                    ▼\n          ┌───────────────────┐\n          │    Final Query    │\n          └───────────────────┘\n",
    "quiz": {
      "question": "Dalam satu klausa WITH berisi CTE raw_transaksi, user_metrics, lalu flagged yang mereferensikan user_metrics, hubungan antar-CTE tersebut disebut apa dan aturan apa yang mengikatnya?",
      "options": [
        "Hubungan paralel, karena semua CTE dalam satu WITH selalu independen",
        "Hubungan chaining (pipeline/dependen) yang harus asiklik dan hanya boleh mereferensikan CTE yang didefinisikan sebelumnya",
        "Hubungan rekursif, karena satu CTE mereferensikan CTE lain di klausa yang sama",
        "Hubungan sirkular yang valid selama nama CTE tidak sama dengan nama tabel fisik"
      ],
      "answer": 1,
      "explanation": "CTE yang mereferensikan CTE sebelumnya membentuk chaining/pipeline dengan graf dependensi asiklik (DAG); mesin menyusun urutan evaluasinya lewat topological sort. Dependensi sirkular hanya dimungkinkan dengan kata kunci RECURSIVE."
    }
  },
  {
    "id": 36,
    "slug": "M06-L06",
    "title": "Recursive CTE",
    "moduleId": 6,
    "module": "Modul 6: Subquery & Common Table Expressions (CTE)",
    "duration": "15 Menit",
    "level": "Menengah",
    "mdFile": "lessons/M06-L06.md",
    "code": "+-------------------------------------------------------------+\n|                     WITH RECURSIVE cte AS (                 |\n|                                                             |\n|   [ Anchor Member ]       -> Basis evaluasi (Base case)     |\n|          UNION ALL                                          |\n|   [ Recursive Member ]    -> Evaluasi berulang (Induction)  |\n|                                                             |\n| ) SELECT * FROM cte;                                        |\n+-------------------------------------------------------------+\n",
    "quiz": {
      "question": "Sebuah recursive CTE untuk menelusuri hierarki karyawan (kolom manager_id) tidak berhenti berputar. Berdasarkan struktur recursive CTE, apa penyebab dan komponen yang harus diperiksa?",
      "options": [
        "Anchor member dieksekusi berulang kali, sehingga basis rekursi harus dipindah ke recursive member",
        "Operator penggabungnya memakai UNION ALL, padahal recursive CTE wajib memakai INTERSECT",
        "Recursive member tidak menghasilkan empty set karena tidak ada kondisi penghenti yang benar pada join ke CTE itu sendiri (atau data membentuk siklus), padahal rekursi berhenti saat recursive member tidak lagi menghasilkan baris baru",
        "Klausa WITH RECURSIVE kurang kata kunci LIMIT sehingga engine tidak tahu batas iterasinya"
      ],
      "answer": 2,
      "explanation": "Recursive CTE terdiri dari anchor member (dieksekusi sekali), UNION ALL, dan recursive member yang bekerja pada hasil iterasi sebelumnya. Rekursi berhenti secara deterministik ketika recursive member menghasilkan empty set; jika kondisi join-nya tidak menyempit (atau ada siklus data), iterasi tidak pernah kosong."
    }
  },
  {
    "id": 37,
    "slug": "M07-L01",
    "title": "Konsep Window & Klausa OVER()",
    "moduleId": 7,
    "module": "Modul 7: Analitik Modern dengan Window Functions",
    "duration": "15 Menit",
    "level": "Menengah",
    "mdFile": "lessons/M07-L01.md",
    "code": "-- Menggunakan CTE (Common Table Expression) untuk simulasi data\nWITH SalesData AS (\n    SELECT 1 AS id, 'Laptop' AS category, '2023-10-01'::DATE AS sale_date, 1500 AS amount UNION ALL\n    SELECT 2, 'Laptop', '2023-10-02', 1200 UNION ALL\n    SELECT 3, 'Laptop', '2023-10-03', 1800 UNION ALL\n    SELECT 4, 'Phone',  '2023-10-01', 800  UNION ALL\n    SELECT 5, 'Phone',  '2023-10-02', 900  UNION ALL\n    SELECT 6, 'Phone',  '2023-10-03', 850\n)\nSELECT \n    id,\n    category,\n    sale_date,\n    amount,\n    \n    -- 1. Agregasi Standar dalam Window (Total per Kategori)\n    SUM(amount) OVER(PARTITION BY category) AS total_category_sales,\n    \n    -- 2. Running Total (Akumulasi berdasar waktu per kategori)\n    -- Default frame jika ada ORDER BY: RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW\n    SUM(amount) OVER(\n        PARTITION BY category \n        ORDER BY sale_date\n    ) AS running_total,\n    \n    -- 3. Moving Average (Rata-rata dari baris sebelumnya, baris saat ini, dan baris setelahnya)\n    -- Menggunakan eksplisit Window Frame (ROWS)\n    ROUND(AVG(amount) OVER(\n        PARTITION BY category \n        ORDER BY sale_date \n        ROWS BETWEEN 1 PRECEDING AND 1 FOLLOWING\n    ), 2) AS moving_avg_3_days\n\nFROM SalesData\nORDER BY category, sale_date;\n",
    "quiz": {
      "question": "Apa perbedaan mendasar antara window function dengan klausa OVER() dibandingkan agregasi GROUP BY biasa?",
      "options": [
        "Fungsi window menghitung agregasi pada sekumpulan baris terkait tanpa memadatkan baris individual, sedangkan GROUP BY menggabungkan baris menjadi satu baris per grup",
        "Fungsi window selalu mengeksekusi query lebih cepat daripada GROUP BY untuk semua kasus",
        "Fungsi window tidak dapat memakai fungsi agregasi seperti SUM atau AVG",
        "GROUP BY mempertahankan semua baris asli, sedangkan fungsi window yang menghilangkan baris"
      ],
      "answer": 0,
      "explanation": "Perbedaan mendasar window function adalah ia menghitung agregasi/analitik pada sekumpulan baris terkait (window) tanpa menghilangkan detail baris individual. GROUP BY sebaliknya memadatkan baris menjadi satu baris per grup."
    }
  },
  {
    "id": 38,
    "slug": "M07-L02",
    "title": "Pembagian Jendela (PARTITION BY)",
    "moduleId": 7,
    "module": "Modul 7: Analitik Modern dengan Window Functions",
    "duration": "15 Menit",
    "level": "Menengah",
    "mdFile": "lessons/M07-L02.md",
    "code": "           +-------------------------------------------------------+\n           |                    GROUP BY                           |\n           | Input: N rows  ---> Aggregation ---> Output: K rows   |\n           |                     (K <= N, identitas baris hilang)  |\n           +-------------------------------------------------------+\n\n           +-------------------------------------------------------+\n           |              WINDOW + PARTITION BY                    |\n           | Input: N rows  ---> Partitioning -> Output: N rows    |\n           |                     & Calc          (Setiap baris     |\n           |                                      tetap utuh)      |\n           +-------------------------------------------------------+\n",
    "quiz": {
      "question": "Dalam query SUM(gaji) OVER (PARTITION BY departemen_id), apa peran klausa PARTITION BY?",
      "options": [
        "PARTITION BY mengurutkan baris di dalam setiap partisi secara menaik",
        "PARTITION BY menggabungkan baris-baris segrup menjadi satu baris ringkasan",
        "PARTITION BY memfilter baris sebelum fungsi window dihitung, seperti WHERE",
        "PARTITION BY membagi result set menjadi partisi-partisi logis dan me-reset perhitungan fungsi window di setiap partisi, tanpa mengurangi jumlah baris"
      ],
      "answer": 3,
      "explanation": "PARTITION BY membagi result set menjadi partisi logis dan akumulator fungsi di-reset di setiap batas partisi, tanpa mengurangi jumlah baris. Pengurutan di dalam partisi ditentukan ORDER BY, bukan PARTITION BY."
    }
  },
  {
    "id": 39,
    "slug": "M07-L03",
    "title": "Pengurutan Jendela (ORDER BY & ROWS)",
    "moduleId": 7,
    "module": "Modul 7: Analitik Modern dengan Window Functions",
    "duration": "15 Menit",
    "level": "Menengah",
    "mdFile": "lessons/M07-L03.md",
    "code": "+-----------------------------------------------------------------------------------+\n| PARTITION (Kategori A)                                                            |\n|  [Row 1] -> UNBOUNDED PRECEDING                                                   |\n|  [Row 2] -> 1 PRECEDING                                                           |\n|  [Row 3] -> CURRENT ROW          <--- [FRAME: ROWS BETWEEN 2 PRECEDING AND CURRENT]\n|  [Row 4] -> 1 FOLLOWING                                                           |\n|  [Row 5] -> UNBOUNDED FOLLOWING                                                   |\n+-----------------------------------------------------------------------------------+\n",
    "quiz": {
      "question": "Anda menulis SUM(total) OVER (ORDER BY tanggal) tanpa mendefinisikan frame. Kolom tanggal ternyata memiliki nilai duplikat. Apa yang terjadi menurut perilaku default framing SQL?",
      "options": [
        "Hasilnya sama persis dengan ROWS, karena frame default adalah ROWS BETWEEN 1 PRECEDING AND CURRENT ROW",
        "Frame default-nya adalah RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW, sehingga baris-baris duplikat pada kolom ORDER BY (peer group) diperlakukan sebagai satu kesatuan dan nilai akumulatifnya melompat bersamaan",
        "Semua baris dianggap duplikat sehingga SUM hanya dihitung satu kali untuk seluruh partisi",
        "Query akan error karena frame wajib selalu ditulis eksplisit"
      ],
      "answer": 1,
      "explanation": "Default frame menurut standar ANSI adalah RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW; dengan RANGE, baris-baris bernilai ORDER BY sama (peer group) digabungkan sekaligus ke baris saat ini. Untuk running total murni per baris fisik, gunakan ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW."
    }
  },
  {
    "id": 40,
    "slug": "M07-L04",
    "title": "Fungsi Peringkat (ROW_NUMBER, RANK, DENSE_RANK)",
    "moduleId": 7,
    "module": "Modul 7: Analitik Modern dengan Window Functions",
    "duration": "15 Menit",
    "level": "Menengah",
    "mdFile": "lessons/M07-L04.md",
    "code": "-- 1. Setup Tabel dan Data Transaksi\nCREATE TABLE transactions (\n    transaction_id INT PRIMARY KEY,\n    category_id VARCHAR(10) NOT NULL,\n    customer_id INT NOT NULL,\n    amount NUMERIC(10, 2) NOT NULL,\n    created_at TIMESTAMP WITHOUT TIME ZONE NOT NULL\n);\n\nINSERT INTO transactions (transaction_id, category_id, customer_id, amount, created_at) VALUES\n(101, 'ELECTRONICS', 1, 1500.00, '2023-10-01 10:00:00'),\n(102, 'ELECTRONICS', 2, 1500.00, '2023-10-01 11:30:00'), -- Tie amount dengan ID 101\n(103, 'ELECTRONICS', 3, 1200.00, '2023-10-01 14:00:00'),\n(104, 'ELECTRONICS', 4,  900.00, '2023-10-02 09:15:00'),\n(105, 'FASHION',     5,  300.00, '2023-10-02 10:00:00'),\n(106, 'FASHION',     6,  300.00, '2023-10-02 11:00:00'), -- Tie amount dengan ID 105\n(107, 'FASHION',     7,  250.00, '2023-10-02 12:00:00'),\n(108, 'FASHION',     8,  100.00, '2023-10-02 13:00:00');\n\n-- 2. Komparasi Visual: ROW_NUMBER vs RANK vs DENSE_RANK\nSELECT \n    transaction_id,\n    category_id,\n    amount,\n    ROW_NUMBER() OVER w AS row_num,\n    RANK()       OVER w AS rank_num,\n    DENSE_RANK() OVER w AS dense_rank_num\nFROM transactions\nWINDOW w AS (PARTITION BY category_id ORDER BY amount DESC, created_at ASC);\n\n-- 3. Kasus Nyata: Mengambil Top-2 Transaksi Terbesar per Kategori (Menghindari Tie Trap)\n-- Menggunakan DENSE_RANK dalam Common Table Expression (CTE)\nWITH ranked_transactions AS (\n    SELECT \n        transaction_id,\n        category_id,\n        customer_id,\n        amount,\n        created_at,\n        DENSE_RANK() OVER (\n            PARTITION BY category_id \n            ORDER BY amount DESC\n        ) as price_tier\n    FROM transactions\n)\nSELECT \n    transaction_id,\n    category_id,\n    amount,\n    price_tier\nFROM ranked_transactions\nWHERE price_tier <= 2\nORDER BY category_id, price_tier ASC;\n\n-- 4. Kasus Nyata: Deduplikasi Data (Mengambil hanya 1 baris terawal per nilai unik)\nWITH duplicate_filter AS (\n    SELECT \n        transaction_id,\n        category_id,\n        amount,\n        created_at,\n        ROW_NUMBER() OVER (\n            PARTITION BY category_id, amount \n            ORDER BY created_at ASC, transaction_id ASC\n        ) as dedupe_id\n    FROM transactions\n)\nSELECT \n    transaction_id,\n    category_id,\n    amount,\n    created_at\nFROM duplicate_filter\nWHERE dedupe_id = 1;\n",
    "quiz": {
      "question": "Tiga produk memiliki nilai penjualan 100, 100, dan 80. Urutan peringkat yang dihasilkan ROW_NUMBER(), RANK(), dan DENSE_RANK() secara berturut-turut adalah...",
      "options": [
        "ROW_NUMBER = 1,1,3; RANK = 1,2,3; DENSE_RANK = 1,1,2",
        "ROW_NUMBER = 1,1,2; RANK = 1,1,3; DENSE_RANK = 1,2,3",
        "ROW_NUMBER = 1,2,3; RANK = 1,1,3; DENSE_RANK = 1,1,2",
        "Ketiganya menghasilkan 1,1,2 karena nilai yang seri selalu diperlakukan sama"
      ],
      "answer": 2,
      "explanation": "Menurut tabel perilaku tie: ROW_NUMBER memberi nomor unik berurutan (1,2,3), RANK memberi peringkat sama lalu melompati angka (1,1,3), dan DENSE_RANK memberi peringkat sama tanpa loncatan (1,1,2)."
    }
  },
  {
    "id": 41,
    "slug": "M07-L05",
    "title": "Analisis Tetangga (LEAD & LAG)",
    "moduleId": 7,
    "module": "Modul 7: Analitik Modern dengan Window Functions",
    "duration": "15 Menit",
    "level": "Menengah",
    "mdFile": "lessons/M07-L05.md",
    "code": "       Partisi Data (ORDER BY event_time)\n+-------+-------------------------+-------------------------+\n| Baris | Nilai Asli              | Evaluasi Window         |\n+-------+-------------------------+-------------------------+\n|   1   | [Tuple 1]               | LAG(val, 1) -> NULL     |\n|   2   | [Tuple 2]               | LAG(val, 1) -> Tuple 1  |\n|   3   | [Tuple 3] (Current Row) | LEAD(val, 1) -> Tuple 4 |\n|   4   | [Tuple 4]               | LEAD(val, 1) -> Tuple 5 |\n|   5   | [Tuple 5]               | LEAD(val, 1) -> NULL    |\n+-------+-------------------------+-------------------------+\n",
    "quiz": {
      "question": "Pada LAG(penjualan, 1) OVER (ORDER BY bulan), apa nilai yang dihasilkan untuk baris pertama dalam partisi?",
      "options": [
        "Nilai pada baris pertama selalu digandakan dari baris kedua",
        "Query error karena LAG tidak boleh dipakai tanpa PARTITION BY",
        "LAG mengembalikan 0 secara default untuk baris pertama",
        "Hasilnya NULL (atau nilai default ketiga yang ditentukan), karena tidak ada baris sebelumnya di dalam partisi yang terurut"
      ],
      "answer": 3,
      "explanation": "LAG(expression, offset, default) mengambil nilai dari baris sebelum baris saat ini di dalam partisi terurut; baris pertama tidak memiliki pendahulu sehingga hasilnya NULL atau nilai default yang diberikan. LEAD adalah kebalikannya (baris sesudahnya)."
    }
  },
  {
    "id": 42,
    "slug": "M07-L06",
    "title": "Analitik Tingkat Lanjut (NTILE & Percentile)",
    "moduleId": 7,
    "module": "Modul 7: Analitik Modern dengan Window Functions",
    "duration": "15 Menit",
    "level": "Menengah",
    "mdFile": "lessons/M07-L06.md",
    "code": "-- Menggunakan NTILE untuk membagi data ke dalam 4 kuartil\nSELECT \n    employee_id,\n    department,\n    salary,\n    NTILE(4) OVER (\n        PARTITION BY department \n        ORDER BY salary DESC\n    ) AS salary_quartile\nFROM \n    employees;\n",
    "quiz": {
      "question": "Apa yang sebenarnya dikembalikan oleh fungsi NTILE(n), dan apa bedanya dengan PERCENTILE_CONT?",
      "options": [
        "NTILE(n) membagi baris terurut ke dalam n kelompok (bucket) yang ukurannya sebisa mungkin sama dan mengembalikan nomor bucket tiap baris",
        "NTILE(n) mengembalikan nilai data aktual pada persentil ke-n dengan interpolasi linear",
        "NTILE(n) menghitung rata-rata tertimbang dari n baris teratas",
        "NTILE(n) adalah nama lain untuk PERCENTILE_CONT dengan sintaks lebih singkat"
      ],
      "answer": 0,
      "explanation": "NTILE hanya mengembalikan nomor bucket hasil pembagian baris terurut ke n kelompok yang ukurannya sebisa mungkin sama. Nilai persentil aktual dikembalikan oleh PERCENTILE_CONT (dengan interpolasi linear, cocok untuk median) atau PERCENTILE_DISC (nilai aktual dari baris terdekat)."
    }
  },
  {
    "id": 43,
    "slug": "M08-L01",
    "title": "Konsep ACID & Transaksi Terdistribusi",
    "moduleId": 8,
    "module": "Modul 8: Performa, Indexing & Internal Arsitektur",
    "duration": "15 Menit",
    "level": "Menengah",
    "mdFile": "lessons/M08-L01.md",
    "code": "+-------------------------------------------------------------------------+\n|                              TRANSAKSI ACID                             |\n+-------------------+------------------+------------------+---------------+\n|     Atomicity     |   Consistency    |    Isolation     |  Durability   |\n|   All-or-Nothing  | State Validity   | Concurrency Ctrl | Non-volatile  |\n|     (WAL / Undo)  | (Constraints/FK) |  (MVCC / Locks)  |  (WAL / Redo) |\n+-------------------+------------------+------------------+---------------+\n",
    "quiz": {
      "question": "Setelah COMMIT berhasil, server database tiba-tiba crash. Pilar ACID mana yang menjamin perubahan transaksi tersebut tidak hilang, dan lewat mekanisme apa?",
      "options": [
        "Atomicity, melalui mekanisme undo log dan rollback",
        "Isolation, melalui MVCC dan locking antartransaksi",
        "Durability, melalui penulisan redo log/WAL ke disk secara sinkron (fsync) saat commit",
        "Consistency, melalui foreign key dan check constraint pada skema"
      ],
      "answer": 2,
      "explanation": "Durability dijamin dengan menulis redo log/WAL ke penyimpanan non-volatile secara sinkron (fsync) saat commit, sehingga transaksi yang sudah commit tetap bertahan meski server crash. Atomicity-lah yang ditangani undo log/rollback; MVCC menangani Isolation."
    }
  },
  {
    "id": 44,
    "slug": "M08-L02",
    "title": "Isolasi, Locks & Konsep MVCC",
    "moduleId": 8,
    "module": "Modul 8: Performa, Indexing & Internal Arsitektur",
    "duration": "15 Menit",
    "level": "Menengah",
    "mdFile": "lessons/M08-L02.md",
    "code": "-- Setup Skema & Data Awal\nCREATE TABLE wallets (\n    wallet_id INT PRIMARY KEY,\n    user_id INT NOT NULL,\n    balance NUMERIC(15, 2) NOT NULL CHECK (balance >= 0)\n);\n\nINSERT INTO wallets (wallet_id, user_id, balance) \nVALUES (1, 101, 500000.00);\n",
    "quiz": {
      "question": "Level isolasi mana yang mencegah dirty read, tetapi masih memungkinkan non-repeatable read dan phantom read (dan merupakan default di PostgreSQL)?",
      "options": [
        "Read Uncommitted, karena hanya level ini yang mengizinkan dirty read",
        "Read Committed, karena level ini mencegah dirty read tetapi masih memungkinkan non-repeatable read",
        "Repeatable Read, karena level ini mencegah dirty read dan phantom read",
        "Serializable, karena hanya level ini yang mencegah dirty read"
      ],
      "answer": 1,
      "explanation": "Sesuai tabel level isolasi, Read Committed (default PostgreSQL/Oracle) mencegah dirty read tetapi non-repeatable read dan phantom read masih mungkin terjadi. Repeatable Read menutup non-repeatable read, dan Serializable menutup ketiganya."
    }
  },
  {
    "id": 45,
    "slug": "M08-L03",
    "title": "Anatomi B-Tree Index",
    "moduleId": 8,
    "module": "Modul 8: Performa, Indexing & Internal Arsitektur",
    "duration": "15 Menit",
    "level": "Menengah",
    "mdFile": "lessons/M08-L03.md",
    "code": "                      [ Root Node (Page 0) ]\n                            /         \\\n          [ Branch Node (Page 1) ]   [ Branch Node (Page 2) ]\n                 /            \\             /            \\\n        [ Leaf Page A ] <---> [ Leaf Page B ] <---> [ Leaf Page C ]\n          (TIDs/Data)           (TIDs/Data)           (TIDs/Data)\n",
    "quiz": {
      "question": "Di mana data record (atau pointer ke baris tabel) disimpan dalam struktur B+Tree yang dipakai indeks B-TREE pada PostgreSQL/InnoDB?",
      "options": [
        "Leaf node hanya menyimpan pointer, sedangkan seluruh data record disimpan di root node",
        "Internal node menyimpan data record lengkap agar pencarian tidak perlu turun ke leaf",
        "Semua node (root, branch, leaf) menyimpan salinan data record yang sama",
        "Internal node hanya menyimpan search key dan pointer anak, sedangkan data record/pointer baris hanya disimpan di leaf node yang saling terhubung sebagai linked list"
      ],
      "answer": 3,
      "explanation": "Pada B+Tree, internal node (root dan branch) hanya menyimpan search key dan pointer anak sebagai router, sedangkan data/record pointer hanya ada di leaf node. Antar-leaf terhubung doubly linked list sehingga range scan bisa berjalan sekuensial tanpa naik lagi ke root."
    }
  },
  {
    "id": 46,
    "slug": "M08-L04",
    "title": "Visualisasi Eksekusi (EXPLAIN QUERY PLAN)",
    "moduleId": 8,
    "module": "Modul 8: Performa, Indexing & Internal Arsitektur",
    "duration": "15 Menit",
    "level": "Menengah",
    "mdFile": "lessons/M08-L04.md",
    "code": "   SQL Query\n       │\n       ▼\n [ Parser/Lexer ] ──► AST\n       │\n       ▼\n [ Query Optimizer (CBO) ] ◄── Metadata & Statistics (Histograms, Page count)\n       │\n       ▼\n [ Execution Plan (Tree Nodes) ]\n       │\n       ▼\n [ Execution Engine ] ──► Disk / Buffer Pool ──► Result Set\n",
    "quiz": {
      "question": "Output EXPLAIN untuk query di tabel berisi jutaan baris menunjukkan node 'Seq Scan'. Apa kesimpulan yang tepat dari temuan ini?",
      "options": [
        "Optimizer memilih sequential scan (full table scan) alih-alih index scan, yang mengindikasikan indeks tidak terpakai dan perlu ditelusuri penyebabnya",
        "Query pasti salah sintaks karena optimizer tidak menemukan tabelnya",
        "Indeks sedang dipakai secara optimal karena seq scan selalu lebih cepat",
        "EXPLAIN menunjukkan query tidak dapat dijalankan sama sekali"
      ],
      "answer": 0,
      "explanation": "EXPLAIN menampilkan physical plan pilihan Cost-Based Optimizer; munculnya Seq Scan pada tabel besar menandakan optimizer tidak memakai indeks, sehingga perlu diperiksa statistik, indeks yang tersedia, dan selektivitas predikatnya."
    }
  },
  {
    "id": 47,
    "slug": "M08-L05",
    "title": "Composite Index & Covering Index",
    "moduleId": 8,
    "module": "Modul 8: Performa, Indexing & Internal Arsitektur",
    "duration": "15 Menit",
    "level": "Menengah",
    "mdFile": "lessons/M08-L05.md",
    "code": "-- Membuat tabel contoh\nCREATE TABLE orders (\n    order_id BIGSERIAL PRIMARY KEY,\n    customer_id BIGINT NOT NULL,\n    status VARCHAR(20) NOT NULL,\n    order_date TIMESTAMP NOT NULL,\n    total_amount DECIMAL(10,2) NOT NULL\n);\n\n-- 1. Membuat Composite Index standar\n-- Diurutkan berdasarkan customer_id, lalu status\nCREATE INDEX idx_orders_cust_status ON orders (customer_id, status);\n\n-- 2. Membuat Covering Index menggunakan klausa INCLUDE (PostgreSQL / SQL Server)\n-- customer_id dan status ada di struktur B-Tree (untuk pencarian)\n-- order_date dan total_amount hanya disimpan di Leaf Node (untuk menutupi query)\nCREATE INDEX idx_orders_covering ON orders (customer_id, status) \nINCLUDE (order_date, total_amount);\n",
    "quiz": {
      "question": "Sebuah composite index dibuat pada kolom (nama_belakang, nama_depan). Apakah query yang hanya memfilter nama_depan dapat memanfaatkan indeks ini secara efisien?",
      "options": [
        "Tetap bisa, karena B-Tree dapat memulai pencarian dari kolom mana pun di dalam indeks",
        "Bisa, selama kolom nama_depan juga muncul di klausa SELECT",
        "Tidak bisa memanfaatkan indeks secara efisien, karena indeks komposit mengikuti Leftmost Prefix Rule: kolom pertama (nama_belakang) wajib ada dalam predikat",
        "Tidak bisa, karena indeks komposit hanya berlaku untuk operasi JOIN"
      ],
      "answer": 2,
      "explanation": "Indeks komposit mengikuti Leftmost Prefix Rule: urutannya (nama_belakang, nama_depan) ibarat buku telepon, sehingga pencarian hanya dengan nama_depan tidak bisa memakai indeks secara efisien. Pencarian nama_belakang saja atau nama_belakang + nama_depan tetap bisa."
    }
  },
  {
    "id": 48,
    "slug": "M08-L06",
    "title": "Optimasi Query & Anti-Pattern SARGable",
    "moduleId": 8,
    "module": "Modul 8: Performa, Indexing & Internal Arsitektur",
    "duration": "15 Menit",
    "level": "Menengah",
    "mdFile": "lessons/M08-L06.md",
    "code": "Struktur B+Tree Index (Tergantung pada Nilai Mentah Kolom):\n                 [ Root: 50 ]\n                /            \\\n       [ Branch: 25 ]      [ Branch: 75 ]\n        /          \\        /          \\\n   [Leaf: 10..24]  ...   ...      [Leaf: 75..99]\n        ▲\n        │\n   Index Seek: Langsung melompat ke Leaf Node target melalui komparasi kunci.\n   Anti-Pattern: Evaluasi f(kolom) memaksa engine membaca seluruh Leaf Node (Scan).\n",
    "quiz": {
      "question": "Query memakai predikat WHERE YEAR(tanggal_order) = 2024 pada kolom tanggal_order yang terindeks. Apakah predikat ini SARGable, dan bagaimana bentuk yang benar?",
      "options": [
        "Predikatnya sudah SARGable karena YEAR() adalah fungsi bawaan yang terindeks otomatis",
        "Predikatnya tidak SARGable: membungkus kolom terindeks dengan fungsi memaksa engine mengevaluasi fungsi pada setiap baris (scan), bukan index seek; bentuk SARGable-nya adalah rentang kolom >= '2024-01-01' AND kolom < '2025-01-01'",
        "Predikatnya tidak SARGable karena klausa WHERE tidak boleh berisi fungsi sama sekali",
        "Predikatnya SARGable hanya jika tabel memiliki clustered index"
      ],
      "answer": 1,
      "explanation": "Predikat SARGable berbentuk kolom operator konstanta agar optimizer dapat memetakan konstanta ke pencarian biner pada B+Tree. Membungkus kolom dengan fungsi seperti YEAR() memaksa engine mengevaluasi fungsi di setiap baris (scan), karena sifat fungsi tersebut tidak dapat diasumsikan monotonik/deterministik untuk inversi. Bentuk SARGable-nya adalah rentang tanggal, mis. kolom >= '2024-01-01' AND kolom < '2025-01-01'."
    }
  },
  {
    "id": 49,
    "slug": "M09-L01",
    "title": "Mengelola View SQL",
    "moduleId": 9,
    "module": "Modul 9: Administrasi, Keamanan & Observabilitas",
    "duration": "15 Menit",
    "level": "Menengah",
    "mdFile": "lessons/M09-L01.md",
    "code": "+-------------------------------------------------------------+\n|                      Client Application                     |\n+-------------------------------------------------------------+\n                              |\n                     SELECT * FROM v_orders\n                              |\n                              v\n+-------------------------------------------------------------+\n|                     Query Parser & Rewriter                 |\n|  1. Identifikasi token 'v_orders' sebagai Relasi Virtual    |\n|  2. Ambil definisi AST dari System Catalog                  |\n|  3. View Inlining / Query Tree Expansion                    |\n+-------------------------------------------------------------+\n                              |\n         AST Tergabung: SELECT ... FROM orders JOIN ...\n                              |\n                              v\n+-------------------------------------------------------------+\n|                   Cost-Based Optimizer (CBO)                |\n|  - Predicate Pushdown (Filter sedini mungkin)               |\n|  - Projection Pruning                                       |\n|  - Join Elimination / Flattening                            |\n+-------------------------------------------------------------+\n                              |\n                              v\n+-------------------------------------------------------------+\n|                      Execution Engine                       |\n|           Membaca data fisik dari Base Tables               |\n+-------------------------------------------------------------+\n",
    "quiz": {
      "question": "Apa yang sebenarnya disimpan oleh sebuah SQL View biasa (bukan materialized view) di dalam database?",
      "options": [
        "View menyimpan salinan data fisik yang disegarkan setiap ada perubahan pada tabel dasar",
        "View menyimpan data fisik hanya untuk kolom yang dipilih dalam definisinya",
        "View adalah cache hasil query yang otomatis kedaluwarsa setelah interval tertentu",
        "View tidak menyimpan data fisik sama sekali; yang disimpan hanya definisi query-nya di system catalog dan dieksekusi terhadap tabel dasar setiap kali view diakses"
      ],
      "answer": 3,
      "explanation": "Berbeda dengan materialized view, view biasa tidak menyimpan baris data fisik; yang disimpan hanyalah definisi query terkompilasi di system catalog (mis. pg_views/information_schema.views), lalu definisinya digabungkan (inlining) ke query pemanggil saat eksekusi."
    }
  },
  {
    "id": 50,
    "slug": "M09-L02",
    "title": "Otomatisasi dengan TRIGGER",
    "moduleId": 9,
    "module": "Modul 9: Administrasi, Keamanan & Observabilitas",
    "duration": "15 Menit",
    "level": "Menengah",
    "mdFile": "lessons/M09-L02.md",
    "code": "[Client Application] \n       │ \n       ▼ (1. Mengirim SQL Mutation: INSERT/UPDATE/DELETE)\n[Query Parser & Optimizer]\n       │\n       ▼ (2. Rencana Eksekusi / Plan Tree)\n[Execution Engine]\n       ├──> (3. BEFORE Trigger) ──> Validasi / Transformasi Tuple di Memori\n       │         │\n       │         ▼\n       ├──> (4. Mutasi Disk/Buffer Pool) ──> Penulisan Tuple & Index\n       │         │\n       │         ▼\n       └──> (5. AFTER Trigger)  ──> Audit Log / Perhitungan Agregat / Cascading\n                 │\n                 ▼\n       [Commit / WAL Flush] ──> Sukses, atau Rollback jika ada Exception\n",
    "quiz": {
      "question": "Sebuah AFTER trigger menulis baris audit log setiap kali ada INSERT ke tabel orders. Jika transaksi INSERT tersebut kemudian di-ROLLBACK, apa yang terjadi pada baris audit log itu?",
      "options": [
        "Trigger dieksekusi dalam transaksi yang sama dengan statement pemicunya, sehingga seluruh perubahan trigger ikut ter-rollback secara atomik",
        "Trigger berjalan dalam transaksi terpisah yang selalu commit lebih dulu",
        "Perubahan trigger tetap tersimpan karena trigger bersifat fire-and-forget",
        "Hanya trigger AFTER yang ikut ter-rollback, sedangkan BEFORE tidak"
      ],
      "answer": 0,
      "explanation": "Trigger berjalan dalam transaction boundary yang sama dengan statement pemicunya. Karena itu jika transaksi di-rollback atau trigger menimbulkan exception yang membatalkan transaksi, seluruh mutasi trigger ikut dibatalkan secara atomik."
    }
  },
  {
    "id": 51,
    "slug": "M09-L03",
    "title": "Keamanan: SQL Injection & Parameterisasi",
    "moduleId": 9,
    "module": "Modul 9: Administrasi, Keamanan & Observabilitas",
    "duration": "15 Menit",
    "level": "Menengah",
    "mdFile": "lessons/M09-L03.md",
    "code": "Pendekatan Vulnerable (String Concatenation):\n[ Client Input ] ──(Teks Mentah)──> [ SQL Parser & Compiler ] ──> [ Modifikasi AST ]\n                                                                        │\n                                                               ⚠️ Eksekusi Kode Tak Diinginkan\n\nPendekatan Parameterisasi (Prepared Statements):\n[ Query Blueprint ] ───────────────> [ SQL Parser & Compiler ] ──> [ Fixed AST / Plan ]\n                                                                        │\n[ Client Input ]    ──(Wire Protocol)──────────────────────────────> [ Data Binding ]\n                                                                        │\n                                                               ✅ Aman: Evaluasi Murni Data\n",
    "quiz": {
      "question": "Mengapa parameterisasi (prepared statement) mampu mencegah SQL injection, padahal input pengguna tetap dimasukkan ke dalam query?",
      "options": [
        "Parameterisasi mengenkripsi input pengguna sebelum dikirim ke database",
        "Parameterisasi memblokir semua karakter kutip tunggal dari input pengguna",
        "Parameterisasi memisahkan kompilasi query dari data: struktur query menjadi AST tetap saat fase prepare, dan nilai parameter diikat sebagai data murni sehingga tidak pernah mengubah struktur query",
        "Parameterisasi menjalankan query dua kali untuk memverifikasi hasilnya konsisten"
      ],
      "answer": 2,
      "explanation": "Dengan prepared statement, struktur query diparsing dan dikompilasi sekali pada fase prepare; nilai parameter dikirim terpisah lewat protokol biner dan diikat sebagai data murni tanpa melewati parser lagi. Sekalipun berisi ' OR '1'='1, nilai itu tetap diperlakukan sebagai string biasa, bukan instruksi."
    }
  },
  {
    "id": 52,
    "slug": "M09-L04",
    "title": "Enkripsi, Data Masking & RBAC",
    "moduleId": 9,
    "module": "Modul 9: Administrasi, Keamanan & Observabilitas",
    "duration": "15 Menit",
    "level": "Menengah",
    "mdFile": "lessons/M09-L04.md",
    "code": "-- ==========================================\n-- 1. RBAC (Role-Based Access Control) - PostgreSQL\n-- ==========================================\n\n-- Membuat Role (Grup)\nCREATE ROLE data_analyst;\nCREATE ROLE app_service;\n\n-- Memberikan hak akses spesifik ke Role\nGRANT CONNECT ON DATABASE e_commerce TO data_analyst;\nGRANT USAGE ON SCHEMA public TO data_analyst;\nGRANT SELECT ON TABLE users, orders TO data_analyst; -- Analyst hanya bisa baca\n\nGRANT SELECT, INSERT, UPDATE ON TABLE users, orders TO app_service; -- App bisa modifikasi\n\n-- Membuat User (Login) dan memasukkannya ke dalam Role\nCREATE USER alice WITH PASSWORD 'StrongP@ssw0rd!';\nGRANT data_analyst TO alice;\n\nCREATE USER backend_api WITH PASSWORD 'ApiS3cr3t!';\nGRANT app_service TO backend_api;\n\n-- ==========================================\n-- 2. Enkripsi Kolom & Hashing - PostgreSQL (menggunakan ekstensi pgcrypto)\n-- ==========================================\nCREATE EXTENSION IF NOT EXISTS pgcrypto;\n\nCREATE TABLE secure_users (\n    id SERIAL PRIMARY KEY,\n    username VARCHAR(50) NOT NULL,\n    password_hash TEXT NOT NULL,\n    credit_card_enc BYTEA NOT NULL -- Disimpan dalam format biner (Ciphertext)\n);\n\n-- Insert data: Hashing password (Bcrypt) & Enkripsi Symmetric (AES) untuk CC\nINSERT INTO secure_users (username, password_hash, credit_card_enc)\nVALUES (\n    'bob_user',\n    crypt('MySecretPassword', gen_salt('bf', 10)), -- Hashing dengan Blowfish (Bcrypt) cost 10\n    pgp_sym_encrypt('4111222233334444', 'MasterKey123') -- Enkripsi AES\n);\n\n-- Verifikasi Login & Dekripsi Data\nSELECT \n    username,\n    pgp_sym_decrypt(credit_card_enc, 'MasterKey123') AS decrypted_cc\nFROM secure_users\nWHERE username = 'bob_user' \n  AND password_hash = crypt('MySecretPassword', password_hash); -- Validasi hash\n\n-- ==========================================\n-- 3. Dynamic Data Masking (DDM) - SQL Server (T-SQL)\n-- ==========================================\nCREATE TABLE customers (\n    id INT IDENTITY PRIMARY KEY,\n    first_name VARCHAR(50),\n    email VARCHAR(100) MASKED WITH (FUNCTION = 'email()'), -- Masking format email\n    credit_card VARCHAR(19) MASKED WITH (FUNCTION = 'partial(0, \"XXXX-XXXX-XXXX-\", 4)') -- Tampil: XXXX-XXXX-XXXX-4444\n);\n\nINSERT INTO customers (first_name, email, credit_card)\nVALUES ('Charlie', 'charlie@example.com', '4111-2222-3333-4444');\n\n-- User tanpa hak 'UNMASK' akan melihat:\n-- first_name | email             | credit_card\n-- Charlie    | cXXX@XXXX.com     | XXXX-XXXX-XXXX-4444\n\n-- Memberikan hak akses agar user tertentu bisa melihat data asli\nGRANT UNMASK TO data_analyst;\n",
    "quiz": {
      "question": "Apa perbedaan utama Dynamic Data Masking dibandingkan enkripsi dalam melindungi data sensitif seperti nomor kartu kredit?",
      "options": [
        "Masking mengenkripsi data di disk sehingga tidak dapat dibaca tanpa kunci",
        "Masking menyembunyikan data sensitif hanya pada hasil query bagi pengguna yang tidak berhak, tanpa mengubah data asli yang tersimpan",
        "Masking menghapus data sensitif secara permanen dari tabel",
        "Masking dan enkripsi identik: keduanya mengubah representasi fisik data"
      ],
      "answer": 1,
      "explanation": "Dynamic Data Masking hanya menyamarkan data pada lapisan presentasi/hasil query untuk pengguna tanpa hak penuh; data asli di storage tidak berubah. Enkripsi (mis. TDE) justru mengubah data at rest secara fisik."
    }
  },
  {
    "id": 53,
    "slug": "M09-L05",
    "title": "Observabilitas & Metrik (Slow Query Log)",
    "moduleId": 9,
    "module": "Modul 9: Administrasi, Keamanan & Observabilitas",
    "duration": "15 Menit",
    "level": "Menengah",
    "mdFile": "lessons/M09-L05.md",
    "code": "[Client] \n   │ SQL Query\n   ▼\n[Parser & Planner/Optimizer]\n   │ Execution Plan\n   ▼\n[Execution Engine] ◄── Timer Start (T_start = clock_gettime(CLOCK_MONOTONIC))\n   │ (Iterasi Baris, Lock Acquisition, Disk/Buffer Read)\n   ▼\n[Execution Complete] ◄── Timer End (T_end)\n   │ Elapsed = T_end - T_start\n   ▼\n[Evaluasi Threshold] ── (Elapsed > Threshold?) ──► YES ──► [Write to Slow Query Sink (File/Table)]\n                                                    │\n                                                    NO ──► [Discard Profiling Record]\n",
    "quiz": {
      "question": "Dalam observabilitas database, mengapa metrik slow query log memisahkan durasi eksekusi query dari waktu perolehan kunci (lock time)?",
      "options": [
        "Slow query log mencatat semua query tanpa kecuali agar tidak ada yang terlewat",
        "Metrik lock time digabung ke durasi total karena keduanya tidak perlu dibedakan",
        "Query yang muncul di slow query log pasti membutuhkan indeks baru",
        "Memisahkan durasi total dari lock time agar dapat dibedakan apakah query lambat karena komputasi/I/O atau karena tertahan lock dari transaksi lain"
      ],
      "answer": 3,
      "explanation": "Engine modern memisahkan durasi total query dari lock time, sehingga analis bisa membedakan query yang lambat karena komputasi/I/O dengan query yang sebenarnya ringan tetapi tertahan lock transaksi lain. Mengoptimasi query yang terblokir lock adalah kesalahan diagnosis klasik."
    }
  },
  {
    "id": 54,
    "slug": "M09-L06",
    "title": "Maintenance: Backup, VACUUM & ANALYZE",
    "moduleId": 9,
    "module": "Modul 9: Administrasi, Keamanan & Observabilitas",
    "duration": "15 Menit",
    "level": "Menengah",
    "mdFile": "lessons/M09-L06.md",
    "code": "+---------------------------------------------------------------+\n| Heap Page (8KB Default)                                       |\n| +-----------------------------------------------------------+ |\n| | PageHeader | Line Pointers (ItemId)                      | |\n| +-----------------------------------------------------------+ |\n| | [Free Space]                                              | |\n| +-----------------------------------------------------------+ |\n| | Tuple 2 (Live, xmin: 105, xmax: 0)                        | |\n| +-----------------------------------------------------------+ |\n| | Tuple 1 (Dead, xmin: 100, xmax: 105) <- Target VACUUM     | |\n| +-----------------------------------------------------------+ |\n+---------------------------------------------------------------+\n",
    "quiz": {
      "question": "Di PostgreSQL, apa perbedaan perilaku VACUUM standar (lazy) dibandingkan VACUUM FULL terkait ruang disk dan penguncian tabel?",
      "options": [
        "VACUUM standar menandai ruang dead tuple agar dapat dipakai ulang tanpa mengembalikan ruang ke OS dan tanpa memblokir operasi baca/tulis, sedangkan VACUUM FULL menulis ulang tabel dan mengembalikan ruang ke OS tetapi membutuhkan exclusive lock",
        "VACUUM standar menghapus file tabel lama dan membuat tabel baru yang kosong",
        "VACUUM FULL tidak memerlukan lock apa pun sehingga aman dijalankan kapan saja",
        "VACUUM dan ANALYZE adalah perintah yang sama dengan nama berbeda"
      ],
      "answer": 0,
      "explanation": "Lazy VACUUM menandai ruang dead tuple dalam page agar dapat dipakai ulang transaksi baru, tanpa mengembalikannya ke OS dan tanpa memblokir baca/tulis. VACUUM FULL menulis ulang seluruh tabel dan mengembalikan ruang ke OS, tetapi membutuhkan ACCESS EXCLUSIVE lock."
    }
  },
  {
    "id": 55,
    "slug": "M10-L01",
    "title": "Lanskap Arsitektur: OLTP vs OLAP vs HTAP",
    "moduleId": 10,
    "module": "Modul 10: Ekosistem Modern: Cloud, AI, & SQLite WASM",
    "duration": "15 Menit",
    "level": "Menengah",
    "mdFile": "lessons/M10-L01.md",
    "code": "       [ Client Applications ]                     [ BI / Data Analysts ]\n                  │                                           ▲\n       (Writes / Point Reads)                        (Complex Queries)\n                  │                                           │\n                  ▼                                           │\n        ┌──────────────────┐     ETL / CDC         ┌──────────────────┐\n        │   OLTP Engine    │ ════════════════════> │   OLAP Engine    │\n        │ (Row-Store: B-Tree)                      │(Columnar: Parquet)\n        └──────────────────┘                       └──────────────────┘\n                  ▲                                           ▲\n                  │                                           │\n                  └───────────────┬───────────────────────────┘\n                                  │\n                          [ HTAP Systems ]\n                  (Dual Engine: In-Memory / Vectorized)\n                  (e.g., TiDB, AlloyDB, ClickHouse chDB)\n",
    "quiz": {
      "question": "Mengapa sistem OLAP seperti data warehouse memakai penyimpanan columnar, sedangkan OLTP memakai row-store?",
      "options": [
        "Data warehouse menyimpan data per baris agar setiap transaksi terbaca utuh dalam satu page",
        "Data warehouse memakai penyimpanan columnar sehingga hanya kolom yang diperlukan yang dibaca, dengan kompresi tinggi dan eksekusi ter-vektorisasi untuk scan agregasi besar",
        "Data warehouse menonaktifkan indeks sepenuhnya sehingga semua query menjadi full scan yang cepat",
        "Data warehouse menduplikasi setiap baris ke semua node agar JOIN tidak diperlukan"
      ],
      "answer": 1,
      "explanation": "OLAP memakai penyimpanan columnar: hanya kolom yang dibutuhkan yang dibaca, blok berisi nilai sejenis sehingga kompresi ekstrem dan eksekusi vektorisasi/SIMD sangat efisien untuk scan agregasi besar. OLTP sebaliknya memakai row-store yang optimal untuk point read/write per baris."
    }
  },
  {
    "id": 56,
    "slug": "M10-L02",
    "title": "Cloud SQL, Data Warehouse & Lakehouse",
    "moduleId": 10,
    "module": "Modul 10: Ekosistem Modern: Cloud, AI, & SQLite WASM",
    "duration": "15 Menit",
    "level": "Menengah",
    "mdFile": "lessons/M10-L02.md",
    "code": "-- Membuat tabel transaksi dengan partisi deklaratif untuk optimasi OLTP\nCREATE TABLE orders (\n    order_id UUID PRIMARY KEY,\n    user_id BIGINT NOT NULL,\n    total_amount DECIMAL(10, 2) NOT NULL,\n    status VARCHAR(20) DEFAULT 'PENDING',\n    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP\n) PARTITION BY RANGE (created_at);\n\n-- Membuat partisi bulanan\nCREATE TABLE orders_2023_10 PARTITION OF orders\n    FOR VALUES FROM ('2023-10-01') TO ('2023-11-01');\n\n-- Index pada user_id menggunakan B-Tree untuk pencarian point-lookup yang cepat\nCREATE INDEX idx_orders_user_id ON orders(user_id);\n",
    "quiz": {
      "question": "Apa yang membedakan arsitektur Data Lakehouse dari Data Lake biasa?",
      "options": [
        "Lakehouse menyimpan semua data di memori RAM agar query analitik selalu cepat",
        "Lakehouse adalah nama lain untuk data warehouse dengan skema bintang",
        "Lakehouse menghapus kebutuhan akan format file terbuka dan mengunci data dalam format proprietary",
        "Lakehouse meletakkan metadata layer transaksional (Iceberg/Delta Lake) di atas file terbuka (Parquet/ORC) pada object storage, memadukan biaya rendah data lake dengan transaksi ACID ala warehouse"
      ],
      "answer": 3,
      "explanation": "Lakehouse menyimpan data dalam format file terbuka (Parquet/ORC) di object storage murah, lalu menambahkan metadata layer seperti Iceberg/Delta Lake yang melacak versi file, skema, dan transaksi ACID. Query engine seperti Trino/Spark membaca metadata itu seolah membaca tabel relasional."
    }
  },
  {
    "id": 57,
    "slug": "M10-L03",
    "title": "SQL Semi-Terstruktur (JSON in SQL)",
    "moduleId": 10,
    "module": "Modul 10: Ekosistem Modern: Cloud, AI, & SQLite WASM",
    "duration": "15 Menit",
    "level": "Menengah",
    "mdFile": "lessons/M10-L03.md",
    "code": "       JSON String Input: '{\"b\": 1, \"a\": 2}'\n                 │\n      ┌──────────┴──────────┐\n      ▼                     ▼\n [Type: JSON]          [Type: JSONB]\nTextual Exact Copy     Parser & Binary Serialization\n  - Simpan verbatim      - Sort keys: \"a\", \"b\"\n  - Tanpa Indexing       - Hapus whitespace\n                         - Kompilasi ke binary header & offsets\n                         - Support GIN / B-Tree Index\n",
    "quiz": {
      "question": "Di PostgreSQL, apa perbedaan mendasar tipe data JSON dan JSONB?",
      "options": [
        "JSONB menyimpan JSON dalam format biner terdekonstruksi yang mendukung indeks GIN dan query cepat, dengan biaya parsing saat penulisan; JSON menyimpan teks persis seperti input dan di-parsing ulang setiap dibaca",
        "JSONB mengompresi JSON dengan gzip sehingga ukurannya selalu lebih kecil dari JSON",
        "JSON mendukung indeks GIN sedangkan JSONB tidak mendukung indeks sama sekali",
        "JSONB mempertahankan whitespace dan kunci duplikat persis seperti input aslinya"
      ],
      "answer": 0,
      "explanation": "JSONB mendekonstruksi JSON menjadi format biner saat penulisan: whitespace dibuang, urutan kunci tidak dipertahankan, dan kunci duplikat ditolak. Overhead kecil saat write dibayar dengan query jauh lebih cepat dan dukungan indeks GIN; tipe JSON sebaliknya menyimpan teks verbatim dan mem-parsing setiap kali dibaca."
    }
  },
  {
    "id": 58,
    "slug": "M10-L04",
    "title": "Database Vektor & Konsep RAG (Retrieval-Augmented Generation)",
    "moduleId": 10,
    "module": "Modul 10: Ekosistem Modern: Cloud, AI, & SQLite WASM",
    "duration": "15 Menit",
    "level": "Menengah",
    "mdFile": "lessons/M10-L04.md",
    "code": "       [Dimensi Y]\n           ▲\n           │         (Panci) •  • (Wajan)  <- Cluster: Peralatan Dapur\n           │\n           │\n           │  (Kucing) •\n           │          \\\n           │           • (Anjing)  <- Cluster: Hewan Peliharaan\n───────────┼────────────────────────► [Dimensi X]\n           │\n",
    "quiz": {
      "question": "Bagaimana alur kerja Retrieval-Augmented Generation (RAG) memanfaatkan database vektor untuk menjawab pertanyaan pengguna?",
      "options": [
        "RAG melatih ulang model LLM setiap kali ada dokumen baru masuk ke database",
        "RAG mengganti seluruh jawaban LLM dengan hasil pencarian kata kunci biasa",
        "RAG mengambil (retrieve) potongan dokumen paling relevan secara semantik dari pencarian vektor, menyuntikkannya sebagai konteks ke prompt (augment), lalu LLM menghasilkan jawaban berdasarkan konteks itu (generate)",
        "RAG menyimpan seluruh isi database ke dalam parameter model saat proses fine-tuning"
      ],
      "answer": 2,
      "explanation": "RAG bekerja tiga langkah: Retrieve (query diubah menjadi embedding lalu dicari chunk paling mirip secara semantik), Augment (chunk disuntikkan ke prompt sebagai konteks), dan Generate (LLM menjawab berdasarkan konteks tersebut). Inilah yang mengurangi halusinasi akibat knowledge cutoff dan ketiadaan data privat."
    }
  },
  {
    "id": 59,
    "slug": "M10-L05",
    "title": "Integrasi Ekstensi AI (pgvector / sqlite-vec)",
    "moduleId": 10,
    "module": "Modul 10: Ekosistem Modern: Cloud, AI, & SQLite WASM",
    "duration": "15 Menit",
    "level": "Menengah",
    "mdFile": "lessons/M10-L05.md",
    "code": "+-------------------------------------------------------------+\n|                      RDBMS Process Boundary                |\n|                                                             |\n|  +-------------------------------------------------------+  |\n|  |                Query Execution Engine                 |  |\n|  |   (Cost-based Optimizer / Vector Scan / SIMD Kernels) |  |\n|  +---------------------------+---------------------------+  |\n|                              |                              |\n|         +--------------------+--------------------+         |\n|         |                                         |         |\n|  +------v-------+                         +-------v------+  |\n|  | B-Tree Index |                         | Vector Index |  |\n|  |  (Relational |                         |  (IVFFlat /  |  |\n|  |   Metadata)  |                         |    HNSW)     |  |\n|  +--------------+                         +--------------+  |\n|         |                                         |         |\n|  +------v-----------------------------------------v------+  |\n|  |            Shared Buffers / Page Storage Engine       |  |\n|  |          (WAL, Cache Pages, Heap Tuple Storage)       |  |\n|  +-------------------------------------------------------+  |\n+-------------------------------------------------------------+\n",
    "quiz": {
      "question": "Pada ekstensi pgvector, operator apa yang digunakan untuk cosine distance dan jarak Euclidean (L2)?",
      "options": [
        "<-> adalah cosine distance, sedangkan <=> adalah jarak Euclidean",
        "<=> adalah cosine distance, sedangkan <-> adalah jarak L2 (Euclidean)",
        "<=> adalah inner product, sedangkan <-> adalah cosine similarity",
        "Kedua operator itu identik, hanya berbeda penulisan"
      ],
      "answer": 1,
      "explanation": "Di pgvector, operator <-> adalah jarak L2/Euclidean, <#> adalah inner product (dikembalikan negatif), dan <=> adalah cosine distance yang mengukur perbedaan sudut tanpa mempedulikan panjang vektor."
    }
  },
  {
    "id": 60,
    "slug": "M10-L06",
    "title": "Masa Depan Frontend: SQLite WASM & Local-First Apps",
    "moduleId": 10,
    "module": "Modul 10: Ekosistem Modern: Cloud, AI, & SQLite WASM",
    "duration": "15 Menit",
    "level": "Menengah",
    "mdFile": "lessons/M10-L06.md",
    "code": "[ Traditional Web App ]\nBrowser UI ---> Network (100-300ms) ---> Server API ---> Cloud Database\n\n[ Local-First App ]\nBrowser UI ---> SQLite WASM + OPFS (<1ms)\n                     |\n            (Background Worker)\n                     | (Sync Engine / CRDT)\n                     v\n             Cloud Sync Gateway ---> Server Database\n",
    "quiz": {
      "question": "Bagaimana SQLite WASM mencapai persistensi data lokal pada arsitektur local-first di browser?",
      "options": [
        "Persistensi dicapai dengan menyimpan file database sebagai cookie browser",
        "SQLite WASM menyimpan data di localStorage dalam bentuk JSON terenkripsi",
        "Data hanya persisten selama tab terbuka karena WASM tidak dapat mengakses penyimpanan browser",
        "Melalui OPFS (Origin Private File System) dengan FileSystemSyncAccessHandle yang menyediakan I/O sinkron berkecepatan tinggi pada lapisan VFS SQLite"
      ],
      "answer": 3,
      "explanation": "Persistensi SQLite WASM bertumpu pada OPFS (Origin Private File System), khususnya FileSystemSyncAccessHandle yang memberi akses I/O sinkron berkecepatan tinggi pada penyimpanan privat browser. IndexedDB/localStorage justru disebut materi sebagai key-value store primitif yang kurang tangguh dibanding mesin SQL penuh."
    }
  }
];
const LESSONS = lessons;

window.MODULES = MODULES;
window.lessons = lessons;
window.LESSONS = lessons;

let db = null;
let SQL = null;
let currentLesson = 0;
let filterQuery = '';
let progress = {};

try {
    const saved = localStorage.getItem('sql_progress');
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
        localStorage.setItem('sql_progress', JSON.stringify(progress));
    } catch (e) {}
    updateProgress();
    updateCompleteButtons();
    renderNav();
}

function resetProgress() {
    if (!confirm('Reset semua progress?')) return;
    progress = {};
    try {
        localStorage.removeItem('sql_progress');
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
                    (mod.icon ? '<i class="' + mod.icon + ' text-emerald-400 text-sm w-4 text-center"></i>' : '') +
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
    try { localStorage.setItem('sql_last_lesson', String(index)); } catch (e) {}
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
                '<input type="radio" name="quiz_option" value="' + oIdx + '" class="mt-1 text-emerald-500 focus:ring-emerald-500">' +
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

async function initSQL() {
    try {
        if (typeof initSqlJs !== 'undefined') {
            SQL = await initSqlJs({
                locateFile: file => 'https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.8.0/' + file
            });
            resetDatabase();
        }
    } catch(e) {
        console.warn('SQLite WASM initialization note:', e.message);
    }
}

function resetDatabase() {
    if (!SQL) return;
    try {
        db = new SQL.Database();
        db.run('CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, email TEXT, role TEXT, salary REAL, created_at DATE);');
        db.run("INSERT INTO users VALUES (1, 'Budi Santoso', 'budi@example.com', 'Admin', 12500000, '2023-01-15');");
        db.run("INSERT INTO users VALUES (2, 'Siti Rahma', 'siti@example.com', 'Developer', 9800000, '2023-03-20');");
        db.run("INSERT INTO users VALUES (3, 'Ahmad Fauzi', 'ahmad@example.com', 'Designer', 8500000, '2023-05-10');");
        db.run("INSERT INTO users VALUES (4, 'Dewi Lestari', 'dewi@example.com', 'Developer', 10500000, '2023-06-01');");
        db.run("INSERT INTO users VALUES (5, 'Eko Prasetyo', 'eko@example.com', 'Manager', 18000000, '2022-11-01');");
    } catch(e) {}
}

function runSQL() {
    const editor = document.getElementById('code-editor');
    const out = document.getElementById('output');
    if (!editor || !out) return;
    const query = editor.value.trim();
    if (!query) {
        out.innerHTML = '<span class="text-slate-500">// Masukkan query SQL terlebih dahulu.</span>';
        return;
    }
    if (!db) {
        out.innerHTML = '<div class="p-3 rounded-lg bg-emerald-500/10 text-emerald-300 text-xs font-mono">Query executed (Simulasi):\n\n' + escapeHtml(query) + '</div>';
        return;
    }
    try {
        const results = db.exec(query);
        if (!results || results.length === 0) {
            out.innerHTML = '<div class="text-xs text-slate-400 p-2">Query berhasil dieksekusi. Tidak ada baris data yang dikembalikan.</div>';
            return;
        }
        let tbl = '';
        results.forEach(res => {
            tbl += '<div class="overflow-x-auto my-2"><table class="min-w-full text-xs text-left border-collapse border border-white/10"><thead><tr class="bg-white/5">';
            res.columns.forEach(col => {
                tbl += '<th class="p-2 border-b border-white/10 font-mono text-slate-300">' + escapeHtml(col) + '</th>';
            });
            tbl += '</tr></thead><tbody>';
            res.values.forEach(row => {
                tbl += '<tr class="border-b border-white/5 hover:bg-white/[0.02]">';
                row.forEach(cell => {
                    tbl += '<td class="p-2 font-mono text-slate-400">' + (cell === null ? '<span class="text-slate-600">NULL</span>' : escapeHtml(String(cell))) + '</td>';
                });
                tbl += '</tr>';
            });
            tbl += '</tbody></table></div>';
        });
        out.innerHTML = tbl;
    } catch (err) {
        out.innerHTML = '<div class="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 font-mono text-xs">' + escapeHtml(err.message) + '</div>';
    }
}

function resetCode() {
    if (lessons[currentLesson]) {
        const editor = document.getElementById('code-editor');
        if (editor) editor.value = lessons[currentLesson].code;
        const out = document.getElementById('output');
        if (out) out.innerHTML = '<span class="text-slate-500">// Query di-reset ke contoh awal. Klik Execute untuk menjalankan.</span>';
    }
}

function copyCode() {
    const editor = document.getElementById('code-editor');
    if (editor && navigator.clipboard) {
        navigator.clipboard.writeText(editor.value).then(() => {
            alert('Kode query disalin!');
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
    const studentName = (nameInput && nameInput.value.trim()) ? nameInput.value.trim() : 'Peserta SQL Learning Path';
    
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 10;
    ctx.strokeRect(20, 20, canvas.width - 40, canvas.height - 40);
    
    ctx.fillStyle = '#10b981';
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
    ctx.fillText('SQL Learning Path & SQLite WASM Interactive Platform', canvas.width / 2, 400);
    
    ctx.fillStyle = '#10b981';
    ctx.font = 'bold 20px monospace';
    ctx.fillText('STATUS: VERIFIED & COMPLETED (100%)', canvas.width / 2, 480);
    
    ctx.fillStyle = '#64748b';
    ctx.font = '14px monospace';
    ctx.fillText('Verifikasi: https://learning-path.syamsulbahri.dev/sql/', canvas.width / 2, 570);
}

function downloadCertificatePNG() {
    const canvas = document.getElementById('cert-canvas');
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = 'Sertifikat-SQL-Learning-Path.png';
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
window.runSQL = runSQL;
window.runCode = runSQL;
function runCode() { runSQL(); }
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
    initSQL();
    renderNav();
    let resumeIdx = 0;
    try {
        const saved = localStorage.getItem('sql_last_lesson');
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
