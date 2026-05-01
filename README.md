# HostelFinder - PG & Hostel Finder in Pune

A modern, responsive web application for discovering and listing hostels and PGs in Pune. Built with React, Tailwind CSS, and Supabase.

## 🚀 Tech Stack

- **React 18** (Vite) - UI framework
- **Tailwind CSS v3** - Utility-first styling
- **Supabase** - Auth, Database, Storage, Realtime
- **React Router v6** - Client-side routing
- **Lucide React** - Premium icons
- **Context API** - State management

## ✨ Features

### Core
- 🔐 User authentication (Email/Password + Google OAuth)
- 🏠 Browse PG/Hostel listings with filters & sort
- 📍 Search by Pune location (Wakad, Hinjewadi, Kothrud, etc.)
- 🔍 Filter by price, gender, amenities, nearby colleges
- ❤️ Save/bookmark favorite listings
- 📝 Add your own PG listing as an owner
- 📊 User dashboard (favorites, my listings)

### Bonus
- 🌙 Dark mode toggle
- 💬 Real-time chat with owners (Supabase Realtime)
- 🎓 Nearby colleges filter (PCCOE, DY Patil, MIT, etc.)
- ⭐ Reviews and ratings system
- 🛡️ Admin panel for managing listings/users

## 📁 Project Structure

```
src/
├── components/     # Reusable UI components
│   ├── layout/     # Navbar, Footer, Layout
│   ├── home/       # Hero, LocationCards, FeaturedListings
│   ├── listings/   # ListingCard, Grid, Filters, Sort
│   ├── detail/     # ImageGallery, Amenities, Map, Reviews
│   ├── forms/      # AddListingForm, ImageUploader
│   ├── chat/       # ChatWindow, ChatMessage
│   └── ui/         # Reusable primitives
├── pages/          # Route pages
├── context/        # Auth, Theme, Favorites contexts
├── hooks/          # Custom hooks (useListings, useChat)
├── services/       # Supabase config
└── utils/          # Constants, helpers
```

## 🛠️ Setup Instructions

### 1. Install dependencies
```bash
npm install
```

### 2. Supabase Setup
1. Go to [Supabase Dashboard](https://supabase.com/dashboard)
2. Create a new project
3. Run the following SQL in the **SQL Editor** to create the required tables:

```sql
-- Profiles table (extends auth.users)
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT,
  display_name TEXT,
  photo_url TEXT,
  role TEXT DEFAULT 'user',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Listings table
CREATE TABLE listings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  price INTEGER NOT NULL,
  location TEXT NOT NULL,
  address TEXT,
  gender TEXT NOT NULL,
  amenities TEXT[] DEFAULT '{}',
  "nearbyColleges" TEXT[] DEFAULT '{}',
  images TEXT[] DEFAULT '{}',
  "ownerId" TEXT,
  "ownerName" TEXT,
  "ownerContact" TEXT,
  rating NUMERIC DEFAULT 0,
  "reviewCount" INTEGER DEFAULT 0,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Favorites table
CREATE TABLE favorites (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  listing_id TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, listing_id)
);

-- Messages table (for chat)
CREATE TABLE messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  chat_id TEXT NOT NULL,
  text TEXT NOT NULL,
  sender_id UUID REFERENCES auth.users(id),
  sender_name TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Reviews table
CREATE TABLE reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  listing_id TEXT NOT NULL,
  user_id UUID REFERENCES auth.users(id),
  user_name TEXT,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE listings ENABLE ROW LEVEL SECURITY;
ALTER TABLE favorites ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Public profiles" ON profiles FOR SELECT USING (true);
CREATE POLICY "Users update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users insert own profile" ON profiles FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "Public listings" ON listings FOR SELECT USING (true);
CREATE POLICY "Authenticated users insert listings" ON listings FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Owners update listings" ON listings FOR UPDATE USING (auth.uid()::text = "ownerId");

CREATE POLICY "Users manage own favorites" ON favorites FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Public messages" ON messages FOR SELECT USING (true);
CREATE POLICY "Authenticated send messages" ON messages FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Public reviews" ON reviews FOR SELECT USING (true);
CREATE POLICY "Authenticated add reviews" ON reviews FOR INSERT WITH CHECK (auth.role() = 'authenticated');

-- Enable Realtime for messages
ALTER publication supabase_realtime ADD TABLE messages;
```

4. **Enable Google Auth** (optional): Go to Authentication → Providers → Google and configure with your OAuth credentials.
5. **Create Storage Bucket**: Go to Storage → Create bucket "listing-images" (public).

### 3. Environment Variables
Create a `.env` file in the project root (copy from `.env.example`):
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
VITE_GOOGLE_MAPS_API_KEY=your-maps-key  # Optional
VITE_ADMIN_EMAIL=admin@hostelfinder.com
```

### 4. Run Development Server
```bash
npm run dev
```

### 5. Build for Production
```bash
npm run build
```

## 👤 Admin Access

The admin panel is accessible at `/admin`. To set a user as admin:
1. Set the `VITE_ADMIN_EMAIL` in your `.env` file
2. Sign up with that email
3. The user will automatically be assigned the "admin" role in the profiles table

## 📱 Pages

| Page | Route | Auth Required |
|------|-------|---------------|
| Home | `/` | No |
| Listings | `/listings` | No |
| Property Detail | `/listing/:id` | No |
| Login | `/login` | No |
| Sign Up | `/signup` | No |
| Dashboard | `/dashboard` | Yes |
| Add Listing | `/add-listing` | Yes |
| Chat | `/chat` | Yes |
| Admin | `/admin` | Yes (Admin only) |

## 🎨 Design System

- **Colors**: Indigo primary, Slate/Gray neutrals
- **Dark Mode**: Full dark mode support with class-based toggling
- **Cards**: Rounded-2xl, elevated shadows, hover effects
- **Animations**: Fade-in, slide-up, scale-in transitions
- **Font**: Inter (Google Fonts)

## 📝 Note

The app comes pre-loaded with **10 sample listings** for demo purposes. These will display when Supabase tables are empty or unavailable. Once you connect Supabase and add real listings, the demo data is replaced automatically.

## License

MIT
