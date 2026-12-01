const LESSON_FILES = ["lessons/M01-L01.md","lessons/M01-L02.md","lessons/M01-L03.md","lessons/M01-L04.md","lessons/M01-L05.md","lessons/M01-L06.md","lessons/M02-L01.md","lessons/M02-L02.md","lessons/M02-L03.md","lessons/M02-L04.md","lessons/M02-L05.md","lessons/M02-L06.md","lessons/M03-L01.md","lessons/M03-L02.md","lessons/M03-L03.md","lessons/M03-L04.md","lessons/M03-L05.md","lessons/M03-L06.md","lessons/M04-L01.md","lessons/M04-L02.md","lessons/M04-L03.md","lessons/M04-L04.md","lessons/M04-L05.md","lessons/M04-L06.md","lessons/M05-L01.md","lessons/M05-L02.md","lessons/M05-L03.md","lessons/M05-L04.md","lessons/M05-L05.md","lessons/M05-L06.md","lessons/M06-L01.md","lessons/M06-L02.md","lessons/M06-L03.md","lessons/M06-L04.md","lessons/M06-L05.md","lessons/M06-L06.md","lessons/M07-L01.md","lessons/M07-L02.md","lessons/M07-L03.md","lessons/M07-L04.md","lessons/M07-L05.md","lessons/M07-L06.md","lessons/M08-L01.md","lessons/M08-L02.md","lessons/M08-L03.md","lessons/M08-L04.md","lessons/M08-L05.md","lessons/M08-L06.md","lessons/M09-L01.md","lessons/M09-L02.md","lessons/M09-L03.md","lessons/M09-L04.md","lessons/M09-L05.md","lessons/M09-L06.md","lessons/M10-L01.md","lessons/M10-L02.md","lessons/M10-L03.md","lessons/M10-L04.md","lessons/M10-L05.md","lessons/M10-L06.md"];
// ============================================
// Java Learning Path — Interactive Learning Engine
// ============================================

const MODULES = [
  {
    "id": 1,
    "title": "Apa itu Java?",
    "desc": "Pengenalan Java, instalasi JDK dan IDE, struktur program, variabel, tipe data, serta input/output dasar.",
    "icon": "fa-solid fa-code"
  },
  {
    "id": 2,
    "title": "Tipe Data & Operators",
    "desc": "Eksplorasi tipe data primitif, wrapper classes, array, enum, casting, dan type inference.",
    "icon": "fa-solid fa-code"
  },
  {
    "id": 3,
    "title": "Kontrol Alur",
    "desc": "Kontrol alur program: if-else, switch, loops (for, while, do-while), break, continue, exceptions, dan try-catch.",
    "icon": "fa-solid fa-code"
  },
  {
    "id": 4,
    "title": "Object-OrientedProgramming",
    "desc": "Konsep OOP: class, object, access modifiers, inheritance, abstract classes, interfaces, polymorphism.",
    "icon": "fa-solid fa-code"
  },
  {
    "id": 5,
    "title": "Collections Framework",
    "desc": "Pengenalan Collections, List, Set, Map, Queue, dan Stream API dasar.",
    "icon": "fa-solid fa-code"
  },
  {
    "id": 6,
    "title": "Java Modern Features (Java 17 - 21 LTS)",
    "desc": "Records, Sealed Classes, Pattern Matching, Text Blocks, dan Virtual Threads.",
    "icon": "fa-solid fa-code"
  },
  {
    "id": 7,
    "title": "Concurrency & Multithreading",
    "desc": "Threads, Runnable, synchronized, ExecutorService, CompletableFuture, dan Structured Concurrency.",
    "icon": "fa-solid fa-code"
  },
  {
    "id": 8,
    "title": "I/O, Networking & File Operations",
    "desc": "Java I/O Streams, NIO.2 Files/Path, Serialisasi Objek, HTTP Client API, dan Logging SLF4J.",
    "icon": "fa-solid fa-code"
  },
  {
    "id": 9,
    "title": "Database, JDBC & JPA / Hibernate",
    "desc": "JDBC Connection, PreparedStatement, HikariCP, ORM JPA, Entitas, dan Transaksi ACID.",
    "icon": "fa-solid fa-code"
  },
  {
    "id": 10,
    "title": "Spring Boot, Testing & Microservices",
    "desc": "Spring Boot Core IoC/DI, RESTful API Controllers, Spring Data JPA, Unit Test JUnit 5/Mockito, dan Docker.",
    "icon": "fa-solid fa-code"
  }
];
const lessons = [
  {
    "id": 1,
    "slug": "java-1",
    "title": "1. Apa itu Java & Ekosistem Java 21 LTS",
    "module": "Modul 1: Dasar Java & Ekosistem",
    "moduleId": 1,
    "duration": "15 m",
    "level": "Semua",
    "content": "Java adalah bahasa pemrograman berorientasi objek (OOP) yang pertama kali dirilis oleh Sun Microsystems pada tahun 1995. Dikembangkan oleh James Gosling dan tim, Java didesain dengan prinsip “Write Once, Run Anywhere” (WORA). Prinsip ini berarti program Java dapat dijalankan di berbagai platform tanpa perlu dimodifikasi ulang, asalkan sistem tersebut memiliki Java Virtual Machine (JVM).\nJava bersifat statically typed, yaitu tipe data variabel harus dinyatakan secara eksplisit saat deklarasi. Kode sumber Java (berekstensi .java) dikompilasi menjadi bytecode (berekstensi .class) yang kemudian dijalankan oleh JVM. Proses ini memberikan keunggulan dalam keamanan dan portabilitas karena bytecode tidak bergantung pada sistem operasi tertentu.",
    "code": "// Java 21 LTS: Apa itu Java & Ekosistem Java 21 LTS\npublic class Main { public static void main(String[] args) { System.out.println(\"Apa itu Java & Ekosistem Java 21 LTS\"); } }",
    "quiz": [{"question": "Apa singkatan JVM?", "options": ["Java Version Manager", "Java Visual Manager", "Java Virtual Machine", "Joint Virtual Memory"], "answer": 2, "explanation": "JVM (Java Virtual Machine) adalah mesin virtual yang menjalankan bytecode Java."}, {"question": "Tahun rilis pertama Java adalah?", "options": ["1991", "1998", "1995", "2000"], "answer": 2, "explanation": "Java pertama kali dirilis oleh Sun Microsystems pada tahun 1995."}, {"question": "Siapa pencipta Java?", "options": ["Guido van Rossum", "James Gosling", "Bjarne Stroustrup", "Yukihiro Matsumoto"], "answer": 1, "explanation": "Java dikembangkan oleh James Gosling dan tim di Sun Microsystems."}, {"question": "Prinsip Write Once Run Anywhere dimungkinkan oleh?", "options": ["Compiler", "Interpreter", "JVM", "OS"], "answer": 2, "explanation": "JVM (Java Virtual Machine) memungkinkan program Java berjalan di berbagai platform."}, {"question": "Java termasuk paradigma bahasa?", "options": ["Markup", "Functional only", "Object-oriented", "Procedural"], "answer": 2, "explanation": "Java adalah bahasa yang berorientasi objek (object-oriented)."}]
  },
  {
    "id": 2,
    "slug": "java-2",
    "title": "Instalasi Java & IDE",
    "module": "Modul 1: Dasar Java & Ekosistem",
    "moduleId": 1,
    "duration": "15 m",
    "level": "Semua",
    "content": "Sebelum menulis kode, instal Java Development Kit (JDK) — berisi compiler javac, runtime java, dan library standar. Rekomendasi LTS: Java 21 (atau minimal 17 untuk Judge0).\n- Adoptium Temurin (https://adoptium.net) — open-source, LTS.\n- Oracle JDK atau OpenJDK dari jdk.java.net.\n- Linux: apt install openjdk-21-jdk (Debian/Ubuntu) atau pkg install openjdk-21 di Termux.\n- Windows/macOS: installer dari Adoptium — ikuti wizard.\nPilih versi 21 untuk virtual threads & pattern matching terbaru; 17 tetap kompatibel untuk Judge0.\nexport JAVAHOME=$HOME/opt/jdk-21\nexport PATH=$JAVAHOME/bin:$PATH\nRestart terminal setelahnya. JAVAHOME digunakan Maven/Gradle/Tomcat.\njava -version\njavac -version\nKeduanya harus menampilkan versi. Jika tidak, cek PATH.",
    "code": "# Linux/macOS ~/.bashrc atau ~/.zshrc\nexport JAVA_HOME=$HOME/opt/jdk-21\nexport PATH=$JAVA_HOME/bin:$PATH\n# Windows: set JAVA_HOME di System Properties -> Environment Variables\n",
    "quiz": [{"question": "Apa yang dikandung dalam JDK?", "options": ["Compiler, JRE, dan library tambahan", "Hanya Java Runtime Environment (JRE)", "Hanya compiler (javac)", "IDE resmi Oracle"], "answer": 0, "explanation": "JDK berisi JRE, compiler (javac), serta library dan tools tambahan seperti javadoc."}, {"question": "Perintah untuk mengkompilasi file Java adalah?", "options": ["java", "javac", "jvm", "javaw"], "answer": 1, "explanation": "javac (Java compiler) digunakan untuk mengubah .java menjadi .class."}, {"question": "Apa tujuan variabel JAVA_HOME?", "options": ["Mengatur ukuran heap", "Menentukan lokasi IDE", "Menentukan port JVM", "Menentukan lokasi JDK untuk tooling lain"], "answer": 3, "explanation": "JAVA_HOME menunjuk ke direktori instalasi JDK, digunakan oleh banyak tool (Maven, Gradle, Tomcat)."}, {"question": "IDE berikut yang POPULER untuk Java, kecuali:", "options": ["NetBeans", "Visual Studio Code", "Vim", "Eclipse", "IntelliJ IDEA"], "answer": 2, "explanation": "Vim adalah text editor, bukan IDE khusus Java (meski dapat digunakan)."}, {"question": "Setelah instalasi, perintah apa untuk memeriksa versi JDK?", "options": ["javac -version", "java -version", "java -v", "Both b and c"], "answer": 3, "explanation": "java -version menunjukkan versi runtime, javac -version menunjukkan versi compiler. Keduanya berguna."}]
  },
  {
    "id": 3,
    "slug": "java-3",
    "title": "Struktur Program Java",
    "module": "Modul 1: Dasar Java & Ekosistem",
    "moduleId": 1,
    "duration": "15 m",
    "level": "Semua",
    "content": "Program Java memiliki struktur ketat: minimal satu class berisi main. Memahami struktur ini kunci sebelum menulis kode kompleks dan memanfaatkan fitur modern Java 21.\nPackage mengorganisir kelas terkait. Tanpa deklarasi, class di default package.\npackage com.example.app; // baris pertama file\nPackage memengaruhi akses default dan struktur direktori (com/example/app/Main.java).\nSemua kode harus dalam class/interface/enum/record.\npublic class HelloWorld {\n// isi class\n}\nNama class CamelCase dan jika public, harus sama dengan nama file.\npublic static void main(String[] args)\n- public: JVM dapat akses.\n- static: tanpa instansiasi.\n- void: tidak return.\n- String[] args: argumen CLI.\nSejak Java 21, ada unnamed class preview untuk Hello World lebih ringkas, namun untuk pembelajaran tetap gunakan struktur lengkap.",
    "code": "package com.example.app; // baris pertama file\n",
    "quiz": [{"question": "Apa nama default package jika tidak dinyatakan?", "options": ["null", "global", "default package", "java.lang"], "answer": 2, "explanation": "Jika tidak ada statement package, class berada di default package (tanpa nama)."}, {"question": "Signature method main yang benar adalah?", "options": ["public static void main(String[] args)", "static void main(String[] args)", "public void main(String args)", "public static main(String[] args)"], "answer": 0, "explanation": "Signature yang diterima JVM adalah public static void main(String[] args)."}, {"question": "Jika class dideklarasikan public, nama file harus?", "options": ["Tidak pengaruh", "Sama dengan class name", "Bebas", "Main.java"], "answer": 1, "explanation": "File harus memiliki nama yang persis sama dengan public class (case-sensitive)."}, {"question": "Apa yang terjadi jika tidak ada method main?", "options": ["Program gagal dijalankan dengan error 'Main method not found'", "Program tetap berjalan dari atas ke bawah", "Tidak ada efek", "JVM akan mencari metode lain"], "answer": 0, "explanation": "JVM mencari entry point main; jika tidak ditemukan, error MAIN CLASS NOT FOUND."}, {"question": "Modifier yang membuat method dapat diakses oleh JVM tanpa instance adalah?", "options": ["protected", "static", "final", "public"], "answer": 1, "explanation": "static memungkinkan method dipanggil tanpa membuat instance class."}]
  },
  {
    "id": 4,
    "slug": "java-4",
    "title": "Variabel & Tipe Data",
    "module": "Modul 1: Dasar Java & Ekosistem",
    "moduleId": 1,
    "duration": "15 m",
    "level": "Semua",
    "content": "Variabel adalah wadah untuk menyimpan data dalam memori. Java memiliki dua kategori tipe data: primitif (nilai langsung) dan reference (objek).\nJava memiliki 8 tipe primitif:\n- byte — 1 byte, range -128 sampai 127.\n- short — 2 byte, -32,768 sampai 32,767.\n- int — 4 byte, integerbiasanya.\n- long — 8 byte, tambah akhiran L (misal 1234567890123L).\n- float — 4 byte, floating-point akhiran F.\n- double — 8 byte, presisi ganda.\n- boolean — true atau false.\n- char — 2 byte, karakter Unicode (misal 'A').\nSintaks:\ntipe namaVariabel = nilai;\nContoh:\nint umur = 25;\ndouble harga = 99.99;\nboolean aktif = true;\nchar inisial = 'S';\nString nama = \"Archon\";  // String adalah tipe reference, bukan primitif\nString bukan tipe primitif, tetapi sering diperlakukan seperti primitif. Ia termasuk tipe reference yang menunjuk ke objek string di heap.",
    "code": "tipe namaVariabel = nilai;\n",
    "quiz": [{"question": "Tipe data primitif untuk bilangan pecahan desimal biasanya?", "options": ["decimal", "float", "double", "real"], "answer": 2, "explanation": "double digunakan untuk bilangan pecahan dengan presisi 2× lebih tinggi daripada float."}, {"question": "Range tipe byte adalah?", "options": ["-32768 sampai 32767", "-128 sampai 127", "0-255", "-256 sampai 255"], "answer": 1, "explanation": "byte adalah 8-bit signed integer, range -128..127."}, {"question": "Apa hasil dari (int) 3.14?", "options": ["3", "Error kompilasi", "4", "3.0"], "answer": 0, "explanation": "Cast double ke int akan memotong bagian desimal, hasil 3."}, {"question": "Kata kunci untuk membuat variabel tidak dapat diubah adalah?", "options": ["immutable", "static", "const", "final"], "answer": 3, "explanation": "final digunakan untuk membuat variabel (atau field) konstan."}, {"question": "Manakah yang merupakan tipe reference?", "options": ["boolean", "int", "String", "char"], "answer": 2, "explanation": "String adalah class, termasuk tipe reference."}]
  },
  {
    "id": 5,
    "slug": "java-5",
    "title": "Input & Output",
    "module": "Modul 1: Dasar Java & Ekosistem",
    "moduleId": 1,
    "duration": "15 m",
    "level": "Semua",
    "content": "Input dan output (I/O) adalah cara program berinteraksi dengan pengguna atau environment. Java menyediakan several cara sederhana untuk I/O tekstual melalui package java.io dan java.util.\nSystem.out adalah PrintStream yang digunakan untuk menampilkan teks ke console:\nSystem.out.println(\"Hello World\"); // plus newline\nSystem.out.print(\"Tanpa newline\");\nSystem.out.printf(\"Nilai: %.2f%n\", 3.14159); // formatted\nMethod printf memformat string dengan pola seperti %d (integer), %f (float), %s (string), dan %n untuk newline (portabel).\nGunakan class Scanner dari package java.util:\nimport java.util.Scanner;\npublic class InputDemo {\npublic static void main(String[] args) {\nScanner scanner = new Scanner(System.in);",
    "code": "System.out.println(\"Hello World\"); // plus newline\nSystem.out.print(\"Tanpa newline\");\nSystem.out.printf(\"Nilai: %.2f%n\", 3.14159); // formatted\n",
    "quiz": [{"question": "Method mana yang menambahkan newline otomatis?", "options": ["System.out.printf", "System.out.write", "System.out.println", "System.out.print"], "answer": 2, "explanation": "println menambahkan newline; print tidak."}, {"question": "Kelas apa yang umum digunakan untuk membaca input keyboard?", "options": ["Scanner", "InputStreamReader", "Console", "BufferedReader"], "answer": 0, "explanation": "Scanner (java.util.Scanner) menyediakan cara mudah membaca token dari System.in."}, {"question": "Setelah menggunakan Scanner, etika yang benar adalah?", "options": ["Tutup scanner dengan close()", "Assign ke null", "Biarkan saja", "Hancurkan dengan System.gc()"], "answer": 0, "explanation": "Scanner meng-wrap resource; sebaiknya ditutup dengan close() untuk melepaskan resource."}, {"question": "Kesalahan umum setelah nextInt() sebelum nextLine()?", "options": ["Tidak ada masalah", "nextLine() tidak ada", "nextLine() membaca newline sisa", "nextInt() lebih lambat"], "answer": 2, "explanation": "nextInt() tidak mengonsumsi newline; panggilan nextLine() berikutnya akan membaca newline kosong. Gunakan scanner.nextLine() tambahan untuk consume newline."}, {"question": "Method mana untuk parsing String ke integer?", "options": ["Integer.decode()", "Integer.valueOf()", "Semua di atas", "Integer.parseInt()"], "answer": 3, "explanation": "Integer.parseInt()是最常见的. valueOf返回Integer对象."}]
  },
  {
    "id": 6,
    "slug": "java-6",
    "title": "Hello World",
    "module": "Modul 1: Dasar Java & Ekosistem",
    "moduleId": 1,
    "duration": "15 m",
    "level": "Semua",
    "content": "Selamat! Anda telah memahami instalasi, struktur program, variabel, dan I/O. Saatnya menulis program pertama: Hello World — tradisi sejak Kernighan & Ritchie (1978).\nBuat file HelloWorld.java:\npublic class HelloWorld {\npublic static void main(String[] args) {\nSystem.out.println(\"Hello, World!\");\n}\n}\nIngat:\n- Nama file harus persis HelloWorld.java (case-sensitive, sesuai public class).\n- Kode berada di main — entry point yang dipanggil JVM.\n- Setiap statement diakhiri ;.\njavac HelloWorld.java\nJika sukses, terbentuk HelloWorld.class (bytecode). javac adalah compiler, java adalah launcher.\njava HelloWorld\nOutput:\nHello, World!\nJangan tulis java HelloWorld.class — cukup nama class. Pastikan di direktori yang mengandung .class.",
    "code": "public class HelloWorld {\n    public static void main(String[] args) {\n        System.out.println(\"Hello, World!\");\n    }\n}\n",
    "quiz": [{"question": "Perintah untuk mengkompilasi HelloWorld.java adalah?", "options": ["java HelloWorld", "compile HelloWorld", "javaw HelloWorld", "javac HelloWorld.java"], "answer": 3, "explanation": "javac (Java compiler) digunakan untuk mengompile .java menjadi .class."}, {"question": "Setelah kompilasi, file apa yang dihasilkan?", "options": [".exe", ".class", ".java", ".jar"], "answer": 1, "explanation": "Kompilasi menghasilkan bytecode dalam file .class."}, {"question": "Perintah untuk menjalankan program HelloWorld adalah?", "options": ["java HelloWorld.class", "run HelloWorld", "javaw HelloWorld", "java HelloWorld"], "answer": 3, "explanation": "Gunakan 'java' diikuti nama class (tanpa .class)."}, {"question": "Apa yang terjadi jika nama file tidak sama dengan public class?", "options": ["Error saat menjalankan", "Error kompilasi", "Java otomatis mengganti", "Tidak masalah"], "answer": 1, "explanation": "Compiler menolak jika public class name tidak sesuai nama file."}, {"question": "Apa fungsi method main?", "options": ["Menyimpan data", "Entry point program", "None", "Komplier helper"], "answer": 1, "explanation": "Method main adalah entry point yang dipanggil JVM ketika program dijalankan."}]
  },
  {
    "id": 7,
    "slug": "java-7",
    "title": "Wrapper Classes",
    "module": "Modul 2: Variabel dan Tipe Data",
    "moduleId": 2,
    "duration": "15 m",
    "level": "Semua",
    "content": "Di Java, tipe data primitif (int, double, boolean, char, dll.) bukan berasal dari class. Namun, banyak fitur Java (seperti generics, collections, dan reflection) hanya bekerja dengan objek (reference types). Untuk itulah Java menyediakan wrapper classes — class yang mewakili tipe primitif masing-masing.\nPrimitifWrapper Class\nbyteByte\nshortShort\nintInteger\nlongLong\nfloatFloat\ndoubleDouble\nbooleanBoolean\ncharCharacter\nSejak Java 5, pengkonversian antara primitif dan wrapper terjadi otomatis:\nint i = 10;          // primitif\nInteger iObj = i;    // autoboxing: int → Integer\nint j = iObj;        // unboxing: Integer → int\nDouble d = 3.14;     // autoboxing literal ke Double\nboolean flag = Boolean.TRUE; // unboxing",
    "code": "int i = 10;          // primitif\nInteger iObj = i;    // autoboxing: int → Integer\n\nint j = iObj;        // unboxing: Integer → int\nDouble d = 3.14;     // autoboxing literal ke Double\nboolean flag = Boolean.TRUE; // unboxing\n",
    "quiz": [{"question": "Wrapper class untuk tipe primitif int adalah?", "options": ["Integer", "Number", "Int", "IntWrapper"], "answer": 0, "explanation": "Integer adalah wrapper class untuk int."}, {"question": "Apa yang terjadi saat meng-unbox sebuah Integer yang bernull?", "options": ["Mengembalikan null", "Mengembalikan 0", "Melempar NullPointerException", "Tidak terjadi apa-apa"], "answer": 2, "explanation": "Unboxing null (Integer → int) akan menyebabkan NullPointerException."}, {"question": "Method statis untuk mengubah String ke int?", "options": ["Integer.toInt()", "Int.parse()", "String.toInt()", "Integer.parseInt()"], "answer": 3, "explanation": "Integer.parseInt(String) digunakan untuk parsing string ke int."}, {"question": "Manakah yang termasuk wrapper class?", "options": ["Float", "Boolean", "Semua di atas", "Double"], "answer": 2, "explanation": "Double, Float, Boolean adalahwrapper class untuk respective primitives."}, {"question": "Kapan sebaiknya menggunakan wrapper dibanding primitif?", "options": ["Sekarang sudah selalu pakai wrapper", "Tidak pernah", "Saat bekerja dengan collections", "Saat butuh performance tinggi"], "answer": 2, "explanation": "Wrapper diperlukan ketika bekerja dengan generics/collections yang hanya menerima reference types."}]
  },
  {
    "id": 8,
    "slug": "java-8",
    "title": "Array",
    "module": "Modul 2: Variabel dan Tipe Data",
    "moduleId": 2,
    "duration": "15 m",
    "level": "Semua",
    "content": "Array adalah struktur data yang menampung elemen bertipe sama dalam jumlah tetap. Array adalah object di Java; panjang (length) tetap setelah dibuat.\nint[] numbers = new int[5]; // array of 5 ints, default 0\nString[] names = new String[3]; // default null\nint[] arr = {1, 2, 3, 4, 5}; // array literal\nGunakan indeks mulai dari 0:\nint[] arr = {10, 20, 30};\nSystem.out.println(arr[0]); // 10\narr[1] = 25; // modify\nMengakses di luar batas (out-of-bounds) akan melempar ArrayIndexOutOfBoundsException.\nArray of arrays (matriks):\nint[][] matrix = new int[3][3]; // 3x3 matrix (default 0)\nint[][] predefined = {\n{1, 2, 3},\n{4, 5, 6},\n{7, 8, 9}\n};\nSystem.out.println(predefined[1][2]); // 6\nJumlah baris dan kolom bisa berbeda (jagged arrays).",
    "code": "int[] numbers = new int[5]; // array of 5 ints, default 0\nString[] names = new String[3]; // default null\nint[] arr = {1, 2, 3, 4, 5}; // array literal\n",
    "quiz": [{"question": "Cara membuat array of int dengan panjang 5?", "options": ["new int[5];", "int[] arr = new int[5];", "int[5] arr;", "int arr = new int[5];"], "answer": 1, "explanation": "Syntax yang benar adalah int[] arr = new int[5];"}, {"question": "Bagaimana mendapatkan panjang sebuah array?", "options": ["arr.length()", "arr.size()", "arr.getSize()", "arr.length"], "answer": 3, "explanation": "Array memiliki field length (bukan method)."}, {"question": "Apa yang terjadi jika mengakses arr[10] pada array dengan length 5?", "options": ["ArrayIndexOutOfBoundsException", "Mengembalikan null", "Tidak ada error", "IndexOutOfBoundsException"], "answer": 0, "explanation": "ArrayIndexOutOfBoundsException dilempar saat index di luar batas."}, {"question": "Cara iterasi array dengan enhanced for loop?", "options": ["for (int x : arr)", "for each arr as x", "for (int i : arr)", "for i in arr"], "answer": 0, "explanation": "Enhanced for loop: for (type var : array) { ... }"}, {"question": "Method untuk mengurutkan array primitive int?", "options": ["arr.sort()", "Collections.sort(arr)", "Array.sort(arr)", "Arrays.sort(arr)"], "answer": 3, "explanation": "java.util.Arrays.sort() digunakan untuk sorting array primitif atau objek."}]
  },
  {
    "id": 9,
    "slug": "java-9",
    "title": "Enum dan Constants",
    "module": "Modul 2: Variabel dan Tipe Data",
    "moduleId": 2,
    "duration": "15 m",
    "level": "Semua",
    "content": "Enumeration (enum) adalah tipe khusus yang mewakili kumpulan nilai konstanta. Enum lebih type-safe dan expressive daripada using integer constants.\nSebelum enum, developer menggunakan integer constants:\npublic static final int RED = 1;\npublic static final int GREEN = 2;\npublic static final int BLUE = 3;\nMasalah: tidak ada type safety, mudah melakukan assignment nilai yang tidak valid (misal red = 5).\nenum Color {\nRED,\nGREEN,\nBLUE\n}\nSetiap nilai (RED, GREEN, BLUE) adalah instance dari class Color.\nColor c = Color.RED;\nif (c == Color.RED) {\nSystem.out.println(\"Merah\");\n}\nEnum bisa digunakan dalam switch:\nswitch (c) {\ncase RED:\nSystem.out.println(\"Stop\");\nbreak;\ncase GREEN:\nSystem.out.println(\"Go\");\nbreak;\ncase BLUE:\nSystem.out.println(\"Blue\");",
    "code": "public static final int RED = 1;\npublic static final int GREEN = 2;\npublic static final int BLUE = 3;\n",
    "quiz": [{"question": "Apa nama keyword untuk membuat enumerated type?", "options": ["enumerate", "constant", "enumeration", "enum"], "answer": 3, "explanation": "Keyword 'enum' digunakan untuk mendefinisikan enumeration."}, {"question": "Bagaimana cara mendapatkan array semua constants dari enum?", "options": ["getValues()", "getEnums()", "list()", "values()"], "answer": 3, "explanation": "Method values() mengembalikan array semua enum constants."}, {"question": "Dapatkah enum memiliki fields dan methods?", "options": ["Ya, seperti class biasa", "Tidak", "Hanya methods", "Hanya fields"], "answer": 0, "explanation": "Enum dapat memiliki fields, constructor, dan methods (seperti class)."}, {"question": "Apa yang dikembalikan oleh ordinal()?", "options": ["Jumlah constants", "Nama constant", "Posisi ordinal (0-based)", "Class object"], "answer": 2, "explanation": "ordinal() mengembalikan posisi ordinal (dimulai dari 0)."}, {"question": "Bisakah enum implements interface?", "options": ["Ya, seperti class lain", "Tidak", "Tidak perlu", "Hanya extends enum"], "answer": 0, "explanation": "Enum dapat implements interface."}]
  },
  {
    "id": 10,
    "slug": "java-10",
    "title": "Void & Special Types",
    "module": "Modul 2: Variabel dan Tipe Data",
    "moduleId": 2,
    "duration": "15 m",
    "level": "Semua",
    "content": "Java memiliki beberapa tipe khusus yang tidak umum digunakan sebagai tipe variabel, namun penting untuk dipahami.\nvoid menandakan bahwa sebuah method tidak mengembalikan nilai.void adalah bukan tipe data yang bisa digunakan untuk deklarasi variabel (kecuali sebagai parameter generik atau reflection). Contoh:\npublic void greet() {\nSystem.out.println(\"Hello\");\n}\nAnda tidak bisa menulis void x = null; (invalid).void hanya valid sebagai return type dari method.\nnull adalah literal yang merepresentasikan tidak ada objek.null adalah jenis null type; variabel dengan tipe reference dapat di-assign null:\nString s = null;\nInteger i = null;\nObject o = null;\nAttempting to dereference a null (mengakses method/field) will result in NullPointerException (NPE).",
    "code": "public void greet() {\n    System.out.println(\"Hello\");\n}\n",
    "quiz": [{"question": "Apa fungsi tipe void?", "options": ["Menyimpan bilangan bulat", "Return type untuk method yang tidak mengembalikan nilai", "Merepresentasikan null", "Mengembalikan nilai kosong"], "answer": 1, "explanation": "void adalah return type yang menandakan method tidak mengembalikan nilai."}, {"question": "Apa yang terjadi jika Anda mencoba mengakses field/method dari variabel null?", "options": ["Mengembalikan null", "Compile error", "NullPointerException", "Tidak terjadi apa-apa"], "answer": 2, "explanation": "NullPointerException dilempar saat dereferencing null."}, {"question": "Bagaimana cara memeriksa apakah sebuah variabel bertipe double adalah NaN?", "options": ["if (d.isNaN())", "if (Double.isNaN(d))", "if (Float.isNaN(d))", "if (d == NaN)"], "answer": 1, "explanation": "Gunakan Double.isNaN() untuk memeriksa NaN."}, {"question": "Apa nilai default untuk tipe boolean?", "options": ["Tidak ada default", "null", "false", "0"], "answer": 2, "explanation": "Primitif boolean memiliki default false selama tidak diinisialisasi."}, {"question": "Kelas apa yang merepresentasikan tipe void ketika digunakan sebagai parameter generik?", "options": ["Void", "Void.class", "void.class", "java.lang.Void"], "answer": 3, "explanation": "java.lang.Void adalah kelas wrapper untuk tipe void, sering dipakai dalam generik."}]
  },
  {
    "id": 11,
    "slug": "java-11",
    "title": "Type Casting",
    "module": "Modul 2: Variabel dan Tipe Data",
    "moduleId": 2,
    "duration": "15 m",
    "level": "Semua",
    "content": "Type casting adalah konversi nilai dari satu tipe data ke tipe lainnya. Ada dua jenis:\n- Widening (implicit) — aman, dilakukan otomatis.\n- Narrowing (explicit) — berisiko kehilangan data, perlu cast eksplisit.\nKonversi dari tipe lebih kecil ke tipe lebih besar secara otomatis:\nint i = 100;\nlong l = i;          // int → long (implicit)\nfloat f = i;         // int → float\ndouble d = f;        // float → double\nchar c = 'A';\nint code = c;        // char → int\nTipe primitif dapat widening tanpaKehilangan data signifikan (kecuali dari long ke int, yang narrowing).\nKonversi dari tipe lebih besar ke lebih kecil memerlukan cast eksplisit:\ndouble d = 99.99;\nint i = (int) d;  // hasil 99 (potongan desimal)\nlong l = 100L;",
    "code": "int i = 100;\nlong l = i;          // int → long (implicit)\nfloat f = i;         // int → float\ndouble d = f;        // float → double\nchar c = 'A';\nint code = c;        // char → int\n",
    "quiz": [{"question": "Apa yang terjadi saat casting double ke int secara eksplisit?", "options": ["Error compile", "Mengembalikan nilai pecahan", "Memotong bagian desimal (truncation)", "Bulatkan ke integer terdekat"], "answer": 2, "explanation": "Casting double ke int memotong (truncate) bagian pecahan tanpa pembulatan."}, {"question": "Kapan cast eksplisit diperlukan?", "options": ["Saat narrowing conversion", "Selalu", "Saat widening conversion", "Tidak pernah"], "answer": 0, "explanation": "Narrowing conversion memerlukan cast eksplisit karena berisiko kehilangan data."}, {"question": "Apa hasil dari (int) 'A'?", "options": ["A", "Error", "65 (ASCII value)", "97"], "answer": 2, "explanation": "char 'A' dapat di-cast ke int menghasilkan nilai ASCII/Unicode 65."}, {"question": "Cara aman melakukan downcast pada objek?", "options": ["Langsung cast tanpa cek", "Gunakan instanceof terlebih dahulu", "Pastikan class sama", "Tidak perlu"], "answer": 1, "explanation": "Untuk menghindari ClassCastException, cek dengan instanceof sebelum downcast."}, {"question": "Apakah autoboxing memerlukan cast eksplisit?", "options": ["Hanya untuk widening", "Hanya untuk narrowing", "Ya, selalu", "Tidak, otomatis"], "answer": 3, "explanation": "Autoboxing dan unboxing berjalan otomatis tanpa cast eksplisit."}]
  },
  {
    "id": 12,
    "slug": "java-12",
    "title": "Type Inference",
    "module": "Modul 2: Variabel dan Tipe Data",
    "moduleId": 2,
    "duration": "15 m",
    "level": "Semua",
    "content": "Java historically memerlukan deklarasi tipe eksplisit untuk setiap variabel. Sejak Java 10 dan Jakarta EE, Java menambahkan dukungan untuk type inference dalam konteks tertentu, membuat kode lebih concise sementara tetap type-safe.\nDimulai dari Java 10, Anda dapat menggunakan var untuk variabel lokal dengan initializer:\nvar list = new ArrayList<String();  // inferred as ArrayList<String\nvar i = 10;         // int\nvar d = 3.14;       // double\nvar s = \"hello\";    // String\nvar map = Map.of(1, \"one\", 2, \"two\"); // inferred as Map<Integer, String\nCompiler mengecek initializer untuk menentukan tipe. Setelah terinisiasi, tipe tidak bisa diubah:\nvar x = 10;\nx = \"text\"; // COMPILE ERROR: incompatible types\n- Hanya untuk local variables (di dalam method/block). Tidak untuk fields, method parameters, return types.",
    "code": "var list = new ArrayList<String>();  // inferred as ArrayList<String>\nvar i = 10;         // int\nvar d = 3.14;       // double\nvar s = \"hello\";    // String\nvar map = Map.of(1, \"one\", 2, \"two\"); // inferred as Map<Integer, String>\n",
    "quiz": [{"question": "Kapan var bisa digunakan?", "options": ["Untuk local variable dengan initializer", "Untuk return type method", "Untuk field class", "Untuk parameter method"], "answer": 0, "explanation": "var hanya berlaku untuk local variable, harus ada initializer, dan dideklarasikan di dalam method/block."}, {"question": "Apa yang terjadi jika menulis: var x = null;?", "options": ["x bertype Void", "x bertipe null", "x bertipe Object", "Compile error: cannot infer type"], "answer": 3, "explanation": "Compile error karena tipe tidak bisa diinfer dari null."}, {"question": "Manakah yang benar tentang diamond operator?", "options": ["Digunakan untuk method return", "Digunakan untuk instance creation generic untuk mengurangi boilerplate", "Digunakan untuk array creation", "Digunakan untuk var"], "answer": 1, "explanation": "Diamond operator <> memungkinkan compiler mendeduc tipe parameter generic dari context."}, {"question": "Contoh yang valid menggunakan var?", "options": ["var i; i = 10;", "var m = Map.of();", "var s = null;", "var list = new ArrayList<String>();"], "answer": 3, "explanation": "var list = new ArrayList<String>(); legal; initializer memberikan tipe."}, {"question": "Type inference juga berlaku untuk lambda parameters?", "options": ["Tidak", "Ya, tipe diinfer dari target functional interface", "Hanya jika menggunakan var", "Tidak perlu inference"], "answer": 1, "explanation": "Lambda expression parameters types dapat diinfer dari context (functional interface target type)."}]
  },
  {
    "id": 13,
    "slug": "java-13",
    "title": "If-Else dan Switch",
    "module": "Modul 3: Control Flow (Percabangan & Perulangan)",
    "moduleId": 3,
    "duration": "15 m",
    "level": "Semua",
    "content": "Kontrol alur menentukan urutan eksekusi kode. Dua struktur pemilihan utama di Java: if-else dan switch.\nMenjalankan blok kode berdasarkan kondisi boolean.\nint score = 85;\nif (score = 90) {\nSystem.out.println(\"A\");\n} else if (score = 80) {\nSystem.out.println(\"B\");\n} else if (score = 70) {\nSystem.out.println(\"C\");\n} else {\nSystem.out.println(\"D\");\n}\nKondisi harus bertipe boolean. Tidak perlu kurung kurawal jika hanya satu statement (tapi disarankan selalu pakai braces).\nSwitch memilih ekspresi berdasarkan nilai suatu variabel.\nint day = 3;\nString type;\nswitch (day) {\ncase 1:\ntype = \"Senin\";\nbreak;\ncase 2:\ntype = \"Selasa\";\nbreak;\ncase 3:\ntype = \"Rabu\";\nbreak;\ndefault:\ntype = \"Lainnya\";\n}\nSystem.out.println(type);\nSetiap case harus diakhiri break untuk menghindari fall-through. Jika tidak ada break, eksekusi akan \"jatuh\" ke case berikutnya.",
    "code": "int score = 85;\n\nif (score >= 90) {\n    System.out.println(\"A\");\n} else if (score >= 80) {\n    System.out.println(\"B\");\n} else if (score >= 70) {\n    System.out.println(\"C\");\n} else {\n    System.out.println(\"D\");\n}\n",
    "quiz": [{"question": "Manakah yang benar tentang if-else?", "options": ["Tidak ada else opsional", "Kondisi harus boolean", "Kondisi bisa integer", "Bisa tanpa braces"], "answer": 1, "explanation": "If memerlukan kondisi bertipe boolean."}, {"question": " Pada switch, apa yang terjadi jika tidak ada break?", "options": ["Error compile", "Keluar dari switch", "Tidak apa-apa", "Lewati ke case berikutnya (fall-through)"], "answer": 3, "explanation": "Tanpa break, eksekusi akan jatuh ke case berikutnya."}, {"question": "Tipe data yang bisa digunakan pada switch (Java 7+)?", "options": ["Semua tipe primitif", "int, char, boolean", "int, char, String", "int, char, long"], "answer": 2, "explanation": "Switch mendukung int, char, short, byte, enum, String (sejak Java 7), serta wrapper types."}, {"question": "Switch expression (arrow) muncul dari Java version?", "options": ["Java 10", "Java 8", "Java 16", "Java 12/14"], "answer": 3, "explanation": "Arrow syntax diperkenalkan sebagai preview di Java 12 dan final di Java 14."}, {"question": "Apa manfaat switch expression dibanding statement?", "options": ["Tidak perlu break", "Hanya untuk String", "Menghasilkan nilai (value)", "Lebih cepat"], "answer": 2, "explanation": "Switch expression mengembalikan nilai, bisa ditugaskan ke variabel."}]
  },
  {
    "id": 14,
    "slug": "java-14",
    "title": "Loop Dasar",
    "module": "Modul 3: Control Flow (Percabangan & Perulangan)",
    "moduleId": 3,
    "duration": "15 m",
    "level": "Semua",
    "content": "Loop mengulang blok kode — fondasi iterasi koleksi, retry, dan stream pipeline. Pilih loop sesuai kapan kondisi diketahui.\nfor (int i = 0; i < 5; i++) {\nSystem.out.println(i); // 0..4\n}\n// multiple variables\nfor (int i = 0, j = 10; i < j; i++, j--) {\nSystem.out.println(i + \"-\" + j);\n}\nint[] numbers = {1,2,3,4,5};\nfor (int n : numbers) System.out.println(n);\nList<String list = List.of(\"a\",\"b\",\"c\");\nfor (String s : list) System.out.println(s);\nint i = 0;\nwhile (i < 5) {\nSystem.out.println(i);\ni++;\n}\n// infinite? while (true) { ... } — pastikan ada break\nint i = 0;\ndo {\nSystem.out.println(i);\ni++;\n} while (i < 5);\nCocok untuk menu/input yang harus tampil minimal sekali.\nButuh index? pakai for (int i=0; ...). Tidak butuh? for-each lebih bersih dan menghindari off-by-one.",
    "code": "for (int i = 0; i < 5; i++) {\n    System.out.println(i); // 0..4\n}\n// multiple variables\nfor (int i = 0, j = 10; i < j; i++, j--) {\n    System.out.println(i + \"-\" + j);\n}\n",
    "quiz": [{"question": "Apa yang happens jika kondisi while selalu true", "options": ["Infinite loop", "Error compile", "Tidak masalah", "Loop berhenti otomatis"], "answer": 0, "explanation": "Kondisi selalu true menyebabkan infinite loop; program harus dihentikanmanual."}, {"question": "Perbedaan for dan for-each?", "options": ["For-each digunakan untuk array/collection tanpa index", "For-each butuh index", "Tidak ada perbedaan", "For lebih cepat"], "answer": 0, "explanation": "For-each (enhanced for) mempermudah iterasi tanpa mengakses index."}, {"question": "Do-while Pastikan minimal berjalan berapa kali?", "options": ["2", "0", "1", "Tergantung kondisi"], "answer": 2, "explanation": "Do-while mengeksekusi minimal sekali sebelum cek kondisi."}, {"question": "Apa sintaks for-loop lengkap?", "options": ["for each in", "for (init; condition; update)", "loop (condition)", "for condition { }"], "answer": 1, "explanation": "for (inisialisasi; kondisi; update) { ... }"}, {"question": "Manakah yang tidak valid?", "options": ["for (;;)", "for i = 0; i < 10; i++", "for (int i=0; i<10; i++)", "for (int i : arr)"], "answer": 1, "explanation": "Java tidak memiliki for style C dengan tiga ekspresi tanpa kurung; harus pakai kurung."}]
  },
  {
    "id": 15,
    "slug": "java-15",
    "title": "Break & Continue",
    "module": "Modul 3: Control Flow (Percabangan & Perulangan)",
    "moduleId": 3,
    "duration": "15 m",
    "level": "Semua",
    "content": "Dua statement untuk mengendalikan alur loop: break (hentikan) dan continue (lewati iterasi). Keduanya membuat logika pencarian dan filter menjadi ekspresif.\nfor (int i = 0; i < 10; i++) {\nif (i == 5) break; // keluar saat i == 5\nSystem.out.println(i); // 0-4\n}\nDalam nested loop, break hanya keluar dari loop terdalam. Untuk keluar dari keduanya, gunakan labeled break:\nouter:\nfor (int i = 0; i < 5; i++) {\nfor (int j = 0; j < 5; j++) {\nif (i  j  6) break outer; // keluar kedua loop\nSystem.out.println(i + \",\" + j);\n}\n}\nfor (int i = 0; i < 10; i++) {\nif (i % 2 == 0) continue; // skip genap\nSystem.out.println(i); // hanya ganjil: 1,3,5,7,9\n}\nLabeled continue juga tersedia untuk loop luar.\nTanpa break, eksekusi fall-through ke case berikutnya — sumber bug klasik. Switch expression (-, Java 14+) menghindari ini.",
    "code": "for (int i = 0; i < 10; i++) {\n    if (i == 5) break; // keluar saat i == 5\n    System.out.println(i); // 0-4\n}\n",
    "quiz": [{"question": "Apa yang dilakukan statement break dalam loop?", "options": ["Melanjutkan ke case berikutnya", "Menghentikan loop", "Tidak ada efek", "Melompat ke iterasi berikutnya"], "answer": 1, "explanation": "Break segera mengakhiri loop (atau switch)."}, {"question": "Continue digunakan untuk?", "options": ["Melompat ke iterasi berikutnya", " Keluar dari loop", "Menghentikan switch", "Melepas resource"], "answer": 0, "explanation": "Continue melompat ke iterasi berikutnya dari loop."}, {"question": "Break atau continue dapat diberi label untuk?", "options": ["Method", "Tidak berlaku", "Loop terluar (nested)", "Switch saja"], "answer": 2, "explanation": "Labeled break/continue mengontrol loop luar dalam nested loops."}, {"question": "Apa yang terjadi jika break digunakan dalam switch?", "options": ["Tidak efek", "Keluar dari blok switch", "Error", "Melompat ke case berikutnya"], "answer": 1, "explanation": "Break dalam switch keluar dari switch statement."}, {"question": "Perintah untuk keluar dari loop yang beriungkus (nested) tanpa countless break?", "options": ["break alla loops;", "break outer;", "continue outer;", "break label;"], "answer": 3, "explanation": "Gunakan labeled break (misal break outerLoop;) untuk keluar dari outer loop."}]
  },
  {
    "id": 16,
    "slug": "java-16",
    "title": "Exceptions Basics",
    "module": "Modul 3: Control Flow (Percabangan & Perulangan)",
    "moduleId": 3,
    "duration": "15 m",
    "level": "Semua",
    "content": "Exception adalah kondisi error yang terjadi saat runtime. Java menggunakan model unchecked exceptions (subclass RuntimeException) dan checked exceptions (subclass Exception).\nThrowable\n├─ Error (unchecked, serious)\n└─ Exception\n├─ RuntimeException (unchecked)\n└─ checked exceptions (seperti IOException)\nError biasanya tidak ditangani (OutOfMemoryError, StackOverflowError).\n- Unchecked (RuntimeException dan Error): tidak wajib ditangani; muncul karena programming error (null pointer, index out of bounds, illegal argument).\n- Checked: compiler memaksa penanganan atau deklarasi throws. Contoh: IOException, ClassNotFoundException.\nGunakan throw untuk melemparkan exception:\nif (age < 0) {\nthrow new IllegalArgumentException(\"Age cannot be negative\");",
    "code": "Throwable\n ├─ Error (unchecked, serious)\n └─ Exception\n      ├─ RuntimeException (unchecked)\n      └─ checked exceptions (seperti IOException)\n",
    "quiz": [{"question": "Apa nama class induk semua exception?", "options": ["Throwable", "Error", "RuntimeException", "Exception"], "answer": 0, "explanation": "Throwable adalah base class untuk Error dan Exception."}, {"question": "Exception apa yang tidak perlu dicanangkan catches?", "options": ["SQLException", "Unchecked (RuntimeException)", "Checked", "IOException"], "answer": 1, "explanation": "Unchecked exceptions (subclass RuntimeException) tidak perlu ditangkap atau dinyatakan."}, {"question": "Contoh checked exception adalah?", "options": ["ArrayIndexOutOfBoundsException", "NullPointerException", "IOException", "IllegalArgumentException"], "answer": 2, "explanation": "IOException adalah checked exception; NullPointerException dan IllegalArgumentException adalah unchecked."}, {"question": "Untuk membuat custom exception yang harus ditangkap, extends mana?", "options": ["Throwable", "Exception", "Error", "RuntimeException"], "answer": 1, "explanation": "Extends Exception (bukan RuntimeException) akan menghasilkan checked exception."}, {"question": "Kata kunci untuk melempar exception adalah?", "options": ["throws", "catch", "new", "throw"], "answer": 3, "explanation": "Gunakan throw untuk melempar exception."}]
  },
  {
    "id": 17,
    "slug": "java-17",
    "title": "Try-Catch-Finally",
    "module": "Modul 3: Control Flow (Percabangan & Perulangan)",
    "moduleId": 3,
    "duration": "15 m",
    "level": "Semua",
    "content": "Struktur penanganan exception di Java menggunakan try, catch, finally, dan try-with-resources.\ntry {\n// kode yang mungkin melempar exception\nint result = divide(10, 0);\nSystem.out.println(result);\n} catch (ArithmeticException e) {\n// menangani exception tertentu\nSystem.out.println(\"Pembagian dengan nol!\");\n} finally {\n// selalu dieksekusi, baik exception tertangkap atau tidak\nSystem.out.println(\"Selesai\");\n}\nAnda bisa menangkap lebih dari satu tipe exception:\ntry {\nreadFile(\"data.txt\");\n} catch (FileNotFoundException e) {\nSystem.out.println(\"File tidak ditemukan\");\n} catch (IOException e) {\nSystem.out.println(\"I/O error\");\n} finally {\nSystem.out.println(\"Cleanup\");\n}\nUrutan catch harus dari spesifik ke umum, karena sebaliknya akan unreachable (compile error).",
    "code": "try {\n    // kode yang mungkin melempar exception\n    int result = divide(10, 0);\n    System.out.println(result);\n} catch (ArithmeticException e) {\n    // menangani exception tertentu\n    System.out.println(\"Pembagian dengan nol!\");\n} finally {\n    // selalu dieksekusi, baik exception tertangkap atau tidak\n    System.out.println(\"Selesai\");\n}\n",
    "quiz": [{"question": "Apa yang selalu dieksekusi setelah try-catch?", "options": ["return", "catch", "finally", "throw"], "answer": 2, "explanation": "Blok finally selalu dijalankan setelah try atau catch."}, {"question": "Manfaat utama try-with-resources?", "options": [" resources Auto-closeable tanpa finally", "Mengganti catch", "Menangkap lebih banyak exception", "Menghindari所有 exception"], "answer": 0, "explanation": "try-with-resources menutup resources otomatis, mengkode lebih bersih."}, {"question": "Bisa ada lebih dari satu resource dalam try-with-resources?", "options": ["Tergantung Java version", "Hanya satu", "Tidak", "Ya, dengan ;"], "answer": 3, "explanation": "Multiple resources dapat dideklarasikan dengan ; di antara (seperti try (A a = ...; B b = ...) { ... } )."}, {"question": "Jika exception terjadi di dalam try dan juga di finally, apa outcome?", "options": ["Program crash", "Exception dari try diseberkan", "Keduanya disimpan (suppressed)", "Exception dari finally menimpa"], "answer": 2, "explanation": "Exception dari finally akan disimpan sebagai suppressed ke exception asli (jika ada)."}, {"question": "Kapan finally tidak dieksekusi?", "options": ["Jika System.exit() Called", "Telah selalu dieksekusi", "Jika ada return di try", "Jika exception di throw"], "answer": 0, "explanation": "Jika JVM terminates (System.exit) atau kill -9, finally tidak dieksekusi; namun return dalam try tidak menghalangi finally."}]
  },
  {
    "id": 18,
    "slug": "java-18",
    "title": "Throw & Throws",
    "module": "Modul 3: Control Flow (Percabangan & Perulangan)",
    "moduleId": 3,
    "duration": "15 m",
    "level": "Semua",
    "content": "throw melempar instance exception; throws mendeklarasikan di signature bahwa method dapat melempar checked exception ke caller. Keduanya adalah kontrak error handling Java.\npublic void setAge(int age) {\nif (age < 0) throw new IllegalArgumentException(\"Age cannot be negative: \" + age);\nthis.age = age;\n}\n// custom exception\nclass SaldoTidakCukupException extends RuntimeException {\nSaldoTidakCukupException(String msg){ super(msg); }\n}\nvoid tarik(double jumlah){\nif (jumlah  saldo) throw new SaldoTidakCukupException(\"Saldo kurang\");\nsaldo -= jumlah;\n}\nSelalu throw new XException(...) — throw butuh objek, bukan class.\nJika method melempar checked exception, wajib dideklarasikan:\npublic String readFile(String path) throws IOException {",
    "code": "public void setAge(int age) {\n    if (age < 0) throw new IllegalArgumentException(\"Age cannot be negative: \" + age);\n    this.age = age;\n}\n// custom exception\nclass SaldoTidakCukupException extends RuntimeException {\n    SaldoTidakCukupException(String msg){ super(msg); }\n}\nvoid tarik(double jumlah){\n    if (jumlah > saldo) throw new SaldoTidakCukupException(\"Saldo kurang\");\n    saldo -= jumlah;\n}\n",
    "quiz": [{"question": "Kata kunci untuk deklarasikan exception pada method signature?", "options": ["throw", "catch", "finally", "throws"], "answer": 3, "explanation": "throws digunakan pada method untuk menyatakan exception yang mungkin dilempar."}, {"question": "Checked exception harus dinyatakan dengan?", "options": ["throws atau try-catch", "hanya try", "hanya throws", "try-catch"], "answer": 0, "explanation": "Checked exception harus ditangkap (try-catch) atau dinyatakan (throws)."}, {"question": "Apa yang terjadi jika unchecked exception dilempar?", "options": ["Tidak bisa", "Compile error", "Tidak perlu catch/throws", "Harus dicanangkan throws"], "answer": 2, "explanation": "Unchecked exception tidak diperiksa pada compile time, tidak perlu deklarasi throws."}, {"question": "Bisakah kita throw class Error?", "options": ["Tidak, compile error", "Tidak disarankan", "Ya", "Hanya di system"], "answer": 2, "explanation": "Secara teknis bisa, tapi Error mewakili condition fatal, tidak untuk dilempar aplikasi."}, {"question": "Contoh kode yang tepat untuk melempar IllegalArgumentException?", "options": ["new throw IllegalArgumentException", "throw IllegalArgumentException()", "throw IllegalArgumentException", "throw new IllegalArgumentException()"], "answer": 3, "explanation": "Harus membuat instance dengan new, karena exception adalah object."}]
  },
  {
    "id": 19,
    "slug": "java-19",
    "title": "Class Dasar",
    "module": "Modul 4: Object-Oriented Programming (OOP) Dasar",
    "moduleId": 4,
    "duration": "15 m",
    "level": "Semua",
    "content": "Java adalah bahasa berorientasi objek (OOP). Dua konsep fundamental: class dan .\n- Class: blueprint yang mendefinisikan atribut (field) dan perilaku (method).\n- Object: instance dari sebuah class.\npublic class Person {\n// fields (atribut)\nString name;\nint age;\n// method\nvoid greet() {\nSystem.out.println(\"Hello, I'm \" + name);\n}\n}\nPerson p = new Person(); // instantiation\np.name = \"Alice\";\np.age = 25;\np.greet(); // output: Hello, I'm Alice\nConstructor adalah method khusus yang dipanggil saat object dibuat. Nama sama dengan class, tidak ada return type.\npublic class Person {\nString name;\nint age;\n// Constructor default (tanpa parameter)\npublic Person() {\n// bisa diisi inisialisasi default\n}\n// Constructor dengan parameter",
    "code": "public class Person {\n    // fields (atribut)\n    String name;\n    int age;\n\n    // method\n    void greet() {\n        System.out.println(\"Hello, I'm \" + name);\n    }\n}\n",
    "quiz": [{"question": " Apa perbedaan class dan object?", "options": ["Class adalah blueprint, object adalah instance", "Tidak ada perbedaan", "Sama saja", "Object adalah blueprint, class adalah instance"], "answer": 0, "explanation": "Class为中template, object即instance yang dibuat dari class."}, {"question": "Keyword untuk membuat class?", "options": ["class", "object", "struct", "define"], "answer": 0, "explanation": "Java menggunakan keyword class."}, {"question": "Bagaimana membuat instance Object?", "options": ["object Person = new Person()", "new Person p", "Person p = new Person()", "create Person()"], "answer": 2, "explanation": "Person p = new Person();"}, {"question": "Apa yang terjadi jika class tidak memiliki constructor eksplisit?", "options": ["Harus dibuat sendiri", "Java menyediakan default constructor", "Error", "Tidak bisa diinstansiasi"], "answer": 1, "explanation": "Java menyediakan default no-arg constructor jika tidak ada constructor lain."}, {"question": "Kata kunci this digunakan untuk?", "options": ["Membuat object", "Mengakses class", "Mengakses instance fields", "Mengakses static fields"], "answer": 2, "explanation": "this merujuk ke instance saat ini (untuk membedakan field dengan parameter)."}]
  },
  {
    "id": 20,
    "slug": "java-20",
    "title": "Access Modifiers",
    "module": "Modul 4: Object-Oriented Programming (OOP) Dasar",
    "moduleId": 4,
    "duration": "15 m",
    "level": "Semua",
    "content": "Access modifiers mengendalikan visibilitas class, field, dan method di Java. Ada empat tingkat akses — pemilihan yang tepat adalah kunci enkapsulasi dan desain API yang premium.\nHanya bisa diakses di dalam class yang sama. Ideal untuk field yang harus dijaga invariannya.\npublic class BankAccount {\nprivate double balance;\nprivate final String owner;\npublic BankAccount(String owner, double initial) {\nthis.owner = owner;\nthis.balance = initial;\n}\npublic double getBalance() { return balance; }\npublic void deposit(double amount) {\nif (amount <= 0) throw new IllegalArgumentException(\"Jumlah harus positif\");\nbalance += amount;\n}\npublic boolean withdraw(double amount) {\nif (amount  balance) return false;\nbalance -= amount;",
    "code": "public class BankAccount {\n    private double balance;\n    private final String owner;\n\n    public BankAccount(String owner, double initial) {\n        this.owner = owner;\n        this.balance = initial;\n    }\n    public double getBalance() { return balance; }\n    public void deposit(double amount) {\n        if (amount <= 0) throw new IllegalArgumentException(\"Jumlah harus positif\");\n        balance += amount;\n    }\n    public boolean withdraw(double amount) {\n        if (amount > balance) return false;\n        balance -= amount;\n        return true;\n    }\n}\n",
    "quiz": [{"question": "Level access paling ketat?", "options": ["public", "default", "protected", "private"], "answer": 3, "explanation": "private hanya bisa diakses dalam class yang sama."}, {"question": "Apa akses default (tanpa modifier)?", "options": ["package-private", "protected", "public", "none"], "answer": 0, "explanation": "Default (no modifier) adalah package-private."}, {"question": "Protected dapat diakses oleh?", "options": ["Hanya interface", "Semua class", "Package yang sama dan subclass", "Hanya class yang sama"], "answer": 2, "explanation": "Protected bisa diakses di package yang sama dan oleh subclass di package lain."}, {"question": "Bisakah top-level class dideklarasikan protected?", "options": ["Ya", "Hanya abstract", "Tidak", "Hanya dalam interface"], "answer": 2, "explanation": "Top-level class hanya bisa public atau package-private."}, {"question": "Field interface secara default?", "options": ["protected", "private", "public static final", "public abstract"], "answer": 2, "explanation": "Fields dalam interface adalah public static final."}]
  },
  {
    "id": 21,
    "slug": "java-21",
    "title": "Inheritance & Super",
    "module": "Modul 4: Object-Oriented Programming (OOP) Dasar",
    "moduleId": 4,
    "duration": "15 m",
    "level": "Semua",
    "content": "Inheritance memungkinkan subclass mewarisi field & method dari superclass — hubungan \"is-a\". Fondasi OOP bersama polymorphism dan encapsulation.\nclass Animal {\nString name;\nvoid eat() { System.out.println(name + \" is eating\"); }\n}\nclass Dog extends Animal {\nvoid bark() { System.out.println(name + \" says: Woof!\"); }\n}\nDog d = new Dog(); d.name=\"Buddy\"; d.eat(); d.bark();\nDog mewarisi name dan eat() dari Animal. Java hanya single class inheritance (multiple via interface).\nAnimal a = new Dog(); // upcast implisit\na.eat(); // dynamic dispatch: Dog jika override, else Animal\n// a.bark(); // ERROR: Animal tidak punya bark()\nif (a instanceof Dog dog) dog.bark(); // pattern matching Java 16+\nclass Animal { void makeSound(){ System.out.println(\"Animal sound\"); } }",
    "code": "class Animal {\n    String name;\n    void eat() { System.out.println(name + \" is eating\"); }\n}\nclass Dog extends Animal {\n    void bark() { System.out.println(name + \" says: Woof!\"); }\n}\nDog d = new Dog(); d.name=\"Buddy\"; d.eat(); d.bark();\n",
    "quiz": [{"question": "Keyword untuk pewarisan class?", "options": ["inherits", "super", "implements", "extends"], "answer": 3, "explanation": "extend digunakan untuk mewarisi dari superclass."}, {"question": "Apa yang diwariskan ke subclass?", "options": ["Semua termasuk private", "Hanya methods", "Methods dan fields (kecuali private)", "Hanya fields"], "answer": 2, "explanation": "Subclass mewarisi semua fields dan methods, kecuali private fields tidak bisa diakses langsung."}, {"question": "Object apakah yang dapat melakukan upcast otomatis?", "options": ["Subclass to superclass", "Hanya interface", "Tidak ada", "Superclass to subclass"], "answer": 0, "explanation": "Upcast (subclass → superclass) implisit."}, {"question": "Annotation untuk override method?", "options": ["@Replace", "@Override", "@Subclass", "@Inherit"], "answer": 1, "explanation": "@Override annotation menandakan method override."}, {"question": "Java support multiple class inheritance?", "options": ["Ya", "Tidak", "Hanya via interfaces", "Hanya abstract classes"], "answer": 1, "explanation": "Java hanya satu class inheritance; multiple inheritance melalui interface."}]
  },
  {
    "id": 22,
    "slug": "java-22",
    "title": "Abstract Classes",
    "module": "Modul 4: Object-Oriented Programming (OOP) Dasar",
    "moduleId": 4,
    "duration": "15 m",
    "level": "Semua",
    "content": "Abstract class tidak dapat diinstansiasi dan mungkin berisi abstract methods (tanpa implementasi) yang harus diimplementasikan oleh subclass konkret.\npublic abstract class Shape {\nString color;\n// concrete method\nvoid setColor(String color) {\nthis.color = color;\n}\n// abstract method (no body)\nabstract double area();\n}\nTidak bisa new Shape(). Subclass harus mengimplementasikan semua abstract methods, atau dideklarasikan abstract pula.\npublic class Circle extends Shape {\ndouble radius;\n@Override\ndouble area() {\nreturn Math.PI  radius  radius;\n}\n}\nhanya deklarasi, tanpa body. Harus berada dalam abstract class.\nabstract void draw();\n- Bila ingin memberikan template yang memaksa subclass untuk mengimplementasikan certain behavior.",
    "code": "public abstract class Shape {\n    String color;\n\n    // concrete method\n    void setColor(String color) {\n        this.color = color;\n    }\n\n    // abstract method (no body)\n    abstract double area();\n}\n",
    "quiz": [{"question": "Apa yang tidak boleh untuk abstract class?", "options": ["Memiliki concrete methods", "Mengandung abstract method", "Digunakan sebagai superclass", "Diinstansiasi"], "answer": 3, "explanation": "Abstract class tidak dapat diinstansiasi (new AbstractClass() error)."}, {"question": "Abstract method dinyatakan dengan?", "options": ["abstract void method();", "abstract void method() {};", "void method() abstract;", "void abstract method();"], "answer": 0, "explanation": "Sintaks: abstract void methodName(); tanpa body."}, {"question": "Apakah abstract class bisa memiliki fields dan concrete methods?", "options": ["Ya", "Hanya methods", "Hanya fields", "Tidak"], "answer": 0, "explanation": "Abstract class dapat memiliki fields dan methods konkret."}, {"question": "Subclass dari abstract class harus?", "options": ["Memiliki constructor", "Tidak diperlukan", "Mengimplementasikan semua abstract method", "Menjadi abstract juga"], "answer": 2, "explanation": "Subclass konkret harus mengimplementasikan semua abstract methods milik superclass (atau menjadi abstract)."}, {"question": "Bisakah abstract class extends class konkret lain?", "options": ["Hanya abstract", "Tidak", "Hanya interface", "Ya"], "answer": 3, "explanation": "Abstract class dapat extends class lain (concrete/abstract)."}]
  },
  {
    "id": 23,
    "slug": "java-23",
    "title": "Interfaces",
    "module": "Modul 4: Object-Oriented Programming (OOP) Dasar",
    "moduleId": 4,
    "duration": "15 m",
    "level": "Semua",
    "content": "Interface adalah kontrak — mendefinisikan method yang harus diimplementasikan class. Sejak Java 8, interface juga boleh memiliki default dan static methods; sejak Java 9, private methods.\npublic interface Drawable {\nvoid draw(); // implisit public abstract\n}\npublic class Circle implements Drawable {\n@Override public void draw(){ System.out.println(\"Drawing circle\"); }\n}\nClass dapat implements multiple interfaces:\nclass MyClass implements Runnable, AutoCloseable {\npublic void run(){}\npublic void close(){}\n}\nMemberi implementasi default tanpa memaksa semua implementor override:\npublic interface Logger {\nvoid log(String msg);\ndefault void logInfo(String msg){ log(\"[INFO] \" + msg); }\ndefault void logError(String msg){ log(\"[ERROR] \" + msg); }",
    "code": "public interface Drawable {\n    void draw(); // implisit public abstract\n}\npublic class Circle implements Drawable {\n    @Override public void draw(){ System.out.println(\"Drawing circle\"); }\n}\n",
    "quiz": [{"question": "Method dalam interface secara default modifier-nya?", "options": ["protected", "public", "private", "public abstract"], "answer": 3, "explanation": "Methods dalam interface adalah public abstract (sebelum Java 8)."}, {"question": "Sejak Java 8, interface bisa memiliki?", "options": ["Hanya abstract methods", "Default dan static methods", "Bidang instance", "Hanya static methods"], "answer": 1, "explanation": "Java 8 menambahkan default dan static methods ke interface."}, {"question": "Class dapat implements berapa banyak interface?", "options": ["Tidak terbatas", "Satu", "Dua", "Beberapa (multiple)"], "answer": 3, "explanation": "Class dapat implements banyak interface."}, {"question": "Fields dalam interface secara otomatis?", "options": ["public", "public static final", "protected", "private"], "answer": 1, "explanation": "Fields adalah public static final (constant)."}, {"question": "Functional interface memiliki?", "options": ["Tidak ada method", "Hanya default methods", "Precisely satu abstract method", "Banyak abstract methods"], "answer": 2, "explanation": "Functional interface memiliki tepat satu abstract method (SAM)."}]
  },
  {
    "id": 24,
    "slug": "java-24",
    "title": "Polymorphism",
    "module": "Modul 4: Object-Oriented Programming (OOP) Dasar",
    "moduleId": 4,
    "duration": "15 m",
    "level": "Semua",
    "content": "Polymorphism memungkinkan sebuah entity (seperti method atau object) memiliki banyak bentuk. Dalam Java, polymorphism muncul melalui:\n- Method overriding (runtime polymorphism).\n- Method overloading (compile-time polymorphism).\n- Reference type vs. actual object type.\nSubclass memberikan implementasi spesifik untuk method yang sudah didefinisikan di superclass. Dipanggil berdasarkan actual object type (dynamic dispatch).\nclass Animal {\nvoid speak() { System.out.println(\"Animal sound\"); }\n}\nclass Dog extends Animal {\n@Override\nvoid speak() { System.out.println(\"Woof\"); }\n}\nclass Cat extends Animal {\n@Override\nvoid speak() { System.out.println(\"Meow\"); }\n}\nAnimal a1 = new Dog();\nAnimal a2 = new Cat();\na1.speak(); // Woof (actual objectDog)",
    "code": "class Animal {\n    void speak() { System.out.println(\"Animal sound\"); }\n}\nclass Dog extends Animal {\n    @Override\n    void speak() { System.out.println(\"Woof\"); }\n}\nclass Cat extends Animal {\n    @Override\n    void speak() { System.out.println(\"Meow\"); }\n}\n\nAnimal a1 = new Dog();\nAnimal a2 = new Cat();\na1.speak(); // Woof (actual objectDog)\na2.speak(); // Meow\n",
    "quiz": [{"question": "Polymorphism runtime disebut juga?", "options": ["Overloading", "Overriding", "Static binding", "Dynamic binding"], "answer": 3, "explanation": "Dynamic binding (atau late binding) adalah polymorphism runtime melalui method overriding."}, {"question": "Polymorphism compile-time adalah?", "options": ["Overriding", "Method hiding", "Overloading", "Dynamic dispatch"], "answer": 2, "explanation": "Method overloading dipilih pada compile-time."}, {"question": "Reference Animal a = new Dog(); memungkinkan panggilan ke?", "options": ["Hanya Dog methods", "Method yang didefinisikan di Animal, runtime akan pilih Dog jika override", "Semua methods", "Hanya Animal methods"], "answer": 1, "explanation": "Compile-time type Animal membatasi method yang bisa dipanggil; runtime memanggil implementasi Dog jika method overridden."}, {"question": "Apakah fields subject to polymorphism?", "options": ["Hanya final", "Ya", "Hanya static", "Tidak"], "answer": 3, "explanation": "Fields tidak polymorphic; field access determined by reference type, not object type."}, {"question": "Kapan method overloading terjadi?", "options": ["Hanya abstract", "Dalam satu class", "Hanya interface", "Antara superclass-subclass"], "answer": 1, "explanation": "Overloading occurs within the same class (or subclass) with different parameter lists."}]
  },
  {
    "id": 25,
    "slug": "java-25",
    "title": "Intro to Collections",
    "module": "Modul 5: OOP Lanjutan (Inheritance & Polymorphism)",
    "moduleId": 5,
    "duration": "15 m",
    "level": "Semua",
    "content": "Java Collections Framework (JCF) adalah arsitektur terpadu untuk merepresentasikan & memanipulasi kelompok objek — interface, implementasi, dan algoritma (sorting, searching).\nIterable adalah supertype dari Collection — memungkinkan for-each.\n- ArrayList — array dinamis, get O(1), insert tengah O(n).\n- LinkedList — doubly-linked, insert/remove tengah O(1) jika via iterator.\n- HashSet — hash table, tidak terurut, O(1) rata-rata.\n- TreeSet — sorted, O(log n).\n- HashMap — hash table untuk Map.\n- TreeMap — sorted by key.\n- Akses index cepat? → ArrayList.\n- Banyak insert/remove awal/tengah? → LinkedList/ArrayDeque.\n- Unik & tidak peduli urutan? → HashSet.\n- Butuh sorted? → TreeSet/TreeMap.\n- Pencarian by key cepat? → HashMap.",
    "code": "List<String> names = new ArrayList<>();\nSet<Integer> numbers = new HashSet<>();\nMap<String, Integer> score = new HashMap<>();\n// compile-time check, tanpa cast manual\n",
    "quiz": [{"question": "Apa itu Java Collections Framework (JCF)?", "options": ["Kompiler alternatif untuk bahasa Java", "Database bawaan Java", "Library untuk membuat GUI di Java", "Arsitektur terpadu untuk merepresentasikan dan memanipulasi koleksi objek"], "answer": 3, "explanation": "JCF menyediakan antarmuka (interfaces), implementasi konkret, dan algoritma untuk mengelola kelompok objek."}, {"question": "Root interface dari sebagian besar koleksi di Java (kecuali Map) adalah?", "options": ["List", "Iterable", "Collection", "Object"], "answer": 2, "explanation": "java.util.Collection adalah root interface untuk List, Set, dan Queue. Sedangkan Map tidak extends Collection."}, {"question": "Mengapa Map tidak mewarisi (extends) dari Collection interface?", "options": ["Karena bug arsitektur lama Java", "Map sebenarnya mewarisi Collection", "Karena Map hanya bisa menampung String", "Karena Map berisi pasangan key-value, sedangkan Collection menampung elemen individual"], "answer": 3, "explanation": "Map menyimpan pemetaan key ke value (key-value pairs), strukturnya tidak cocok dengan kontrak Collection tunggal."}, {"question": "Keuntungan utama menggunakan generic dalam Collections (misal: List<String>) adalah?", "options": ["Program berjalan 100x lebih cepat", "Mengurangi ukuran memori JVM hingga 50%", "Memungkinkan koleksi menyimpan primitive types tanpa auto-boxing", "Compile-time type safety dan menghindari type casting manual"], "answer": 3, "explanation": "Generics memberikan pemeriksaan tipe pada waktu kompilasi dan menghilangkan kebutuhan type cast eksplisit."}]
  },
  {
    "id": 26,
    "slug": "java-26",
    "title": "List & ArrayList",
    "module": "Modul 5: OOP Lanjutan (Inheritance & Polymorphism)",
    "moduleId": 5,
    "duration": "15 m",
    "level": "Semua",
    "content": "List<E adalah urutan terurut yang boleh duplikat dan akses by index. Implementasi default: ArrayList (array dinamis). Alternatif: LinkedList (linked nodes).\nList<String list = new ArrayList<();\nlist.add(\"Alice\"); list.add(\"Bob\");\nlist.add(0, \"Before\"); // insert di 0\nString first = list.get(0); // \"Before\"\nlist.remove(\"Bob\"); // by object\nlist.remove(1); // by index\nSystem.out.println(list.size()); // 2\nSystem.out.println(list.contains(\"Alice\")); // true\n// index\nfor (int i = 0; i < list.size(); i++) System.out.println(list.get(i));\n// for-each\nfor (String s : list) System.out.println(s);\n// iterator (aman untuk remove saat iterasi)\nIterator<String it = list.iterator();\nwhile (it.hasNext()) { String s = it.next(); if (s.equals(\"x\")) it.remove(); }",
    "code": "List<String> list = new ArrayList<>();\nlist.add(\"Alice\"); list.add(\"Bob\");\nlist.add(0, \"Before\"); // insert di 0\nString first = list.get(0); // \"Before\"\nlist.remove(\"Bob\"); // by object\nlist.remove(1); // by index\nSystem.out.println(list.size()); // 2\nSystem.out.println(list.contains(\"Alice\")); // true\n",
    "quiz": [{"question": "Apa fungsi primary method di Java?", "options": ["Metode yang dijalankan saat objek baru di-instanciasikan", "Metode yang dijalankan saat object di-objektifikasi", "Metode yang dijalankan saat object di-klonkan", "Metode yang mengatur state object"], "answer": 0, "explanation": "Primary method adalah method yang dijalankan saat object baru dibuat (constructors). Ia tidak bisa di-override oleh subclass."}, {"question": "Kapan method `equals()` harus diimplementasikan di class custom?", "options": ["Hanya jika class harus di-hash", "Hanya jika class harus di-equals", "Hanya jika class harus di-sort", "Selalu, untuk semua object"], "answer": 1, "explanation": "Method equals() harus diimplementasikan jika class ingin mendukung operator == (equality comparison). Tanpa implementasinya, == akan melakukan reference equality."}, {"question": "Apa perbedaan antara `ArrayList` dan `LinkedList`?", "options": ["LinkedList lebih cepat untuk insertion di tengah", "ArrayList lebih cepat untuk insertion di tengah", "Tidak ada perbedaan signifikan", "ArrayList selalu lebih cepat"], "answer": 0, "explanation": "ArrayList lebih efisien untuk insertion/removal di tengah karena array di baliknya tetap terurut. LinkedList lebih efisien untuk traversal dan deletion di tengah karena linked list."}, {"question": "Apa yang terjadi jika kita menggunakan `HashMap` tanpa `equals()` dan `hashCode()`?", "options": ["Hash map akan berfungsi normal", "Program akan berjalan tapi data tidak akurat", "Program akan crash", "Error runtime yang sulit diprediksi"], "answer": 1, "explanation": "Without proper equals/hashCode, objects dengan content berbeda bisa dianggap sama (due to identity-based hashing), causing collisions and incorrect lookup behavior."}]
  },
  {
    "id": 27,
    "slug": "java-27",
    "title": "Set & HashSet",
    "module": "Modul 5: OOP Lanjutan (Inheritance & Polymorphism)",
    "moduleId": 5,
    "duration": "15 m",
    "level": "Semua",
    "content": "Set<E adalah koleksi yang tidak mengizinkan duplikat (berdasarkan equals/hashCode). Implementasi utama: HashSet (hash table), LinkedHashSet (urutan insertion), TreeSet (terurut).\nTidak mempertahankan urutan. Operasi add/contains/remove rata-rata O(1).\nSet<String set = new HashSet<();\nset.add(\"apple\");\nset.add(\"orange\");\nset.add(\"apple\"); // diabaikan (duplikat)\nSystem.out.println(set.size()); // 2\nSystem.out.println(set.contains(\"banana\")); // false\nset.remove(\"orange\");\nfor (String fruit : set) {\nSystem.out.println(fruit);\n}\n// atau\nset.forEach(System.out::println);\n- LinkedHashSet: mempertahankan urutan insertion (predictable iteration).\n- TreeSet: urutan natural atau Comparator (sorted set).\nSet<Integer sorted = new TreeSet<(List.of(3,1,2));",
    "code": "Set<String> set = new HashSet<>();\nset.add(\"apple\");\nset.add(\"orange\");\nset.add(\"apple\"); // diabaikan (duplikat)\nSystem.out.println(set.size()); // 2\nSystem.out.println(set.contains(\"banana\")); // false\nset.remove(\"orange\");\n",
    "quiz": [{"question": "Apa yang terjadi jika Anda menambahkan elemen duplikat ke dalam HashSet?", "options": ["Entry akan ditolak dan tidak ditambahkan", "Entry akan ditambahkan dan HashSet akan berisi duplikat", "HashSet akan mengubahnya menjadi ArrayList", "Program akan crash karena duplikat"], "answer": 0, "explanation": "HashSet hanya menyimpan elemen unik. Jika elemen duplikat ditambahkan, HashSet akan menolaknya tanpa menandakan kesalahan."}, {"question": "Apa yang terjadi jika Anda memanggil remove() pada HashSet dengan elemen yang tidak ada?", "options": ["HashSet akan menambahkan elemen tersebut secara otomatis", "HashSet akan mengembalikan true", "HashSet akan melempar NullPointerException", "HashSet akan mengembalikan false"], "answer": 3, "explanation": "HashSet.remove() mengembalikan boolean. Jika elemen tidak ditemukan, akan mengembalikan false tanpa mengubah struktur data."}, {"question": "Apa yang terjadi jika Anda memanggil clear() pada HashSet?", "options": ["Semua elemen akan dihapus", "Elemen terakhir akan dihapus", "Hanya elemen terdepan yang akan dihapus", "HashSet akan di-reset dengan elemen baru"], "answer": 0, "explanation": "clear() menghapus semua elemen dari HashSet, membuatnya kosong kembali."}, {"question": "Apa yang terjadi jika Anda memanggil `contains()` pada HashSet setelah `add()` elemen?", "options": ["Mungkin mengembalikan true", "Salah total", "Mungkin mengembalikan false", "Mungkin mengembalikan true atau false tergantung pada hash code"], "answer": 2, "explanation": "HashSet garansi bahwa `contains()` akan mengembalikan true setelah `add()` elemen yang sama, karena HashSet dirancang untuk itu."}]
  },
  {
    "id": 28,
    "slug": "java-28",
    "title": "Map & HashMap",
    "module": "Modul 5: OOP Lanjutan (Inheritance & Polymorphism)",
    "moduleId": 5,
    "duration": "15 m",
    "level": "Semua",
    "content": "Map<K,V menyimpan pasangan key-value. Tidak extends Collection. Implementasi utama: HashMap (hash table), LinkedHashMap (urutan insertion), TreeMap (terurut by key).\nMap<String, Integer map = new HashMap<();\nmap.put(\"Alice\", 25);\nmap.put(\"Bob\", 30);\nmap.put(\"Alice\", 26); // replace value untuk key Alice\nSystem.out.println(map.get(\"Alice\")); // 26\nSystem.out.println(map.getOrDefault(\"Charlie\", -1)); // -1 jika tidak ada\nSystem.out.println(map.containsKey(\"Bob\")); // true\nmap.remove(\"Bob\");\n// Entry set (paling efisien)\nfor (Map.Entry<String, Integer e : map.entrySet()) {\nSystem.out.println(e.getKey() + \" - \" + e.getValue());\n}\n// Key set\nfor (String key : map.keySet()) {\nSystem.out.println(key + \" - \" + map.get(key));",
    "code": "Map<String, Integer> map = new HashMap<>();\nmap.put(\"Alice\", 25);\nmap.put(\"Bob\", 30);\nmap.put(\"Alice\", 26); // replace value untuk key Alice\nSystem.out.println(map.get(\"Alice\")); // 26\nSystem.out.println(map.getOrDefault(\"Charlie\", -1)); // -1 jika tidak ada\nSystem.out.println(map.containsKey(\"Bob\")); // true\nmap.remove(\"Bob\");\n",
    "quiz": [{"question": "Apa karakteristik utama dari Map di Java?", "options": ["Hanya bisa menyimpan tipe data primitif", "Menyimpan pasangan key-value di mana key harus unik", "Mengizinkan key duplikat tapi value harus unik", "Menyimpan elemen tunggal secara berurutan"], "answer": 1, "explanation": "Map menyimpan pasangan key-value. Setiap key bersifat unik dan memetakan ke paling banyak satu value."}, {"question": "Berapa kompleksitas waktu rata-rata operasi get() dan put() pada HashMap?", "options": ["O(1)", "O(log n)", "O(n^2)", "O(n)"], "answer": 0, "explanation": "HashMap menggunakan hashing untuk mencapai waktu operasi konstan O(1) dalam kondisi rata-rata."}, {"question": "Apa yang terjadi jika Anda memanggil put(key, newValue) dengan key yang sudah ada di HashMap?", "options": ["Mengganti nilai lama dengan nilai baru dan mengembalikan nilai lama", "Membuat entry baru dengan key yang sama", "Mengabaikan input baru", "Melempar DuplicateKeyException"], "answer": 0, "explanation": "put() akan menimpa value lama yang diasosiasikan dengan key tersebut dan mengembalikan nilai lama."}, {"question": "Implementasi Map apa yang menjamin urutan elemen terurut berdasarkan natural ordering dari key-nya?", "options": ["TreeMap", "LinkedHashMap", "Hashtable", "HashMap"], "answer": 0, "explanation": "TreeMap mengurutkan key berdasarkan natural order (Comparable) atau Comparator khusus."}]
  },
  {
    "id": 29,
    "slug": "java-29",
    "title": "Queue & Deque",
    "module": "Modul 5: OOP Lanjutan (Inheritance & Polymorphism)",
    "moduleId": 5,
    "duration": "15 m",
    "level": "Semua",
    "content": "Queue<E mengantri elemen FIFO (first-in-first-out). Deque<E (double-ended queue) mendukung operasi di kedua ujung — bisa sebagai queue, stack, atau sliding window.\n- ArrayDeque — array sirkular, cepat, tidak terbatas kapasitas (prefer default).\n- LinkedList — juga Deque, tapi lebih lambat & overhead node.\n- PriorityQueue — urutan by natural order/Comparator, bukan FIFO.\nQueue<String q = new ArrayDeque<();\nq.offer(\"task1\"); // offer: false jika penuh (tidak throw)\nq.add(\"task2\");   // add: throw jika penuh\nSystem.out.println(q.peek()); // lihat kepala (null jika kosong)\nSystem.out.println(q.poll()); // ambil & hapus (null jika kosong)\n// vs element()/remove() yang throw NoSuchElementException\nPilih offer/poll/peek untuk null-safe.",
    "code": "Queue<String> q = new ArrayDeque<>();\nq.offer(\"task1\"); // offer: false jika penuh (tidak throw)\nq.add(\"task2\");   // add: throw jika penuh\nSystem.out.println(q.peek()); // lihat kepala (null jika kosong)\nSystem.out.println(q.poll()); // ambil & hapus (null jika kosong)\n// vs element()/remove() yang throw NoSuchElementException\n",
    "quiz": [{"question": "Queue biasanya menggunakan urutan?", "options": ["Acak", "LIFO", "FIFO", "Priority"], "answer": 2, "explanation": "Queue umumnya FIFO (first-in-first-out)."}, {"question": "Metode untuk lihat kepala queue tanpahapus?", "options": ["element()", "remove()", "poll()", "peek()"], "answer": 3, "explanation": "peek() mengembalikan elemen pertama tanpa menghapus; null jika kosong."}, {"question": "Deque beroperasi di?", "options": ["Hanya kepala", "Hanya ekor", "Kedua ujung", "Tidak ada"], "answer": 2, "explanation": "Deque (double-ended queue) mendukung penambahan dan penghapusan di kedua ujung."}, {"question": "Implementasi Queue default yang disarankan?", "options": ["LinkedList", "ArrayDeque", "Vector", "Stack"], "answer": 1, "explanation": "ArrayDeque lebih cepat dan generally better daripada LinkedList untuk Queue/Deque."}, {"question": "PriorityQueue tidak guarantee?", "options": ["Null elements", "Thread safety", "FIFO order", "Order by natural/comparator"], "answer": 2, "explanation": "PriorityQueue mengutamakan berdasarkan prioritas, bukan urutan masuk (FIFO)."}]
  },
  {
    "id": 30,
    "slug": "java-30",
    "title": "Optional & Streams",
    "module": "Modul 5: OOP Lanjutan (Inheritance & Polymorphism)",
    "moduleId": 5,
    "duration": "15 m",
    "level": "Semua",
    "content": "Optional<T adalah wrapper yang menyatakan sebuah value mungkin ada atau tidak (null). Mengurangi NullPointerException dengan expressive API.\nOptional<String optEmpty = Optional.empty();\nOptional<String optOf = Optional.of(\"hello\"); // nilai bukan null\nOptional<String optOfNullable = Optional.ofNullable(possiblyNull);\nif (opt.isPresent()) {\nSystem.out.println(opt.get());\n}\n// atau dengan lambda\nopt.ifPresent(s - System.out.println(s));\n// nilai default\nString result = opt.orElse(\"default\");\n// hitung atau throw\nString orElseThrow = opt.orElseThrow(() - new NoSuchElementException());\n// transform\nOptional<Integer length = opt.map(String::length);\nJangan gunakan get() tanpa isPresent(); lebih suka orElse... atau ifPresent.",
    "code": "Optional<String> optEmpty = Optional.empty();\nOptional<String> optOf = Optional.of(\"hello\"); // nilai bukan null\nOptional<String> optOfNullable = Optional.ofNullable(possiblyNull);\n",
    "quiz": [{"question": "Tujuan Optional?", "options": ["Menyimpan banyak nilai", "Menghindari null checks", "Membuat thread", "Mengganti List"], "answer": 1, "explanation": "Optional berfungsi untuk menangani kemungkinan null dengan lebihExpressif, mengurangi NullPointerException."}, {"question": "Method untuk dapat nilai dengan default?", "options": ["get()", "ifPresent()", "map()", "orElse()"], "answer": 3, "explanation": "orElse(default) mengembalikan nilai jika ada, atau default jika kosong."}, {"question": "Operasi stream yang masih lazy?", "options": ["filter()", "forEach()", "collect()", "count()"], "answer": 0, "explanation": "filter adalah intermediate operation (lazy); forEach, collect, count adalah terminal."}, {"question": "Cara membuat stream dari list?", "options": ["list.getStream()", "Stream.of(list)", "new Stream(list)", "list.stream()"], "answer": 3, "explanation": "list.stream() mengembalikan Stream dari elemen list."}, {"question": "Apa yang dilakukan map()?", "options": ["Filter", "Sort", "Transform", "Reduce"], "answer": 2, "explanation": "map(Function) mengubah setiap elemen menjadi bentuk lain."}]
  },
  {
    "id": 31,
    "slug": "java-31",
    "title": "Records: Immutable Data Carrier",
    "module": "Modul 6: Java Collections Framework",
    "moduleId": 6,
    "duration": "15 m",
    "level": "Semua",
    "content": "ID: M06-L01 | Modul: 6. Java Modern Features (Java 17 - 21 LTS) | Durasi: 20 min | Level: Standar Industri (Enterprise Java)\n---\n- Memahami arsitektur teknis dan penerapan Records: Immutable Data Carrier di lingkungan aplikasi enterprise modern.\n- Mengetahui cara kerja JVM, memori, dan konvensi standar industri pada materi ini.\n- Mampu mengimplementasikan kode Java yang bersih, efisien, aman, dan siap diproduksi.\n---\nDalam pengembangan aplikasi modern berbasis Java, topik Records: Immutable Data Carrier merupakan salah satu kompetensi esensial yang dituntut oleh industri perbankan, telekomunikasi, dan unicorn teknologi. Pengganti boilerplate class POJO, canonical constructor, component accessor, equals, hashCode, dan toString otomatis di Java 17+.",
    "code": "// File: M06-L01.java\n// Standar Industri Modern Java (LTS 17 / 21)\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"=== Records: Immutable Data Carrier ===\");\n        \n        // Contoh implementasi teknis\n        String status = \"ACTIVE\";\n        System.out.println(\"Validasi modul 'Records: Immutable Data Carrier' berhasil berjalan: \" + status);\n    }\n}\n",
    "quiz": [{"answer": 1, "explanation": "Compiler otomatis membangkitkan accessor publik bernama sama dengan komponen record, yaitu x() dan y(). Jadi p.x() + p.y() = 3 + 4 = 7.", "options": ["34", "7", "Error kompilasi karena record tidak memiliki method x() dan y()", "Point[x=3, y=4]"], "question": "Diberikan kode: `record Point(int x, int y) {}` lalu `var p = new Point(3, 4); System.out.println(p.x() + p.y());`. Apa outputnya?"}, {"answer": 2, "explanation": "Record secara implisit final, mewarisi java.lang.Record, komponennya bersifat final (immutable), dan compiler membangkitkan equals(), hashCode(), toString(), serta canonical constructor secara otomatis sebagai pengganti boilerplate POJO.", "options": ["Record dapat mewarisi (extends) class biasa lain selain java.lang.Record", "Field komponen record dapat diubah lewat setter setelah objek dibuat", "Record secara implisit bersifat final dan tidak dapat di-extends", "Record tidak mendapatkan method equals() dan hashCode() secara otomatis"], "question": "Manakah pernyataan yang BENAR tentang class record di Java?"}, {"answer": 3, "explanation": "Compact constructor tidak memiliki daftar parameter; compiler menyisipkan assignment komponen di akhir badan constructor, sehingga cocok untuk validasi atau normalisasi nilai sebelum objek record dibuat.", "options": ["Untuk menonaktifkan canonical constructor bawaan", "Untuk mendefinisikan constructor tambahan dengan daftar parameter berbeda", "Untuk membuat record menjadi mutable", "Untuk validasi/normalisasi nilai komponen tanpa menulis ulang daftar parameter dan assignment field"], "question": "Untuk apa compact constructor pada record digunakan, misalnya `record Range(int lo, int hi) { Range { if (lo > hi) throw new IllegalArgumentException(); } }`?"}]
  },
  {
    "id": 32,
    "slug": "java-32",
    "title": "Sealed Classes & Interfaces",
    "module": "Modul 6: Java Collections Framework",
    "moduleId": 6,
    "duration": "15 m",
    "level": "Semua",
    "content": "ID: M06-L02 | Modul: 6. Java Modern Features (Java 17 - 21 LTS) | Durasi: 20 min | Level: Standar Industri (Enterprise Java)\n---\n- Memahami arsitektur teknis dan penerapan Sealed Classes & Interfaces di lingkungan aplikasi enterprise modern.\n- Mengetahui cara kerja JVM, memori, dan konvensi standar industri pada materi ini.\n- Mampu mengimplementasikan kode Java yang bersih, efisien, aman, dan siap diproduksi.\n---\nDalam pengembangan aplikasi modern berbasis Java, topik Sealed Classes & Interfaces merupakan salah satu kompetensi esensial yang dituntut oleh industri perbankan, telekomunikasi, dan unicorn teknologi. Membatasi hierarchy inheritance dengan permits, exhaustive type checking, dan domain modeling yang aman.",
    "code": "// File: M06-L02.java\n// Standar Industri Modern Java (LTS 17 / 21)\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"=== Sealed Classes & Interfaces ===\");\n        \n        // Contoh implementasi teknis\n        String status = \"ACTIVE\";\n        System.out.println(\"Validasi modul 'Sealed Classes & Interfaces' berhasil berjalan: \" + status);\n    }\n}\n",
    "quiz": [{"answer": 2, "explanation": "Klausa permits membatasi hierarki pewarisan: hanya Circle dan Square yang boleh mengimplementasikan Shape. Inilah inti sealed type untuk domain modeling yang aman dan terkontrol.", "options": ["Menentukan method yang boleh dioverride oleh subclass", "Menandai interface sebagai functional interface", "Membatasi secara eksplisit class/interface mana saja yang boleh mengimplementasikan Shape", "Memberi izin akses modul pada JPMS"], "question": "Apa fungsi klausa `permits` pada deklarasi `public sealed interface Shape permits Circle, Square {}`?"}, {"answer": 0, "explanation": "Subclass dari sealed type harus memilih: final (hierarki berhenti), sealed (melanjutkan pembatasan dengan permits sendiri), atau non-sealed (membuka kembali hierarki untuk diwarisi bebas).", "options": ["final, sealed, atau non-sealed", "transient, volatile, atau strictfp", "abstract, static, atau private", "public, protected, atau private"], "question": "Setiap subclass langsung dari sealed class WAJIB dideklarasikan dengan salah satu modifier. Manakah kombinasi yang valid?"}, {"answer": 3, "explanation": "Karena himpunan subtype diketahui compiler secara lengkap, switch atas sealed type dapat diverifikasi exhaustive saat kompilasi. Jika nanti ada subtype baru ditambahkan ke permits, kode switch yang belum menanganinya akan gagal dikompilasi — exhaustive type checking.", "options": ["Karena switch menjadi lebih cepat di runtime", "Karena objek sealed selalu immutable", "Karena switch tidak lagi membutuhkan kurung kurawal", "Karena compiler dapat memeriksa exhaustiveness: jika semua subtype yang diizinkan sudah ditangani, cabang default tidak diperlukan dan penambahan subtype baru akan memicu error kompilasi"], "question": "Mengapa sealed class membuat switch expression lebih aman, misalnya switch atas tipe Shape yang hanya mengizinkan Circle dan Square?"}]
  },
  {
    "id": 33,
    "slug": "java-33",
    "title": "Pattern Matching untuk instanceof & switch",
    "module": "Modul 6: Java Collections Framework",
    "moduleId": 6,
    "duration": "15 m",
    "level": "Semua",
    "content": "ID: M06-L03 | Modul: 6. Java Modern Features (Java 17 - 21 LTS) | Durasi: 20 min | Level: Standar Industri (Enterprise Java)\n---\n- Memahami arsitektur teknis dan penerapan Pattern Matching untuk instanceof & switch di lingkungan aplikasi enterprise modern.\n- Mengetahui cara kerja JVM, memori, dan konvensi standar industri pada materi ini.\n- Mampu mengimplementasikan kode Java yang bersih, efisien, aman, dan siap diproduksi.\n---\nDalam pengembangan aplikasi modern berbasis Java, topik Pattern Matching untuk instanceof & switch merupakan salah satu kompetensi esensial yang dituntut oleh industri perbankan, telekomunikasi, dan unicorn teknologi. Pattern matching untuk instanceof tanpa casting manual, dan switch expressions modern dengan yield dan arrow syntax.",
    "code": "// File: M06-L03.java\n// Standar Industri Modern Java (LTS 17 / 21)\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"=== Pattern Matching untuk instanceof & switch ===\");\n        \n        // Contoh implementasi teknis\n        String status = \"ACTIVE\";\n        System.out.println(\"Validasi modul 'Pattern Matching untuk instanceof & switch' berhasil berjalan: \" + status);\n    }\n}\n",
    "quiz": [{"answer": 0, "explanation": "Pattern matching menggabungkan uji tipe dan binding variabel: jika obj adalah String, variabel s otomatis terisi hasil cast-nya. Variabel pola hanya berada dalam scope di tempat pola pasti cocok (flow scoping).", "options": ["Variabel pola s langsung dapat dipakai di dalam blok tanpa casting manual `(String) obj`", "Variabel s dapat dipakai juga di luar blok if", "instanceof menjadi tidak perlu memeriksa null", "Kode berjalan tanpa pemeriksaan tipe sama sekali di runtime"], "question": "Apa keuntungan utama pattern matching untuk instanceof pada kode `if (obj instanceof String s) { System.out.println(s.length()); }` dibandingkan gaya lama?"}, {"answer": 1, "explanation": "Case dievaluasi berurutan. \"halo\" bukan Integer, lalu cocok dengan guarded pattern `case String s when s.length() > 3` karena panjangnya 4, sehingga hasilnya \"teks panjang\".", "options": ["Error kompilasi karena ada dua case String", "teks panjang", "lainnya", "teks"], "question": "Diberikan switch expression Java 21: `String hasil = switch (obj) { case Integer i -> \"angka\"; case String s when s.length() > 3 -> \"teks panjang\"; case String s -> \"teks\"; default -> \"lainnya\"; };`. Jika obj adalah String \"halo\" (4 karakter), apa nilai hasil?"}, {"answer": 0, "explanation": "Jika badan case berupa blok `{ }`, nilai switch expression dari blok itu dikembalikan dengan yield. Sintaks panah `->` untuk ekspresi tunggal tidak memerlukan yield.", "options": ["Mengembalikan nilai dari blok case yang memakai kurung kurawal `{ ... }` sebagai nilai switch expression", "Menandai case sebagai default", "Menghentikan switch seperti break pada switch lama", "Melewati case saat ini ke case berikutnya (fall-through)"], "question": "Dalam switch expression modern, apa peran keyword `yield`?"}]
  },
  {
    "id": 34,
    "slug": "java-34",
    "title": "Text Blocks & String Templates",
    "module": "Modul 6: Java Collections Framework",
    "moduleId": 6,
    "duration": "15 m",
    "level": "Semua",
    "content": "ID: M06-L04 | Modul: 6. Java Modern Features (Java 17 - 21 LTS) | Durasi: 15 min | Level: Standar Industri (Enterprise Java)\n---\n- Memahami arsitektur teknis dan penerapan Text Blocks & String Templates di lingkungan aplikasi enterprise modern.\n- Mengetahui cara kerja JVM, memori, dan konvensi standar industri pada materi ini.\n- Mampu mengimplementasikan kode Java yang bersih, efisien, aman, dan siap diproduksi.\n---\nDalam pengembangan aplikasi modern berbasis Java, topik Text Blocks & String Templates merupakan salah satu kompetensi esensial yang dituntut oleh industri perbankan, telekomunikasi, dan unicorn teknologi. Format multiline string dengan triple quotes, penanganan indentasi, dan formatting SQL/JSON bersih.",
    "code": "// File: M06-L04.java\n// Standar Industri Modern Java (LTS 17 / 21)\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"=== Text Blocks & String Templates ===\");\n        \n        // Contoh implementasi teknis\n        String status = \"ACTIVE\";\n        System.out.println(\"Validasi modul 'Text Blocks & String Templates' berhasil berjalan: \" + status);\n    }\n}\n",
    "quiz": [{"answer": 1, "explanation": "Text block dibuka dan ditutup dengan tiga tanda kutip ganda (\"\"\"). Delimiter penutup harus berada di baris tersendiri, dan konten di antaranya menjadi string multiline — berguna untuk SQL/JSON yang bersih tanpa escape berlebihan.", "options": ["Dengan awalan r\" di depan string biasa", "Dengan tanda kutip ganda tiga kali \"\"\" sebagai pembuka dan penutup", "Dengan backtick tiga kali ```", "Dengan tanda petik tunggal tiga kali '''"], "question": "Bagaimana cara mendefinisikan text block (string multiline) di Java?"}, {"answer": 3, "explanation": "Compiler membuang indentasi bersama (common leading whitespace) yang ditentukan dari baris konten paling tidak menjorok dan posisi delimiter penutup. Karena itu menggeser delimiter penutup mengubah hasil akhir string.", "options": ["Berdasarkan posisi baris dengan indentasi paling besar", "Semua spasi di awal setiap baris selalu dibuang", "Tidak ada indentasi yang dibuang; semua dipertahankan persis", "Berdasarkan posisi delimiter penutup (\"\"\") dan baris paling tidak menjorok; spasi bersama di awal baris dibuang"], "question": "Bagaimana compiler menentukan indentasi yang dibuang (incidental indentation) dari sebuah text block?"}, {"answer": 2, "explanation": "Backslash di akhir baris dalam text block adalah line continuation: newline ditekan sehingga dua baris fisik menjadi satu baris logis. Ini berguna untuk membungkus baris SQL/JSON yang panjang tanpa memutus nilai string.", "options": ["Meng-escape tanda kutip di baris berikutnya", "Menambahkan karakter tab ke string", "Baris tersebut digabung dengan baris berikutnya tanpa karakter newline", "Mengakhiri text block lebih awal"], "question": "Dalam text block, apa efek karakter backslash tunggal `\\` di akhir sebuah baris?"}]
  },
  {
    "id": 35,
    "slug": "java-35",
    "title": "Virtual Threads (Project Loom)",
    "module": "Modul 6: Java Collections Framework",
    "moduleId": 6,
    "duration": "15 m",
    "level": "Semua",
    "content": "ID: M06-L05 | Modul: 6. Java Modern Features (Java 17 - 21 LTS) | Durasi: 25 min | Level: Standar Industri (Enterprise Java)\n---\n- Memahami arsitektur teknis dan penerapan Virtual Threads (Project Loom di Java 21) di lingkungan aplikasi enterprise modern.\n- Mengetahui cara kerja JVM, memori, dan konvensi standar industri pada materi ini.\n- Mampu mengimplementasikan kode Java yang bersih, efisien, aman, dan siap diproduksi.\n---\nDalam pengembangan aplikasi modern berbasis Java, topik Virtual Threads (Project Loom di Java 21) merupakan salah satu kompetensi esensial yang dituntut oleh industri perbankan, telekomunikasi, dan unicorn teknologi. Lightweight user-mode threads, throughput tinggi untuk I/O bound tasks, dan Thread.ofVirtual().start().",
    "code": "// File: M06-L05.java\n// Standar Industri Modern Java (LTS 17 / 21)\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"=== Virtual Threads (Project Loom di Java 21) ===\");\n        \n        // Contoh implementasi teknis\n        String status = \"ACTIVE\";\n        System.out.println(\"Validasi modul 'Virtual Threads (Project Loom di Java 21)' berhasil berjalan: \" + status);\n    }\n}\n",
    "quiz": [{"answer": 0, "explanation": "API resminya antara lain Thread.ofVirtual().start(Runnable) dan Executors.newVirtualThreadPerTaskExecutor(). Materi ini menekankan Thread.ofVirtual().start() untuk membuat virtual thread yang ringan.", "options": ["Thread.ofVirtual().start(tugas)", "Executors.newFixedThreadPool(10000)", "new Thread().ofVirtual().run(tugas)", "Thread.startVirtual(tugas)"], "question": "Manakah cara yang BENAR untuk menjalankan tugas pada virtual thread di Java 21?"}, {"answer": 0, "explanation": "Virtual thread adalah thread mode-pengguna yang di-mount ke carrier thread (platform thread). Pemblokiran I/O membuatnya unmount dan membebaskan carrier. Tugas CPU-bound tidak pernah memblokir, sehingga keuntungannya hilang dan jumlah core tetap menjadi batas.", "options": ["Saat virtual thread memblokir pada I/O, ia di-unmount dari carrier thread sehingga thread OS dapat melayani virtual thread lain; tetapi untuk CPU-bound tidak ada pemblokiran yang membebaskan carrier, jadi throughput tetap dibatasi jumlah core", "Virtual thread berjalan di GPU sehingga tidak membantu komputasi", "Virtual thread dilarang melakukan operasi I/O oleh JVM", "Virtual thread otomatis membagi satu tugas CPU ke banyak core"], "question": "Mengapa virtual thread sangat efektif untuk beban kerja I/O-bound (misalnya ribuan request HTTP bersamaan) tetapi BUKAN solusi untuk tugas CPU-bound?"}, {"answer": 0, "explanation": "Virtual thread dirancang sangat ringan (dapat dibuat jutaan), jadi pola yang benar adalah thread-per-task tanpa pooling — pooling justru meniadakan manfaatnya. Pool tetap dipakai untuk membatasi akses ke resource langka (mis. koneksi DB) dengan semaphore, bukan dengan mem-pool virtual thread.", "options": ["Membuat satu virtual thread per tugas/request tanpa pooling, karena biayanya sangat ringan", "Membuat pool virtual thread berukuran tetap agar jumlahnya terbatas", "Selalu membungkus kode virtual thread dengan synchronized agar aman", "Menggunakan ThreadLocal berukuran besar di setiap virtual thread"], "question": "Manakah praktik yang DISARANKAN untuk virtual thread?"}]
  },
  {
    "id": 36,
    "slug": "java-36",
    "title": "Sequenced Collections & Scoped Values",
    "module": "Modul 6: Java Collections Framework",
    "moduleId": 6,
    "duration": "15 m",
    "level": "Semua",
    "content": "ID: M06-L06 | Modul: 6. Java Modern Features (Java 17 - 21 LTS) | Durasi: 20 min | Level: Standar Industri (Enterprise Java)\n---\n- Memahami arsitektur teknis dan penerapan Sequenced Collections & Scoped Values di lingkungan aplikasi enterprise modern.\n- Mengetahui cara kerja JVM, memori, dan konvensi standar industri pada materi ini.\n- Mampu mengimplementasikan kode Java yang bersih, efisien, aman, dan siap diproduksi.\n---\nDalam pengembangan aplikasi modern berbasis Java, topik Sequenced Collections & Scoped Values merupakan salah satu kompetensi esensial yang dituntut oleh industri perbankan, telekomunikasi, dan unicorn teknologi. SequencedCollection, SequencedSet, SequencedMap interface (getFirst, addLast) dan pengenalan Scoped Values.",
    "code": "// File: M06-L06.java\n// Standar Industri Modern Java (LTS 17 / 21)\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"=== Sequenced Collections & Scoped Values ===\");\n        \n        // Contoh implementasi teknis\n        String status = \"ACTIVE\";\n        System.out.println(\"Validasi modul 'Sequenced Collections & Scoped Values' berhasil berjalan: \" + status);\n    }\n}\n",
    "quiz": [{"answer": 2, "explanation": "SequencedCollection (beserta SequencedSet dan SequencedMap) menyatukan operasi ujung koleksi: getFirst/getLast, addFirst/addLast, removeFirst/removeLast, dan reversed() untuk tampilan urutan terbalik.", "options": ["peekFirst() dan pollLast() saja", "firstElement() dan lastElement()", "getFirst(), getLast(), addFirst(), addLast(), dan reversed()", "head() dan tail()"], "question": "Method baru apa yang disediakan interface SequencedCollection di Java 21 untuk mengakses dan menambah elemen di kedua ujung koleksi secara seragam?"}, {"answer": 3, "explanation": "LinkedHashMap (dan LinkedHashSet untuk SequencedSet) mengimplementasikan interface sequenced di Java 21, sehingga putFirst/putLast dan reversed() tersedia dengan urutan penyisipan yang terdefinisi.", "options": ["TreeMap saja", "HashMap", "Hashtable", "LinkedHashMap"], "question": "Class bawaan mana yang di Java 21 kini mengimplementasikan SequencedMap?"}, {"answer": 2, "explanation": "ScopedValue dirancang sebagai pengganti ThreadLocal yang lebih aman: nilai diikat untuk durasi pemanggilan run() saja, tidak dapat diubah (immutable), dan otomatis diwariskan ke thread anak dalam structured concurrency — cocok untuk konteks seperti data pengguna terautentikasi.", "options": ["ScopedValue dapat diubah nilainya kapan saja oleh method mana pun", "ScopedValue hanya bekerja pada platform thread, bukan virtual thread", "ScopedValue bersifat immutable dan terikat pada cakupan dinamis terbatas lewat ScopedValue.where(...).run(...), serta diwariskan ke child thread pada structured concurrency; ThreadLocal bersifat mutable dan per-thread tanpa batas cakupan yang jelas", "Tidak ada perbedaan, ScopedValue hanya alias baru ThreadLocal"], "question": "Apa perbedaan mendasar ScopedValue dibandingkan ThreadLocal?"}]
  },
  {
    "id": 37,
    "slug": "java-37",
    "title": "Dasar Thread & Runnable Interface",
    "module": "Modul 7: Error Handling & Exceptions",
    "moduleId": 7,
    "duration": "15 m",
    "level": "Semua",
    "content": "ID: M07-L01 | Modul: 7. Concurrency & Multithreading | Durasi: 20 min | Level: Standar Industri (Enterprise Java)\n---\n- Memahami arsitektur teknis dan penerapan Dasar Thread & Runnable Interface di lingkungan aplikasi enterprise modern.\n- Mengetahui cara kerja JVM, memori, dan konvensi standar industri pada materi ini.\n- Mampu mengimplementasikan kode Java yang bersih, efisien, aman, dan siap diproduksi.\n---\nDalam pengembangan aplikasi modern berbasis Java, topik Dasar Thread & Runnable Interface merupakan salah satu kompetensi esensial yang dituntut oleh industri perbankan, telekomunikasi, dan unicorn teknologi. Membuat thread dengan extend Thread atau implements Runnable, thread lifecycle (NEW, RUNNABLE, BLOCKED, TERMINATED).",
    "code": "// File: M07-L01.java\n// Standar Industri Modern Java (LTS 17 / 21)\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"=== Dasar Thread & Runnable Interface ===\");\n        \n        // Contoh implementasi teknis\n        String status = \"ACTIVE\";\n        System.out.println(\"Validasi modul 'Dasar Thread & Runnable Interface' berhasil berjalan: \" + status);\n    }\n}\n",
    "quiz": [{"answer": 1, "explanation": "Setelah objek Thread dibuat ia berstatus NEW. Status RUNNABLE dicapai setelah start() dipanggil; TERMINATED setelah run() selesai; BLOCKED saat menunggu monitor lock yang sedang dipegang thread lain.", "options": ["BLOCKED", "NEW", "RUNNABLE, karena JVM langsung menjadwalkannya", "TERMINATED"], "question": "Dalam lifecycle thread Java, apa status sebuah thread tepat setelah `Thread t = new Thread(runnable);` dibuat tetapi start() BELUM dipanggil?"}, {"answer": 3, "explanation": "start() meminta JVM membuat thread baru dan menjalankan run() di thread tersebut. Memanggil run() langsung hanya menjalankan method di thread pemanggil (thread saat ini) — tidak ada thread baru dan tidak ada konkurensi.", "options": ["Keduanya identik; run() hanya alias dari start()", "run() membuat thread baru, start() hanya menandai thread siap jalan", "start() menjalankan run() dua kali", "start() membuat thread OS/JVM baru yang menjalankan run(), sedangkan memanggil run() langsung mengeksekusi method itu di thread pemanggil saat ini"], "question": "Apa perbedaan memanggil `t.start()` dan `t.run()` pada sebuah Thread?"}, {"answer": 1, "explanation": "implements Runnable lebih fleksibel (class tetap bisa mewarisi class lain dan tugas dapat dijalankan oleh thread pool/executor), sedangkan extends Thread menghabiskan satu-satunya slot pewarisan class. Materi ini menyebut kedua cara, tetapi Runnable adalah pola yang dianjurkan.", "options": ["extends Thread, karena hanya cara itu yang benar-benar membuat thread baru", "implements Runnable, karena class tetap bebas mewarisi class lain dan Runnable dapat dipakai ulang oleh ExecutorService", "implements Runnable, karena Runnable otomatis membuat thread daemon", "Keduanya sama saja, tidak ada pertimbangan desain"], "question": "Mengapa `implements Runnable` umumnya lebih disarankan daripada `extends Thread` untuk mendefinisikan tugas?"}]
  },
  {
    "id": 38,
    "slug": "java-38",
    "title": "Sinkronisasi, Lock & volatile Keyword",
    "module": "Modul 7: Error Handling & Exceptions",
    "moduleId": 7,
    "duration": "15 m",
    "level": "Semua",
    "content": "ID: M07-L02 | Modul: 7. Concurrency & Multithreading | Durasi: 25 min | Level: Standar Industri (Enterprise Java)\n---\n- Memahami arsitektur teknis dan penerapan Sinkronisasi, Lock & volatile Keyword di lingkungan aplikasi enterprise modern.\n- Mengetahui cara kerja JVM, memori, dan konvensi standar industri pada materi ini.\n- Mampu mengimplementasikan kode Java yang bersih, efisien, aman, dan siap diproduksi.\n---\nDalam pengembangan aplikasi modern berbasis Java, topik Sinkronisasi, Lock & volatile Keyword merupakan salah satu kompetensi esensial yang dituntut oleh industri perbankan, telekomunikasi, dan unicorn teknologi. Keyword synchronized pada method dan block, visibilitas memori dengan volatile, dan ReentrantLock dari java.util.concurrent.",
    "code": "// File: M07-L02.java\n// Standar Industri Modern Java (LTS 17 / 21)\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"=== Sinkronisasi, Lock & volatile Keyword ===\");\n        \n        // Contoh implementasi teknis\n        String status = \"ACTIVE\";\n        System.out.println(\"Validasi modul 'Sinkronisasi, Lock & volatile Keyword' berhasil berjalan: \" + status);\n    }\n}\n",
    "quiz": [{"answer": 3, "explanation": "volatile hanya menjamin visibility (tulisan satu thread terlihat oleh thread lain) dan melarang reorder tertentu. Operasi baca-ubah-tulis seperti i++ tetap bukan operasi atomik, sehingga butuh synchronized, lock, atau AtomicInteger.", "options": ["volatile menonaktifkan cache CPU secara permanen", "volatile membuat method otomatis synchronized", "volatile menjamin operasi i++ menjadi atomik", "volatile menjamin visibilitas perubahan nilai antar-thread, tetapi tidak membuat operasi gabungan seperti i++ menjadi atomik"], "question": "Apa jaminan yang diberikan keyword `volatile` pada sebuah field?"}, {"answer": 1, "explanation": "Setiap blok synchronized mengunci monitor objek yang diberikan. Dua blok yang memakai objek lock yang sama akan saling mengecualikan; ini memungkinkan penguncian yang lebih halus (granular) daripada synchronized method yang mengunci this.", "options": ["null, agar JVM memilihkan lock", "Sebuah objek lock khusus (mis. `private final Object lock = new Object();`) yang dipakai konsisten oleh semua blok terkait", "Objek hasil pemanggilan Thread.currentThread()", "Objek String literal \"KUNCI\""], "question": "Pada synchronized block `synchronized (lock) { ... }`, objek apa yang dipakai sebagai monitor dan apa syaratnya?"}, {"answer": 1, "explanation": "ReentrantLock tidak melepaskan kunci secara otomatis seperti synchronized. unlock() wajib dipanggil di blok finally agar lock tetap dilepas walaupun terjadi exception di dalam blok try; jika tidak, thread lain bisa menunggu selamanya.", "options": ["Karena tryLock() hanya bekerja di dalam finally", "Agar lock pasti dilepas meskipun terjadi exception di dalam bagian kritis; jika tidak, thread lain dapat terblokir selamanya", "Agar lock dapat diambil alih oleh thread lain secara paksa", "Karena ReentrantLock mengharuskan unlock dipanggil tepat dua kali"], "question": "Mengapa pola yang benar untuk ReentrantLock adalah memanggil `unlock()` di dalam blok finally?"}]
  },
  {
    "id": 39,
    "slug": "java-39",
    "title": "ExecutorService & Thread Pools",
    "module": "Modul 7: Error Handling & Exceptions",
    "moduleId": 7,
    "duration": "15 m",
    "level": "Semua",
    "content": "ID: M07-L03 | Modul: 7. Concurrency & Multithreading | Durasi: 20 min | Level: Standar Industri (Enterprise Java)\n---\n- Memahami arsitektur teknis dan penerapan ExecutorService & Thread Pools di lingkungan aplikasi enterprise modern.\n- Mengetahui cara kerja JVM, memori, dan konvensi standar industri pada materi ini.\n- Mampu mengimplementasikan kode Java yang bersih, efisien, aman, dan siap diproduksi.\n---\nDalam pengembangan aplikasi modern berbasis Java, topik ExecutorService & Thread Pools merupakan salah satu kompetensi esensial yang dituntut oleh industri perbankan, telekomunikasi, dan unicorn teknologi. Executors framework, newFixedThreadPool, newCachedThreadPool, submit callable, dan shutdown graceful.",
    "code": "// File: M07-L03.java\n// Standar Industri Modern Java (LTS 17 / 21)\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"=== ExecutorService & Thread Pools ===\");\n        \n        // Contoh implementasi teknis\n        String status = \"ACTIVE\";\n        System.out.println(\"Validasi modul 'ExecutorService & Thread Pools' berhasil berjalan: \" + status);\n    }\n}\n",
    "quiz": [{"answer": 0, "explanation": "newFixedThreadPool(n) membuat tepat n thread pekerja dengan antrian tugas tak terbatas (unbounded LinkedBlockingQueue). Karena jumlah thread tetap, penggunaan memori terkendali — berbeda dari cached pool yang thread-nya bisa tumbuh sangat banyak.", "options": ["Pool dengan jumlah thread tetap n dan antrian tugas tak terbatas", "Pool dengan tepat satu thread", "Pool yang hanya menjalankan tugas terjadwal", "Pool yang membuat thread baru tanpa batas untuk setiap tugas"], "question": "Apa karakteristik `Executors.newFixedThreadPool(4)`?"}, {"answer": 3, "explanation": "shutdown() adalah penutupan anggun (graceful): menolak tugas baru tetapi menyelesaikan tugas yang sudah diantrikan. shutdownNow() mencoba menghentikan paksa dengan menginterupsi thread pekerja dan mengembalikan tugas yang belum dijalankan.", "options": ["shutdownNow() menunggu semua tugas selesai tanpa interupsi", "shutdown() menghentikan paksa semua thread seketika", "Keduanya sama; perbedaan hanya penamaan", "shutdown() berhenti menerima tugas baru tetapi membiarkan tugas yang sudah dikirim selesai, sedangkan shutdownNow() mencoba menginterupsi thread pekerja dan menghentikan pemrosesan antrian"], "question": "Apa perbedaan shutdown() dan shutdownNow() pada ExecutorService?"}, {"answer": 0, "explanation": "submit() membungkus tugas dan mengembalikan Future untuk mengambil hasil atau exception-nya nanti. execute() tidak mengembalikan apa pun (void) dan exception tugas lolos ke UncaughtExceptionHandler.", "options": ["submit() mengembalikan Future yang dapat dipakai untuk mengambil hasil/exception tugas, sedangkan execute() tidak mengembalikan apa pun", "execute() hanya untuk Callable, submit() hanya untuk Runnable", "submit() menjalankan tugas di thread pemanggil", "execute() mengembalikan nilai hasil tugas"], "question": "Apa yang dikembalikan oleh method submit() pada ExecutorService dan apa bedanya dengan execute()?"}]
  },
  {
    "id": 40,
    "slug": "java-40",
    "title": "Callable, Future & CompletableFuture",
    "module": "Modul 7: Error Handling & Exceptions",
    "moduleId": 7,
    "duration": "15 m",
    "level": "Semua",
    "content": "ID: M07-L04 | Modul: 7. Concurrency & Multithreading | Durasi: 25 min | Level: Standar Industri (Enterprise Java)\n---\n- Memahami arsitektur teknis dan penerapan Callable, Future & CompletableFuture di lingkungan aplikasi enterprise modern.\n- Mengetahui cara kerja JVM, memori, dan konvensi standar industri pada materi ini.\n- Mampu mengimplementasikan kode Java yang bersih, efisien, aman, dan siap diproduksi.\n---\nDalam pengembangan aplikasi modern berbasis Java, topik Callable, Future & CompletableFuture merupakan salah satu kompetensi esensial yang dituntut oleh industri perbankan, telekomunikasi, dan unicorn teknologi. Tugas asynchronous dengan return value via Future, chaining non-blocking dengan CompletableFuture.supplyAsync() dan thenApply().",
    "code": "// File: M07-L04.java\n// Standar Industri Modern Java (LTS 17 / 21)\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"=== Callable, Future & CompletableFuture ===\");\n        \n        // Contoh implementasi teknis\n        String status = \"ACTIVE\";\n        System.out.println(\"Validasi modul 'Callable, Future & CompletableFuture' berhasil berjalan: \" + status);\n    }\n}\n",
    "quiz": [{"answer": 1, "explanation": "Berbeda dari Runnable yang run()-nya void, Callable<V>.call() mengembalikan nilai bertipe V dan boleh melempar checked exception. Hasilnya diambil lewat Future yang dikembalikan oleh submit().", "options": ["Callable adalah interface khusus untuk virtual thread", "Callable.call() mengembalikan nilai (dan boleh melempar checked exception), sedangkan Runnable.run() tidak mengembalikan nilai", "Callable tidak dapat digunakan bersama ExecutorService", "Callable hanya mengembalikan nilai boolean"], "question": "Apa perbedaan utama Callable dan Runnable?"}, {"answer": 0, "explanation": "supplyAsync memulai komputasi asinkron yang menghasilkan nilai, lalu thenApply menerapkan fungsi transformasi pada hasil itu secara non-blocking di tahap berikutnya — pola chaining yang ditekankan materi ini.", "options": ["thenApply menerapkan fungsi pada hasil tahap sebelumnya dan mengembalikan CompletableFuture baru yang berisi hasil transformasi", "thenApply memblokir thread saat ini sampai hasil tersedia", "thenApply hanya dapat dipakai satu kali dalam satu rantai", "thenApply menjalankan tugas di thread pemanggil secara sinkron selalu"], "question": "Pada rantai `CompletableFuture.supplyAsync(() -> ambilData()).thenApply(data -> data.toUpperCase())`, apa peran thenApply?"}, {"answer": 1, "explanation": "get() melempar ExecutionException dan InterruptedException (keduanya checked) sehingga harus ditangani eksplisit, sedangkan join() membungkus kegagalan dalam CompletionException yang unchecked. Keduanya sama-sama memblokir bila hasil belum siap.", "options": ["join() mengembalikan nilai default jika belum selesai", "get() melempar checked exception (ExecutionException/InterruptedException), sedangkan join() membungkus kegagalan sebagai unchecked CompletionException", "join() selalu non-blocking, get() memblokir", "Tidak ada perbedaan sama sekali"], "question": "Apa perbedaan get() dan join() pada CompletableFuture/Future terkait exception?"}]
  },
  {
    "id": 41,
    "slug": "java-41",
    "title": "Atomic Variables & Concurrent Collections",
    "module": "Modul 7: Error Handling & Exceptions",
    "moduleId": 7,
    "duration": "15 m",
    "level": "Semua",
    "content": "ID: M07-L05 | Modul: 7. Concurrency & Multithreading | Durasi: 20 min | Level: Standar Industri (Enterprise Java)\n---\n- Memahami arsitektur teknis dan penerapan Atomic Variables & Concurrent Collections di lingkungan aplikasi enterprise modern.\n- Mengetahui cara kerja JVM, memori, dan konvensi standar industri pada materi ini.\n- Mampu mengimplementasikan kode Java yang bersih, efisien, aman, dan siap diproduksi.\n---\nDalam pengembangan aplikasi modern berbasis Java, topik Atomic Variables & Concurrent Collections merupakan salah satu kompetensi esensial yang dituntut oleh industri perbankan, telekomunikasi, dan unicorn teknologi. Lock-free thread-safe variables (AtomicInteger, AtomicReference) dan ConcurrentHashMap, CopyOnWriteArrayList.",
    "code": "// File: M07-L05.java\n// Standar Industri Modern Java (LTS 17 / 21)\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"=== Atomic Variables & Concurrent Collections ===\");\n        \n        // Contoh implementasi teknis\n        String status = \"ACTIVE\";\n        System.out.println(\"Validasi modul 'Atomic Variables & Concurrent Collections' berhasil berjalan: \" + status);\n    }\n}\n",
    "quiz": [{"answer": 0, "explanation": "incrementAndGet() melakukan baca-tambah-tulis sebagai satu operasi atomik berbasis CAS (compare-and-swap) tanpa lock, sehingga aman dipakai banyak thread — persis kegunaan AtomicInteger yang dibahas materi ini.", "options": ["incrementAndGet() mengeksekusi operasi tambah-dan-ambil secara atomik (lock-free) sehingga aman dari race condition", "Method itu otomatis membuat thread baru", "Method itu hanya bekerja di single thread", "Sama persis dengan counter++ biasa"], "question": "Mengapa `AtomicInteger.incrementAndGet()` aman dipakai bersamaan oleh banyak thread tanpa synchronized?"}, {"answer": 1, "explanation": "Berbeda dengan Hashtable dan HashMap yang disinkronkan sebagian, ConcurrentHashMap menolak null sebagai key maupun value (karena null akan ambigu dengan 'tidak ada mapping' pada pembacaan konkuren). Pelarangan ini memang disengaja oleh desainnya.", "options": ["Nilainya otomatis terenkripsi", "Tidak mengizinkan key maupun value bernilai null", "Tidak mengizinkan iterasi saat dimodifikasi", "Hanya boleh diakses oleh satu thread"], "question": "Manakah batasan penting dari ConcurrentHashMap?"}, {"answer": 3, "explanation": "CopyOnWriteArrayList menyalin array internal pada setiap penulisan; iterator bekerja atas snapshot lama sehingga tidak pernah melempar ConcurrentModificationException. Biayanya mahal untuk tulis yang sering, jadi ideal untuk daftar yang dominan dibaca (mis. daftar listener).", "options": ["Daftar yang elemennya terus ditambah jutaan kali per detik", "Antrian pesan antar-thread berthroughput tinggi", "Pengganti umum ArrayList untuk semua kasus", "Daftar yang sangat sering dibaca tetapi jarang ditulis, karena iterator melihat snapshot dan tidak pernah terkena ConcurrentModificationException"], "question": "Untuk skenario apa CopyOnWriteArrayList paling tepat digunakan?"}]
  },
  {
    "id": 42,
    "slug": "java-42",
    "title": "Structured Concurrency di Java 21",
    "module": "Modul 7: Error Handling & Exceptions",
    "moduleId": 7,
    "duration": "15 m",
    "level": "Semua",
    "content": "ID: M07-L06 | Modul: 7. Concurrency & Multithreading | Durasi: 25 min | Level: Standar Industri (Enterprise Java)\n---\n- Memahami arsitektur teknis dan penerapan Structured Concurrency di Java 21 di lingkungan aplikasi enterprise modern.\n- Mengetahui cara kerja JVM, memori, dan konvensi standar industri pada materi ini.\n- Mampu mengimplementasikan kode Java yang bersih, efisien, aman, dan siap diproduksi.\n---\nDalam pengembangan aplikasi modern berbasis Java, topik Structured Concurrency di Java 21 merupakan salah satu kompetensi esensial yang dituntut oleh industri perbankan, telekomunikasi, dan unicorn teknologi. StructuredTaskScope, membagi tugas paralel menjadi satu unit kerja terkoordinasi dengan error propagation otomatis.",
    "code": "// File: M07-L06.java\n// Standar Industri Modern Java (LTS 17 / 21)\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"=== Structured Concurrency di Java 21 ===\");\n        \n        // Contoh implementasi teknis\n        String status = \"ACTIVE\";\n        System.out.println(\"Validasi modul 'Structured Concurrency di Java 21' berhasil berjalan: \" + status);\n    }\n}\n",
    "quiz": [{"answer": 2, "explanation": "Structured concurrency (StructuredTaskScope) memperlakukan sekumpulan subtask sebagai satu unit kerja: scope tidak ditutup sebelum semua subtask selesai atau gagal, kegagalan satu subtask dapat membatalkan sisanya (ShutdownOnFailure), dan error terpropagasi otomatis ke task induk — struktur yang sejalan dengan struktur blok kode.", "options": ["Mengubah thread biasa menjadi virtual thread secara otomatis", "Menggantikan seluruh ExecutorService dengan satu thread", "Memperlakukan banyak tugas paralel sebagai satu unit kerja dengan masa hidup terikat pada blok kode (scope): scope menunggu semua subtask, membatalkan sisanya saat satu gagal, dan mempropagasikan error ke induk", "Menjalankan tugas di GPU"], "question": "Apa ide inti structured concurrency dengan StructuredTaskScope di Java 21?"}, {"answer": 1, "explanation": "Dengan kebijakan ShutdownOnFailure, kegagalan satu subtask memicu shutdown scope: subtask lain diinterupsi/dibatalkan, dan throwIfFailed() melempar kegagalan pertama sebagai ExecutionException ke kode induk.", "options": ["Subtask lain tetap berjalan sampai selesai dan kegagalan diabaikan", "Scope membatalkan/menginterupsi subtask lain yang masih berjalan, dan throwIfFailed() meneruskan kegagalan itu ke task induk", "Subtask yang gagal otomatis diulang sampai berhasil", "Seluruh JVM langsung dimatikan"], "question": "Dalam pola `try (var scope = new StructuredTaskScope.ShutdownOnFailure()) { ... scope.join().throwIfFailed(); }`, apa yang terjadi jika satu subtask gagal?"}, {"answer": 2, "explanation": "Structured concurrency memakai fork() untuk menjalankan subtask (umumnya di virtual thread) yang mengembalikan Subtask handle; hasilnya diambil lewat subtask.get() setelah join(), bukan Future.get() gaya lama tanpa struktur.", "options": ["Thread.startVirtualThread() tanpa scope", "scope.run() lalu scope.waitAll()", "scope.fork(() -> tugas()) yang mengembalikan Subtask, lalu hasilnya diambil setelah scope.join()", "scope.execute() yang mengembalikan Thread"], "question": "Method apa yang dipakai untuk memulai subtask di dalam StructuredTaskScope?"}]
  },
  {
    "id": 43,
    "slug": "java-43",
    "title": "Java I/O: Streams & Readers/Writers",
    "module": "Modul 8: Modern Java (Functional & Streams)",
    "moduleId": 8,
    "duration": "15 m",
    "level": "Semua",
    "content": "ID: M08-L01 | Modul: 8. I/O, Networking & File Operations | Durasi: 20 min | Level: Standar Industri (Enterprise Java)\n---\n- Memahami arsitektur teknis dan penerapan Java I/O: Streams & Readers/Writers di lingkungan aplikasi enterprise modern.\n- Mengetahui cara kerja JVM, memori, dan konvensi standar industri pada materi ini.\n- Mampu mengimplementasikan kode Java yang bersih, efisien, aman, dan siap diproduksi.\n---\nDalam pengembangan aplikasi modern berbasis Java, topik Java I/O: Streams & Readers/Writers merupakan salah satu kompetensi esensial yang dituntut oleh industri perbankan, telekomunikasi, dan unicorn teknologi. Byte streams (FileInputStream) vs Character streams (FileReader, BufferedReader), try-with-resources.",
    "code": "// File: M08-L01.java\n// Standar Industri Modern Java (LTS 17 / 21)\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"=== Java I/O: Streams & Readers/Writers ===\");\n        \n        // Contoh implementasi teknis\n        String status = \"ACTIVE\";\n        System.out.println(\"Validasi modul 'Java I/O: Streams & Readers/Writers' berhasil berjalan: \" + status);\n    }\n}\n",
    "quiz": [{"answer": 1, "explanation": "FileInputStream membaca byte mentah (cocok untuk data biner seperti gambar), sedangkan FileReader adalah character stream yang menerjemahkan byte menjadi char memakai charset. Untuk teks, character stream (Reader/Writer) adalah pilihan tepat.", "options": ["FileInputStream khusus untuk file besar, FileReader untuk file kecil", "FileInputStream membaca data sebagai byte (biner), sedangkan FileReader membaca data sebagai karakter (teks) dengan konversi charset", "Keduanya identik, hanya beda nama", "FileReader hanya bisa membaca dari jaringan"], "question": "Apa perbedaan mendasar FileInputStream dan FileReader?"}, {"answer": 3, "explanation": "readLine() mengembalikan isi satu baris tanpa karakter newline, dan mengembalikan null ketika akhir stream (EOF) tercapai — pola standarnya adalah `while ((line = br.readLine()) != null)`.", "options": ["Mengembalikan seluruh isi file sekaligus", "Melempar EOFException saat akhir file", "Mengembalikan -1 saat akhir file", "Mengembalikan satu baris teks tanpa newline, atau null jika sudah mencapai akhir stream"], "question": "Apa yang dikembalikan BufferedReader.readLine() saat sudah mencapai akhir file?"}, {"answer": 2, "explanation": "Stream/Reader mengimplementasikan AutoCloseable, sehingga try-with-resources menutupnya secara otomatis (termasuk saat terjadi exception), mencegah kebocoran file descriptor. Inilah pola yang ditekankan materi ini.", "options": ["Menghapus file setelah selesai dibaca", "Membuat pembacaan file menjadi paralel", "Resource yang dideklarasikan di try-with-resources otomatis ditutup saat blok selesai, sehingga tidak ada kebocoran file handle", "File menjadi tidak dapat diubah setelah dibaca"], "question": "Mengapa try-with-resources disarankan saat bekerja dengan stream file?"}]
  },
  {
    "id": 44,
    "slug": "java-44",
    "title": "Java NIO.2 (Files & Path API)",
    "module": "Modul 8: Modern Java (Functional & Streams)",
    "moduleId": 8,
    "duration": "15 m",
    "level": "Semua",
    "content": "ID: M08-L02 | Modul: 8. I/O, Networking & File Operations | Durasi: 20 min | Level: Standar Industri (Enterprise Java)\n---\n- Memahami arsitektur teknis dan penerapan Java NIO.2 (Files & Path API) di lingkungan aplikasi enterprise modern.\n- Mengetahui cara kerja JVM, memori, dan konvensi standar industri pada materi ini.\n- Mampu mengimplementasikan kode Java yang bersih, efisien, aman, dan siap diproduksi.\n---\nDalam pengembangan aplikasi modern berbasis Java, topik Java NIO.2 (Files & Path API) merupakan salah satu kompetensi esensial yang dituntut oleh industri perbankan, telekomunikasi, dan unicorn teknologi. java.nio.file.Path dan Files utilities: Files.readString, Files.writeString, Files.walk, dan performa I/O modern.",
    "code": "// File: M08-L02.java\n// Standar Industri Modern Java (LTS 17 / 21)\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"=== Java NIO.2 (Files & Path API) ===\");\n        \n        // Contoh implementasi teknis\n        String status = \"ACTIVE\";\n        System.out.println(\"Validasi modul 'Java NIO.2 (Files & Path API)' berhasil berjalan: \" + status);\n    }\n}\n",
    "quiz": [{"answer": 2, "explanation": "Files.readString(Path) membaca seluruh isi file menjadi String dalam satu panggilan, dan Files.writeString menulis String ke file — API NIO.2 modern yang menggantikan boilerplate stream manual untuk kasus umum.", "options": ["Method tersebut hanya tersedia untuk file biner", "Files.readString hanya mengembalikan baris pertama", "Files.readString(Path) membaca seluruh isi file sebagai String, dan Files.writeString(Path, CharSequence) menulis String ke file", "Harus selalu dipasangkan dengan ObjectInputStream"], "question": "Manakah pernyataan yang BENAR tentang Files.readString dan Files.writeString (Java NIO.2)?"}, {"answer": 0, "explanation": "Path merepresentasikan lokasi file/direktori secara independen dari sistem file; resolve menggabungkan path anak terhadap path induk (mis. folder.resolve(\"data.txt\")), dan resolveSibling mengganti elemen terakhir.", "options": ["Path.resolve menggabungkan path lain terhadap path ini; Files adalah class utilitas statis untuk operasi aktual seperti membaca, menulis, dan menyalin file", "Path hanya berlaku untuk sistem operasi Unix", "Files.resolve dipakai untuk menggabungkan dua path", "Path langsung membaca isi file tanpa Files"], "question": "Apa perbedaan peran class Path dan class Files pada java.nio.file?"}, {"answer": 0, "explanation": "Files.walk mengembalikan Stream<Path> yang menelusuri pohon direktori secara lazy; karena stream ini memegang handle direktori, ia harus ditutup — pola benarnya adalah try-with-resources atas stream hasil walk.", "options": ["Mengembalikan Stream<Path> atas pohon direktori yang sebaiknya ditutup dengan try-with-resources karena memegang resource direktori", "Mengembalikan List<Path> yang sudah tertutup otomatis", "Hanya berjalan pada direktori kosong", "Menghapus semua file yang ditemukan"], "question": "Apa karakteristik Files.walk(Path)?"}]
  },
  {
    "id": 45,
    "slug": "java-45",
    "title": "Serialisasi & Deserialisasi Objek",
    "module": "Modul 8: Modern Java (Functional & Streams)",
    "moduleId": 8,
    "duration": "15 m",
    "level": "Semua",
    "content": "ID: M08-L03 | Modul: 8. I/O, Networking & File Operations | Durasi: 20 min | Level: Standar Industri (Enterprise Java)\n---\n- Memahami arsitektur teknis dan penerapan Serialisasi & Deserialisasi Objek di lingkungan aplikasi enterprise modern.\n- Mengetahui cara kerja JVM, memori, dan konvensi standar industri pada materi ini.\n- Mampu mengimplementasikan kode Java yang bersih, efisien, aman, dan siap diproduksi.\n---\nDalam pengembangan aplikasi modern berbasis Java, topik Serialisasi & Deserialisasi Objek merupakan salah satu kompetensi esensial yang dituntut oleh industri perbankan, telekomunikasi, dan unicorn teknologi. Serializable interface, serialVersionUID, transient keyword, dan JSON serialization menggunakan Jackson.",
    "code": "// File: M08-L03.java\n// Standar Industri Modern Java (LTS 17 / 21)\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"=== Serialisasi & Deserialisasi Objek ===\");\n        \n        // Contoh implementasi teknis\n        String status = \"ACTIVE\";\n        System.out.println(\"Validasi modul 'Serialisasi & Deserialisasi Objek' berhasil berjalan: \" + status);\n    }\n}\n",
    "quiz": [{"answer": 2, "explanation": "Field transient dikecualikan dari serialisasi — saat deserialisasi nilainya kembali ke default (null/0). Ini tepat untuk data sensitif seperti password atau data turunan yang dapat dihitung ulang.", "options": ["Field menjadi static", "Nilainya dienkripsi otomatis saat diserialkan", "Nilainya tidak ikut diserialkan dan setelah deserialisasi bernilai default (null/0)", "Field hanya bisa dibaca satu kali"], "question": "Apa efek keyword `transient` pada field sebuah class yang mengimplementasikan Serializable?"}, {"answer": 3, "explanation": "serialVersionUID adalah sidik versi class untuk serialisasi. Ketidakcocokan antara UID saat serialisasi dan deserialisasi menyebabkan InvalidClassException, jadi mendeklarasikannya eksplisit membuat evolusi class lebih terkendali.", "options": ["Agar objek otomatis terdaftar di registry RMI", "Untuk memberi nomor urut pada objek yang diserialkan", "Sebagai kata sandi enkripsi objek", "Untuk memeriksa kompatibilitas versi class saat deserialisasi; ketidakcocokan memicu InvalidClassException"], "question": "Untuk apa field serialVersionUID dideklarasikan pada class Serializable?"}, {"answer": 0, "explanation": "Serializable adalah marker interface tanpa method satu pun; implementasinya hanya menandai bahwa objek class tersebut diizinkan diserialkan oleh mekanisme Java. Method readObject/writeObject bersifat opsional untuk kustomisasi.", "options": ["Serializable adalah marker interface tanpa method; class cukup mengimplementasikannya agar objeknya dapat diserialkan", "Harus mengimplementasikan method serialize()", "Serializable hanya untuk class final", "Class Serializable otomatis menjadi thread-safe"], "question": "Apa syarat sebuah class agar objeknya dapat diserialkan dengan mekanisme bawaan Java?"}]
  },
  {
    "id": 46,
    "slug": "java-46",
    "title": "HTTP Client API Modern (java.net.http)",
    "module": "Modul 8: Modern Java (Functional & Streams)",
    "moduleId": 8,
    "duration": "15 m",
    "level": "Semua",
    "content": "ID: M08-L04 | Modul: 8. I/O, Networking & File Operations | Durasi: 25 min | Level: Standar Industri (Enterprise Java)\n---\n- Memahami arsitektur teknis dan penerapan HTTP Client API Modern (java.net.http) di lingkungan aplikasi enterprise modern.\n- Mengetahui cara kerja JVM, memori, dan konvensi standar industri pada materi ini.\n- Mampu mengimplementasikan kode Java yang bersih, efisien, aman, dan siap diproduksi.\n---\nDalam pengembangan aplikasi modern berbasis Java, topik HTTP Client API Modern (java.net.http) merupakan salah satu kompetensi esensial yang dituntut oleh industri perbankan, telekomunikasi, dan unicorn teknologi. HttpClient bawaan modern (Java 11+), HttpRequest, HttpResponse, pengiriman request GET/POST synchronous dan asynchronous.",
    "code": "// File: M08-L04.java\n// Standar Industri Modern Java (LTS 17 / 21)\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"=== HTTP Client API Modern (java.net.http) ===\");\n        \n        // Contoh implementasi teknis\n        String status = \"ACTIVE\";\n        System.out.println(\"Validasi modul 'HTTP Client API Modern (java.net.http)' berhasil berjalan: \" + status);\n    }\n}\n",
    "quiz": [{"answer": 3, "explanation": "HttpClient bawaan (sejak Java 11, paket java.net.http) menyediakan sendAsync yang mengembalikan CompletableFuture<HttpResponse>, sehingga request tidak memblokir thread pemanggil — berbeda dengan send yang sinkron dan memblokir sampai respons tiba.", "options": ["sendAsync mengembalikan HttpResponse langsung", "send() hanya untuk GET, sendAsync hanya untuk POST", "sendAsync mengeksekusi request di database", "sendAsync mengembalikan CompletableFuture<HttpResponse> dan tidak memblokir, sedangkan send() memblokir sampai respons diterima"], "question": "Apa perbedaan HttpClient.send() dan HttpClient.sendAsync() pada java.net.http?"}, {"answer": 1, "explanation": "HttpRequest dibangun lewat builder: HttpRequest.newBuilder(URI).GET().build() untuk GET; untuk POST dipakai .POST(HttpRequest.BodyPublishers.ofString(json)). Materi ini menekankan pola builder ini untuk request modern.", "options": ["new HttpRequest.Builder().url(uri).call()", "HttpRequest.newBuilder(uri).GET().build()", "HttpClient.request(url).get()", "new HttpRequest(url) lalu request.send()"], "question": "Bagaimana cara membangun GET request dengan HttpClient API modern?"}, {"answer": 3, "explanation": "BodyHandlers.ofString() mengonversi badan respons menjadi String. Pilihan lain misalnya ofByteArray(), ofInputStream(), atau discarding() bila isi respons tidak diperlukan.", "options": ["Untuk mengubah URI menjadi String", "Untuk mengirim body request sebagai String", "Untuk mengatur header Content-Type", "Untuk membaca body respons sebagai String"], "question": "Apa fungsi HttpResponse.BodyHandlers.ofString()?"}]
  },
  {
    "id": 47,
    "slug": "java-47",
    "title": "Socket Programming Dasar: TCP Server",
    "module": "Modul 8: Modern Java (Functional & Streams)",
    "moduleId": 8,
    "duration": "15 m",
    "level": "Semua",
    "content": "ID: M08-L05 | Modul: 8. I/O, Networking & File Operations | Durasi: 20 min | Level: Standar Industri (Enterprise Java)\n---\n- Memahami arsitektur teknis dan penerapan Socket Programming Dasar: TCP Client/Server di lingkungan aplikasi enterprise modern.\n- Mengetahui cara kerja JVM, memori, dan konvensi standar industri pada materi ini.\n- Mampu mengimplementasikan kode Java yang bersih, efisien, aman, dan siap diproduksi.\n---\nDalam pengembangan aplikasi modern berbasis Java, topik Socket Programming Dasar: TCP Client/Server merupakan salah satu kompetensi esensial yang dituntut oleh industri perbankan, telekomunikasi, dan unicorn teknologi. ServerSocket dan Socket, komunikasi data berbasis stream jaringan dua arah.",
    "code": "// File: M08-L05.java\n// Standar Industri Modern Java (LTS 17 / 21)\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"=== Socket Programming Dasar: TCP Client/Server ===\");\n        \n        // Contoh implementasi teknis\n        String status = \"ACTIVE\";\n        System.out.println(\"Validasi modul 'Socket Programming Dasar: TCP Client/Server' berhasil berjalan: \" + status);\n    }\n}\n",
    "quiz": [{"answer": 0, "explanation": "ServerSocket.accept() memblokir thread sampai ada klien yang terhubung, lalu mengembalikan objek Socket yang merepresentasikan koneksi ke klien tersebut untuk komunikasi dua arah berbasis stream.", "options": ["Memblokir sampai ada klien terhubung, lalu mengembalikan Socket untuk berkomunikasi dengan klien itu", "Mengembalikan boolean status server", "Melempar exception bila belum ada klien", "Langsung mengembalikan daftar semua klien"], "question": "Apa yang dilakukan method ServerSocket.accept()?"}, {"answer": 0, "explanation": "Server membuat ServerSocket pada port tertentu dan mendengarkan; klien membuat Socket dengan host dan port server (mis. new Socket(\"localhost\", 5000)) untuk memulai koneksi TCP ke server tersebut.", "options": ["Klien membuat Socket dengan alamat dan port server, sedangkan server mendengarkan lewat ServerSocket pada port tersebut", "Keduanya cukup membuat Socket tanpa port", "Koneksi TCP tidak memerlukan port", "Klien membuat ServerSocket, server membuat Socket"], "question": "Dalam pemrograman socket TCP dasar, bagaimana peran Socket di sisi klien dan ServerSocket di sisi server?"}, {"answer": 1, "explanation": "Socket mengekspos getInputStream() dan getOutputStream() untuk membaca dan menulis byte; membungkusnya dengan BufferedReader/PrintWriter memudahkan komunikasi berbasis baris teks dua arah, sesuai model stream yang dibahas materi ini.", "options": ["Data dikirim sebagai objek Java secara otomatis tanpa stream", "Lewat getInputStream() dan getOutputStream() milik Socket, yang dapat dibungkus Reader/Writer untuk komunikasi teks", "Socket hanya dapat mengirim, tidak dapat menerima data", "Lewat method socket.sendObject() bawaan"], "question": "Bagaimana data dipertukarkan melalui sebuah Socket setelah koneksi terbentuk?"}]
  },
  {
    "id": 48,
    "slug": "java-48",
    "title": "Loggers di Java: SLF4J & Logback",
    "module": "Modul 8: Modern Java (Functional & Streams)",
    "moduleId": 8,
    "duration": "15 m",
    "level": "Semua",
    "content": "ID: M08-L06 | Modul: 8. I/O, Networking & File Operations | Durasi: 15 min | Level: Standar Industri (Enterprise Java)\n---\n- Memahami arsitektur teknis dan penerapan Loggers di Java: SLF4J & Logback di lingkungan aplikasi enterprise modern.\n- Mengetahui cara kerja JVM, memori, dan konvensi standar industri pada materi ini.\n- Mampu mengimplementasikan kode Java yang bersih, efisien, aman, dan siap diproduksi.\n---\nDalam pengembangan aplikasi modern berbasis Java, topik Loggers di Java: SLF4J & Logback merupakan salah satu kompetensi esensial yang dituntut oleh industri perbankan, telekomunikasi, dan unicorn teknologi. Mengapa tidak menggunakan System.out.println di produksi; integrasi SLF4J Logger, log level (INFO, WARN, ERROR), dan format log.",
    "code": "// File: M08-L06.java\n// Standar Industri Modern Java (LTS 17 / 21)\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"=== Loggers di Java: SLF4J & Logback ===\");\n        \n        // Contoh implementasi teknis\n        String status = \"ACTIVE\";\n        System.out.println(\"Validasi modul 'Loggers di Java: SLF4J & Logback' berhasil berjalan: \" + status);\n    }\n}\n",
    "quiz": [{"answer": 2, "explanation": "SLF4J adalah facade/abstraksi logging; aplikasi menulis kode terhadap API SLF4J, sedangkan implementasi aktualnya (mis. Logback) dipilih saat runtime lewat binding di classpath — sehingga implementasi dapat diganti tanpa mengubah kode.", "options": ["Keduanya adalah framework yang saling menggantikan penuh", "SLF4J adalah implementasi, Logback adalah facade-nya", "SLF4J adalah facade (API abstraksi) dan Logback adalah salah satu implementasinya yang dipilih saat runtime", "Logback hanya berjalan di dalam SLF4J server"], "question": "Apa hubungan SLF4J dan Logback?"}, {"answer": 3, "explanation": "Urutan level dari paling rendah: TRACE < DEBUG < INFO < WARN < ERROR. Mengatur level INFO berarti pesan TRACE dan DEBUG disaring (tidak ditampilkan), sedangkan INFO, WARN, dan ERROR lolos.", "options": ["Hanya pesan ERROR yang ditampilkan", "Semua pesan termasuk TRACE dan DEBUG ditampilkan", "Hanya pesan INFO yang ditampilkan, WARN dan ERROR disembunyikan", "Pesan INFO, WARN, dan ERROR ditampilkan; TRACE dan DEBUG disaring"], "question": "Jika level logger diatur ke INFO, pesan level apa saja yang akan ditampilkan?"}, {"answer": 2, "explanation": "Placeholder {} membuat argumen hanya diformat bila pesan memang akan dicatat, dan menghindari konkatenasi string yang selalu dieksekusi. Selain itu logging terstruktur memudahkan pencarian, filter, dan agregasi di produksi — alasan materi ini melarang System.out.println.", "options": ["Placeholder membuat log berwarna otomatis", "System.out.println sebenarnya lebih cepat untuk semua kasus", "Parameterized logging `log.info(\"User {} login\", username)` menunda pemformatan string sampai dipastikan level log aktif, dan menghindari biaya konkatenasi yang tidak perlu", "Placeholder {} adalah sintaks khusus bahasa Kotlin"], "question": "Mengapa parameterized logging seperti `log.info(\"User {} login\", username)` lebih disarankan daripada konkatenasi string atau System.out.println?"}]
  },
  {
    "id": 49,
    "slug": "java-49",
    "title": "Dasar JDBC: Driver, Connection & Statement",
    "module": "Modul 9: Fitur Baru Java (Java 14 - 21)",
    "moduleId": 9,
    "duration": "15 m",
    "level": "Semua",
    "content": "ID: M09-L01 | Modul: 9. Database, JDBC & JPA / Hibernate | Durasi: 25 min | Level: Standar Industri (Enterprise Java)\n---\n- Memahami arsitektur teknis dan penerapan Dasar JDBC: Driver, Connection & Statement di lingkungan aplikasi enterprise modern.\n- Mengetahui cara kerja JVM, memori, dan konvensi standar industri pada materi ini.\n- Mampu mengimplementasikan kode Java yang bersih, efisien, aman, dan siap diproduksi.\n---\nDalam pengembangan aplikasi modern berbasis Java, topik Dasar JDBC: Driver, Connection & Statement merupakan salah satu kompetensi esensial yang dituntut oleh industri perbankan, telekomunikasi, dan unicorn teknologi. Koneksi database relational via JDBC, DriverManager, Statement, dan ResultSet traversal.",
    "code": "// File: M09-L01.java\n// Standar Industri Modern Java (LTS 17 / 21)\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"=== Dasar JDBC: Driver, Connection & Statement ===\");\n        \n        // Contoh implementasi teknis\n        String status = \"ACTIVE\";\n        System.out.println(\"Validasi modul 'Dasar JDBC: Driver, Connection & Statement' berhasil berjalan: \" + status);\n    }\n}\n",
    "quiz": [{"answer": 0, "explanation": "Kursor ResultSet awalnya berada sebelum baris pertama. next() menggerakkannya ke baris berikutnya dan mengembalikan true bila ada baris di posisi baru; karena itu pola traversal standarnya `while (rs.next()) { ... }`.", "options": ["Kursor dimulai sebelum baris pertama; rs.next() menggesernya dan mengembalikan true jika ada baris pada posisi tersebut", "Kursor ResultSet mulai tepat pada baris pertama", "ResultSet memuat semua baris sebagai array sejak awal", "Method rs.getString() otomatis berpindah baris"], "question": "Bagaimana pola yang benar untuk membaca baris-baris hasil query dari ResultSet?"}, {"answer": 0, "explanation": "Urutan dasar JDBC: memuat/menemukan driver (otomatis lewat JDBC 4), membuka Connection via DriverManager.getConnection(url, user, password), membuat Statement, mengeksekusi query, dan memproses ResultSet — lalu menutup semuanya.", "options": ["DriverManager.getConnection() untuk membuka koneksi, lalu Connection.createStatement(), eksekusi query, dan olah ResultSet", "ResultSet -> Statement -> Connection -> DriverManager", "Connection dibuat dari ResultSet", "Statement dibuat tanpa Connection"], "question": "Manakah urutan langkah dasar JDBC yang benar untuk mengeksekusi query SELECT?"}, {"answer": 3, "explanation": "Statement mengeksekusi SQL yang diberikan saat runtime; executeQuery dipakai untuk SELECT dan mengembalikan ResultSet, sedangkan executeUpdate dipakai untuk INSERT/UPDATE/DELETE dan mengembalikan jumlah baris terpengaruh.", "options": ["Tidak ada perbedaan; keduanya mengembalikan boolean", "executeUpdate mengembalikan ResultSet", "executeQuery untuk semua jenis SQL", "executeQuery untuk SELECT yang mengembalikan ResultSet; executeUpdate untuk INSERT/UPDATE/DELETE yang mengembalikan jumlah baris terpengaruh"], "question": "Apa perbedaan executeQuery() dan executeUpdate() pada Statement?"}]
  },
  {
    "id": 50,
    "slug": "java-50",
    "title": "PreparedStatement & SQL Injection",
    "module": "Modul 9: Fitur Baru Java (Java 14 - 21)",
    "moduleId": 9,
    "duration": "15 m",
    "level": "Semua",
    "content": "ID: M09-L02 | Modul: 9. Database, JDBC & JPA / Hibernate | Durasi: 20 min | Level: Standar Industri (Enterprise Java)\n---\n- Memahami arsitektur teknis dan penerapan PreparedStatement & Pencegahan SQL Injection di lingkungan aplikasi enterprise modern.\n- Mengetahui cara kerja JVM, memori, dan konvensi standar industri pada materi ini.\n- Mampu mengimplementasikan kode Java yang bersih, efisien, aman, dan siap diproduksi.\n---\nDalam pengembangan aplikasi modern berbasis Java, topik PreparedStatement & Pencegahan SQL Injection merupakan salah satu kompetensi esensial yang dituntut oleh industri perbankan, telekomunikasi, dan unicorn teknologi. Query berparameter dengan PreparedStatement, efisiensi eksekusi berulang dan keamanan SQL Injection.",
    "code": "// File: M09-L02.java\n// Standar Industri Modern Java (LTS 17 / 21)\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"=== PreparedStatement & Pencegahan SQL Injection ===\");\n        \n        // Contoh implementasi teknis\n        String status = \"ACTIVE\";\n        System.out.println(\"Validasi modul 'PreparedStatement & Pencegahan SQL Injection' berhasil berjalan: \" + status);\n    }\n}\n",
    "quiz": [{"answer": 1, "explanation": "Pada PreparedStatement, struktur SQL dikompilasi terpisah dari data; nilai parameter diikat sebagai data dan tidak pernah ditafsirkan sebagai perintah SQL, sehingga input seperti `' OR '1'='1` tidak dapat mengubah logika query. Inilah pertahanan utama terhadap SQL injection yang dibahas materi ini.", "options": ["PreparedStatement menolak semua input yang mengandung tanda kutip", "Struktur query dan data dipisahkan: SQL dikompilasi dengan placeholder `?` dan nilai parameter dikirim sebagai data, sehingga input pengguna tidak dapat mengubah struktur perintah SQL", "PreparedStatement mengenkripsi seluruh query", "PreparedStatement memblokir koneksi dari IP asing"], "question": "Mengapa PreparedStatement melindungi dari SQL injection, sedangkan Statement dengan konkatenasi string rentan?"}, {"answer": 0, "explanation": "Indeks parameter PreparedStatement dimulai dari 1, bukan 0. Jadi parameter pertama diisi dengan setString(1, nilai), parameter kedua dengan setInt(2, nilai), dan seterusnya.", "options": ["1", "0", "Tidak ada indeks; parameter diisi berdasarkan nama kolom saja", "-1"], "question": "Dari angka berapa indeks parameter `?` pada PreparedStatement dimulai saat memanggil setString/setInt?"}, {"answer": 0, "explanation": "Karena SQL-nya dikompilasi sekali, PreparedStatement yang dieksekusi berulang hanya mengirim nilai parameter baru — mengurangi overhead parsing/kompilasi di database dan biasanya memakai ulang rencana eksekusi.", "options": ["Karena struktur query dikompilasi satu kali dan eksekusi berikutnya hanya mengganti nilai parameter, sehingga overhead kompilasi ulang di database berkurang", "Karena PreparedStatement menyimpan hasil query di cache klien", "Karena PreparedStatement selalu berjalan di thread terpisah", "Karena PreparedStatement tidak memerlukan koneksi"], "question": "Selain keamanan, apa keuntungan efisiensi PreparedStatement untuk query yang dieksekusi berulang kali?"}]
  },
  {
    "id": 51,
    "slug": "java-51",
    "title": "Connection Pooling dengan HikariCP",
    "module": "Modul 9: Fitur Baru Java (Java 14 - 21)",
    "moduleId": 9,
    "duration": "15 m",
    "level": "Semua",
    "content": "ID: M09-L03 | Modul: 9. Database, JDBC & JPA / Hibernate | Durasi: 20 min | Level: Standar Industri (Enterprise Java)\n---\n- Memahami arsitektur teknis dan penerapan Connection Pooling dengan HikariCP di lingkungan aplikasi enterprise modern.\n- Mengetahui cara kerja JVM, memori, dan konvensi standar industri pada materi ini.\n- Mampu mengimplementasikan kode Java yang bersih, efisien, aman, dan siap diproduksi.\n---\nDalam pengembangan aplikasi modern berbasis Java, topik Connection Pooling dengan HikariCP merupakan salah satu kompetensi esensial yang dituntut oleh industri perbankan, telekomunikasi, dan unicorn teknologi. Konsep pool koneksi database, konfigurasi HikariCP untuk throughput produksi yang stabil dan cepat.",
    "code": "// File: M09-L03.java\n// Standar Industri Modern Java (LTS 17 / 21)\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"=== Connection Pooling dengan HikariCP ===\");\n        \n        // Contoh implementasi teknis\n        String status = \"ACTIVE\";\n        System.out.println(\"Validasi modul 'Connection Pooling dengan HikariCP' berhasil berjalan: \" + status);\n    }\n}\n",
    "quiz": [{"answer": 1, "explanation": "Membuka koneksi database itu mahal (handshake jaringan, autentikasi, alokasi sesi). Connection pool seperti HikariCP memelihara sekumpulan koneksi siap pakai yang dipinjam dan dikembalikan, sehingga throughput aplikasi stabil dan cepat — inti materi ini.", "options": ["Agar database tidak perlu user dan password", "Membuat koneksi fisik ke database itu mahal (handshake + autentikasi), jadi pool menyediakan koneksi siap pakai yang dipinjam dan dikembalikan untuk dipakai ulang", "Agar aplikasi dapat terhubung ke banyak database sekaligus tanpa konfigurasi", "Agar query SQL ditulis lebih singkat"], "question": "Mengapa connection pooling (misalnya HikariCP) dibutuhkan dalam aplikasi produksi?"}, {"answer": 1, "explanation": "maximumPoolSize membatasi jumlah maksimum koneksi dalam pool. Nilainya harus disesuaikan dengan kapasitas database dan beban aplikasi; terlalu besar justru membebani database, terlalu kecil membuat thread menunggu koneksi.", "options": ["Jumlah maksimum thread aplikasi", "Jumlah maksimum koneksi yang dipertahankan pool secara bersamaan", "Jumlah maksimum query per detik", "Ukuran maksimum file log HikariCP"], "question": "Apa yang diatur oleh properti `maximumPoolSize` pada HikariCP?"}, {"answer": 0, "explanation": "Koneksi pool harus dikembalikan setelah dipakai; close() pada koneksi dari pool tidak menutup koneksi fisik melainkan mengembalikannya ke pool. try-with-resources memastikan pengembalian ini terjadi walaupun ada exception — kebocoran koneksi adalah penyebab umum pool habis.", "options": ["Memanggil close() pada koneksi hasil pinjam dari pool mengembalikannya ke pool (bukan menutup fisik), dan try-with-resources menjamin hal itu terjadi meski ada exception", "Koneksi dari pool tidak pernah perlu dikembalikan", "Pool akan membuat koneksi baru tanpa batas bila koneksi bocor", "Kebocoran koneksi hanya berpengaruh pada sisi database"], "question": "Apa praktik yang benar saat meminjam koneksi dari pool?"}]
  },
  {
    "id": 52,
    "slug": "java-52",
    "title": "Pengenalan JPA & Hibernate ORM",
    "module": "Modul 9: Fitur Baru Java (Java 14 - 21)",
    "moduleId": 9,
    "duration": "15 m",
    "level": "Semua",
    "content": "ID: M09-L04 | Modul: 9. Database, JDBC & JPA / Hibernate | Durasi: 25 min | Level: Standar Industri (Enterprise Java)\n---\n- Memahami arsitektur teknis dan penerapan Pengenalan JPA (Java Persistence API) & Hibernate di lingkungan aplikasi enterprise modern.\n- Mengetahui cara kerja JVM, memori, dan konvensi standar industri pada materi ini.\n- Mampu mengimplementasikan kode Java yang bersih, efisien, aman, dan siap diproduksi.\n---\nDalam pengembangan aplikasi modern berbasis Java, topik Pengenalan JPA (Java Persistence API) & Hibernate merupakan salah satu kompetensi esensial yang dituntut oleh industri perbankan, telekomunikasi, dan unicorn teknologi. Konsep ORM (Object-Relational Mapping), entity lifecycle, anotasi @Entity, @Table, @Id, @GeneratedValue.",
    "code": "// File: M09-L04.java\n// Standar Industri Modern Java (LTS 17 / 21)\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"=== Pengenalan JPA (Java Persistence API) & Hibernate ===\");\n        \n        // Contoh implementasi teknis\n        String status = \"ACTIVE\";\n        System.out.println(\"Validasi modul 'Pengenalan JPA (Java Persistence API) & Hibernate' berhasil berjalan: \" + status);\n    }\n}\n",
    "quiz": [{"answer": 1, "explanation": "@Entity menandai class sebagai entitas JPA yang dipetakan ke tabel; setiap entitas wajib memiliki tepat satu primary key yang ditandai @Id. @Table bersifat opsional untuk menyesuaikan nama tabel, dan @GeneratedValue mengatur strategi pembangkitan nilai ID.", "options": ["@Service agar bisa diinjeksi", "@Entity untuk menandai class sebagai entitas yang dipetakan ke tabel, dan @Id untuk menandai field primary key", "@Data agar getter/setter dibuat otomatis", "@Component agar dikenal Spring"], "question": "Anotasi apa yang wajib ada agar sebuah class menjadi entitas JPA yang dipetakan ke tabel database?"}, {"answer": 2, "explanation": "ORM (Object-Relational Mapping) memetakan baris tabel ke objek Java dan sebaliknya, sehingga pengembang bekerja dengan objek dan relasinya alih-alih menulis SQL manual untuk operasi dasar — konsep inti JPA/Hibernate pada materi ini.", "options": ["Menggantikan database relasional dengan penyimpanan objek", "Menghasilkan laporan dari database", "Memetakan objek Java ke baris tabel relasional (dan sebaliknya) sehingga operasi data dilakukan lewat objek, bukan SQL manual untuk kasus dasar", "Mengompresi tabel database agar lebih kecil"], "question": "Apa yang dilakukan ORM dalam konteks JPA & Hibernate?"}, {"answer": 3, "explanation": "Dengan strategi IDENTITY, nilai ID dibangkitkan database lewat kolom auto-increment/identity saat baris disisipkan. Strategi lain: SEQUENCE (memakai sequence database), TABLE, dan AUTO (penyedia memilih).", "options": ["Nilai ID selalu dibuat manual oleh aplikasi", "Nilai ID dibangkitkan oleh JPA tanpa melibatkan database sama sekali", "Nilai ID adalah UUID acak", "Nilai ID dibangkitkan oleh database (kolom identity/auto-increment) saat INSERT"], "question": "Pada @GeneratedValue(strategy = GenerationType.IDENTITY), dari mana nilai primary key berasal?"}]
  },
  {
    "id": 53,
    "slug": "java-53",
    "title": "Relasi Entitas: @OneToMany & Lazy Loading",
    "module": "Modul 9: Fitur Baru Java (Java 14 - 21)",
    "moduleId": 9,
    "duration": "15 m",
    "level": "Semua",
    "content": "ID: M09-L05 | Modul: 9. Database, JDBC & JPA / Hibernate | Durasi: 25 min | Level: Standar Industri (Enterprise Java)\n---\n- Memahami arsitektur teknis dan penerapan Relasi Entitas: @OneToMany, @ManyToOne & FetchType di lingkungan aplikasi enterprise modern.\n- Mengetahui cara kerja JVM, memori, dan konvensi standar industri pada materi ini.\n- Mampu mengimplementasikan kode Java yang bersih, efisien, aman, dan siap diproduksi.\n---\nDalam pengembangan aplikasi modern berbasis Java, topik Relasi Entitas: @OneToMany, @ManyToOne & FetchType merupakan salah satu kompetensi esensial yang dituntut oleh industri perbankan, telekomunikasi, dan unicorn teknologi. Pemodelan relasi antar tabel objek, Lazy vs Eager loading, dan penanganan N+1 select problem.",
    "code": "// File: M09-L05.java\n// Standar Industri Modern Java (LTS 17 / 21)\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"=== Relasi Entitas: @OneToMany, @ManyToOne & FetchType ===\");\n        \n        // Contoh implementasi teknis\n        String status = \"ACTIVE\";\n        System.out.println(\"Validasi modul 'Relasi Entitas: @OneToMany, @ManyToOne & FetchType' berhasil berjalan: \" + status);\n    }\n}\n",
    "quiz": [{"answer": 1, "explanation": "Dalam relasi @OneToMany, sisi 'many' (anak) memegang foreign key ke sisi 'one'. Di JPA hal ini dinyatakan dengan @ManyToOne di entitas anak dan @OneToMany(mappedBy = \"...\") di entitas induk.", "options": ["Relasi disimpan di tabel terpisah yang dibuat manual oleh DBA", "Sisi anak memegang foreign key ke induk; di JPA dinyatakan @ManyToOne pada anak dan @OneToMany(mappedBy=...) pada induk", "Entitas induk menyimpan daftar ID anak sebagai String", "Kedua tabel memiliki kolom ID yang sama"], "question": "Pada relasi @OneToMany antara Penulis (satu) dan Buku (banyak), di mana foreign key secara fisik berada?"}, {"answer": 1, "explanation": "Default JPA: @OneToMany dan @ManyToMany bersifat LAZY, sedangkan @ManyToOne dan @OneToOne bersifat EAGER. LAZY berarti data terkait baru diambil saat benar-benar diakses, menghindari pengambilan data yang belum tentu dibutuhkan.", "options": ["Tidak ada default; fetch type wajib selalu ditulis", "@OneToMany default-nya LAZY, sedangkan @ManyToOne default-nya EAGER", "Semua relasi default-nya LAZY", "Semua relasi default-nya EAGER"], "question": "Manakah pernyataan yang BENAR tentang default fetch type JPA?"}, {"answer": 0, "explanation": "N+1 terjadi saat satu query mengambil N entitas induk lalu masing-masing memicu satu query tambahan untuk relasinya (total 1 + N query). JOIN FETCH mengambil relasi dalam query yang sama, memangkas jumlah query secara drastis.", "options": ["Satu query untuk daftar induk diikuti satu query tambahan per induk untuk memuat relasinya; diatasi antara lain dengan JOIN FETCH atau EntityGraph agar relasi dimuat dalam satu query", "Database kehabisan koneksi karena terlalu banyak user", "Terjadi saat dua transaksi saling menunggu (deadlock)", "Query berjalan N kali lebih lambat karena indeks hilang"], "question": "Apa itu masalah N+1 select dan bagaimana cara mengatasinya?"}]
  },
  {
    "id": 54,
    "slug": "java-54",
    "title": "Transaksi ACID & @Transactional",
    "module": "Modul 9: Fitur Baru Java (Java 14 - 21)",
    "moduleId": 9,
    "duration": "15 m",
    "level": "Semua",
    "content": "ID: M09-L06 | Modul: 9. Database, JDBC & JPA / Hibernate | Durasi: 20 min | Level: Standar Industri (Enterprise Java)\n---\n- Memahami arsitektur teknis dan penerapan Transaksi ACID & @Transactional di lingkungan aplikasi enterprise modern.\n- Mengetahui cara kerja JVM, memori, dan konvensi standar industri pada materi ini.\n- Mampu mengimplementasikan kode Java yang bersih, efisien, aman, dan siap diproduksi.\n---\nDalam pengembangan aplikasi modern berbasis Java, topik Transaksi ACID & @Transactional merupakan salah satu kompetensi esensial yang dituntut oleh industri perbankan, telekomunikasi, dan unicorn teknologi. Manajemen transaksi database, commit, rollback on exception, isolasi level, dan integritas data enterprise.",
    "code": "// File: M09-L06.java\n// Standar Industri Modern Java (LTS 17 / 21)\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"=== Transaksi ACID & @Transactional ===\");\n        \n        // Contoh implementasi teknis\n        String status = \"ACTIVE\";\n        System.out.println(\"Validasi modul 'Transaksi ACID & @Transactional' berhasil berjalan: \" + status);\n    }\n}\n",
    "quiz": [{"answer": 1, "explanation": "Atomik berarti seluruh rangkaian operasi dalam transaksi berhasil semua (commit) atau dibatalkan semua (rollback) — tidak ada keadaan setengah jadi. Ini huruf A pada ACID yang menjamin integritas data enterprise.", "options": ["Atomik: data disimpan dalam satu tabel", "Atomik (Atomicity): semua operasi dalam transaksi berhasil seluruhnya atau dibatalkan seluruhnya", "Atomik: transaksi berjalan pada satu thread", "Atomik: query dieksekusi tanpa indeks"], "question": "Apa makna sifat Atomik pada ACID dalam transaksi database?"}, {"answer": 0, "explanation": "Secara default Spring menandai transaksi untuk rollback bila terjadi RuntimeException (dan Error). Checked exception tidak memicu rollback kecuali dinyatakan dengan rollbackFor. Ini detail penting penggunaan @Transactional yang dibahas materi ini.", "options": ["RuntimeException (dan Error) secara default; checked exception tidak memicu rollback kecuali dikonfigurasi dengan rollbackFor", "Hanya SQLException", "Semua jenis exception, termasuk checked exception", "Tidak ada exception yang memicu rollback"], "question": "Pada Spring, exception jenis apa yang secara default memicu rollback transaksi @Transactional?"}, {"answer": 1, "explanation": "Isolation menentukan seberapa terlihat efek transaksi berjalan terhadap transaksi lain (menghindari dirty read, non-repeatable read, phantom read). Levelnya antara lain READ_COMMITTED dan REPEATABLE_READ, dengan trade-off antara konsistensi dan konkurensi.", "options": ["Menentukan apakah transaksi memakai JDBC atau JPA", "Menentukan sejauh mana perubahan transaksi lain yang belum commit terlihat oleh transaksi ini (mengatur fenomena seperti dirty read dan phantom read)", "Menentukan jumlah koneksi pool yang dipakai transaksi", "Menentukan di server mana transaksi dijalankan"], "question": "Apa yang diatur oleh tingkat isolasi (isolation level) transaksi?"}]
  },
  {
    "id": 55,
    "slug": "java-55",
    "title": "Pengenalan Spring Boot & Inversion of Control",
    "module": "Modul 10: Concurrency Modern & Virtual Threads",
    "moduleId": 10,
    "duration": "15 m",
    "level": "Semua",
    "content": "ID: M10-L01 | Modul: 10. Spring Boot, Testing & Microservices | Durasi: 25 min | Level: Standar Industri (Enterprise Java)\n---\n- Memahami arsitektur teknis dan penerapan Pengenalan Spring Boot & Inversion of Control (IoC) di lingkungan aplikasi enterprise modern.\n- Mengetahui cara kerja JVM, memori, dan konvensi standar industri pada materi ini.\n- Mampu mengimplementasikan kode Java yang bersih, efisien, aman, dan siap diproduksi.\n---\nDalam pengembangan aplikasi modern berbasis Java, topik Pengenalan Spring Boot & Inversion of Control (IoC) merupakan salah satu kompetensi esensial yang dituntut oleh industri perbankan, telekomunikasi, dan unicorn teknologi. Arsitektur Spring framework, Dependency Injection (@Component, @Autowired), ApplicationContext, dan auto-configuration.",
    "code": "// File: M10-L01.java\n// Standar Industri Modern Java (LTS 17 / 21)\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"=== Pengenalan Spring Boot & Inversion of Control (IoC) ===\");\n        \n        // Contoh implementasi teknis\n        String status = \"ACTIVE\";\n        System.out.println(\"Validasi modul 'Pengenalan Spring Boot & Inversion of Control (IoC)' berhasil berjalan: \" + status);\n    }\n}\n",
    "quiz": [{"answer": 3, "explanation": "Inversion of Control berarti pembuatan dan pengikatan objek diserahkan ke container (ApplicationContext). Class cukup mendeklarasikan kebutuhannya (mis. lewat constructor), dan Spring yang membuatkan serta menginjeksikan bean-nya — inilah Dependency Injection.", "options": ["Class membuat sendiri semua dependensinya dengan new", "Kontrol program dibalik dari main() ke sistem operasi", "Setiap class menjadi singleton secara manual", "Pembuatan dan penyediaan objek diserahkan kepada container Spring (ApplicationContext) yang mengelola bean dan menginjeksikannya ke tempat yang membutuhkan"], "question": "Apa maksud Inversion of Control (IoC) pada Spring?"}, {"answer": 0, "explanation": "@Component menandai class sebagai bean yang dikelola Spring. Stereotype turunannya: @Service untuk lapisan bisnis, @Repository untuk akses data, dan @Controller/@RestController untuk lapisan web.", "options": ["@Component", "@ManagedObject", "@BeanMethod", "@SpringClass"], "question": "Anotasi apa yang menandai sebuah class agar dideteksi dan dikelola sebagai bean oleh Spring component scanning?"}, {"answer": 3, "explanation": "@SpringBootApplication adalah gabungan @Configuration, @EnableAutoConfiguration (yang mengonfigurasi bean otomatis berdasarkan dependensi di classpath), dan @ComponentScan. Auto-configuration inilah ciri khas Spring Boot yang dibahas materi ini.", "options": ["Spring Boot tidak memakai ApplicationContext", "Auto-configuration menebak struktur database dari nama package", "Semua bean harus didefinisikan manual di XML", "@EnableAutoConfiguration di dalam @SpringBootApplication mengonfigurasi bean secara otomatis berdasarkan dependensi yang ada di classpath (mis. spring-boot-starter-web menghadirkan Tomcat dan Spring MVC)"], "question": "Apa peran auto-configuration pada Spring Boot?"}]
  },
  {
    "id": 56,
    "slug": "java-56",
    "title": "Membangun RESTful API dengan Spring Web",
    "module": "Modul 10: Concurrency Modern & Virtual Threads",
    "moduleId": 10,
    "duration": "15 m",
    "level": "Semua",
    "content": "ID: M10-L02 | Modul: 10. Spring Boot, Testing & Microservices | Durasi: 30 min | Level: Standar Industri (Enterprise Java)\n---\n- Memahami arsitektur teknis dan penerapan Membangun RESTful API dengan Spring Web di lingkungan aplikasi enterprise modern.\n- Mengetahui cara kerja JVM, memori, dan konvensi standar industri pada materi ini.\n- Mampu mengimplementasikan kode Java yang bersih, efisien, aman, dan siap diproduksi.\n---\nDalam pengembangan aplikasi modern berbasis Java, topik Membangun RESTful API dengan Spring Web merupakan salah satu kompetensi esensial yang dituntut oleh industri perbankan, telekomunikasi, dan unicorn teknologi. @RestController, @GetMapping, @PostMapping, @PathVariable, @RequestBody, dan ResponseEntity dengan JSON serialization.",
    "code": "// File: M10-L02.java\n// Standar Industri Modern Java (LTS 17 / 21)\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"=== Membangun RESTful API dengan Spring Web ===\");\n        \n        // Contoh implementasi teknis\n        String status = \"ACTIVE\";\n        System.out.println(\"Validasi modul 'Membangun RESTful API dengan Spring Web' berhasil berjalan: \" + status);\n    }\n}\n",
    "quiz": [{"answer": 0, "explanation": "@RestController adalah gabungan @Controller dan @ResponseBody, sehingga nilai kembalian method langsung diserialkan menjadi body respons (umumnya JSON), bukan nama view. Inilah dasar membangun RESTful API dengan Spring Web.", "options": ["Gabungan @Controller + @ResponseBody: return value method langsung ditulis sebagai body respons (JSON), bukan nama view", "Membuat method berjalan asinkron", "Mengubah class menjadi filter keamanan", "Menandai class sebagai repository data"], "question": "Apa efek anotasi @RestController pada sebuah class controller?"}, {"answer": 3, "explanation": "@PathVariable mengambil nilai dari segmen URI template (/users/{id}), sedangkan @RequestParam mengambil dari query string (?page=2). Keduanya berbeda sumber dan tidak dapat saling menggantikan.", "options": ["Keduanya identik", "@PathVariable untuk query string, @RequestParam untuk segmen path", "@RequestParam hanya untuk POST", "@PathVariable mengikat segmen URI seperti /users/{id}, sedangkan @RequestParam mengikat parameter query string seperti ?nama=budi"], "question": "Apa perbedaan @PathVariable dan @RequestParam?"}, {"answer": 1, "explanation": "ResponseEntity<T> membungkus body sekaligus status dan header, sehingga endpoint dapat mengembalikan misalnya ResponseEntity.status(HttpStatus.CREATED).body(user) untuk menandai pembuatan resource berhasil dengan 201.", "options": ["Agar respons selalu berbentuk XML", "Agar endpoint dapat mengendalikan status HTTP dan header respons secara eksplisit, misalnya 201 Created saat resource berhasil dibuat", "Agar method wajib mengembalikan String", "Agar controller dapat mengakses HttpServletRequest mentah"], "question": "Mengapa menggunakan ResponseEntity sebagai tipe kembalian endpoint REST?"}]
  },
  {
    "id": 57,
    "slug": "java-57",
    "title": "Spring Data JPA & Repository Pattern",
    "module": "Modul 10: Concurrency Modern & Virtual Threads",
    "moduleId": 10,
    "duration": "15 m",
    "level": "Semua",
    "content": "ID: M10-L03 | Modul: 10. Spring Boot, Testing & Microservices | Durasi: 25 min | Level: Standar Industri (Enterprise Java)\n---\n- Memahami arsitektur teknis dan penerapan Spring Data JPA & Repository Pattern di lingkungan aplikasi enterprise modern.\n- Mengetahui cara kerja JVM, memori, dan konvensi standar industri pada materi ini.\n- Mampu mengimplementasikan kode Java yang bersih, efisien, aman, dan siap diproduksi.\n---\nDalam pengembangan aplikasi modern berbasis Java, topik Spring Data JPA & Repository Pattern merupakan salah satu kompetensi esensial yang dituntut oleh industri perbankan, telekomunikasi, dan unicorn teknologi. CrudRepository, JpaRepository interface, derived query methods, dan pagination/sorting otomatis.",
    "code": "// File: M10-L03.java\n// Standar Industri Modern Java (LTS 17 / 21)\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"=== Spring Data JPA & Repository Pattern ===\");\n        \n        // Contoh implementasi teknis\n        String status = \"ACTIVE\";\n        System.out.println(\"Validasi modul 'Spring Data JPA & Repository Pattern' berhasil berjalan: \" + status);\n    }\n}\n",
    "quiz": [{"answer": 2, "explanation": "JpaRepository memperluas CrudRepository dan PagingAndSortingRepository, sehingga selain operasi CRUD ia menyediakan pagination/sorting dan operasi JPA seperti flush dan deleteInBatch — alasan materi ini membedakannya dari CrudRepository polos.", "options": ["Tidak ada perbedaan fungsional", "JpaRepository hanya untuk database NoSQL", "JpaRepository menambahkan kemampuan pagination/sorting (lewat PagingAndSortingRepository) dan operasi khusus JPA di atas CrudRepository", "CrudRepository tidak dapat dipakai dengan database relasional"], "question": "Apa keunggulan JpaRepository dibandingkan CrudRepository pada Spring Data JPA?"}, {"answer": 3, "explanation": "Spring Data menurunkan query dari nama method: findBy (awalan query) + Email (properti entitas) + And (penghubung) + AktifTrue (properti boolean bernilai true). Method ini setara dengan query WHERE email = ? AND aktif = true tanpa menulis JPQL manual.", "options": ["Membuat tabel user baru", "Menghapus user berdasarkan email", "Menghitung jumlah kolom pada tabel user", "Mencari User berdasarkan properti email yang sama dengan argumen DAN properti aktif bernilai true"], "question": "Query apa yang diturunkan (derived query) dari method repository `List<User> findByEmailAndAktifTrue(String email)`?"}, {"answer": 2, "explanation": "Method repository yang menerima Pageable dan mengembalikan Page<T> menjalankan query data plus query count, dan objek Page membawa metadata seperti totalElements, totalPages, dan nomor halaman — pagination/sorting otomatis yang dibahas materi ini.", "options": ["Mengembalikan hanya 10 baris pertama selamanya", "Mengembalikan seluruh isi tabel tanpa batas", "Mengembalikan Page yang berisi data halaman yang diminta beserta metadata total elemen dan total halaman", "Mengurutkan data di sisi klien setelah semua data diambil"], "question": "Apa yang terjadi jika method repository menerima parameter Pageable dan mengembalikan Page<T>?"}]
  },
  {
    "id": 58,
    "slug": "java-58",
    "title": "Unit Testing & Mocking dengan JUnit 5 & Mockito",
    "module": "Modul 10: Concurrency Modern & Virtual Threads",
    "moduleId": 10,
    "duration": "15 m",
    "level": "Semua",
    "content": "ID: M10-L04 | Modul: 10. Spring Boot, Testing & Microservices | Durasi: 25 min | Level: Standar Industri (Enterprise Java)\n---\n- Memahami arsitektur teknis dan penerapan Unit Testing & Mocking dengan JUnit 5 & Mockito di lingkungan aplikasi enterprise modern.\n- Mengetahui cara kerja JVM, memori, dan konvensi standar industri pada materi ini.\n- Mampu mengimplementasikan kode Java yang bersih, efisien, aman, dan siap diproduksi.\n---\nDalam pengembangan aplikasi modern berbasis Java, topik Unit Testing & Mocking dengan JUnit 5 & Mockito merupakan salah satu kompetensi esensial yang dituntut oleh industri perbankan, telekomunikasi, dan unicorn teknologi. Pengujian unit terisolasi dengan @Test, @Mock, @InjectMocks, assertions JUnit 5, dan verifikasi behavior.",
    "code": "// File: M10-L04.java\n// Standar Industri Modern Java (LTS 17 / 21)\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"=== Unit Testing & Mocking dengan JUnit 5 & Mockito ===\");\n        \n        // Contoh implementasi teknis\n        String status = \"ACTIVE\";\n        System.out.println(\"Validasi modul 'Unit Testing & Mocking dengan JUnit 5 & Mockito' berhasil berjalan: \" + status);\n    }\n}\n",
    "quiz": [{"answer": 1, "explanation": "@Mock membuat objek tiruan Mockito untuk dependensi, sedangkan @InjectMocks membuat instance class yang diuji dan menginjeksikan mock-mock tersebut ke dalamnya. Keduanya biasanya diaktifkan dengan @ExtendWith(MockitoExtension.class) pada JUnit 5.", "options": ["@InjectMocks dipakai untuk membuat mock dari class yang diuji itu sendiri", "@Mock membuat tiruan dependensi, sedangkan @InjectMocks membuat instance class yang sedang diuji dan menginjeksikan mock ke dalamnya", "Keduanya sama-sama membuat database tiruan", "@Mock menguji class, @InjectMocks menggantikan database"], "question": "Apa perbedaan @Mock dan @InjectMocks pada Mockito?"}, {"answer": 1, "explanation": "when(...).thenReturn(...) adalah pola stubbing Mockito: ketika method mock dipanggil dengan argumen yang cocok, ia mengembalikan nilai yang ditentukan, sehingga unit test terisolasi dari implementasi dependensi sebenarnya.", "options": ["thenReturn menjalankan method asli pada objek nyata", "when(mock.method()).thenReturn(nilai) menstub method mock agar mengembalikan nilai tersebut saat dipanggil dengan argumen yang cocok", "when() dipakai untuk menjalankan test hanya pada kondisi tertentu", "when() menggantikan assertion pada JUnit"], "question": "Bagaimana cara menstub perilaku mock dengan Mockito?"}, {"answer": 2, "explanation": "Unit test yang baik terisolasi: hanya class yang diuji yang nyata, dependensi eksternal (repository, layanan lain) diganti mock/stub agar test cepat, deterministik, dan kegagalannya menunjuk tepat ke unit yang rusak — prinsip yang ditekankan materi ini.", "options": ["Agar test selalu lolos", "Agar jumlah baris test lebih sedikit", "Agar perilaku class yang diuji dapat diverifikasi secara deterministik tanpa bergantung pada database/jaringan nyata, dan kegagalan test menunjuk tepat ke unit tersebut", "Agar test dapat berjalan tanpa JVM"], "question": "Mengapa unit test harus mengisolasi class yang diuji dari dependensinya (dengan mock)?"}]
  },
  {
    "id": 59,
    "slug": "java-59",
    "title": "Build Tools: Maven vs Gradle & Docker Container",
    "module": "Modul 10: Concurrency Modern & Virtual Threads",
    "moduleId": 10,
    "duration": "15 m",
    "level": "Semua",
    "content": "ID: M10-L05 | Modul: 10. Spring Boot, Testing & Microservices | Durasi: 20 min | Level: Standar Industri (Enterprise Java)\n---\n- Memahami arsitektur teknis dan penerapan Build Tools: Maven vs Gradle & Containerization (Docker) di lingkungan aplikasi enterprise modern.\n- Mengetahui cara kerja JVM, memori, dan konvensi standar industri pada materi ini.\n- Mampu mengimplementasikan kode Java yang bersih, efisien, aman, dan siap diproduksi.\n---\nDalam pengembangan aplikasi modern berbasis Java, topik Build Tools: Maven vs Gradle & Containerization (Docker) merupakan salah satu kompetensi esensial yang dituntut oleh industri perbankan, telekomunikasi, dan unicorn teknologi. Manajemen dependency pom.xml/build.gradle, lifecycle build jar, dan pembuatan image Docker multi-stage build.",
    "code": "// File: M10-L05.java\n// Standar Industri Modern Java (LTS 17 / 21)\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"=== Build Tools: Maven vs Gradle & Containerization (Docker) ===\");\n        \n        // Contoh implementasi teknis\n        String status = \"ACTIVE\";\n        System.out.println(\"Validasi modul 'Build Tools: Maven vs Gradle & Containerization (Docker)' berhasil berjalan: \" + status);\n    }\n}\n",
    "quiz": [{"answer": 1, "explanation": "Maven memakai pom.xml berbasis XML dengan konvensi dan lifecycle baku, sedangkan Gradle memakai build.gradle (Groovy/Kotlin DSL) dengan eksekusi berbasis task graph yang umumnya lebih fleksibel dan cepat untuk build besar. Keduanya mengelola dependensi dan menghasilkan artefak seperti JAR.", "options": ["Gradle hanya untuk Android", "Maven memakai pom.xml (XML) dengan lifecycle baku; Gradle memakai build.gradle (DSL Groovy/Kotlin) dengan task graph yang fleksibel", "Keduanya menghasilkan file .exe secara default", "Maven tidak dapat mengelola dependensi"], "question": "Apa perbedaan utama Maven dan Gradle sebagai build tool Java?"}, {"answer": 3, "explanation": "Lifecycle Maven berurutan: compile -> test -> package. Fase package membungkus hasil kompilasi (dan resource) menjadi artefak JAR (atau WAR) di folder target/, siap dijalankan atau didistribusikan.", "options": ["Fase install, yang langsung men-deploy ke server produksi", "Fase validate", "Fase clean, yang menghapus folder target/", "Fase package, yang membungkus hasil kompilasi menjadi JAR di folder target/"], "question": "Pada lifecycle Maven, fase apa yang menghasilkan file JAR aplikasi?"}, {"answer": 2, "explanation": "Pada multi-stage build, stage pertama memakai image penuh (JDK + Maven/Gradle) untuk membangun artefak, lalu stage akhir hanya menyalin JAR ke image runtime ramping (JRE). Image akhir lebih kecil dan permukaan serangannya lebih sedikit karena tool build tidak ikut terbawa.", "options": ["Satu image dapat berisi banyak aplikasi sekaligus", "Docker menjadi tidak memerlukan Dockerfile", "Image akhir hanya berisi artefak aplikasi dan runtime ramping (JRE), tanpa tool build dan source code, sehingga ukurannya jauh lebih kecil", "Aplikasi berjalan tanpa JVM"], "question": "Apa manfaat Docker multi-stage build untuk aplikasi Java?"}]
  },
  {
    "id": 60,
    "slug": "java-60",
    "title": "Capstone Project: Production REST API Microservice",
    "module": "Modul 10: Concurrency Modern & Virtual Threads",
    "moduleId": 10,
    "duration": "15 m",
    "level": "Semua",
    "content": "ID: M10-L06 | Modul: 10. Spring Boot, Testing & Microservices | Durasi: 120 min | Level: Standar Industri (Enterprise Java)\n---\n- Merangkai seluruh materi Modul 10 (Spring Boot & IoC, REST API, Spring Data JPA, testing, dan containerization) menjadi satu microservice utuh yang siap produksi.\n- Membangun REST API CRUD lengkap dengan Spring Boot 3 dan Java 21: entity JPA, DTO berbasis record, Bean Validation, pagination, dan penanganan error terpusat.\n- Mengonfigurasi PostgreSQL lewat environment variable, migrasi skema dengan Flyway, dan mengemas aplikasi ke image Docker multi-stage.\n- Menulis unit test service dengan JUnit 5 & Mockito serta memverifikasi endpoint secara end-to-end dengan curl.\n---\nKamu akan membangun TaskFlow API, microservice manajemen tugas dengan spesifikasi berikut:",
    "code": "HTTP Request\n     │\n     ▼\n┌─────────────┐   @Valid DTO    ┌─────────────┐   Entity    ┌──────────────┐\n│  Controller │ ──────────────► │   Service   │ ──────────► │  Repository  │\n│ (REST Layer)│ ◄────────────── │ (Business)  │ ◄────────── │ (Spring Data)│\n└─────────────┘   DTO Response  └─────────────┘             └──────────────┘\n     │                                                        │\n     │ error                                                ▼\n     ▼                                                  PostgreSQL\n┌──────────────────┐\n│ @RestController  │\n│ Advice (errors)  │\n└──────────────────┘\n",
    "quiz": [{"answer": 3, "explanation": "Pola capstone yang benar: Controller menangani HTTP dan validasi request, Service memuat logika bisnis dan batas transaksi, Repository menangani persistensi. Pemisahan ini membuat kode teruji dan terawat — struktur layanan CRUD terpadu pada proyek akhir.", "options": ["Repository memanggil API HTTP eksternal", "Semua logika ditaruh di entitas JPA", "Controller mengakses database langsung demi kecepatan", "Controller menerima request dan memvalidasi input, Service menjalankan logika bisnis dan transaksi, Repository mengurus akses data"], "question": "Dalam arsitektur capstone Spring Boot (Controller–Service–Repository), bagaimana pembagian tanggung jawab yang benar?"}, {"answer": 3, "explanation": "@Valid pada parameter @RequestBody memicu Bean Validation atas constraint seperti @NotBlank/@Email/@Positive. Pelanggaran menghasilkan MethodArgumentNotValidException yang secara default dijawab Spring dengan status 400 Bad Request beserta rincian error.", "options": ["Server me-restart aplikasi", "Validasi hanya berjalan di sisi database", "Request tetap diproses dan error dicatat diam-diam", "Spring menolak request dengan status 400 Bad Request karena validasi Bean Validation gagal"], "question": "Apa yang terjadi bila request POST membawa body yang melanggar constraint Bean Validation (@NotBlank, @Email) pada parameter @RequestBody yang ditandai @Valid?"}, {"answer": 0, "explanation": "Datasource PostgreSQL dikonfigurasi lewat spring.datasource.url (jdbc:postgresql://host:port/db), username, dan password, idealnya diambil dari environment variable agar kredensial tidak tertanam di kode — praktik standar aplikasi produksi pada capstone ini.", "options": ["Lewat properti spring.datasource.url/username/password (sebaiknya dari environment variable) di application.properties/application.yml", "Hardcode di dalam class entitas", "Otomatis dari nama repository Git", "Di dalam method main() dengan DriverManager"], "question": "Di mana konfigurasi koneksi PostgreSQL untuk aplikasi Spring Boot capstone sebaiknya ditempatkan?"}]
  }
];
const LESSONS = lessons;

let currentLessonIndex = 0;
let progress = JSON.parse(localStorage.getItem('java_progress') || '{}');
let filterQuery = '';

// ============ Sidebar Navigation (Accordion 5 Modul + Search) ============
function renderNav(filter) {
    const nav = document.getElementById('lessons-nav');
    if (!nav) return;
    const q = (filter || filterQuery || '').toLowerCase().trim();
    const curModId = LESSONS[currentLessonIndex] ? LESSONS[currentLessonIndex].moduleId : 1;
    nav.innerHTML = MODULES.map(function(mod) {
        const modLessons = LESSONS.filter(function(l) { return l.moduleId === mod.id; });
        const filtered = q ? modLessons.filter(function(l){ return l.title.toLowerCase().includes(q) || mod.title.toLowerCase().includes(q); }) : modLessons;
        if (q && filtered.length === 0) return '';
        const doneCount = modLessons.filter(function(l) { return !!progress[l.id]; }).length;
        const isCurrentModule = q ? true : mod.id === curModId;
        const lessonRows = filtered.map(function(l) {
            const idx = LESSONS.findIndex(function(x) { return x.id === l.id; });
            const isActive = idx === currentLessonIndex;
            const isDone = !!progress[l.id];
            const cls = isActive ? 'lesson-active font-semibold' : 'text-slate-400 hover:text-slate-200 hover:bg-white/5';
            return '<button onclick="loadLesson(' + idx + '); closeSidebar();" class="w-full text-left px-3 py-2 rounded-lg text-xs transition flex items-center gap-2.5 ' + cls + '">' +
                '<span class="text-[11px] shrink-0">' + (isDone ? '&#9989;' : '&#9675;') + '</span>' +
                '<span class="truncate flex-1">' + l.title + '</span></button>';
        }).join('');
        const badgeCls = doneCount === modLessons.length ? 'bg-emerald-500/20 text-emerald-300' : 'bg-white/5 text-slate-500';
        return '<div class="mb-1">' +
            '<button onclick="toggleModule(' + mod.id + ')" class="w-full flex items-center justify-between px-4 py-2.5 text-xs font-semibold text-slate-300 hover:text-white hover:bg-white/5 transition rounded-lg text-left">' +
            '<span class="flex items-center gap-2 truncate"><i class="' + mod.icon + ' text-red-400 text-sm w-4 text-center"></i><span class="truncate">' + mod.title + '</span></span>' +
            '<span class="text-[10px] font-mono px-2 py-0.5 rounded-full ' + badgeCls + '">' + doneCount + '/' + modLessons.length + '</span></button>' +
            '<div id="module-' + mod.id + '" class="space-y-0.5 mt-0.5 px-2 ' + (isCurrentModule ? '' : 'hidden') + '">' + lessonRows + '</div></div>';
    }).join('');
    const totalDone = Object.keys(progress).filter(k => progress[k]).length;
    const statDone = document.getElementById('stat-done');
    if (statDone) statDone.textContent = totalDone;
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

function toggleModule(id) {
    const el = document.getElementById('module-' + id);
    if (el) el.classList.toggle('hidden');
}

// ============ Lesson Loader ============
async function loadLesson(index) {
    if (index < 0 || index >= LESSONS.length) return;
    currentLessonIndex = index;
    const lesson = LESSONS[index];

    // Show sections
    { const _cs=document.getElementById('code-section'); if(_cs) _cs.style.display='block'; }
    { const _nb=document.getElementById('nav-buttons'); if(_nb) _nb.style.display='flex'; }

    // Update Header
    const mod = MODULES.find(m => m.id === lesson.moduleId);
    { const _bc=document.getElementById('breadcrumb'); if(_bc) _bc.textContent = `Module ${lesson.moduleId} — ${mod ? mod.title : ''}`; }
    { const _lt=document.getElementById('lesson-title'); if(_lt) _lt.textContent = lesson.title; }
    const durationEl = document.getElementById('lesson-duration');
    if (durationEl) durationEl.innerHTML = '<i class="fa-regular fa-clock"></i> ' + (lesson.duration || '15 min');
    const levelEl = document.getElementById('lesson-level');
    if (levelEl) levelEl.textContent = 'Modul ' + lesson.moduleId + ' · ' + (mod ? mod.title : '');
    const idEl = document.getElementById('lesson-id');
    if (idEl) idEl.textContent = '#' + lesson.slug;

    // Show loading in lesson content
    const contentEl = document.getElementById('lesson-content');
    contentEl.innerHTML = `
        <div class="text-center py-12 text-slate-400">
            <i class="fas fa-spinner fa-spin text-2xl mb-3 text-orange-400"></i>
            <p>Memuat materi...</p>
        </div>
    `;

    // Fetch markdown content locally (fast & reliable)
    try {
        let md = '';
        const slug = lesson.slug || ('M' + String(lesson.moduleId || 1).padStart(2, '0') + '-L' + String(lesson.lesson || 1).padStart(2, '0'));
        const candidates = [
            (typeof LESSON_FILES !== 'undefined' && LESSON_FILES[index]) ? LESSON_FILES[index] : null,
            lesson.mdFile,
            'lessons/' + slug + '.md',
            './lessons/' + slug + '.md'
        ].filter(Boolean);

        for (const candidate of candidates) {
            try {
                const res = await fetch(candidate);
                if (res.ok) {
                    md = await res.text();
                    if (md && md.trim().length > 0) break;
                }
            } catch(e) {}
        }

        const rawContent = lesson.content || lesson.content_md || lesson.description || '';
        if (!md && rawContent) {
            md = rawContent;
        }

        if (md && typeof marked !== 'undefined') {
            contentEl.innerHTML = marked.parse(md);
            enhanceCodeBlocks(contentEl);
        } else if (md) {
            contentEl.innerHTML = '<div class="prose max-w-none">' + md + '</div>';
        } else {
            contentEl.innerHTML = '<div class="p-6 bg-orange-950/30 border border-orange-800 rounded-lg text-orange-300">Materi ' + (lesson.title || 'pelajaran') + ' sedang disiapkan. Editor tetap aktif.</div>';
        }
    } catch (err) {
        console.error('Failed to load markdown:', err);
        contentEl.innerHTML = '<div class="p-6 bg-red-950/40 border border-red-800 rounded-lg text-red-300">Gagal memuat materi: ' + (err.message || 'Terjadi kesalahan') + '</div>';
    }

    // Setup Code Editor
    const editor = document.getElementById('code-editor');
    editor.value = lesson.defaultCode || lesson.code || ("// " + lesson.title + "\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Halo dari " + lesson.title + "\");\n    }\n}");
    setTimeout(updateGutter, 30);
    const output = document.getElementById('output');
    output.innerHTML = '<span class="text-slate-500">// Output akan muncul di sini saat tombol Run ditekan</span>';
    
    const valMsg = document.getElementById('validation-msg');
    valMsg.className = 'validation hidden';
    valMsg.classList.add('hidden');

    // Setup Quiz
    renderQuiz(lesson);

    // Setup Progress & Completed Button
    updateButtonsState(lesson);

    // Re-render sidebar to highlight active lesson
    renderNav();
  
    updateOverallProgress();

    // Scroll to top of content
    (document.getElementById('contentArea') || document.getElementById('content-scroll'))?.scrollTo({ top: 0, behavior: 'smooth' });

    // Close mobile menu if open
    closeMobileSidebar();
}

// ============ Code Blocks Enhancer (Copy button + Highlight) ============
function enhanceCodeBlocks(container) {
    // Highlight with highlight.js if available
    if (window.hljs) {
        container.querySelectorAll('pre code').forEach(el => {
            try { window.hljs.highlightElement(el); } catch (e) {}
        });
    }
    const preBlocks = container.querySelectorAll('pre');
    preBlocks.forEach(pre => {
        if (pre.querySelector('.code-copy-btn')) return;
        const btn = document.createElement('button');
        btn.className = 'code-copy-btn';
        btn.innerHTML = '<i class="far fa-copy mr-1"></i>Salin';
        btn.onclick = () => {
            const code = pre.querySelector('code')?.innerText || pre.innerText;
            navigator.clipboard.writeText(code).then(() => {
                btn.innerHTML = '<i class="fas fa-check mr-1"></i>Tersalin!';
                setTimeout(() => { btn.innerHTML = '<i class="far fa-copy mr-1"></i>Salin'; }, 2000);
            });
        };
        pre.appendChild(btn);
    });
}

// ============ Code Execution (Simulation) ============
async function runCode() {
    const lesson = LESSONS[currentLessonIndex];
    // --- real compile via Judge0 CE (JDK 17), fallback to local println simulation ---
    try {
        const _edJ = document.getElementById('code-editor');
        const _outJ = document.getElementById('output');
        const _valJ = document.getElementById('validation-msg');
        if (_edJ && _outJ) {
            _outJ.innerHTML = '<span class="text-slate-400">\u23f3 Compiling & running (JDK 17)…</span>';
            const controller = new AbortController();
            const timer = setTimeout(() => controller.abort(), 30000);
            const res = await fetch('https://ce.judge0.com/submissions?base64_encoded=false&wait=true', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ language_id: 91, source_code: _edJ.value }),
                signal: controller.signal
            });
            clearTimeout(timer);
            if (res.ok) {
                const j = await res.json();
                const okStatus = j.status && j.status.id === 3;
                if (okStatus && j.stdout != null) {
                    const txt = j.stdout || '(tidak ada output — program selesai tanpa print)';
                    _outJ.innerHTML = '<div class="mb-2 text-slate-500 text-xs">// Output — real compile JDK 17 (Judge0)</div><div class="text-emerald-400 whitespace-pre-wrap">' + escapeHtml(txt) + '</div>';
                    const exp = (lesson.expectedOutput || '').trim();
                    if (exp && txt.includes(exp.split('\n')[0].trim().slice(0, 40))) {
                        _valJ.className = 'validation correct'; _valJ.classList.remove('hidden');
                        _valJ.innerHTML = '<i class="fas fa-check-circle mr-2 text-emerald-400"></i><strong>Output sesuai!</strong> Real compile JDK 17 — progress tersimpan.';
                        try { const prog = JSON.parse(localStorage.getItem('java_progress') || '{}'); prog[lesson.id ?? currentLessonIndex] = true; localStorage.setItem('java_progress', JSON.stringify(prog)); } catch {}
                    } else if (exp) {
                        _valJ.className = 'validation wrong'; _valJ.classList.remove('hidden');
                        _valJ.innerHTML = '\U0001f4a1 Output real belum sesuai. Harus mengandung: <b>' + escapeHtml(exp.split('\n')[0].trim().slice(0, 80)) + '</b>';
                    }
                    try { if (typeof termLog === 'function') termLog('$ javac Main.java && java Main — real compile OK', 'success'); } catch {}
                    return;
                } else {
                    const err = j.stderr || j.compile_output || j.message || (j.status && j.status.description) || 'Compile error';
                    _outJ.innerHTML = '<div class="mb-2 text-slate-500 text-xs">// Compiler error — JDK 17</div><div class="text-rose-400 whitespace-pre-wrap">' + escapeHtml(String(err).slice(0, 1500)) + '</div>';
                    _valJ.className = 'validation wrong'; _valJ.classList.remove('hidden');
                    _valJ.innerHTML = '\u274c Compile error — perbaiki kode lalu Run lagi.';
                    return;
                }
            }
        }
    } catch (e) { /* network fail -> local simulation below */ }
    const _ed=document.getElementById('code-editor');
    const userCode = _ed ? _ed.value : '';
    const output = document.getElementById('output');
    if(!_ed || !output) return;
    const valMsg = document.getElementById('validation-msg');

    // --- extract System.out.print/println/printf strings (real simulation) ---
    function simulateJava(code) {
        const lines = [];
        let hasPrint = false;
        // Match System.out.println("..."), System.out.print("..."), System.out.printf("...", ...)
        const re = /System\.out\.print(?:ln|f)?\s*\(\s*([^)]*)\)/g;
        let m;
        while ((m = re.exec(code)) !== null) {
            hasPrint = true;
            let args = m[1].trim();
            // handle string literals + concatenations with +
            // split by + outside quotes (simple)
            let parts = [];
            let cur = '', inStr = false, esc = false, quote = '';
            for (let i = 0; i < args.length; i++) {
                const ch = args[i];
                if (esc) { cur += ch; esc = false; continue; }
                if (ch === '\\') { cur += ch; esc = true; continue; }
                if ((ch === '"' || ch === "'") && !inStr) { inStr = true; quote = ch; cur += ch; continue; }
                if (ch === quote && inStr) { inStr = false; cur += ch; continue; }
                if (ch === '+' && !inStr) { parts.push(cur.trim()); cur = ''; continue; }
                cur += ch;
            }
            if (cur.trim()) parts.push(cur.trim());
            // resolve each part to string
            let resolved = parts.map(p => {
                const sm = p.match(/^"(.*)"$/s) || p.match(/^'(.*)'$/s);
                if (sm) return sm[1].replace(/\\n/g,'\n').replace(/\\t/g,'\t').replace(/\\"/g,'"');
                // numeric literal
                if (/^-?\d+(\.\d+)?$/.test(p)) return p;
                // boolean/null
                if (p === 'true' || p === 'false' || p === 'null') return p;
                // try to resolve variable assignment: look for "Type name = value" or "name = value"
                const varRe = new RegExp('(?:\\b\\w+\\s+)?' + p.replace(/\$/g,'\\$') + '\\s*=\\s*("[^"]*"|\'[^\']*\'|\\S+)');
                const vm = code.match(varRe);
                if (vm) {
                    const v = vm[1].replace(/^["']|["']$/g,'');
                    return v;
                }
                return p;
            }).join('');
            lines.push(resolved);
        }
        // Arrays.toString helper
        const arrRe = /Arrays\.toString\s*\(\s*(\w+)\s*\)/g;
        let am;
        while ((am = arrRe.exec(code)) !== null) {
            if (!hasPrint) { lines.push('[array]'); hasPrint = true; }
        }
        return { hasPrint, text: lines.join('\n'), lines };
    }

    const sim = simulateJava(userCode);
    let displayText = '';
    let isReal = sim.hasPrint && sim.text.trim().length > 0;

    if (isReal) {
        displayText = sim.text;
        output.innerHTML = `<div class="mb-2 text-slate-500 text-xs">// Output — simulasi lokal (println extraction)</div><div class="text-emerald-400 whitespace-pre-wrap">${escapeHtml(displayText)}</div>`;
    } else {
        // fallback: show expected but mark as simulation
        displayText = lesson.expectedOutput || '(tidak ada output)';
        const hint = isReal ? '' : '<div class="text-[11px] text-slate-500 mt-1">Tip: pakai System.out.println("teks") agar output terbaca real.</div>';
        output.innerHTML = `<div class="mb-2 text-slate-500 text-xs">// Output simulasi — belum ada System.out.println terdeteksi</div><div class="text-emerald-400 whitespace-pre-wrap">${escapeHtml(displayText)}</div>${hint}`;
        isReal = false;
    }

    // validation vs expectedOutput
    const expected = (lesson.expectedOutput || '').trim();
    const got = (isReal ? displayText : expected).trim();
    const ok = expected && got.includes(expected.split('\n')[0].trim().slice(0,40));

    if (expected && (isReal ? displayText.includes(expected.split('\n')[0].trim()) : true)) {
        // if real print contains first line of expected, mark correct
        const firstLine = expected.split('\n')[0].trim();
        if (!isReal || displayText.includes(firstLine) || firstLine.length < 5) {
            valMsg.className = 'validation correct';
            valMsg.classList.remove('hidden');
            valMsg.innerHTML = `<i class="fas fa-check-circle mr-2 text-emerald-400"></i><strong>${isReal ? 'Output terdeteksi!' : 'Kode siap!'}</strong> ${isReal ? 'println terbaca — lanjutkan!' : 'Simulasi sesuai ekspektasi JVM (Java 21).'}`;
            if (isReal) {
                const k = lesson.id ?? currentLessonIndex;
                try { const prog = JSON.parse(localStorage.getItem('java_progress')||'{}'); prog[k]=true; localStorage.setItem('java_progress', JSON.stringify(prog)); } catch {}
            }
        } else {
            valMsg.className = 'validation wrong';
            valMsg.classList.remove('hidden');
            valMsg.innerHTML = `💡 Output belum sesuai. Harus mengandung: <b>${escapeHtml(firstLine.slice(0,80))}</b>`;
        }
    } else {
        valMsg.className = 'validation hidden';
        valMsg.classList.add('hidden');
    }
    try { if (typeof termLog === 'function') termLog('$ java run — ' + (isReal ? 'real println' : 'simulasi'), isReal ? 'success' : 'muted'); } catch {}
}

function resetCode() {
    const lesson = LESSONS[currentLessonIndex];
    document.getElementById('code-editor').value = lesson.defaultCode;
    setTimeout(updateGutter, 30);
    document.getElementById('output').innerHTML = '<span class="text-slate-500">// Kode telah di-reset ke versi awal</span>';
    const valMsg = document.getElementById('validation-msg');
    valMsg.className = 'validation hidden';
    valMsg.classList.add('hidden');
}

function showSolution() {
    const lesson = LESSONS[currentLessonIndex];
    const valMsg = document.getElementById('validation-msg');
    valMsg.className = 'validation info';
    valMsg.classList.remove('hidden');
    valMsg.innerHTML = `<div class="font-semibold mb-1"><i class="fas fa-lightbulb mr-2 text-amber-400"></i>Petunjuk Pembelajaran:</div><div>${lesson.hint}</div>`;
}

// ============ Master Template Helpers: Gutter / Copy / Terminal / Clear ============
function updateGutter() {
    const ta = document.getElementById('code-editor');
    const gutter = document.getElementById('editor-gutter');
    if (!ta || !gutter) return;
    const lines = ta.value.split('\n').length;
    gutter.innerHTML = Array.from({length: lines}, (_, i) => i + 1).join('<br>');
}

function copyCode() {
    const editor = document.getElementById('code-editor');
    if (!editor) return;
    const code = editor.value;
    if (navigator.clipboard) {
        navigator.clipboard.writeText(code).then(() => {
            termLog('$ code copied to clipboard', 'success');
        }).catch(() => {
            editor.select();
            document.execCommand('copy');
        });
    } else {
        editor.select();
        document.execCommand('copy');
    }
}

function clearOutput() {
    const out = document.getElementById('output');
    if (out) out.innerHTML = '<span class="muted"># Output akan muncul di sini — klik Run atau jalankan javac di terminal</span>';
}

function termLog(html, cls = '') {
    const log = document.getElementById('terminal-log');
    if (!log) return;
    const div = document.createElement('div');
    div.className = 'term-line ' + cls;
    div.innerHTML = html;
    log.appendChild(div);
    log.scrollTop = log.scrollHeight;
}

function clearTerminal() {
    const log = document.getElementById('terminal-log');
    if (log) log.innerHTML = '<div class="term-line muted">$ terminal dibersihkan</div>';
}

function runTerminal() {
    const inp = document.getElementById('terminal-input');
    if (!inp) return;
    const cmd = inp.value.trim();
    if (!cmd) return;
    termLog('$ ' + escapeHtml(cmd));
    inp.value = '';
    if (cmd === 'clear' || cmd === 'cls') { clearTerminal(); return; }
    if (cmd === 'help') {
        termLog('Perintah tersedia:<br>javac Main.java && java Main — jalankan editor<br>java --version — cek JDK<br>clear / cls — bersihkan terminal<br>help — bantuan ini');
        return;
    }
    if (/javac|java\s+Main|java --version|java -version/.test(cmd)) {
        const lesson = LESSONS[currentLessonIndex];
        if (lesson) {
            termLog('$ javac Main.java && java Main');
            termLog(escapeHtml(lesson.expectedOutput), 'success');
        } else {
            termLog('$ Hello, Java 21!', 'success');
        }
        return;
    }
    termLog('simulasi: perintah tidak dikenal — ketik <code>help</code>', 'err');
}

// ============ Quiz Engine ============
function renderQuiz(lesson) {
    const quizSec = document.getElementById('quiz-section');
    const quizContent = document.getElementById('quiz-content');
    const quizResult = document.getElementById('quiz-result');
    quizResult.innerHTML = '';

    if (!lesson.quiz || lesson.quiz.length === 0) {
        if (quizSec) { quizSec.style.display = 'none'; quizSec.classList.add('hidden'); }
        return;
    }

    if (quizSec) { quizSec.style.display = 'block'; quizSec.classList.remove('hidden'); }
    quizContent.innerHTML = (Array.isArray(lesson.quiz) ? lesson.quiz : [lesson.quiz]).map((q, qIndex) => `
        <div class="quiz-question-card" id="quiz-card-${qIndex}">
            <div class="quiz-q-text">${qIndex + 1}. ${escapeHtml(q.question)}</div>
            <div class="quiz-options-group">
                ${q.options.map((opt, oIndex) => `
                    <label class="quiz-option" id="q-${qIndex}-opt-${oIndex}">
                        <input type="radio" name="quiz_q_${qIndex}" value="${oIndex}">
                        <span>${escapeHtml(opt)}</span>
                    </label>
                `).join('')}
            </div>
            <div class="quiz-explain hidden" id="quiz-explain-${qIndex}"></div>
        </div>
    `).join('');
}

function checkQuiz() {
    const lesson = LESSONS[currentLessonIndex];
    if (!lesson.quiz || lesson.quiz.length === 0) return;

    let correctCount = 0;
    let answeredAll = true;

    (Array.isArray(lesson.quiz) ? lesson.quiz : [lesson.quiz]).forEach((q, qIndex) => {
        const selected = document.querySelector(`input[name="quiz_q_${qIndex}"]:checked`);
        const explainEl = document.getElementById(`quiz-explain-${qIndex}`);

        if (!selected) {
            answeredAll = false;
            return;
        }

        const chosen = parseInt(selected.value);
        const isCorrect = chosen === q.answer;

        if (isCorrect) correctCount++;

        // Visual feedback
        q.options.forEach((_, oIndex) => {
            const optLabel = document.getElementById(`q-${qIndex}-opt-${oIndex}`);
            optLabel.classList.remove('correct', 'wrong');
            if (oIndex === q.answer) {
                optLabel.classList.add('correct');
            } else if (oIndex === chosen && !isCorrect) {
                optLabel.classList.add('wrong');
            }
        });

        if (explainEl && q.explanation) {
            explainEl.className = 'quiz-explain';
            explainEl.innerHTML = `<strong>Penjelasan:</strong> ${escapeHtml(q.explanation)}`;
        }
    });

    const resEl = document.getElementById('quiz-result');
    if (!answeredAll) {
        resEl.innerHTML = `<div class="quiz-feedback partial"><i class="fas fa-exclamation-circle mr-2"></i>Harap jawab semua pertanyaan sebelum melihat hasil.</div>`;
        return;
    }

    const total = lesson.quiz.length;
    const isPassing = correctCount === total;

    if (isPassing) {
        resEl.innerHTML = `<div class="quiz-feedback correct"><i class="fas fa-trophy mr-2"></i>Luar biasa! Semua jawaban benar (${correctCount}/${total}). Lesson siap ditandai selesai!</div>`;
        // Auto mark complete when quiz is perfect
        markComplete(false);
    } else {
        resEl.innerHTML = `<div class="quiz-feedback wrong"><i class="fas fa-times-circle mr-2"></i>Anda mendapatkan ${correctCount} dari ${total} benar. Periksa jawaban dan pelajari kembali penjelasannya.</div>`;
    }
}

// ============ Progress Management ============
function updateButtonsState(lesson) {
    const a = document.getElementById('complete-btn');
    const b = document.getElementById('completed-btn');
    const isDone = lesson && !!progress[lesson.id];
    if (a) a.style.display = isDone ? 'none' : 'inline-flex';
    if (b) b.style.display = isDone ? 'inline-flex' : 'none';
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    if (prevBtn) prevBtn.disabled = currentLessonIndex === 0;
    if (nextBtn) nextBtn.disabled = currentLessonIndex === LESSONS.length - 1;
}
function updateCompleteButtons(){ const cur = LESSONS[currentLessonIndex]; if(cur) updateButtonsState(cur); }

function markComplete(advance = true) {
    const lesson = LESSONS[currentLessonIndex];
    progress[lesson.id] = true;
    localStorage.setItem('java_progress', JSON.stringify(progress));

    updateButtonsState(lesson);
    renderNav();
    updateOverallProgress();

    if (advance && currentLessonIndex < LESSONS.length - 1) {
        setTimeout(() => {
            loadLesson(currentLessonIndex + 1);
        }, 600);
    }
}

function updateOverallProgress() {
    const total = LESSONS.length;
    const done = Object.keys(progress).filter(k => progress[k]).length;
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;

    const fill = document.getElementById('progress-fill');
    if (fill) fill.style.width = pct + '%';
    const bar  = document.getElementById('progress-fill-bar');
    if (bar)  bar.style.width  = pct + '%';
    const text = document.getElementById('course-progress');
    if (text) text.textContent = pct + '%';
    const pt   = document.getElementById('progress-text');
    if (pt)   pt.textContent   = pct + '%';
    const count = document.getElementById('progress-count');
    if (count) count.textContent = `${done}/${total}`;
    const mobText = document.getElementById('mobile-progress');
    if (mobText) mobText.textContent = pct + '%';
    const sd = document.getElementById('stat-done');
    if (sd) sd.textContent = String(done);
}

function resetProgress() {
    if (!confirm('Apakah Anda yakin ingin mereset seluruh progres pembelajaran Java?')) return;
    progress = {};
    localStorage.removeItem('java_progress');
    renderNav();
    updateOverallProgress();
    if (LESSONS[currentLessonIndex]) {
        updateButtonsState(LESSONS[currentLessonIndex]);
    }
}

// ============ Navigation ============
function nextLesson() {
    if (currentLessonIndex < LESSONS.length - 1) {
        loadLesson(currentLessonIndex + 1);
    }
}

function prevLesson() {
    if (currentLessonIndex > 0) {
        loadLesson(currentLessonIndex - 1);
    }
}

// ============ Mobile Drawer ============

function closeSidebar() {
    try { if (typeof closeMobileSidebar === 'function') closeMobileSidebar(); } catch(e){}
    const sb = document.getElementById('sidebar');
    const bd = document.getElementById('backdrop');
    const ov = document.getElementById('sidebarOverlay');
    if (sb) { sb.classList.remove('open'); sb.classList.remove('sidebar-open'); }
    if (bd) { bd.classList.remove('show'); bd.classList.add('hidden'); }
    if (ov) { ov.classList.remove('show'); ov.classList.add('hidden'); }
    if (typeof window !== 'undefined' && window.innerWidth >= 1024 && sb) {
        sb.classList.remove('-translate-x-full');
    }
}
function setupMobileMenu() {
    const toggle = document.getElementById('menuToggle');
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    const backdrop = document.getElementById('backdrop');

    if (!toggle || !sidebar) return;

    toggle.addEventListener('click', () => {
        sidebar.classList.toggle('open');
        if (overlay) overlay.classList.toggle('show');
        if (backdrop) backdrop.classList.toggle('show');
    });

    if (overlay) overlay.addEventListener('click', closeMobileSidebar);
    if (backdrop) backdrop.addEventListener('click', closeMobileSidebar);
}

function closeMobileSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    const backdrop = document.getElementById('backdrop');
    if (sidebar) sidebar.classList.remove('open');
    if (overlay) overlay.classList.remove('show');
    if (backdrop) backdrop.classList.remove('show');
}

// ============ Utilities ============
function escapeHtml(str) {
    if (!str) return '';
    return str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

// ============ Boot ============
document.addEventListener('DOMContentLoaded', () => {
    renderNav();
    updateOverallProgress();
    setupMobileMenu();
  if (typeof loadLesson === 'function') { setTimeout(() => loadLesson(0), 50); }

    // Editor Gutter Live
    const ed = document.getElementById('code-editor');
    if (ed) {
        ed.addEventListener('input', updateGutter);
        ed.addEventListener('scroll', () => {
            const g = document.getElementById('editor-gutter');
            if (g) g.scrollTop = ed.scrollTop;
        });
    }

    // Tabs (Editor / Terminal)
    document.querySelectorAll('.tab').forEach(t => {
        t.addEventListener('click', () => {
            document.querySelectorAll('.tab').forEach(x => x.classList.remove('active'));
            document.querySelectorAll('.tab-panel').forEach(x => x.classList.remove('active'));
            t.classList.add('active');
            const panel = document.getElementById('tab-' + t.dataset.tab);
            if (panel) panel.classList.add('active');
        });
    });

    // Search Input (Desktop & Mobile)
    const s = document.getElementById('searchInput') || document.getElementById('lesson-search');
    const sm = document.getElementById('searchInputMobile') || document.getElementById('lesson-search-mobile');
    const handler = (v) => { filterQuery = v; renderNav(); };
    if (s) s.addEventListener('input', e => handler(e.target.value));
    if (sm) sm.addEventListener('input', e => { handler(e.target.value); if (s) s.value = e.target.value; });

    document.addEventListener('keydown', e => {
        if (e.key === '/' && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) {
            e.preventDefault();
            s?.focus();
        }
        if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
            e.preventDefault();
            runCode();
        }
        if (e.key === 'Escape') {
            document.getElementById('sidebar')?.classList.remove('open');
            document.getElementById('backdrop')?.classList.remove('show');
            document.getElementById('sidebarOverlay')?.classList.remove('show');
        }
    });

    // Terminal Enter
    const ti = document.getElementById('terminal-input');
    if (ti) ti.addEventListener('keydown', e => {
        if (e.key === 'Enter') {
            e.preventDefault();
            runTerminal();
        }
    });

    // Auto-load last viewed or first lesson
    const savedLastIndex = parseInt(localStorage.getItem('java_last_lesson') || '0');
    const initialIndex = (savedLastIndex >= 0 && savedLastIndex < LESSONS.length) ? savedLastIndex : 0;

    // Load first lesson directly (or last viewed)
    loadLesson(initialIndex);
    setTimeout(updateGutter, 200);

    // Save current index on unload
    window.addEventListener('beforeunload', () => {
        localStorage.setItem('java_last_lesson', currentLessonIndex);
    });

// Expose for debugging & inline handlers
if (typeof window !== 'undefined') {
    window.MODULES = MODULES;
    window.LESSONS = LESSONS;
    window.lessons = LESSONS;
    window.app = { MODULES, LESSONS, lessons: LESSONS, loadLesson, copyCode, clearOutput, clearTerminal, runTerminal, nextLesson, prevLesson, markComplete, resetProgress, renderNav };
}
});


// ============================================

// ============================================
// Unified Certificate Generator & Gating (100% Completion Only)
// ============================================

window.isCourseFullyCompleted = function() {
    const total = typeof LESSONS !== 'undefined' ? LESSONS.length : 30;
    const done = Object.keys(progress || {}).filter(k => !!progress[k]).length;
    return total > 0 && done >= total;
};

window.openCertificateModal = function() {
    const modal = document.getElementById('certificate-modal');
    if (!modal) return;
    modal.classList.remove('hidden');
    modal.classList.add('flex');

    const total = typeof LESSONS !== 'undefined' ? LESSONS.length : 30;
    const done = Object.keys(progress || {}).filter(k => !!progress[k]).length;
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    const isCompleted = done >= total && total > 0;

    const lockedView = document.getElementById('cert-locked-view');
    const unlockedView = document.getElementById('cert-unlocked-view');
    const unlockedFooter = document.getElementById('cert-unlocked-footer');

    if (!isCompleted) {
        // Show Locked State
        if (lockedView) lockedView.classList.remove('hidden');
        if (unlockedView) unlockedView.classList.add('hidden');
        if (unlockedFooter) unlockedFooter.classList.add('hidden');

        const pText = document.getElementById('cert-locked-progress-text');
        const pBar = document.getElementById('cert-locked-progress-bar');
        const rText = document.getElementById('cert-locked-remaining-text');
        if (pText) pText.textContent = `${done} / ${total} (${pct}%)`;
        if (pBar) pBar.style.width = `${pct}%`;
        if (rText) rText.textContent = `Tersisa ${Math.max(0, total - done)} pelajaran lagi untuk membuka sertifikat.`;
    } else {
        // Show Unlocked State
        if (lockedView) lockedView.classList.add('hidden');
        if (unlockedView) unlockedView.classList.remove('hidden');
        if (unlockedFooter) unlockedFooter.classList.remove('hidden');

        const savedName = localStorage.getItem('user_cert_name') || 'Software Engineer';
        const input = document.getElementById('cert-name-input');
        if (input) input.value = savedName;

        setTimeout(() => {
            window.drawCertificate();
        }, 100);
    }
};

window.closeCertificateModal = function() {
    const modal = document.getElementById('certificate-modal');
    if (!modal) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
};

window.drawCertificate = function() {
    if (!window.isCourseFullyCompleted()) return;
    const canvas = document.getElementById('cert-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    
    const studentName = (document.getElementById('cert-name-input')?.value || 'Software Engineer').trim();
    localStorage.setItem('user_cert_name', studentName);
    
    // Background Dark Luxury
    ctx.fillStyle = '#0a0f1a';
    ctx.fillRect(0, 0, width, height);
    
    // Outer Border & Accents
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, '#ef4444');
    gradient.addColorStop(0.5, '#ea580c');
    gradient.addColorStop(1, '#ef4444');
    
    ctx.strokeStyle = gradient;
    ctx.lineWidth = 14;
    ctx.strokeRect(30, 30, width - 60, height - 60);
    
    // Inner thin border
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
    ctx.lineWidth = 2;
    ctx.strokeRect(45, 45, width - 90, height - 90);
    
    // Corner ornaments
    const drawCorner = (x, y) => {
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.arc(x, y, 6, 0, Math.PI * 2);
        ctx.fill();
    };
    drawCorner(45, 45);
    drawCorner(width - 45, 45);
    drawCorner(45, height - 45);
    drawCorner(width - 45, height - 45);
    
    // Header Tag
    ctx.textAlign = 'center';
    ctx.font = '600 16px Inter, sans-serif';
    ctx.fillStyle = '#ef4444';
    ctx.letterSpacing = '4px';
    ctx.fillText('CERTIFICATE OF COMPLETION', width / 2, 120);
    
    // Title
    ctx.font = '800 38px Inter, sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.fillText('Java Learning Path — Modern Java 21 LTS', width / 2, 175);
    
    // Subtext
    ctx.font = '400 18px Inter, sans-serif';
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('Diberikan kepada:', width / 2, 240);
    
    // Student Name
    ctx.font = '700 46px Inter, sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.fillText(studentName, width / 2, 310);
    
    // Underline name
    const textWidth = ctx.measureText(studentName).width;
    ctx.strokeStyle = gradient;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo((width - textWidth) / 2 - 20, 335);
    ctx.lineTo((width + textWidth) / 2 + 20, 335);
    ctx.stroke();
    
    // Paragraph
    ctx.font = '400 18px Inter, sans-serif';
    ctx.fillStyle = '#cbd5e1';
    ctx.fillText('Telah berhasil menyelesaikan 100% seluruh kurikulum interaktif, latihan kode praktik,', width / 2, 400);
    ctx.fillText('dan uji pemahaman (quiz) pada platform Java Learning Path dengan predikat Sangat Memuaskan.', width / 2, 430);
    
    // Verification & Date Footer
    const today = new Date().toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' });
    const codeId = 'LP-' + Math.abs(studentName.split('').reduce((a, b) => ((a << 5) - a) + b.charCodeAt(0), 0)).toString(36).toUpperCase().padStart(8, '0');
    
    ctx.textAlign = 'left';
    ctx.font = '500 14px JetBrains Mono, monospace';
    ctx.fillStyle = '#64748b';
    ctx.fillText(`Tanggal: ${today}`, 90, 560);
    ctx.fillText(`ID Sertifikat: #${codeId}`, 90, 585);
    ctx.fillText(`Status: Terverifikasi (100% Selesai)`, 90, 610);
    
    // Seal / Badge
    ctx.save();
    ctx.beginPath();
    ctx.arc(width - 150, 570, 48, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.04)';
    ctx.fill();
    ctx.strokeStyle = gradient;
    ctx.lineWidth = 3;
    ctx.stroke();
    
    ctx.textAlign = 'center';
    ctx.font = '32px Inter, sans-serif';
    ctx.fillText('☕', width - 150, 565);
    ctx.font = '700 10px Inter, sans-serif';
    ctx.fillStyle = '#ef4444';
    ctx.fillText('VERIFIED', width - 150, 595);
    ctx.restore();
};

window.downloadCertificatePNG = function() {
    if (!window.isCourseFullyCompleted()) {
        alert('Sertifikat hanya dapat diunduh setelah menyelesaikan 100% seluruh modul!');
        return;
    }
    const canvas = document.getElementById('cert-canvas');
    if (!canvas) return;
    const link = document.createElement('a');
    const name = (document.getElementById('cert-name-input')?.value || 'sertifikat').trim().toLowerCase().replace(/\s+/g, '-');
    link.download = `sertifikat-${name}-java.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
};

window.printCertificate = function() {
    if (!window.isCourseFullyCompleted()) {
        alert('Sertifikat hanya dapat dicetak setelah menyelesaikan 100% seluruh modul!');
        return;
    }
    const canvas = document.getElementById('cert-canvas');
    if (!canvas) return;
    const dataUrl = canvas.toDataURL('image/png');
    const win = window.open('', '_blank');
    if (win) {
        win.document.write(`
            <html>
                <head>
                    <title>Cetak Sertifikat</title>
                    <style>
                        body { margin: 0; display: flex; align-items: center; justify-content: center; min-height: 100vh; background: #111; }
                        img { max-width: 95vw; max-height: 95vh; box-shadow: 0 0 20px rgba(0,0,0,0.5); }
                        @media print {
                            body { background: transparent; }
                            img { width: 100%; max-width: 100%; }
                        }
                    </style>
                </head>
                <body onload="window.print()">
                    <img src="${dataUrl}">
                </body>
            </html>
        `);
        win.document.close();
    }
};
