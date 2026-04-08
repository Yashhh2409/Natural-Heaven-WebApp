# 🍃 Natural Heaven — Hotel Management System

A full-stack hotel room management web app for **Natural Heaven, Bondarwadi, Mahabaleshwar**.

Built with React + Vite, Supabase, Cloudinary, and Chart.js. Mobile-first, dark/light mode, PWA-ready.

---

## 🚀 Quick Setup (5 steps)

### Step 1 — Install dependencies

```bash
npm install
```

---

### Step 2 — Set up Supabase

1. Go to [supabase.com](https://supabase.com) and create a free project
2. In the SQL Editor, paste and run the entire contents of **`supabase-schema.sql`**
3. Go to **Authentication → Users** and create the owner account manually:
   - Click **"Add User"**
   - Enter your email and a strong password
4. Copy your **Project URL** and **anon/public key** from **Project Settings → API**

---

### Step 3 — Set up Cloudinary

1. Go to [cloudinary.com](https://cloudinary.com) and create a free account
2. In the Dashboard, note your **Cloud Name**
3. Go to **Settings → Upload → Upload Presets**
4. Click **"Add upload preset"**, set **Signing Mode = Unsigned**, save it
5. Note the **Upload Preset Name**

---

### Step 4 — Configure environment variables

Copy `.env.example` to `.env` and fill in your values:

```bash
cp .env.example .env
```

```env
VITE_SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIs...
VITE_CLOUDINARY_CLOUD_NAME=your_cloud_name
VITE_CLOUDINARY_UPLOAD_PRESET=your_preset_name
```

---

### Step 5 — Run the app

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) and sign in with your Supabase owner credentials.

---

## 🌐 Deploy to Vercel

1. Push this project to GitHub
2. Go to [vercel.com](https://vercel.com) → **New Project** → Import your repo
3. Add all 4 environment variables in the Vercel project settings
4. Deploy — Vercel auto-detects Vite and builds correctly

The `vercel.json` file handles SPA routing (no 404 on refresh).

---

## 📱 Features

| Feature | Description |
|---|---|
| 🏠 Dashboard | Stats, arrivals chart, room status grid, recent guests |
| ✅ Check-in | 3-step form: Room selection → Guest details → Confirm |
| 🛏️ Rooms | Add, edit, delete rooms. Manual status control |
| 👥 Guests | Search, filter, full guest profiles with ID/photo |
| 🍽️ Food Orders | Add food per booking, meal types, running total |
| 🧾 Billing | Itemized bill, print/PDF, mark paid/partial |
| 📊 Reports | Revenue charts, Excel & PDF export |
| ⚙️ Settings | Hotel info, bulk rate updates, password change |

---

## 📐 Tech Stack

- **Frontend:** React 18 + Vite + React Router v6
- **Styling:** Tailwind CSS (dark mode via `class` strategy)
- **Database + Auth:** Supabase (PostgreSQL + Auth)
- **File Storage:** Cloudinary (unsigned uploads)
- **Charts:** Chart.js + react-chartjs-2
- **PDF:** jsPDF + jspdf-autotable
- **Excel:** SheetJS (xlsx)
- **Forms:** react-hook-form + zod
- **Notifications:** react-hot-toast
- **Icons:** lucide-react
- **Deploy:** Vercel

---

## 📁 Project Structure

```
src/
  components/
    layout/       Sidebar, BottomNav, MobileDrawer, Topbar, Layout
    ui/           Spinner, EmptyState, Modal, BottomSheet, Badge, StatCard, RoomPill, Lightbox
    ErrorBoundary.jsx
    PrivateRoute.jsx
  pages/          Login, Dashboard, CheckIn, Rooms, Guests, GuestDetail,
                  CurrentGuests, FoodManagement, Billing, Reports, Settings, NotFound
  hooks/          useRooms, useGuests, useBookings, useFoodOrders, useDashboardStats
  lib/            supabase.js, cloudinary.js, formatters.js, validators.js, exportPdf.js, exportExcel.js
  context/        AuthContext.jsx, ThemeContext.jsx
  App.jsx
  main.jsx
  index.css
```

---

## 🔐 Security Notes

- All Supabase tables have **Row Level Security** enabled
- Only authenticated users can access any data
- The owner account is created once manually — no public signup
- Cloudinary uploads use unsigned presets (no secret key in frontend)

---

## 🐛 Troubleshooting

| Issue | Fix |
|---|---|
| "Unable to reach server" | Check Supabase URL/key in `.env` |
| Login fails | Verify user exists in Supabase Auth dashboard |
| Images not uploading | Verify Cloudinary cloud name + unsigned preset name |
| Charts not showing | Run `npm install` — chart.js may be missing |
| 404 on page refresh (Vercel) | `vercel.json` handles this — redeploy if needed |

---

*Natural Heaven Hotel Management System — v1.0*
