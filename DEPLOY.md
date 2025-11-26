# 🚀 Hướng dẫn Deploy lên Vercel

## Cách 1: Deploy qua Vercel Dashboard (Khuyến nghị - Dễ nhất)

### Bước 1: Tạo Git Repository

1. Tạo repository mới trên GitHub
2. Push code lên GitHub:

```bash
cd "c:\Users\vieta\Agent for heritate\memorial-app"
git init
git add .
git commit -m "Initial commit: Memorial Management System"
git branch -M main
git remote add origin <YOUR_GITHUB_REPO_URL>
git push -u origin main
```

### Bước 2: Deploy trên Vercel

1. Truy cập https://vercel.com
2. Đăng nhập bằng GitHub
3. Click **"Add New Project"**
4. Chọn repository vừa tạo
5. Vercel sẽ tự động detect Vite framework
6. Click **"Deploy"**

### Bước 3: Thêm Environment Variables

Sau khi deploy xong, vào **Project Settings** → **Environment Variables** và thêm:

| Key | Value |
|-----|-------|
| `VITE_API_KEY` | `agno-secret-key-0d6a8b3c57f464a6ef7bb8f3acf95334` |
| `VITE_SUPABASE_URL` | `https://xerhongzzthmhepynkxk.supabase.co` |
| `VITE_SUPABASE_API_KEY` | `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inhlcmhvbmd6enRobWhlcHlua3hrIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1MjQ2MTY4MywiZXhwIjoyMDY4MDM3NjgzfQ.V_VdxTrTAghd_75OosDtGtIw0EbeWVIfY2cIpOGPcts` |
| `VITE_R2_PUBLIC_URL` | `https://storage.nexcyra.com/` |
| `VITE_API_BASE_URL` | `https://91fb1d162831.ngrok-free.app` |
| `VITE_USER_ID` | `81f76c0b-e9ba-4409-89a4-78043d172eb8` |

### Bước 4: Redeploy

Sau khi thêm env variables, vào tab **Deployments** → Click **"Redeploy"** trên deployment mới nhất.

---

## Cách 2: Deploy qua Vercel CLI

### Bước 1: Cài đặt Vercel CLI

```bash
npm install -g vercel
```

### Bước 2: Login

```bash
vercel login
```

### Bước 3: Deploy

```bash
cd "c:\Users\vieta\Agent for heritate\memorial-app"
vercel
```

Làm theo hướng dẫn:
- Set up and deploy? **Y**
- Which scope? Chọn account của bạn
- Link to existing project? **N**
- Project name? **memorial-app** (hoặc tên bạn muốn)
- In which directory? **./
**
- Override settings? **N**

### Bước 4: Thêm Environment Variables

```bash
vercel env add VITE_API_KEY
vercel env add VITE_SUPABASE_URL
vercel env add VITE_SUPABASE_API_KEY
vercel env add VITE_R2_PUBLIC_URL
vercel env add VITE_API_BASE_URL
vercel env add VITE_USER_ID
```

Hoặc thêm trực tiếp trên Dashboard như Cách 1.

### Bước 5: Deploy Production

```bash
vercel --prod
```

---

## ✅ Kiểm tra sau khi deploy

1. Mở URL Vercel cung cấp
2. Kiểm tra logo hiển thị đúng
3. Test các tính năng:
   - ✍️ Nhập trực tiếp
   - 🔍 Tìm kiếm
   - 📚 Quản lý Memorial

---

## 🔧 Troubleshooting

### Lỗi: Environment variables không hoạt động
- Đảm bảo tất cả biến bắt đầu với `VITE_`
- Redeploy sau khi thêm env variables

### Lỗi: Logo không hiển thị
- Kiểm tra file `logo.png` có trong thư mục `public/`
- Clear cache và hard reload (Ctrl + Shift + R)

### Lỗi: API calls fail
- Kiểm tra `VITE_API_BASE_URL` đã đúng chưa
- Kiểm tra `VITE_API_KEY` đã đúng chưa
- Mở DevTools Console để xem lỗi chi tiết

---

## 📝 Notes

- Vercel tự động rebuild khi bạn push code mới lên GitHub
- Mỗi lần update env variables cần redeploy
- Production URL sẽ có dạng: `https://memorial-app-xxx.vercel.app`
