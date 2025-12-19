# Real Hub - Real Estate Landing Page & Admin Panel

A full-stack Next.js application for real estate consultation, design, and marketing services. Features a responsive landing page and comprehensive admin panel for managing projects, clients, contact forms, and newsletter subscriptions.

## Features

### Landing Page
- **Hero Section** with consultation form
- **Services Section** showcasing ROI, Design, and Marketing capabilities
- **Projects Showcase** dynamically loaded from database
- **Client Testimonials** with reviews and ratings
- **Contact Form** for lead generation
- **Newsletter Subscription** for email collection
- Responsive design with mobile-first approach

### Admin Panel (`/admin`)
- **Project Management**: Add and view projects with images, names, and descriptions
- **Client Management**: Add client testimonials with photos and designations
- **Contact Forms Viewer**: View all contact form submissions
- **Newsletter Viewer**: View all newsletter subscriptions

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Database**: Supabase (PostgreSQL)
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **TypeScript**: Full type safety
- **Deployment**: Vercel-ready

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Supabase account and project

### Installation

1. Clone the repository
```bash
git clone <your-repo-url>
cd <project-folder>
```

2. Install dependencies (automatically handled by Next.js)

3. Set up Supabase integration:
   - Connect Supabase integration in the v0 sidebar
   - Environment variables are automatically configured

4. Run database migrations:
   - Execute `scripts/01-create-tables.sql` to create tables
   - Execute `scripts/02-seed-data.sql` to add sample data

### Running Locally

The application runs automatically in v0's Next.js runtime. To deploy:

1. Click "Publish" in the v0 interface
2. Your app will be deployed to Vercel with all integrations configured

## Database Schema

### Projects Table
- `id`: UUID (Primary Key)
- `name`: Text (Project name)
- `description`: Text (Project description)
- `image_url`: Text (Project image URL)
- `created_at`: Timestamp

### Clients Table
- `id`: UUID (Primary Key)
- `name`: Text (Client name)
- `designation`: Text (Client role/title)
- `description`: Text (Testimonial)
- `image_url`: Text (Client photo URL)
- `created_at`: Timestamp

### Contact Forms Table
- `id`: UUID (Primary Key)
- `full_name`: Text
- `email`: Text
- `mobile_number`: Text
- `city`: Text
- `created_at`: Timestamp

### Newsletter Subscriptions Table
- `id`: UUID (Primary Key)
- `email`: Text (Unique)
- `created_at`: Timestamp

## API Routes

- `GET/POST /api/projects` - Manage projects
- `GET/POST /api/clients` - Manage client testimonials
- `GET/POST /api/contact` - Handle contact form submissions
- `GET/POST /api/newsletter` - Handle newsletter subscriptions

## Environment Variables

Required environment variables (automatically configured with Supabase integration):
- `NEXT_PUBLIC_SUPABASE_URL` - Your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Your Supabase anonymous key
- `NEXT_PUBLIC_SITE_URL` - Your site URL (optional, defaults to localhost:3000)

## Project Structure

```
├── app/
│   ├── api/              # API routes
│   ├── admin/            # Admin panel page
│   ├── page.tsx          # Landing page
│   ├── layout.tsx        # Root layout
│   └── globals.css       # Global styles
├── components/
│   ├── admin/            # Admin panel components
│   ├── ui/               # shadcn/ui components
│   ├── header.tsx        # Site header
│   ├── footer.tsx        # Site footer
│   └── *-section.tsx     # Landing page sections
├── lib/
│   └── supabase.ts       # Supabase client
└── scripts/              # Database migration scripts
```

## Deployment

This application is optimized for Vercel deployment:

1. Push code to GitHub/GitLab/Bitbucket
2. Import project in Vercel
3. Connect Supabase integration
4. Deploy

## Additional Features (Optional)

The following features can be added for bonus points:
- Image cropping when uploading from admin panel
- Image optimization with specific aspect ratios
- Advanced form validation
- Email notifications for form submissions

## License

This project was created as part of the FLIPR placement task.
