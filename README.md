# Todo API (Express + Sequelize + PostgreSQL)

Struktur MVC simple, auth pake session (bukan JWT), buat login & CRUD todo.

## Struktur folder
```
todo-api/
├── app.js                  # entry point
├── config/
│   └── database.js         # koneksi sequelize
├── models/
│   ├── user.model.js
│   ├── todo.model.js
│   └── index.js
├── controllers/
│   ├── auth.controller.js
│   └── todo.controller.js
├── middlewares/
│   └── auth.middleware.js  # cek session login
├── routes/
│   ├── auth.routes.js
│   └── todo.routes.js
├── seeders/
│   └── seed.js              # data dummy user & todo
└── utils/
    └── response.js         # format response konsisten
```

## Cara install & jalanin

1. Bikin database postgres dulu:
```sql
CREATE DATABASE todo_db;
```

2. Copy `.env.example` jadi `.env`, terus sesuaikan kredensial DB kamu.

3. Install dependency:
```bash
npm install
```

4. Jalankan server:
```bash
npm run dev
```
Tabel `users` dan `todos` bakal otomatis kebuat pas server pertama kali nyala (lewat `sequelize.sync()`).

## Seeder (data dummy)

Buat isi database dengan data awal (2 user + beberapa todo), tinggal jalanin:
```bash
npm run seed
```
Ini bakal bikin (atau skip kalo udah ada, aman dijalanin berkali-kali):
- User `rizki` & `budi`, password sama-sama `password123`
- Beberapa todo dummy punya masing-masing user

Setelah itu langsung bisa login pake salah satu user di atas buat testing endpoint todo.

## Endpoint

### Auth
| Method | Endpoint            | Body                          | Keterangan          |
|--------|----------------------|--------------------------------|----------------------|
| POST   | /api/auth/register   | `{ username, password }`      | Daftar user baru     |
| POST   | /api/auth/login      | `{ username, password }`      | Login, bikin session |
| POST   | /api/auth/logout     | -                              | Logout               |

### Todo (wajib login / punya session valid)
| Method | Endpoint         | Body                          | Keterangan            |
|--------|-------------------|--------------------------------|-------------------------|
| GET    | /api/todos        | -                               | List semua todo user   |
| POST   | /api/todos        | `{ title }`                    | Tambah todo baru       |
| PUT    | /api/todos/:id    | `{ title?, is_done? }`         | Update todo            |
| DELETE | /api/todos/:id    | -                               | Hapus todo             |

## Format response
Semua response pake format seragam:
```json
{
  "code": 200,
  "success": true,
  "message": "...",
  "data": { }
}
```

## Catatan
- Auth pake `express-session`, session id disimpan di cookie `connect.sid`. Kalo test pake Postman/Insomnia, pastiin cookie di-enable biar session kebawa antar-request.
- Kalo mau deploy production, ganti session store default (in-memory) ke store yang persist, misal `connect-pg-simple` biar session gak ilang tiap restart server.

## 📸 Dokumentasi Hasil Implementasi

### A. CRUD melalui Website

#### A.1 Login
<img width="1920" height="1128" alt="image" src="https://github.com/user-attachments/assets/bac37870-5295-438f-897e-23ad06b08537" />


#### A.2 Dashboard
<img width="1920" height="1128" alt="Screenshot 2026-08-17 221707" src="https://github.com/user-attachments/assets/ff0ecf74-3edc-4584-899e-56e4b3956d8c" />


#### A.3 Create Todo
<img width="1920" height="1128" alt="Screenshot 2026-08-17 220445" src="https://github.com/user-attachments/assets/f0e4d321-df31-49c2-b335-dde7af666e26" />


#### A.4 Read Todo
<img width="1920" height="1128" alt="Screenshot 2026-08-17 220455" src="https://github.com/user-attachments/assets/fd2f723c-4acc-4b45-b94b-7e32ed288a7b" />


#### A.5 Update Todo
<img width="1920" height="1128" alt="Screenshot 2026-08-17 220545" src="https://github.com/user-attachments/assets/c5163d4f-c430-4d88-b799-ea2c0701b3e5" />
<img width="1920" height="1128" alt="Screenshot 2026-08-17 220609" src="https://github.com/user-attachments/assets/f391634e-7f64-4c98-8cfe-81744d135a07" />


#### A.6 Delete Todo
<img width="1920" height="1128" alt="Screenshot 2026-08-17 220628" src="https://github.com/user-attachments/assets/c69ed743-d19d-476f-b589-4194da0f1152" />

<img width="1920" height="1128" alt="Screenshot 2026-08-17 220637" src="https://github.com/user-attachments/assets/9a298527-6f6b-41fb-8b83-d1d9ae03571d" />

---

### B. CRUD melalui Thunder Client

#### B.1 Login
<img width="1920" height="1128" alt="Screenshot 2026-08-17 212406" src="https://github.com/user-attachments/assets/6fc9e6fa-ee52-4903-aad0-663cc035cb9c" />


#### B.2 Create Todo
<img width="1920" height="1128" alt="Screenshot 2026-08-17 213303" src="https://github.com/user-attachments/assets/bb43d69d-a1ba-4bb1-ab77-adbfa003e2eb" />


#### B.3 Update Todo
<img width="1920" height="1128" alt="Screenshot 2026-08-17 213342" src="https://github.com/user-attachments/assets/9427c306-2a6e-4a7e-989d-56ee626f490e" />


#### B.4 Read Todo
<img width="1920" height="1128" alt="Screenshot 2026-08-17 213406" src="https://github.com/user-attachments/assets/583af683-f720-4c31-a403-d233f87d39a3" />


#### B.5 Delete Todo
<img width="1920" height="1128" alt="Screenshot 2026-08-17 213501" src="https://github.com/user-attachments/assets/c5302e4b-898e-417c-9fdd-d312de343d2d" />

## ✅ Penyelesaian Tugas

Implementasi Tugas 9 – CRUD Menggunakan ORM telah diselesaikan dengan hasil sebagai berikut:

- ✅ Implementasi **Model Todo** menggunakan Sequelize ORM.
- ✅ Implementasi **Controller Todo** untuk proses CRUD.
- ✅ Fitur **Create** Todo.
- ✅ Fitur **Read** Todo.
- ✅ Fitur **Update** Todo.
- ✅ Fitur **Delete** Todo.
- ✅ Autentikasi menggunakan **session** dan validasi user.
- ✅ CRUD berhasil diuji menggunakan **Thunder Client**.
- ✅ CRUD berhasil diintegrasikan dan digunakan melalui **Website TaskFlow**.
- ✅ Data dari website dan Thunder Client tersimpan dan diakses melalui **database yang sama**.
- ✅ Tampilan website dibuat menggunakan **EJS, HTML, CSS, dan JavaScript** dengan desain antarmuka TaskFlow.

### Kesimpulan

Seluruh fitur CRUD Todo telah berhasil diimplementasikan menggunakan Sequelize ORM dan berjalan dengan baik melalui API maupun antarmuka website. Pengujian dilakukan menggunakan Thunder Client dan website TaskFlow dengan database yang sama.
