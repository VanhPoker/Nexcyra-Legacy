# Memorial Management System

Hệ thống quản lý và tạo memorial cho những người đã khuất, lưu giữ kỷ niệm và di sản.

## 🚀 Deploy to Vercel

### Bước 1: Cài đặt Vercel CLI (nếu chưa có)
```bash
npm install -g vercel
```

### Bước 2: Login vào Vercel
```bash
vercel login
```

### Bước 3: Deploy
```bash
vercel
```

Hoặc deploy production:
```bash
vercel --prod
```

### Bước 4: Cấu hình Environment Variables trên Vercel Dashboard

Sau khi deploy, vào Vercel Dashboard và thêm các biến môi trường sau:

- `VITE_API_KEY` = `agno-secret-key-0d6a8b3c57f464a6ef7bb8f3acf95334`
- `VITE_SUPABASE_URL` = `https://xerhongzzthmhepynkxk.supabase.co`
- `VITE_SUPABASE_API_KEY` = `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`
- `VITE_R2_PUBLIC_URL` = `https://storage.nexcyra.com/`
- `VITE_API_BASE_URL` = `https://91fb1d162831.ngrok-free.app`
- `VITE_USER_ID` = `81f76c0b-e9ba-4409-89a4-78043d172eb8`

### Bước 5: Redeploy sau khi thêm env variables
```bash
vercel --prod
```

## 🛠️ Tech Stack

- **React** + **TypeScript**
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Supabase** - Database
- **Axios** - HTTP client

## 📦 Features

- ✍️ **Nhập trực tiếp** - Form nhập thông tin và gọi API /process
- 🔍 **Tìm kiếm** - Tìm người qua đời hoặc ngày kỷ niệm
- 📚 **Quản lý Memorial** - Xem và quản lý memorial đã tạo

## 🔧 Development

```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📝 API Endpoints

### POST /process
Tạo memorial từ thông tin người

**Request (application/x-www-form-urlencoded):**
```
query=Tên người
lang=vi
short_info=Thông tin ngắn gọn (optional)
```

### POST /find-hot-obituaries
Tìm người vừa qua đời

**Request (JSON):**
```json
{
  "lang": "vi",
  "days": 1
}
```

### POST /find-anniversaries
Tìm ngày kỷ niệm

**Request (JSON):**
```json
{
  "lang_f": "vi",
  "date_f": "dd/mm" (optional)
}
```

## 📄 License

MIT
