# 🎬 Chill - Movie App

Aplikasi movie streaming dengan fitur CRUD lengkap menggunakan ReactJS + Axios + MockAPI.

## 📁 Struktur Project

```
src/
├── components/
│   ├── Navbar.jsx          # Navigasi utama
│   ├── Navbar.css
│   ├── MovieCard.jsx       # Card film (dengan edit & delete)
│   ├── MovieCard.css
│   ├── MovieForm.jsx       # Form reusable untuk Add & Edit
│   └── MovieForm.css
├── pages/
│   ├── Home.jsx            # Landing page
│   ├── Home.css
│   ├── Movies.jsx          # Daftar semua film (GET)
│   ├── Movies.css
│   ├── MovieDetail.jsx     # Detail film (GET by ID + DELETE)
│   ├── MovieDetail.css
│   ├── AddMovie.jsx        # Tambah film (POST)
│   ├── EditMovie.jsx       # Edit film (PUT)
│   └── FormPage.css
├── services/api/
│   ├── axiosInstance.js    # Konfigurasi Axios + Interceptors
│   └── movieApi.js         # Fungsi GET, ADD, UPDATE, DELETE
├── hooks/
│   └── useMovies.js        # Custom hook untuk CRUD
├── context/
│   └── MovieContext.jsx    # Global state (UseContext)
├── App.js                  # Router utama
├── App.css
└── index.js
```

## 🚀 Setup & Menjalankan

### 1. Install dependencies
```bash
npm install
```

### 2. Setup MockAPI
1. Buka [https://mockapi.io](https://mockapi.io)
2. Buat project baru (contoh: `chill-movie-app`)
3. Buat resource baru bernama `movies` dengan fields:
   - `title` (string)
   - `genre` (string)
   - `year` (number)
   - `rating` (number)
   - `poster` (string)
   - `description` (string)
   - `director` (string)
4. Copy URL endpoint kamu (contoh: `https://67abc123.mockapi.io/api/v1`)

### 3. Konfigurasi .env
Edit file `.env` di root project:
```
REACT_APP_API_BASE_URL=https://YOUR_MOCKAPI_URL/api/v1
```

### 4. Jalankan project
```bash
npm start
```

## ✅ Fitur CRUD

| Operasi | Method | Endpoint       | Halaman         |
|---------|--------|----------------|-----------------|
| GET all | GET    | /movies        | Movies.jsx      |
| GET one | GET    | /movies/:id    | MovieDetail.jsx |
| ADD     | POST   | /movies        | AddMovie.jsx    |
| UPDATE  | PUT    | /movies/:id    | EditMovie.jsx   |
| DELETE  | DELETE | /movies/:id    | MovieCard.jsx   |

## 🛠️ Tech Stack
- ReactJS 18
- React Router DOM v6
- Axios + Interceptors
- Custom Hooks (useMovies)
- Context API (useContext)
- MockAPI sebagai fake backend

## 📦 Deploy ke Vercel (Opsional)
```bash
npm run build
# Upload folder build ke Vercel / drag & drop
```
