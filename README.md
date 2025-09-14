# CRM System - Production Ready Next.js Application

A comprehensive Client Relationship Management system built with Next.js, Supabase, and modern web technologies.

## 🚀 Features

- **Authentication**: Email/password + magic link login with role-based access
- **Client CRM**: Full CRUD operations for client management
- **Form Submissions**: Contact, RFQ, and newsletter forms with email notifications
- **Content Management**: Admin panel for editing website content
- **Analytics**: Google Analytics 4 integration
- **Responsive Design**: Mobile-first design with TailwindCSS and ShadCN UI

## 🛠 Tech Stack

- **Frontend**: Next.js 15 (App Router), TypeScript, TailwindCSS, ShadCN UI
- **Backend**: Supabase (PostgreSQL, Auth, APIs, Storage)
- **Email**: Resend API for form notifications
- **Analytics**: Google Analytics 4
- **Deployment**: Vercel

## 📋 Prerequisites

Before you begin, ensure you have:

1. **Supabase Account**: Create a new project at [supabase.com](https://supabase.com)
2. **Resend Account**: Sign up at [resend.com](https://resend.com) for email notifications
3. **Google Analytics**: Set up GA4 property for analytics
4. **Vercel Account**: For deployment

## 🚀 Quick Start

### 1. Clone and Install

```bash
git clone <your-repo-url>
cd zee-crm
npm install
```

### 2. Environment Setup

Create a `.env.local` file in the root directory:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

# Resend Configuration
RESEND_API_KEY=your_resend_api_key

# Google Analytics
NEXT_PUBLIC_GA_ID=your_google_analytics_id

# App Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 3. Database Setup

1. Go to your Supabase project dashboard
2. Navigate to SQL Editor
3. Run the SQL commands from `supabase-schema.sql` to create the database schema

### 4. Development

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see the application.

## 🗄 Database Schema

The application uses the following main tables:

- **profiles**: User profiles with role-based access
- **clients**: Client information and status tracking
- **form_submissions**: Contact, RFQ, and newsletter submissions
- **content**: Editable website content (homepage, FAQ, resources)

## 🔐 Authentication

- **User Registration**: Email/password signup with email confirmation
- **Magic Link**: Passwordless authentication via email
- **Role-based Access**: Admin and user roles with different permissions

## 📧 Email Integration

Form submissions automatically trigger email notifications via Resend:

- Contact form submissions
- RFQ (Request for Quote) submissions
- Newsletter signups

## 🎨 UI Components

Built with ShadCN UI components:
- Button, Input, Label, Card
- Dialog, Dropdown Menu, Select
- Table, Badge, Form components

## 📊 Analytics

Google Analytics 4 integration tracks:
- Page views
- User interactions
- Form submissions
- Custom events

## 🚀 Deployment

### Vercel Deployment

1. **Connect Repository**: Link your GitHub repository to Vercel
2. **Environment Variables**: Add all environment variables in Vercel dashboard
3. **Deploy**: Vercel will automatically deploy on push to main branch

### Environment Variables for Production

Add these in your Vercel project settings:

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
RESEND_API_KEY=your_resend_api_key
NEXT_PUBLIC_GA_ID=your_google_analytics_id
NEXT_PUBLIC_APP_URL=https://your-domain.vercel.app
```

## 🔧 Configuration

### Supabase Setup

1. Create a new Supabase project
2. Get your project URL and anon key from Settings > API
3. Get service role key from Settings > API (keep this secret)
4. Run the SQL schema to create tables and policies

### Resend Setup

1. Sign up for Resend account
2. Verify your domain or use the test domain
3. Get your API key from the dashboard
4. Update the email sender in `src/lib/resend.ts`

### Google Analytics Setup

1. Create a GA4 property
2. Get your Measurement ID (format: G-XXXXXXXXXX)
3. Add it to your environment variables

## 📱 Features Overview

### Public Pages
- Landing page with contact forms
- Authentication pages (login/signup)
- Responsive design for all devices

### Dashboard (Authenticated Users)
- Client management (CRUD operations)
- Form submissions viewer
- Recent activity overview

### Admin Panel
- Content management system
- User and form statistics
- System administration tools

## 🛡 Security

- Row Level Security (RLS) enabled on all Supabase tables
- Role-based access control
- Secure API routes with proper validation
- Environment variable protection

## 📈 Performance

- Next.js App Router for optimal performance
- Server-side rendering and static generation
- Optimized images and fonts
- Minimal bundle size with tree shaking

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Check the documentation
- Review the code comments
- Open an issue on GitHub

---

Built with ❤️ using Next.js, Supabase, and modern web technologies.