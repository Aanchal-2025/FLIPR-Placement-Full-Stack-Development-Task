# Complete VS Code Setup Guide

## Prerequisites
Install these before starting:
1. **Node.js** (v18 or higher) - https://nodejs.org/
2. **VS Code** - https://code.visualstudio.com/
3. **Git** - https://git-scm.com/

## Step 1: Download & Setup Project

### Option A: Download from v0
1. Click the **three dots** (•••) in top right of v0 interface
2. Select **"Download ZIP"**
3. Extract the ZIP file to a folder
4. Open VS Code → **File** → **Open Folder** → Select the extracted folder

### Option B: Clone from GitHub (if published)
```bash
git clone <your-repository-url>
cd <project-folder>
```

## Step 2: Install Dependencies

Open VS Code Terminal (**View** → **Terminal** or Ctrl+`) and run:

```bash
npm install
```

This installs all required packages (Next.js, React, Tailwind CSS, Supabase, etc.)

## Step 3: Setup Environment Variables

1. Create a `.env.local` file in the root folder
2. Add your environment variables:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here
```

**How to get Supabase credentials:**
- Go to https://supabase.com/dashboard
- Select your project (or create new one)
- Go to **Settings** → **API**
- Copy **Project URL** and **anon/public key**

## Step 4: Setup Database (Backend)

### Method 1: Using Supabase Dashboard (Recommended)

1. **Open Supabase Dashboard**
   - Go to https://supabase.com/dashboard
   - Select your project
   - Click **SQL Editor** in left sidebar

2. **Run Database Scripts**
   - Open `scripts/01-create-tables.sql` in VS Code
   - **Copy all content**
   - **Paste** in Supabase SQL Editor
   - Click **RUN** button
   
3. **Add Sample Data**
   - Open `scripts/02-seed-data.sql` in VS Code
   - **Copy all content**
   - **Paste** in Supabase SQL Editor
   - Click **RUN** button

4. **Verify Tables Created**
   - Click **Table Editor** in left sidebar
   - You should see: `projects`, `clients`, `contact_forms`, `newsletter_subscriptions`

### Method 2: Using VS Code Terminal

Install Supabase CLI:
```bash
npm install -g supabase
```

Login to Supabase:
```bash
supabase login
```

Link your project:
```bash
supabase link --project-ref your-project-ref
```

Run migrations:
```bash
supabase db push
```

## Step 5: Run the Development Server

In VS Code Terminal, run:

```bash
npm run dev
```

Your website will be available at: **http://localhost:3000**

## Step 6: Test Everything

1. **Landing Page**: http://localhost:3000
   - Check hero section, services, projects, testimonials
   
2. **Admin Panel**: http://localhost:3000/admin
   - Add new projects
   - Add new clients
   - View contact submissions
   - View newsletter subscriptions

3. **Test Forms**
   - Fill consultation form on homepage
   - Subscribe to newsletter
   - Check admin panel to see submissions

## Project Structure

```
your-project/
├── app/
│   ├── page.tsx              # Main landing page
│   ├── layout.tsx            # Root layout
│   ├── globals.css           # Global styles
│   ├── admin/
│   │   └── page.tsx          # Admin dashboard
│   └── api/                  # Backend API routes
│       ├── projects/
│       ├── clients/
│       ├── contact/
│       └── newsletter/
├── components/
│   ├── header.tsx            # Navigation header
│   ├── hero-section.tsx      # Hero with form
│   ├── services-section.tsx  # Services grid
│   ├── projects-section.tsx  # Projects showcase
│   ├── clients-section.tsx   # Client testimonials
│   ├── contact-section.tsx   # Contact form
│   ├── newsletter-section.tsx # Newsletter signup
│   ├── footer.tsx            # Footer
│   └── admin/                # Admin components
├── lib/
│   └── supabase/
│       ├── client.ts         # Browser Supabase client
│       └── server.ts         # Server Supabase client
├── scripts/
│   ├── 01-create-tables.sql  # Database schema
│   └── 02-seed-data.sql      # Sample data
└── public/                   # Static assets

```

## Backend Architecture

### Database Tables

1. **projects**
   - id, name, description, category, location, image_url, created_at

2. **clients**
   - id, name, designation, description, image_url, created_at

3. **contact_forms**
   - id, full_name, email, mobile, area_city, created_at

4. **newsletter_subscriptions**
   - id, email, created_at

### API Endpoints

All located in `app/api/`:

- **GET /api/projects** - Fetch all projects
- **POST /api/projects** - Create new project
- **GET /api/clients** - Fetch all clients
- **POST /api/clients** - Create new client
- **POST /api/contact** - Submit contact form
- **POST /api/newsletter** - Subscribe to newsletter

### How Backend Works

1. **Frontend forms** submit data via fetch() to API routes
2. **API routes** (`app/api/*/route.ts`) receive requests
3. **Supabase client** connects to database
4. **Data is stored** in PostgreSQL tables
5. **Response sent** back to frontend

## Useful VS Code Extensions

Install these for better development:

1. **ES7+ React/Redux/React-Native snippets** - Fast React coding
2. **Tailwind CSS IntelliSense** - Tailwind autocomplete
3. **Prettier** - Code formatting
4. **ESLint** - Code linting
5. **GitLens** - Git integration

## Common Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint

# Format code
npm run format
```

## Troubleshooting

### "Module not found" errors
```bash
rm -rf node_modules
rm package-lock.json
npm install
```

### Supabase connection issues
- Verify `.env.local` has correct credentials
- Check if Supabase project is active
- Ensure database tables are created

### Port 3000 already in use
```bash
# Kill process on port 3000
npx kill-port 3000
# Or use different port
npm run dev -- -p 3001
```

### Images not loading
- Ensure images are in `public/` folder
- Check file paths are correct
- Restart dev server after adding images

## Deployment to Vercel

1. Push code to GitHub
2. Go to https://vercel.com
3. Click **New Project**
4. Import your GitHub repository
5. Add environment variables (same as `.env.local`)
6. Click **Deploy**

## Need Help?

- Check console for errors (F12 in browser)
- Check VS Code terminal for server errors
- Review Supabase logs in dashboard
- Check this guide's troubleshooting section

## Next Steps

1. Customize colors in `app/globals.css`
2. Add your own images to `public/`
3. Update text content in components
4. Add more features in admin panel
5. Deploy to production!
