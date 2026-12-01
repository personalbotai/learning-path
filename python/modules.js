const MODULES = [
  {
    "id": 1,
    "module": 1,
    "title": "Python Fundamentals & Environment Setup",
    "description": "Kurikulum mendalam Python Fundamentals & Environment Setup pada modern Python 3.12+.",
    "icon": "fa-brands fa-python",
    "quiz": {
      "questionCount": 5,
      "passingScore": 70
    },
    "lessons": [
      {
        "id": 1,
        "lesson": 1,
        "title": "Installing Python and Setting Up Development Environment",
        "slug": "M01-L01",
        "duration": "15 min",
        "color": "amber",
        "quiz": {
          "question": "Perintah mana yang digunakan untuk membuat virtual environment baru bernama `myenv` menggunakan modul bawaan Python?",
          "options": [
            "pip install myenv",
            "python -m venv myenv",
            "python create myenv",
            "virtualenv --new myenv"
          ],
          "correct_answer": 1,
          "explanation": "Modul bawaan `venv` dijalankan sebagai modul: `python -m venv myenv` membuat environment terisolasi lengkap dengan file `pyvenv.cfg` dan folder `site-packages` sendiri, sehingga dependensi proyek tidak bercampur dengan instalasi global. Setelah itu environment diaktifkan sebelum menginstal paket dengan pip."
        },
        "code": "# Template kode - ini hanya untuk menginstal package, bukan kode Python\n# Di terminal, jalankan:\n# python -m venv myenv\n# source myenv/bin/activate  (Linux/Mac) atau myenv\\Scripts\\activate (Windows)\n# pip install requests\n# pip freeze > requirements.txt\n"
      },
      {
        "id": 2,
        "lesson": 2,
        "title": "First Steps: Hello World and Basic Syntax",
        "slug": "M01-L02",
        "duration": "15 min",
        "color": "amber",
        "quiz": {
          "question": "Apa output dari kode berikut?\n\nprint('Hello' + 'World')",
          "options": [
            "Hello World",
            "Hello+World",
            "HelloWorld",
            "TypeError"
          ],
          "correct_answer": 2,
          "explanation": "Operator `+` pada string adalah konkatenasi: kedua string digabungkan persis seperti adanya, tanpa spasi tambahan, sehingga hasilnya `HelloWorld`. Spasi hanya muncul bila memang ada di dalam string atau diberikan lewat argumen terpisah pada `print()`."
        },
        "code": "Source Code (.py) ──► Tokenizer ──► AST ──► Bytecode (.pyc) ──► CPython VM (PVM)\n"
      },
      {
        "id": 3,
        "lesson": 3,
        "title": "Variables, Data Types, and Type System",
        "slug": "M01-L03",
        "duration": "15 min",
        "color": "amber",
        "quiz": {
          "question": "Apa yang dilakukan fungsi `type()` di Python?",
          "options": [
            "Mengembalikan tipe data dari sebuah objek",
            "Mengonversi nilai ke tipe data lain",
            "Mendeklarasikan tipe sebuah variabel",
            "Memeriksa apakah sintaks kode valid"
          ],
          "correct_answer": 0,
          "explanation": "`type()` mengembalikan tipe (class) dari objek yang diberikan, misalnya `type(42)` menghasilkan `<class 'int'>`. Konversi tipe dilakukan fungsi seperti `int()` atau `str()`, dan Python tidak memerlukan deklarasi tipe karena menganut dynamic typing."
        },
        "code": "   def cari_user(user_id: int | str) -> dict[str, str] | None:\n       pass\n"
      },
      {
        "id": 4,
        "lesson": 4,
        "title": "Basic Input/Output and String Formatting",
        "slug": "M01-L04",
        "duration": "15 min",
        "color": "amber",
        "quiz": {
          "question": "Pengguna mengetik 25 saat program menjalankan `umur = input('Umur: ')`. Apa isi variabel `umur` dan apa yang terjadi bila program kemudian menghitung `umur + 5`?",
          "options": [
            "int dengan nilai 25, dan `umur + 5` menghasilkan 30",
            "str '25', dan `umur + 5` menghasilkan '255'",
            "str '25', dan `umur + 5` menghasilkan 30",
            "str '25', dan `umur + 5` memunculkan TypeError"
          ],
          "correct_answer": 3,
          "explanation": "`input()` selalu mengembalikan string, apa pun yang diketik pengguna, jadi `umur` berisi teks '25'. String tidak dapat dijumlahkan dengan int sehingga muncul TypeError. Bila membutuhkan angka, konversikan dulu, misalnya `umur = int(input('Umur: '))`. Untuk menampilkan nilai ke dalam teks, f-string seperti `f\"Umur: {umur}\"` adalah cara yang dianjurkan."
        },
        "code": "  x = 10; y = 25\n  print(f\"{x=}, {y=}, {x*y=}\")  # Output: x=10, y=25, x*y=250\n"
      }
    ]
  },
  {
    "id": 2,
    "module": 2,
    "title": "Control Flow and Logic",
    "description": "Kurikulum mendalam Control Flow and Logic pada modern Python 3.12+.",
    "icon": "fa-solid fa-code-branch",
    "quiz": {
      "questionCount": 5,
      "passingScore": 70
    },
    "lessons": [
      {
        "id": 1,
        "lesson": 1,
        "title": "Conditional Statements: if, elif, else",
        "slug": "M02-L01",
        "duration": "15 min",
        "color": "emerald",
        "quiz": {
          "question": "Dalam rangkaian `if ... elif ... else`, `elif` adalah singkatan dari...",
          "options": [
            "else in",
            "elastic if",
            "else if",
            "bukan singkatan; `elif` adalah keyword yang berdiri sendiri tanpa kepanjangan"
          ],
          "correct_answer": 2,
          "explanation": "`elif` adalah singkatan dari 'else if'. Blok `elif` hanya dievaluasi bila kondisi `if` dan `elif` sebelumnya bernilai False, dan blok pertama yang kondisinya True-lah yang dijalankan; blok setelahnya dilewati."
        },
        "code": "if kondisi:\n    # kode jika True\nelif kondisi_lain:\n    # kode jika True\nelse:\n    # kode jika semua False\n"
      },
      {
        "id": 2,
        "lesson": 2,
        "title": "Loops: while and for",
        "slug": "M02-L02",
        "duration": "15 min",
        "color": "emerald",
        "quiz": {
          "question": "Apa yang dilakukan pernyataan `break` di dalam sebuah loop?",
          "options": [
            "Melewati sisa iterasi saat ini lalu lanjut ke iterasi berikutnya",
            "Menghentikan loop sepenuhnya dan melanjutkan eksekusi setelah loop",
            "Menjeda loop sementara sampai kondisi berubah",
            "Mengulang loop dari iterasi pertama"
          ],
          "correct_answer": 1,
          "explanation": "`break` segera menghentikan loop terdekat yang melingkupinya. Yang melewati sisa iterasi saat ini adalah `continue`. Karena loop berakhir lewat `break`, blok `else` pada loop (yang hanya berjalan bila loop selesai normal) juga tidak dijalankan."
        },
        "code": "while kondisi:\n    # kode di sini diulang\n"
      },
      {
        "id": 3,
        "lesson": 3,
        "title": "Logical Operators and Boolean Expressions",
        "slug": "M02-L03",
        "duration": "15 min",
        "color": "emerald",
        "quiz": {
          "question": "Apa hasil evaluasi ekspresi `True and False`?",
          "options": [
            "True",
            "None",
            "TypeError",
            "False"
          ],
          "correct_answer": 3,
          "explanation": "Operator `and` hanya menghasilkan True bila kedua operand bernilai True; karena operand kedua False, hasilnya False. Python mengevaluasinya dengan short-circuit: pada `A and B`, bila A falsy maka B tidak dievaluasi sama sekali. Urutan precedence operator logika adalah `not`, lalu `and`, lalu `or`."
        },
        "code": "# Tanpa Walrus\ndata = input_stream.read(1024)\nwhile data:\n    process(data)\n    data = input_stream.read(1024)\n\n# Dengan Walrus Operator\nwhile (data := input_stream.read(1024)):\n    process(data)\n"
      },
      {
        "id": 4,
        "lesson": 4,
        "title": "Match-Case Statements (Python 3.10+)",
        "slug": "M02-L04",
        "duration": "15 min",
        "color": "emerald",
        "quiz": {
          "question": "Perhatikan kode berikut:\n\n```python\ndef respon(status):\n    match status:\n        case 200:\n            return \"OK\"\n        case 404:\n            return \"Tidak ditemukan\"\n        case _:\n            return \"Status lain\"\n\nprint(respon(404))\n```\n\nApa output program tersebut?",
          "options": [
            "OK",
            "Status lain",
            "Tidak ada output, karena pola literal angka tidak dikenal oleh match-case",
            "Tidak ditemukan"
          ],
          "correct_answer": 3,
          "explanation": "Subject 404 cocok dengan pola literal pada `case 404:`, sehingga fungsi mengembalikan 'Tidak ditemukan'. Pola dievaluasi berurutan dari atas; `case _:` adalah wildcard (catch-all) yang hanya terpakai bila tidak ada pola sebelumnya yang cocok."
        },
        "code": "match subject:\n    case pattern1:\n        # kode\n    case pattern2 if guard:\n        # kode dengan kondisi (guard)\n    case _:\n        # default (catch-all)\n"
      }
    ]
  },
  {
    "id": 3,
    "module": 3,
    "title": "Data Structures: Lists, Tuples, Dictionaries, Sets",
    "description": "Kurikulum mendalam Data Structures: Lists, Tuples, Dictionaries, Sets pada modern Python 3.12+.",
    "icon": "fa-solid fa-cubes",
    "quiz": {
      "questionCount": 5,
      "passingScore": 70
    },
    "lessons": [
      {
        "id": 1,
        "lesson": 1,
        "title": "Lists: Creation, Indexing, and Basic Operations",
        "slug": "M03-L01",
        "duration": "15 min",
        "color": "sky",
        "quiz": {
          "question": "Diberikan `arr = [10, 20, 30, 40]`. Bagaimana cara mengakses elemen terakhir, yaitu 40?",
          "options": [
            "arr.last()",
            "arr[0]",
            "arr[end]",
            "arr[-1]"
          ],
          "correct_answer": 3,
          "explanation": "Python mendukung indeks negatif: -1 menunjuk elemen terakhir, -2 elemen kedua dari akhir, dan seterusnya. Jadi `arr[-1]` menghasilkan 40 tanpa perlu mengetahui panjang list terlebih dahulu."
        },
        "code": "def latihan_1(angka):\n    # Tulis kode kamu di sini\n    pass\n\nif __name__ == \"__main__\":\n    data = [1, 2, 3, 4]\n    hasil = latihan_1(data)\n    print(hasil)\n"
      },
      {
        "id": 2,
        "lesson": 2,
        "title": "List Comprehensions and Advanced Manipulation",
        "slug": "M03-L02",
        "duration": "15 min",
        "color": "sky",
        "quiz": {
          "question": "Apa hasil dari ekspresi berikut?\n\n```python\n[x * 2 for x in range(5) if x % 2 == 0]\n```",
          "options": [
            "[0, 4, 8]",
            "[2, 6]",
            "[0, 2, 4]",
            "[0, 4, 8, 12]"
          ],
          "correct_answer": 0,
          "explanation": "Klausa `if x % 2 == 0` menyaring hanya bilangan genap dari `range(5)`, yaitu 0, 2, dan 4. Ekspresi `x * 2` kemudian memetakannya menjadi [0, 4, 8]. Tanpa klausa `if`, hasilnya akan berisi kelima elemen."
        },
        "code": "[expression for item in iterable]\n[expression for item in iterable if condition]\n[expression for item1 in iterable1 for item2 in iterable2]  # nested loops\n"
      },
      {
        "id": 3,
        "lesson": 3,
        "title": "Tuples: Immutable Sequences",
        "slug": "M03-L03",
        "duration": "15 min",
        "color": "sky",
        "quiz": {
          "question": "Struktur data mana yang bersifat mutable, yaitu elemennya dapat diubah setelah dibuat?",
          "options": [
            "tuple",
            "str",
            "list",
            "frozenset"
          ],
          "correct_answer": 2,
          "explanation": "List bersifat mutable: elemennya bisa diubah, ditambah, dan dihapus di tempat. Tuple, string, dan frozenset bersifat immutable — karena tidak dapat diubah, tuple aman dipakai sebagai key dictionary dan untuk data yang memang tidak boleh berubah."
        },
        "code": "def latihan_1(a, b):\n    # Tulis kode kamu di sini\n    pass\n\nif __name__ == \"__main__\":\n    x, y = 10, 20\n    hasil = latihan_1(x, y)\n    print(hasil)  # (20, 10)\n"
      },
      {
        "id": 4,
        "lesson": 4,
        "title": "Dictionaries: Key-Value Mappings",
        "slug": "M03-L04",
        "duration": "15 min",
        "color": "sky",
        "quiz": {
          "question": "Apa output dari kode berikut?\n\n```python\nprint(dict([('a', 1), ('b', 2)]))\n```",
          "options": [
            "[('a', 1), ('b', 2)]",
            "{'a': 1, 'b': 2}",
            "('a', 1, 'b', 2)",
            "TypeError"
          ],
          "correct_answer": 1,
          "explanation": "Konstruktor `dict()` menerima iterable berisi pasangan (key, value) dan membangun dictionary `{'a': 1, 'b': 2}`. Sejak Python 3.7, urutan key pada dictionary mengikuti urutan penyisipannya."
        },
        "code": "def latihan_1():\n    # Tulis kode kamu di sini\n    pass\n\nif __name__ == \"__main__\":\n    pb = latihan_1()\n    print(pb)\n"
      },
      {
        "id": 5,
        "lesson": 5,
        "title": "Dictionary Comprehensions and Dict Methods",
        "slug": "M03-L05",
        "duration": "15 min",
        "color": "sky",
        "quiz": {
          "question": "Apa perbedaan utama perilaku `defaultdict(list)` dari `collections` dibanding dict biasa saat mengakses key yang belum ada?",
          "options": [
            "defaultdict otomatis membuat entry baru dengan nilai default dari factory-nya (misalnya list kosong), sedangkan dict biasa memunculkan KeyError",
            "defaultdict memunculkan KeyError, sedangkan dict biasa membuat entry baru",
            "Tidak ada perbedaan; defaultdict hanyalah alias dari dict",
            "defaultdict tidak mengizinkan penambahan key baru sama sekali"
          ],
          "correct_answer": 0,
          "explanation": "Pada `defaultdict(list)`, akses `dd[key]` untuk key yang belum ada akan memanggil factory `list()` dan menyisipkan entry baru bernilai `[]`, sehingga pola grouping seperti `dd[key].append(x)` aman dilakukan. Dict biasa memunculkan KeyError saat mengakses key yang tidak ada; gunakan `get()` atau `setdefault()` untuk akses yang aman."
        },
        "code": "{key_expr: value_expr for item in iterable}\n{key_expr: value_expr for item in iterable if condition}\n"
      },
      {
        "id": 6,
        "lesson": 6,
        "title": "Sets: Unordered Unique Collections",
        "slug": "M03-L06",
        "duration": "15 min",
        "color": "sky",
        "quiz": {
          "question": "Apa karakteristik utama dari `set` di Python?",
          "options": [
            "Menyimpan elemen unik tanpa urutan tertentu",
            "Menyimpan elemen secara terurut dan dapat diakses dengan indeks",
            "Menyimpan pasangan key-value seperti dictionary",
            "Menyimpan urutan elemen yang bersifat immutable"
          ],
          "correct_answer": 0,
          "explanation": "Set adalah koleksi tidak berurutan yang berisi elemen unik — duplikat otomatis dieliminasi — dan mendukung operasi himpunan seperti union (`|`), intersection (`&`), dan difference (`-`). Elemennya harus hashable, dan uji membership `in` pada set rata-rata berbiaya O(1). Set kosong dibuat dengan `set()`, karena `{}` berarti dict kosong."
        },
        "code": "{expr for item in iterable if condition}\n"
      }
    ]
  },
  {
    "id": 4,
    "module": 4,
    "title": "Functions and Modular Programming",
    "description": "Kurikulum mendalam Functions and Modular Programming pada modern Python 3.12+.",
    "icon": "fa-solid fa-gears",
    "quiz": {
      "questionCount": 5,
      "passingScore": 70
    },
    "lessons": [
      {
        "id": 1,
        "lesson": 1,
        "title": "Defining and Calling Functions",
        "slug": "M04-L01",
        "duration": "15 min",
        "color": "indigo",
        "quiz": {
          "question": "Keyword apa yang digunakan untuk mendefinisikan sebuah fungsi di Python?",
          "options": [
            "def",
            "func",
            "function",
            "define"
          ],
          "correct_answer": 0,
          "explanation": "Fungsi didefinisikan dengan keyword `def`, diikuti nama fungsi, parameter di dalam tanda kurung, titik dua, lalu blok kode berindentasi. Bila fungsi tidak memiliki pernyataan `return`, ia mengembalikan `None` secara implisit."
        },
        "code": "def nama_fungsi(parameter1, parameter2, ...):\n    \"\"\"docstring optional\"\"\"\n    # body\n    return nilai  # optional, default None\n"
      },
      {
        "id": 2,
        "lesson": 2,
        "title": "Arguments: Positional, Keyword, Default, and *args/**kwargs",
        "slug": "M04-L02",
        "duration": "15 min",
        "color": "indigo",
        "quiz": {
          "question": "Apa fungsi `*args` pada daftar parameter sebuah fungsi?",
          "options": [
            "Menampung argumen keyword berlebih sebagai dict",
            "Menandakan bahwa semua argumen wajib diisi",
            "Mengalikan seluruh argumen yang diberikan",
            "Menampung argumen posisional berlebih sebagai tuple"
          ],
          "correct_answer": 3,
          "explanation": "`*args` mengumpulkan argumen posisional ekstra ke dalam sebuah tuple, sedangkan pasangannya, `**kwargs`, mengumpulkan argumen keyword ekstra ke dalam dict. Kombinasi keduanya memungkinkan fungsi menerima jumlah argumen yang bervariasi."
        },
        "code": "def f(a, b):\n    return a + b\nf(1, 2)  # a=1, b=2\n"
      },
      {
        "id": 3,
        "lesson": 3,
        "title": "Lambda Functions and Higher-Order Functions",
        "slug": "M04-L03",
        "duration": "15 min",
        "color": "indigo",
        "quiz": {
          "question": "Apa hasil dari kode berikut?\n\n```python\nprint(list(map(lambda x: x ** 2, [1, 2, 3])))\n```",
          "options": [
            "[1, 2, 3]",
            "[2, 4, 6]",
            "[1, 4, 9]",
            "Error, karena lambda tidak boleh dipakai di dalam map()"
          ],
          "correct_answer": 2,
          "explanation": "`map()` menerapkan fungsi lambda ke setiap elemen: 1**2 = 1, 2**2 = 4, 3**2 = 9. `map()` bersifat lazy (mengembalikan iterator), sehingga hasilnya dibungkus `list()` agar tampil sebagai list [1, 4, 9]. Lambda sendiri adalah fungsi anonim satu ekspresi, cocok untuk fungsi sederhana seperti ini."
        },
        "code": "lambda arguments: expression\n"
      },
      {
        "id": 4,
        "lesson": 4,
        "title": "Docstrings, Type Hints, and Function Annotations",
        "slug": "M04-L04",
        "duration": "15 min",
        "color": "indigo",
        "quiz": {
          "question": "Apa yang dimaksud dengan docstring di Python?",
          "options": [
            "Komentar yang diawali tanda pagar (#)",
            "String literal yang menjadi pernyataan pertama di dalam modul, class, atau fungsi",
            "Anotasi tipe pada parameter dan nilai balik fungsi",
            "File dokumentasi terpisah yang menyertai kode"
          ],
          "correct_answer": 1,
          "explanation": "Docstring adalah string literal pada pernyataan pertama sebuah modul, class, atau fungsi. Ia tersimpan dalam atribut `__doc__` dan dapat ditampilkan dengan `help()`. Berbeda dengan komentar `#` yang dibuang interpreter, docstring tersedia saat runtime. Anotasi tipe (type hints) adalah fitur terpisah dan tidak memengaruhi eksekusi."
        },
        "code": "def func(arg1, arg2):\n    \"\"\"Short description.\n\n    Longer description explaining details.\n\n    Args:\n        arg1 (int): description\n        arg2 (str): description\n\n    Returns:\n        bool: description\n    \"\"\"\n"
      },
      {
        "id": 5,
        "lesson": 5,
        "title": "Modules and Packages",
        "slug": "M04-L05",
        "duration": "15 min",
        "color": "indigo",
        "quiz": {
          "question": "Pernyataan mana yang mengimpor hanya fungsi `sqrt` dari modul `math`?",
          "options": [
            "import math",
            "include math.sqrt",
            "from math import sqrt",
            "use math.sqrt"
          ],
          "correct_answer": 2,
          "explanation": "`from math import sqrt` mengimpor nama `sqrt` langsung ke namespace saat ini sehingga dapat dipanggil sebagai `sqrt(16)`. Bentuk `import math` mengimpor seluruh modul, dan pemakaiannya harus memakai awalan nama modul: `math.sqrt(16)`."
        },
        "code": "import module_name\nimport package.module_name\nfrom module_name import name1, name2\nfrom package.module_name import something\nfrom module_name import *\nimport module_name as alias\n"
      },
      {
        "id": 6,
        "lesson": 6,
        "title": "The if __name__ == '__main__' Pattern",
        "slug": "M04-L06",
        "duration": "15 min",
        "color": "indigo",
        "quiz": {
          "question": "Apa tujuan pola `if __name__ == '__main__':` pada sebuah file Python?",
          "options": [
            "Memastikan blok kode di bawahnya hanya berjalan saat file dieksekusi langsung, bukan saat diimpor sebagai modul",
            "Mendefinisikan fungsi bernama main sebagai titik masuk program",
            "Mengimpor modul utama sebelum modul lainnya",
            "Memberi tahu interpreter agar mulai mengeksekusi program dari baris tersebut"
          ],
          "correct_answer": 0,
          "explanation": "Saat file dijalankan langsung, nilai `__name__` adalah `'__main__'`; saat file diimpor, nilainya adalah nama modul tersebut. Pola ini memisahkan definisi (fungsi dan class) dari eksekusi, sehingga modul aman diimpor oleh file lain tanpa menimbulkan efek samping."
        },
        "code": "def main():\n    # kode utama program\n    pass\n\nif __name__ == \"__main__\":\n    main()\n"
      }
    ]
  },
  {
    "id": 5,
    "module": 5,
    "title": "Object-Oriented Programming (OOP) in Python",
    "description": "Kurikulum mendalam Object-Oriented Programming (OOP) in Python pada modern Python 3.12+.",
    "icon": "fa-solid fa-sitemap",
    "quiz": {
      "questionCount": 5,
      "passingScore": 70
    },
    "lessons": [
      {
        "id": 1,
        "lesson": 1,
        "title": "Classes and Objects: Basics of OOP",
        "slug": "M05-L01",
        "duration": "15 min",
        "color": "rose",
        "quiz": {
          "question": "Parameter pertama pada method instance sebuah class — yang merujuk ke objek itu sendiri — secara konvensi bernama...",
          "options": [
            "self",
            "this",
            "obj",
            "instance"
          ],
          "correct_answer": 0,
          "explanation": "Secara konvensi parameter pertama method instance bernama `self`. Python mengisinya otomatis dengan instance yang memanggil method, sehingga `p.greet()` setara dengan `Person.greet(p)`. Nama ini murni konvensi, tetapi sangat dianjurkan demi keterbacaan; atribut instance didefinisikan lewat parameter ini, misalnya `self.name = name` di dalam `__init__`."
        },
        "code": "class Person:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age\n    \n    def greet(self):\n        return f\"Hello, I'm {self.name}\"\n"
      },
      {
        "id": 2,
        "lesson": 2,
        "title": "Instance Variables, Class Variables, and Methods",
        "slug": "M05-L02",
        "duration": "15 min",
        "color": "rose",
        "quiz": {
          "question": "Perhatikan kode berikut:\n\n```python\nclass Karyawan:\n    jumlah = 0\n\n    def __init__(self, nama):\n        self.nama = nama\n        Karyawan.jumlah += 1\n\na = Karyawan(\"Andi\")\nb = Karyawan(\"Budi\")\nprint(Karyawan.jumlah)\n```\n\nApa output program tersebut?",
          "options": [
            "0",
            "1",
            "2",
            "AttributeError, karena `jumlah` adalah atribut instance"
          ],
          "correct_answer": 2,
          "explanation": "`jumlah` adalah class variable yang dibagi oleh semua instance. Setiap pembuatan objek menjalankan `__init__` dan menambah `Karyawan.jumlah` satu kali, sehingga setelah dua objek dibuat nilainya 2. Perhatikan: penulisan `self.jumlah += 1` akan berperilaku berbeda — ia membuat atribut instance baru dan tidak mengubah class variable."
        },
        "code": "class Counter:\n    # Tulis kode kamu di sini\n    pass\n\nif __name__ == \"__main__\":\n    c1 = Counter()\n    c2 = Counter()\n    c1.increment()\n    c1.increment()\n    c2.increment()\n    print(c1.get_instance_count())  # 2\n    print(c2.get_instance_count())  # 1\n    print(Counter.get_total_class_count())  # 2\n"
      },
      {
        "id": 3,
        "lesson": 3,
        "title": "Inheritance and Method Resolution Order (MRO)",
        "slug": "M05-L03",
        "duration": "15 min",
        "color": "rose",
        "quiz": {
          "question": "Apa yang dilakukan `super()` di dalam sebuah subclass?",
          "options": [
            "Membuat objek baru dari superclass",
            "Memeriksa apakah sebuah class merupakan superclass",
            "Memberi akses untuk memanggil method dari superclass sesuai urutan MRO",
            "Memutus hubungan inheritance dengan superclass"
          ],
          "correct_answer": 2,
          "explanation": "`super()` mengembalikan objek proxy yang mendelegasikan pemanggilan method ke class berikutnya menurut Method Resolution Order (MRO), contohnya `super().__init__()` untuk menjalankan constructor induk. Cara ini lebih fleksibel daripada memanggil nama superclass secara langsung, terutama pada multiple inheritance."
        },
        "code": "class SubClass(SuperClass):\n    # override atau tambah methods\n"
      },
      {
        "id": 4,
        "lesson": 4,
        "title": "Encapsulation: Public, Private, and Protected",
        "slug": "M05-L04",
        "duration": "15 min",
        "color": "rose",
        "quiz": {
          "question": "Di dalam class `Akun`, sebuah atribut ditulis sebagai `self.__saldo`. Apa yang sebenarnya terjadi pada atribut tersebut?",
          "options": [
            "Atribut menjadi benar-benar privat dan tidak dapat diakses dari luar dengan cara apa pun",
            "Python melakukan name mangling: nama atribut diubah menjadi `_Akun__saldo`, sehingga tetap bisa diakses lewat nama hasil mangling tersebut",
            "Python memunculkan SyntaxError karena atribut instance tidak boleh diawali dua underscore",
            "Atribut hanya dapat diakses oleh method `__init__`"
          ],
          "correct_answer": 1,
          "explanation": "Awalan dua underscore memicu name mangling: `__saldo` di dalam class `Akun` disimpan sebagai `_Akun__saldo`. Tujuannya mengurangi risiko tabrakan nama pada subclass, bukan privasi mutlak. Bandingkan dengan awalan satu underscore (`_saldo`) yang murni konvensi 'pemakaian internal' tanpa perubahan nama."
        },
        "code": "class MyClass:\n    def __init__(self):\n        self.__private = 42  # becomes _MyClass__private\n"
      },
      {
        "id": 5,
        "lesson": 5,
        "title": "Properties, Getters, and Setters",
        "slug": "M05-L05",
        "duration": "15 min",
        "color": "rose",
        "quiz": {
          "question": "Apa kegunaan decorator `@property`?",
          "options": [
            "Menjadikan sebuah method sebagai static method",
            "Menyembunyikan atribut agar tidak muncul di `__dict__`",
            "Mengubah method menjadi atribut yang diakses tanpa tanda kurung, dan dapat dipasangkan dengan setter untuk validasi",
            "Mengubah atribut instance menjadi class variable"
          ],
          "correct_answer": 2,
          "explanation": "`@property` membuat method berperilaku seperti atribut: ia diakses sebagai `obj.suhu` tanpa tanda kurung `()`. Dengan menambahkan `@suhu.setter`, assignment `obj.suhu = nilai` akan menjalankan logika setter — misalnya untuk validasi atau konversi — tanpa mengubah cara pemakaian atribut dari luar class. Tanpa setter, property bersifat read-only."
        },
        "code": "class Celsius:\n    def __init__(self, temperature):\n        self._temperature = temperature\n\n    @property\n    def fahrenheit(self):\n        return (self._temperature * 9/5) + 32\n\n    @fahrenheit.setter\n    def fahrenheit(self, value):\n        self._temperature = (value - 32) * 5/9\n"
      },
      {
        "id": 6,
        "lesson": 6,
        "title": "Special (Dunder) Methods",
        "slug": "M05-L06",
        "duration": "15 min",
        "color": "rose",
        "quiz": {
          "question": "Method khusus mana yang dipanggil saat sebuah objek dikonversi menjadi string dengan `str()` atau ditampilkan oleh `print()`?",
          "options": [
            "__repr__",
            "__toString__",
            "__string__",
            "__str__"
          ],
          "correct_answer": 3,
          "explanation": "`str()` dan `print()` memanggil `__str__`, yang dimaksudkan sebagai representasi string yang ramah pengguna. Jika `__str__` tidak didefinisikan, Python memakai `__repr__` sebagai cadangan; `__repr__` sendiri ditujukan sebagai representasi yang tegas dan tidak ambigu untuk keperluan debugging."
        },
        "code": "class SimpleVector:\n    # Tulis kode kamu di sini\n    pass\n\nif __name__ == \"__main__\":\n    v = SimpleVector([1, 2, 3])\n    print(len(v))       # 3\n    print(v[0])         # 1\n    print(v[1:])        # [2, 3]\n    print(str(v))       # Vector(1, 2, 3)\n    print(repr(v))      # Vector([1, 2, 3])\n"
      },
      {
        "id": 7,
        "lesson": 7,
        "title": "Polymorphism and Duck Typing",
        "slug": "M05-L07",
        "duration": "15 min",
        "color": "rose",
        "quiz": {
          "question": "Apa yang dimaksud dengan duck typing di Python?",
          "options": [
            "Tipe objek diperiksa secara ketat pada saat kompilasi",
            "Objek dianggap cocok berdasarkan method dan atribut yang dimilikinya, bukan berdasarkan class atau inheritance-nya",
            "Semua objek yang dipakai bersama harus mewarisi satu class induk yang sama",
            "Tipe objek ditentukan oleh nama variabel yang menampungnya"
          ],
          "correct_answer": 1,
          "explanation": "Duck typing — dari ungkapan 'if it walks like a duck and quacks like a duck, it must be a duck' — berarti fungsi seperti `make_sound(animal)` cukup mensyaratkan objek memiliki method `speak()`, tanpa peduli class asalnya. Kesesuaian objek ditentukan oleh perilakunya, bukan oleh tipe formal atau hubungan inheritance."
        },
        "code": "def make_sound(animal):\n    print(animal.speak())  # asumsi animal punya method speak()\n"
      }
    ]
  },
  {
    "id": 6,
    "module": 6,
    "title": "Error Handling and Exceptions",
    "description": "Kurikulum mendalam Error Handling and Exceptions pada modern Python 3.12+.",
    "icon": "fa-solid fa-shield-halved",
    "quiz": {
      "questionCount": 5,
      "passingScore": 70
    },
    "lessons": [
      {
        "id": 1,
        "lesson": 1,
        "title": "Exceptions: try, except, else, finally",
        "slug": "M06-L01",
        "duration": "15 min",
        "color": "teal",
        "quiz": {
          "question": "Dalam blok try-except-else-finally, kapan blok else dieksekusi?",
          "options": [
            "Selalu, tepat setelah blok finally selesai",
            "Hanya jika blok try selesai tanpa menimbulkan exception",
            "Hanya jika terjadi exception yang tidak tertangkap blok except",
            "Hanya jika blok try mengandung pernyataan return"
          ],
          "correct_answer": 1,
          "explanation": "Blok else hanya berjalan bila seluruh kode di try berhasil tanpa exception. Blok finally-lah yang selalu dieksekusi (untuk cleanup), sedangkan else memang dirancang untuk memisahkan kode sukses dari kode berisiko di try."
        },
        "code": "try:\n    # kode yang mungkin raise exception\n    result = 10 / 0\nexcept ZeroDivisionError:\n    # handle exception tertentu\n    print(\"Cannot divide by zero\")\nexcept (TypeError, ValueError) as e:\n    # handle multiple exceptions\n    print(f\"Error: {e}\")\nexcept Exception as e:\n    # catch所有 exceptions (tapi lebih baik spesifik)\n    print(f\"Unexpected error: {e}\")\nelse:\n    # dieksekusi jika tidak ada exception\n    print(\"Operation successful\")\nfinally:\n    # selalu dieksekusi (ada exception atau tidak)\n    print(\"Cleanup\")\n"
      },
      {
        "id": 2,
        "lesson": 2,
        "title": "Raising Exceptions and Custom Exceptions",
        "slug": "M06-L02",
        "duration": "15 min",
        "color": "teal",
        "quiz": {
          "question": "Cara yang benar untuk membuat custom exception bernama InvalidAgeError adalah...",
          "options": [
            "Mewarisi BaseException agar sekalian bisa menangkap KeyboardInterrupt",
            "Menggunakan kata kunci raise sebagai nama class",
            "Membuat class yang mewarisi Exception, misalnya class InvalidAgeError(Exception)",
            "Mendefinisikan fungsi biasa dengan awalan nama raise_"
          ],
          "correct_answer": 2,
          "explanation": "Custom exception didefinisikan sebagai class turunan dari Exception (atau subclass-nya), bukan BaseException yang khusus untuk SystemExit dan KeyboardInterrupt. Di dalamnya kita bisa menambah atribut ekstra seperti kode error, lalu memicunya dengan raise InvalidAgeError(\"...\")."
        },
        "code": "raise ValueError(\"Invalid value\")\nraise MyCustomError(\"Something went wrong\")\n"
      },
      {
        "id": 3,
        "lesson": 3,
        "title": "Context Managers and the with Statement",
        "slug": "M06-L03",
        "duration": "15 min",
        "color": "teal",
        "quiz": {
          "question": "Jika method __exit__ pada sebuah context manager mengembalikan nilai True, apa yang terjadi?",
          "options": [
            "Exception yang terjadi di dalam blok with ditekan (suppressed) dan tidak merambat keluar",
            "Blok with diulang dari awal secara otomatis",
            "Method __enter__ dipanggil sekali lagi",
            "Program langsung berhenti setelah blok with"
          ],
          "correct_answer": 0,
          "explanation": "Nilai kembalian True dari __exit__ berarti exception di dalam blok with dianggap sudah ditangani sehingga tidak propagate. Jika __exit__ mengembalikan False atau None, exception akan diteruskan ke pemanggil."
        },
        "code": "with context_manager as variable:\n    # block code\n# otomatis cleanup (exit) terjadi di sini\n"
      },
      {
        "id": 4,
        "lesson": 4,
        "title": "Exception Chaining and Best Practices",
        "slug": "M06-L04",
        "duration": "15 min",
        "color": "teal",
        "quiz": {
          "question": "Apa manfaat utama sintaks raise NewError(...) from e saat menangani exception?",
          "options": [
            "Menghapus traceback exception asli agar output terlihat bersih",
            "Mengubah exception menjadi warning",
            "Membuat blok finally dieksekusi dua kali",
            "Mempertahankan exception asli sebagai penyebab langsung (direct cause) sehingga traceback menampilkan rantai sebab-akibat kedua exception"
          ],
          "correct_answer": 3,
          "explanation": "Exception chaining dengan raise ... from e mengisi atribut __cause__, sehingga traceback menampilkan pesan 'The above exception was the direct cause of the following exception'. Ini memudahkan debugging karena akar masalah tidak hilang; sebaliknya raise ... from None justru menyembunyikan rantai tersebut."
        },
        "code": "try:\n    risky_operation()\nexcept SomeError as e:\n    raise MyError(\"Higher-level failure\") from e\n"
      }
    ]
  },
  {
    "id": 7,
    "module": 7,
    "title": "File I/O and Serialization",
    "description": "Kurikulum mendalam File I/O and Serialization pada modern Python 3.12+.",
    "icon": "fa-solid fa-file-code",
    "quiz": {
      "questionCount": 5,
      "passingScore": 70
    },
    "lessons": [
      {
        "id": 1,
        "lesson": 1,
        "title": "Reading and Writing Text Files",
        "slug": "M07-L01",
        "duration": "15 min",
        "color": "violet",
        "quiz": {
          "question": "Apa perilaku mode 'w' pada open() saat membuka file teks?",
          "options": [
            "Membuka file hanya untuk dibaca dan error jika file tidak ada",
            "Menambahkan isi baru di akhir file tanpa menghapus isi lama",
            "Membuat file jika belum ada, dan mengosongkan (truncate) isinya jika file sudah ada",
            "Melempar error jika file sudah ada sebelumnya"
          ],
          "correct_answer": 2,
          "explanation": "Mode 'w' bersifat destruktif: file dibuat bila belum ada, tetapi bila sudah ada isinya langsung dikosongkan sebelum penulisan. Mode menambahi di akhir adalah 'a', sedangkan mode yang error bila file sudah ada adalah 'x' (exclusive creation)."
        },
        "code": "def latihan_1(src, dst):\n    # Tulis kode kamu di sini\n    pass\n\nif __name__ == \"__main__\":\n    latihan_1(\"input.txt\", \"output.txt\")\n"
      },
      {
        "id": 2,
        "lesson": 2,
        "title": "Working with CSV and JSON Data",
        "slug": "M07-L02",
        "duration": "15 min",
        "color": "violet",
        "quiz": {
          "question": "Apa perbedaan json.dump() dan json.dumps()?",
          "options": [
            "json.dump() menulis hasil serialisasi ke objek file, sedangkan json.dumps() mengembalikan string JSON",
            "json.dumps() hanya digunakan untuk data CSV",
            "json.dump() mengembalikan string, sedangkan json.dumps() menulis ke file",
            "Keduanya identik dan selalu bisa saling menggantikan"
          ],
          "correct_answer": 0,
          "explanation": "Pasangan dump/dumps dan load/loads konsisten: versi tanpa 's' bekerja dengan objek file (file object), versi dengan 's' bekerja dengan string. Jadi json.dumps(data) menghasilkan str, sementara json.dump(data, f) menulis langsung ke file yang terbuka."
        },
        "code": "import csv\n\n# Reading\nwith open('file.csv', newline='') as f:\n    reader = csv.reader(f)  # returns iterator of lists\n    for row in reader:\n        print(row)  # list of strings\n\n# DictReader (more convenient)\nwith open('file.csv') as f:\n    reader = csv.DictReader(f)  # each row is dict dengan keys dari header\n    for row in reader:\n        print(row['name'])\n\n# Writing\nwith open('out.csv', 'w', newline='') as f:\n    writer = csv.writer(f)\n    writer.writerow(['name', 'age'])  # header\n    writer.writerow(['Alice', 25])\n\n# DictWriter\nwith open('out.csv', 'w', newline='') as f:\n    fieldnames = ['name', 'age']\n    writer = csv.DictWriter(f, fieldnames=fieldnames)\n    writer.writeheader()\n    writer.writerow({'name': 'Bob', 'age': 30})\n"
      },
      {
        "id": 3,
        "lesson": 3,
        "title": "Pickle and Binary Serialization",
        "slug": "M07-L03",
        "duration": "15 min",
        "color": "violet",
        "quiz": {
          "question": "Mengapa pickle tidak boleh digunakan untuk memuat data dari sumber yang tidak tepercaya?",
          "options": [
            "Karena file pickle tidak bisa dibaca di sistem operasi lain",
            "Karena pickle hanya mendukung objek sederhana seperti angka dan string",
            "Karena pickle memperlambat program secara signifikan",
            "Karena proses unpickling dapat mengeksekusi kode arbitrer yang disisipkan pada data berbahaya"
          ],
          "correct_answer": 3,
          "explanation": "Format pickle pada dasarnya adalah program untuk mesin virtual pickle; data jahat dapat dibuat agar menjalankan perintah sembarang saat di-load. Karena itu pickle hanya aman untuk data yang kita buat dan kontrol sendiri, dan untuk data eksternal gunakan format aman seperti JSON."
        },
        "code": "import pickle\n\ndata = {'a': [1, 2.0, 3+4j], 'b': ('string', u'unicode string'), 'c': None}\nwith open('data.pkl', 'wb') as f:\n    pickle.dump(data, f)                # default protocol tertinggi yang tersedia\n    pickle.dump(data, f, protocol=pickle.HIGHEST_PROTOCOL)  # explicit\n"
      },
      {
        "id": 4,
        "lesson": 4,
        "title": "Working with Paths: os.path and pathlib",
        "slug": "M07-L04",
        "duration": "15 min",
        "color": "violet",
        "quiz": {
          "question": "Untuk p = Path('dokumen/laporan.pdf') pada pathlib, nilai p.stem dan p.suffix adalah...",
          "options": [
            "stem = '.pdf' dan suffix = 'laporan'",
            "stem = 'laporan' dan suffix = '.pdf'",
            "stem = 'laporan.pdf' dan suffix = ''",
            "Keduanya mengembalikan nama file lengkap 'laporan.pdf'"
          ],
          "correct_answer": 1,
          "explanation": "Atribut name adalah nama file lengkap 'laporan.pdf', stem adalah nama tanpa ekstensi terakhir ('laporan'), dan suffix adalah ekstensi terakhir termasuk titiknya ('.pdf'). Atribut parent untuk path ini adalah Path('dokumen')."
        },
        "code": "import os.path\n\npath = '/home/user/file.txt'\nos.path.join('dir', 'subdir', 'file.txt')\nos.path.split(path)          # ('/home/user', 'file.txt')\nos.path.dirname(path)       # '/home/user'\nos.path.basename(path)      # 'file.txt'\nos.path.splitext(path)      # ('/home/user/file', '.txt')\nos.path.exists(path)\nos.path.isfile(path)\nos.path.isdir(path)\nos.path.getsize(path)\n"
      },
      {
        "id": 5,
        "lesson": 5,
        "title": "File System Operations",
        "slug": "M07-L05",
        "duration": "15 min",
        "color": "violet",
        "quiz": {
          "question": "Apa perbedaan shutil.rmtree() dibandingkan os.rmdir()?",
          "options": [
            "os.rmdir() menghapus direktori beserta seluruh isinya secara rekursif",
            "shutil.rmtree() hanya dapat menghapus satu file",
            "shutil.rmtree() menghapus direktori beserta seluruh isinya secara rekursif, sedangkan os.rmdir() hanya bisa menghapus direktori kosong",
            "Keduanya berfungsi sama persis, hanya beda modul"
          ],
          "correct_answer": 2,
          "explanation": "os.rmdir() gagal bila direktori tidak kosong, sedangkan shutil.rmtree() menghapus seluruh pohon direktori termasuk file dan subdirektori di dalamnya — kuat tetapi berbahaya karena tidak bisa dibatalkan. Untuk file tunggal gunakan os.remove()."
        },
        "code": "import os\n\nos.listdir(path='.')          # list direktori (names only)\nos.scandir(path='.')          # iterator of DirEntry (lebih efisien, punya atribut)\nos.getcwd()\nos.chdir(path)\nos.mkdir(path)               # buat satu level\nos.makedirs(path, exist_ok=True)  # buat recursively\nos.rmdir(path)               # hapus direktori kosong\nos.remove(path)              # hapus file\nos.removedirs(path)          # hapus recursively (jika kosong)\nos.rename(src, dst)\nos.replace(src, dst)         # atomic rename\nos.scandir() untuk atribut: entry.name, entry.path, entry.is_file(), entry.is_dir()\n"
      }
    ]
  },
  {
    "id": 8,
    "module": 8,
    "title": "Advanced Python Concepts",
    "description": "Kurikulum mendalam Advanced Python Concepts pada modern Python 3.12+.",
    "icon": "fa-solid fa-box-archive",
    "quiz": {
      "questionCount": 5,
      "passingScore": 70
    },
    "lessons": [
      {
        "id": 1,
        "lesson": 1,
        "title": "Iterators and the Iterator Protocol",
        "slug": "M08-L01",
        "duration": "15 min",
        "color": "cyan",
        "quiz": {
          "question": "Dalam iterator protocol, apa yang harus dilakukan method __next__ ketika elemen sudah habis?",
          "options": [
            "Men-raise StopIteration",
            "Mengembalikan None",
            "Mengembalikan elemen terakhir sekali lagi",
            "Me-restart iterasi dari awal secara otomatis"
          ],
          "correct_answer": 0,
          "explanation": "Iterator memberi sinyal selesai dengan men-raise StopIteration dari __next__; loop for menangkapnya secara internal untuk berhenti. Setelah StopIteration muncul, iterator dianggap exhausted dan iterasi ulang membutuhkan iterator baru dari iter(obj)."
        },
        "code": "iterator = iter(iterable)  # panggil __iter__()\nwhile True:\n    try:\n        item = next(iterator)  # panggil __next__()\n        # process item\n    except StopIteration:\n        break\n"
      },
      {
        "id": 2,
        "lesson": 2,
        "title": "Generators and yield",
        "slug": "M08-L02",
        "duration": "15 min",
        "color": "cyan",
        "quiz": {
          "question": "Apa keunggulan utama generator dibandingkan fungsi yang mengembalikan list?",
          "options": [
            "Generator selalu lebih cepat daripada list untuk data berukuran kecil",
            "Generator dapat diindeks dan di-slice seperti list",
            "Generator menyimpan seluruh hasil di memori sejak awal pemanggilan",
            "Generator menghasilkan nilai satu per satu saat diminta (lazy evaluation) sehingga hemat memori, bahkan untuk urutan yang sangat besar atau tak berhingga"
          ],
          "correct_answer": 3,
          "explanation": "Fungsi berisi yield menjadi generator: eksekusinya berhenti di setiap yield dan dilanjutkan saat next() dipanggil, jadi nilai dibuat sesuai permintaan. List sebaliknya dibangun seluruhnya di memori sebelum digunakan."
        },
        "code": "def count_up_to(n):\n    i = 0\n    while i < n:\n        yield i\n        i += 1\n\nfor x in count_up_to(5):\n    print(x)  # 0 1 2 3 4\n"
      },
      {
        "id": 3,
        "lesson": 3,
        "title": "Decorators: Functions That Wrap Functions",
        "slug": "M08-L03",
        "duration": "15 min",
        "color": "cyan",
        "quiz": {
          "question": "Apa fungsi functools.wraps saat digunakan pada fungsi wrapper di dalam decorator?",
          "options": [
            "Membuat decorator dieksekusi lebih cepat",
            "Mempertahankan metadata fungsi asli seperti __name__ dan __doc__ pada fungsi wrapper",
            "Mengubah decorator fungsi menjadi class decorator",
            "Memberi kemampuan decorator untuk menerima argumen"
          ],
          "correct_answer": 1,
          "explanation": "Tanpa @wraps(func), fungsi hasil dekorasi akan tampak bernama 'wrapper' dan kehilangan docstring aslinya. functools.wraps menyalin __name__, __doc__, __module__, __qualname__, dan __annotations__ dari fungsi asli ke wrapper."
        },
        "code": "def my_decorator(func):\n    def wrapper(*args, **kwargs):\n        # pre-processing\n        result = func(*args, **kwargs)\n        # post-processing\n        return result\n    return wrapper\n\n@my_decorator\ndef say_hello():\n    print(\"Hello\")\n\nsay_hello()  # sebenarnya memanggil wrapper\n"
      },
      {
        "id": 4,
        "lesson": 4,
        "title": "Contextlib and Advanced Context Managers",
        "slug": "M08-L04",
        "duration": "15 min",
        "color": "cyan",
        "quiz": {
          "question": "Kapan contextlib.ExitStack paling tepat digunakan?",
          "options": [
            "Untuk menggantikan try/except dalam menangani exception",
            "Untuk mengompresi banyak file menjadi satu arsip",
            "Untuk mengelola sejumlah context manager yang dinamis — jumlahnya baru diketahui saat runtime — agar semuanya pasti ditutup saat keluar blok",
            "Untuk menjalankan context manager secara paralel di banyak thread"
          ],
          "correct_answer": 2,
          "explanation": "ExitStack memungkinkan kita memasukkan context manager satu per satu lewat enter_context() (misalnya membuka banyak file dari sebuah list nama file) dan menjamin semuanya ditutup dalam urutan terbalik saat blok with berakhir, sesuatu yang tidak bisa dilakukan sintaks with biasa yang jumlahnya tetap."
        },
        "code": "from contextlib import contextmanager\n\n@contextmanager\ndef my_context():\n    # setup\n    resource = acquire_resource()\n    try:\n        yield resource\n    finally:\n        # cleanup\n        release_resource(resource)\n"
      },
      {
        "id": 5,
        "lesson": 5,
        "title": "Descriptors and the Descriptor Protocol",
        "slug": "M08-L05",
        "duration": "15 min",
        "color": "cyan",
        "quiz": {
          "question": "Mengapa atribut yang diatur data descriptor tidak bisa ditimpa oleh atribut instance dengan nama yang sama?",
          "options": [
            "Data descriptor memiliki prioritas lebih tinggi daripada dictionary instance dalam pencarian atribut",
            "Dictionary instance dinonaktifkan untuk class yang memakai descriptor",
            "Descriptor menyimpan datanya di dalam dictionary instance itu sendiri",
            "Python melarang penamaan atribut instance yang sama dengan descriptor"
          ],
          "correct_answer": 0,
          "explanation": "Urutan pencarian atribut menempatkan data descriptor (yang mendefinisikan __set__ dan/atau __delete__) di atas instance __dict__. Inilah alasan @property (sebuah data descriptor) bisa membuat atribut read-only; non-data descriptor yang hanya punya __get__ justru kalah prioritas dari atribut instance."
        },
        "code": "class Descriptor:\n    def __init__(self, name):\n        self.name = name\n\n    def __get__(self, instance, owner):\n        # instance: objek yang memiliki attribute, atau None jika diakses via class\n        # owner: class yang own descriptor\n        return instance.__dict__[self.name]\n\n    def __set__(self, instance, value):\n        instance.__dict__[self.name] = value\n\n    def __delete__(self, instance):\n        del instance.__dict__[self.name]\n\nclass MyClass:\n    attr = Descriptor('attr')\n"
      },
      {
        "id": 6,
        "lesson": 6,
        "title": "Metaclasses and Class Creation",
        "slug": "M08-L06",
        "duration": "15 min",
        "color": "cyan",
        "quiz": {
          "question": "Pernyataan yang benar tentang metaclass adalah...",
          "options": [
            "Setiap class wajib mendefinisikan metaclass-nya sendiri secara eksplisit",
            "type adalah metaclass bawaan (default), dan pemanggilan type(nama, bases, dict_atribut) dapat membuat class secara dinamis",
            "Metaclass didefinisikan dengan kata kunci khusus classmeta",
            "Metaclass adalah instance dari class object"
          ],
          "correct_answer": 1,
          "explanation": "Class adalah instance dari metaclass, dan metaclass default-nya adalah type. Karena itu type('MyClass', (object,), {'x': 1}) membuat class baru secara dinamis, dan custom metaclass dibuat dengan mewarisi type lalu menimpa __new__ atau __init__."
        },
        "code": "class MyClass:\n    pass\n# Di balik layar: MyClass = type('MyClass', (object,), {})\n"
      }
    ]
  },
  {
    "id": 9,
    "module": 9,
    "title": "Concurrency and Parallelism",
    "description": "Kurikulum mendalam Concurrency and Parallelism pada modern Python 3.12+.",
    "icon": "fa-solid fa-cloud",
    "quiz": {
      "questionCount": 5,
      "passingScore": 70
    },
    "lessons": [
      {
        "id": 1,
        "lesson": 1,
        "title": "Threading: Running Code Concurrently",
        "slug": "M09-L01",
        "duration": "15 min",
        "color": "orange",
        "quiz": {
          "question": "Mengapa threading di Python tidak mempercepat tugas CPU-bound?",
          "options": [
            "Thread Python tidak bisa dibuat lebih dari satu dalam satu proses",
            "Thread yang berbagi memori selalu berakhir deadlock",
            "Sistem operasi menjalankan semua thread pada satu core saja",
            "GIL (Global Interpreter Lock) hanya mengizinkan satu thread mengeksekusi bytecode Python pada satu waktu"
          ],
          "correct_answer": 3,
          "explanation": "GIL adalah kunci global pada interpreter CPython: hanya thread pemegang GIL yang dapat mengeksekusi bytecode, sehingga thread CPU-bound berjalan bergantian, bukan paralel. Threading tetap efektif untuk tugas I/O-bound karena GIL dilepas selagi thread menunggu I/O."
        },
        "code": "import threading\n\ndef worker():\n    print(\"Working\")\n\nt = threading.Thread(target=worker, args=(...), kwargs={...})\nt.start()   # start thread\nt.join()    # wait until finished\n"
      },
      {
        "id": 2,
        "lesson": 2,
        "title": "Multiprocessing: True Parallel Execution",
        "slug": "M09-L02",
        "duration": "15 min",
        "color": "orange",
        "quiz": {
          "question": "Apa perbedaan mendasar multiprocessing dibandingkan threading?",
          "options": [
            "Multiprocessing menggunakan thread yang lebih ringan daripada threading",
            "Setiap proses memiliki interpreter dan ruang memori sendiri, sehingga dapat berjalan benar-benar paralel di banyak core dan melewati batasan GIL",
            "Multiprocessing tidak memerlukan mekanisme komunikasi antarproses",
            "Proses-proses berbagi variabel global secara langsung tanpa serialisasi apa pun"
          ],
          "correct_answer": 1,
          "explanation": "Pada multiprocessing setiap proses menjalankan interpreter Python sendiri dengan GIL-nya sendiri, sehingga banyak core bisa bekerja bersamaan untuk tugas CPU-bound. Konsekuensinya, data antarproses harus dikirim lewat Queue/Pipe dan diserialisasi dengan pickle, dengan overhead pembuatan proses yang lebih besar."
        },
        "code": "from multiprocessing import Process\n\ndef worker(name):\n    print(f\"Hello from {name}\")\n\np = Process(target=worker, args=(\"Alice\",))\np.start()\np.join()\n"
      },
      {
        "id": 3,
        "lesson": 3,
        "title": "Asyncio: Asynchronous I/O",
        "slug": "M09-L03",
        "duration": "15 min",
        "color": "orange",
        "quiz": {
          "question": "Apa yang terjadi jika fungsi yang didefinisikan dengan async def dipanggil begitu saja tanpa await?",
          "options": [
            "Fungsi langsung berjalan sampai selesai secara blocking",
            "Python men-raise SyntaxError",
            "Yang dihasilkan hanya objek coroutine; badan fungsi tidak dieksekusi sampai coroutine di-await atau dijadwalkan sebagai task di event loop",
            "Event loop otomatis menjalankannya di thread terpisah"
          ],
          "correct_answer": 2,
          "explanation": "Memanggil coroutine function hanya membuat objek coroutine tanpa menjalankan isinya (dan Python memberi peringatan bila tidak pernah di-await). Eksekusi baru terjadi ketika coroutine di-await, dibungkus asyncio.create_task(), atau dijalankan lewat asyncio.gather()."
        },
        "code": "import asyncio\n\nasync def fetch_data():\n    print(\"Start\")\n    await asyncio.sleep(1)  # simulasi I/O\n    print(\"Done\")\n    return {\"data\": 123}\n\nasync def main():\n    result = await fetch_data()\n    print(result)\n\nasyncio.run(main())  # Python 3.7+\n"
      },
      {
        "id": 4,
        "lesson": 4,
        "title": "Concurrent Futures: ThreadPoolExecutor and ProcessPoolExecutor",
        "slug": "M09-L04",
        "duration": "15 min",
        "color": "orange",
        "quiz": {
          "question": "Apa perbedaan executor.map() dan concurrent.futures.as_completed() pada concurrent.futures?",
          "options": [
            "map() menghasilkan hasil mengikuti urutan input, sedangkan as_completed() menghasilkan future mengikuti urutan selesainya task",
            "map() hanya tersedia untuk ThreadPoolExecutor, as_completed() hanya untuk ProcessPoolExecutor",
            "map() tidak pernah menunggu hasil, sedangkan as_completed() memblokir selamanya",
            "Keduanya mengembalikan hasil dalam urutan acak"
          ],
          "correct_answer": 0,
          "explanation": "executor.map(fn, iterable) berperilaku seperti map bawaan: iterator hasilnya mengikuti urutan input meskipun task selesai tidak berurutan. as_completed(futures) sebaliknya menghasilkan setiap future segera setelah task-nya selesai, berguna bila hasil ingin diproses secepat mungkin."
        },
        "code": "from concurrent.futures import ThreadPoolExecutor, ProcessPoolExecutor\nimport time\n\ndef task(n):\n    time.sleep(1)\n    return n * n\n\nwith ThreadPoolExecutor(max_workers=4) as executor:\n    # Submit single task\n    future = executor.submit(task, 5)\n    result = future.result()  # blocking\n\n    # Map multiple tasks\n    results = executor.map(task, [1,2,3,4,5])\n    for r in results:\n        print(r)\n"
      },
      {
        "id": 5,
        "lesson": 5,
        "title": "Choosing the Right Concurrency Model",
        "slug": "M09-L05",
        "duration": "15 min",
        "color": "orange",
        "quiz": {
          "question": "Sebuah server chat harus menangani ribuan koneksi jaringan yang sebagian besar menunggu I/O. Model concurrency yang paling tepat adalah...",
          "options": [
            "Multiprocessing, karena setiap koneksi membutuhkan prosesnya sendiri",
            "Threading dengan satu thread baru untuk setiap koneksi tanpa batas",
            "Tanpa concurrency, karena operasi I/O selalu selesai dengan cepat",
            "Asyncio, karena event loop satu thread ber-overhead rendah dan efisien untuk ribuan operasi I/O secara bersamaan"
          ],
          "correct_answer": 3,
          "explanation": "Untuk beban I/O-bound berskala besar, asyncio paling efisien: satu thread event loop menangani ribuan koneksi dengan overhead jauh lebih kecil daripada ribuan thread atau proses. Multiprocessing baru tepat bila bebannya CPU-bound."
        },
        "code": "loop = asyncio.get_event_loop()\nresult = await loop.run_in_executor(None, blocking_func, arg)\n"
      }
    ]
  },
  {
    "id": 10,
    "module": 10,
    "title": "Testing, Debugging, and Best Practices",
    "description": "Kurikulum mendalam Testing, Debugging, and Best Practices pada modern Python 3.12+.",
    "icon": "fa-solid fa-rocket",
    "quiz": {
      "questionCount": 5,
      "passingScore": 70
    },
    "lessons": [
      {
        "id": 1,
        "lesson": 1,
        "title": "Writing Tests with unittest and pytest",
        "slug": "M10-L01",
        "duration": "15 min",
        "color": "purple",
        "quiz": {
          "question": "Apa fungsi decorator @pytest.mark.parametrize pada pytest?",
          "options": [
            "Menghias fungsi test agar berjalan lebih cepat",
            "Menjalankan satu fungsi test dengan banyak set input dan nilai harapan yang berbeda",
            "Menandai sebuah test agar dilewati (skip) secara otomatis",
            "Membuat fixture yang dapat dipakai bersama oleh banyak test"
          ],
          "correct_answer": 1,
          "explanation": "Parametrize menguraikan satu fungsi test menjadi banyak kasus uji dari daftar tuple argumen, misalnya (1, 2, 3), (-1, 1, 0) untuk fungsi add. Ini berbeda dengan fixture yang bertugas menyiapkan data atau objek untuk test."
        },
        "code": "import unittest\n\ndef add(a, b):\n    return a + b\n\nclass TestAdd(unittest.TestCase):\n    def test_add_positive(self):\n        self.assertEqual(add(2, 3), 5)\n\n    def test_add_negative(self):\n        self.assertEqual(add(-1, -1), -2)\n\nif __name__ == '__main__':\n    unittest.main()\n"
      },
      {
        "id": 2,
        "lesson": 2,
        "title": "Test-Driven Development (TDD) Workflow",
        "slug": "M10-L02",
        "duration": "15 min",
        "color": "purple",
        "quiz": {
          "question": "Urutan siklus Test-Driven Development (TDD) yang benar adalah...",
          "options": [
            "Red (tulis test yang gagal) → Green (tulis kode seminimal mungkin agar test lolos) → Refactor (rapikan kode sambil memastikan test tetap lolos)",
            "Refactor → Red → Green",
            "Green → Red → Refactor",
            "Red → Refactor → Green"
          ],
          "correct_answer": 0,
          "explanation": "Siklus TDD dimulai dari Red: test ditulis lebih dulu dan sengaja gagal karena implementasinya belum ada. Lalu Green: tulis kode paling sederhana agar test lolos. Terakhir Refactor: perbaiki struktur kode tanpa mengubah perilakunya, dengan test sebagai jaring pengaman."
        },
        "code": "# test_calculator.py\ndef test_add():\n    assert add(2, 3) == 5\n\n# calculator.py\ndef add(a, b):\n    return a + b  # implementasi paling sederhana\n"
      },
      {
        "id": 3,
        "lesson": 3,
        "title": "Debugging with pdb and IDE Debuggers",
        "slug": "M10-L03",
        "duration": "15 min",
        "color": "purple",
        "quiz": {
          "question": "Dalam debugger pdb, apa perbedaan perintah n (next) dan s (step)?",
          "options": [
            "n masuk ke dalam fungsi yang dipanggil, sedangkan s melewatinya",
            "Keduanya sama persis, hanya singkatannya yang berbeda",
            "n mengeksekusi baris berikutnya tanpa masuk ke fungsi yang dipanggil (step over), sedangkan s masuk ke dalam pemanggilan fungsi (step into)",
            "n melanjutkan eksekusi sampai breakpoint berikutnya, sedangkan s keluar dari debugger"
          ],
          "correct_answer": 2,
          "explanation": "Perintah n (next) melangkah ke baris berikutnya dalam frame saat ini dan memperlakukan pemanggilan fungsi sebagai satu langkah (step over). Perintah s (step) justru masuk ke baris pertama fungsi yang dipanggil (step into). Perintah untuk lanjut sampai breakpoint berikutnya adalah c (continue)."
        },
        "code": "import pdb\n\ndef buggy_function(x):\n    pdb.set_trace()  # breakpoint\n    result = x / (x - 5)\n    return result\n\nbuggy_function(10)\n"
      },
      {
        "id": 4,
        "lesson": 4,
        "title": "Logging: The Right Way to Print",
        "slug": "M10-L04",
        "duration": "15 min",
        "color": "purple",
        "quiz": {
          "question": "Setelah import logging tanpa konfigurasi apa pun, pesan logging.info() tidak muncul di output. Mengapa?",
          "options": [
            "Karena print() menimpa output dari logging",
            "Karena modul logging harus diinstal terpisah dari pip",
            "Karena logger hanya dapat menulis ke file, bukan ke konsol",
            "Karena level default root logger adalah WARNING, sehingga pesan INFO dan DEBUG tersaring dan tidak ditampilkan"
          ],
          "correct_answer": 3,
          "explanation": "Secara default root logger berlevel WARNING, jadi hanya WARNING, ERROR, dan CRITICAL yang ditampilkan. Agar INFO dan DEBUG muncul, atur levelnya, misalnya dengan logging.basicConfig(level=logging.INFO) atau setLevel pada logger."
        },
        "code": "import logging\n\nlogging.debug(\"Debug message\")\nlogging.info(\"Info message\")\nlogging.warning(\"Warning message\")\nlogging.error(\"Error message\")\nlogging.critical(\"Critical message\")\n"
      },
      {
        "id": 5,
        "lesson": 5,
        "title": "Code Quality: PEP 8, Linters, and Formatters",
        "slug": "M10-L05",
        "duration": "15 min",
        "color": "purple",
        "quiz": {
          "question": "Apa perbedaan utama black dibandingkan flake8?",
          "options": [
            "black memeriksa error logika program, sedangkan flake8 mengubah format kode",
            "black memformat ulang kode secara otomatis, sedangkan flake8 hanya melaporkan pelanggaran gaya dan potensi error tanpa mengubah file",
            "black hanya mengurutkan import, sedangkan flake8 memformat seluruh file",
            "Keduanya hanya dapat berjalan melalui pre-commit hook"
          ],
          "correct_answer": 1,
          "explanation": "black adalah formatter: ia menulis ulang file agar sesuai gaya yang konsisten (panjang baris default 88 karakter). flake8 adalah linter: ia hanya melaporkan masalah seperti pelanggaran PEP 8 dan error potensial. Pengurutan import adalah tugas isort."
        },
        "code": "pip install flake8\nflake8 my_module.py\n"
      },
      {
        "id": 6,
        "lesson": 6,
        "title": "Type Checking with mypy",
        "slug": "M10-L06",
        "duration": "15 min",
        "color": "purple",
        "quiz": {
          "question": "Perhatikan kode: def bagi(a: float, b: float) -> float: return None. Apa hasil pemeriksaan mypy terhadap fungsi ini?",
          "options": [
            "Kode berjalan normal karena mypy mengeksekusi program terlebih dahulu",
            "Tidak ada error, karena None dianggap setara dengan float",
            "mypy melaporkan error karena nilai kembalian None tidak kompatibel dengan anotasi -> float, tanpa perlu menjalankan kode",
            "Error hanya muncul saat fungsi dipanggil dengan b bernilai 0"
          ],
          "correct_answer": 2,
          "explanation": "mypy adalah static type checker: ia menganalisis anotasi tipe tanpa mengeksekusi program. Mengembalikan None dari fungsi beranotasi -> float adalah error 'Returning Any/None incompatible'; perbaikannya adalah mengembalikan float atau menaikkan exception."
        }
      },
      {
        "id": 7,
        "lesson": 7,
        "title": "Profiling and Performance Optimization",
        "slug": "M10-L07",
        "duration": "15 min",
        "color": "purple",
        "quiz": {
          "question": "Pada output cProfile, apa perbedaan kolom cumtime dan tottime?",
          "options": [
            "cumtime mencakup waktu fungsi beserta semua fungsi yang dipanggilnya, sedangkan tottime hanya waktu yang dihabiskan di dalam fungsi itu sendiri",
            "tottime mencakup waktu sub-fungsi, sedangkan cumtime hanya waktu fungsi itu sendiri",
            "Keduanya selalu bernilai sama untuk setiap fungsi",
            "tottime mengukur jumlah pemanggilan fungsi"
          ],
          "correct_answer": 0,
          "explanation": "tottime adalah waktu murni di badan fungsi, tidak termasuk panggilan ke fungsi lain; cumtime adalah total waktu sejak fungsi dipanggil sampai kembali, termasuk seluruh sub-panggilannya. Bottleneck biasanya dicari dari fungsi dengan cumtime atau tottime tinggi, sedangkan jumlah pemanggilan ditunjukkan kolom ncalls."
        },
        "code": "python -m cProfile -o profile.out my_script.py\n"
      },
      {
        "id": 8,
        "lesson": 8,
        "title": "Packaging and Distributing Python Packages",
        "slug": "M10-L08",
        "duration": "15 min",
        "color": "purple",
        "quiz": {
          "question": "Apa hasil dari menjalankan perintah python -m build pada sebuah proyek package Python modern?",
          "options": [
            "Satu file .exe yang dapat dijalankan di Windows",
            "Satu file .py gabungan dari seluruh package",
            "File setup.py yang diperbarui secara otomatis",
            "Wheel (.whl) dan source distribution (.tar.gz) yang dibuat di dalam folder dist/"
          ],
          "correct_answer": 3,
          "explanation": "python -m build menghasilkan dua artefak distribusi di folder dist/: wheel (.whl) yang siap pasang dengan cepat dan source distribution (.tar.gz). Keduanya kemudian dapat diunggah ke PyPI dengan twine upload dist/*."
        },
        "code": "[build-system]\nrequires = [\"setuptools>=61.0\", \"wheel\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"mypackage\"\nversion = \"0.1.0\"\ndescription = \"Short description\"\nauthors = [{name=\"Your Name\", email=\"you@example.com\"}]\nreadme = \"README.md\"\nlicense = {text=\"MIT\"}\nclassifiers = [\n    \"Programming Language :: Python :: 3\",\n    \"License :: OSI Approved :: MIT License\",\n]\ndependencies = [\n    \"requests>=2.0\",\n]\n\n[project.optional-dependencies]\ndev = [\n    \"pytest>=6.0\",\n    \"black\",\n]\n\n[project.urls]\nHomepage = \"https://github.com/username/mypackage\"\n"
      }
    ]
  }
];

if (typeof window !== 'undefined') window.MODULES = MODULES;
if (typeof module !== 'undefined') module.exports = { MODULES };
