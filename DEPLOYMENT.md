# Deployment Guide

This guide will help you deploy your CRM system to production.

## 🚀 Prerequisites

Before deploying, ensure you have:

1. **Supabase Project**: Create a new project at [supabase.com](https://supabase.com)
2. **Resend Account**: Sign up at [resend.com](https://resend.com) for email notifications
3. **Google Analytics**: Set up GA4 property for analytics
4. **Vercel Account**: For deployment
5. **Domain (Optional)**: For custom domain setup

## 📋 Step-by-Step Deployment

### 1. Supabase Setup

1. **Create New Project**
   - Go to [supabase.com](https://supabase.com)
   - Click "New Project"
   - Choose your organization
   - Enter project name: "zee-crm"
   - Set a strong database password
   - Choose a region close to your users

2. **Configure Database**
   - Go to SQL Editor in your Supabase dashboard
   - Copy and paste the contents of `supabase-schema.sql`
   - Run the SQL to create tables and policies

3. **Get API Keys**
   - Go to Settings > API
   - Copy your Project URL and anon public key
   - Copy your service_role key (keep this secret!)

### 2. Resend Setup

1. **Create Account**
   - Sign up at [resend.com](https://resend.com)
   - Verify your email address

2. **Get API Key**
   - Go to API Keys in your dashboard
   - Create a new API key
   - Copy the key (starts with `re_`)

3. **Domain Setup (Optional)**
   - Add your domain in Domains section
   - Follow DNS verification steps
   - Update the sender email in `src/lib/resend.ts`

### 3. Google Analytics Setup

1. **Create GA4 Property**
   - Go to [analytics.google.com](https://analytics.google.com)
   - Create a new property
   - Choose "Web" platform
   - Enter your website URL

2. **Get Measurement ID**
   - Go to Admin > Data Streams
   - Click on your web stream
   - Copy the Measurement ID (format: G-XXXXXXXXXX)

### 4. Vercel Deployment

1. **Connect Repository**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Choose "zee-crm" repository

2. **Configure Environment Variables**
   In Vercel dashboard, go to Settings > Environment Variables and add:

   ```
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
   RESEND_API_KEY=re_your-resend-key
   NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
   NEXT_PUBLIC_APP_URL=https://your-domain.vercel.app
   ```

3. **Deploy**
   - Click "Deploy"
   - Vercel will build and deploy your application
   - Your app will be available at `https://your-project.vercel.app`

### 5. Domain Setup (Optional)

1. **Add Custom Domain**
   - In Vercel dashboard, go to Settings > Domains
   - Add your custom domain
   - Follow DNS configuration instructions

2. **Update Environment Variables**
   - Update `NEXT_PUBLIC_APP_URL` to your custom domain
   - Redeploy the application

## 🔧 Post-Deployment Configuration

### 1. Create Admin User

1. **Sign Up**
   - Go to your deployed application
   - Click "Sign Up"
   - Create an account with your admin email

2. **Make User Admin**
   - Go to Supabase dashboard > Table Editor
   - Open the `profiles` table
   - Find your user record
   - Change the `role` from `user` to `admin`
   - Save the changes

### 2. Configure Email Templates

Update email templates in `src/lib/resend.ts`:

```typescript
export async function sendEmail({ to, subject, html }: EmailData) {
  try {
    const { data, error } = await resend.emails.send({
      from: 'noreply@yourdomain.com', // Update this
      to,
      subject,
      html,
    })
    // ... rest of the code
  }
}
```

### 3. Test All Features

1. **Authentication**
   - Test user registration
   - Test login with password
   - Test magic link login

2. **Client Management**
   - Add a new client
   - Edit client information
   - Delete a client

3. **Forms**
   - Submit contact form
   - Submit RFQ form
   - Subscribe to newsletter
   - Check email notifications

4. **Admin Panel**
   - Access admin dashboard
   - Edit content
   - View form submissions

## 🔍 Monitoring & Maintenance

### 1. Monitor Performance
- Check Vercel analytics for performance metrics
- Monitor Google Analytics for user behavior
- Check Supabase logs for any errors

### 2. Regular Backups
- Supabase automatically backs up your database
- Consider exporting data periodically
- Monitor storage usage

### 3. Security Updates
- Keep dependencies updated
- Monitor for security vulnerabilities
- Review access logs regularly

## 🚨 Troubleshooting

### Common Issues

1. **Build Failures**
   - Check environment variables are set correctly
   - Verify all required dependencies are installed
   - Check for TypeScript errors

2. **Authentication Issues**
   - Verify Supabase URL and keys are correct
   - Check RLS policies are properly configured
   - Ensure email confirmation is working

3. **Email Not Working**
   - Verify Resend API key is correct
   - Check domain verification status
   - Monitor Resend dashboard for delivery issues

4. **Database Errors**
   - Check Supabase logs
   - Verify table schemas match the SQL file
   - Ensure RLS policies are enabled

### Getting Help

- Check the application logs in Vercel dashboard
- Review Supabase logs in the dashboard
- Check Resend delivery logs
- Review the README.md for configuration details

## 📈 Scaling Considerations

As your application grows:

1. **Database Optimization**
   - Add database indexes for frequently queried fields
   - Consider connection pooling
   - Monitor query performance

2. **Caching**
   - Implement Redis for session storage
   - Add CDN for static assets
   - Consider edge caching

3. **Monitoring**
   - Set up error tracking (Sentry)
   - Add performance monitoring
   - Implement uptime monitoring

---

Your CRM system is now ready for production! 🎉

