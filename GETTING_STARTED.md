# Getting Started with EcoTrack

This guide will help you get EcoTrack running locally in just 6 steps.

## Prerequisites

- Node.js 18 or higher
- npm or yarn
- A web browser

## 6 Quick Steps

### 1. Install Dependencies

```bash
npm install
```

This installs all required packages including React, TypeScript, Tailwind CSS, Supabase, Framer Motion, and Recharts.

### 2. Verify Environment Setup

Check that your `.env` file contains:

```env
VITE_SUPABASE_URL=https://ijztyefllagbnqrsrtcv.supabase.co
VITE_SUPABASE_ANON_KEY=<your-key>
```

These are already configured for the project.

### 3. Start the Development Server

```bash
npm run dev
```

The application will start at `http://localhost:5173`

### 4. Create an Account

1. Open the app in your browser
2. Click "Don't have an account? Sign up"
3. Enter your name, email, and password
4. Click "Sign Up"

A default project will be created automatically.

### 5. Add Your First Activity

1. Click the "Add Activity" button
2. Choose a category (e.g., "Electricity")
3. Enter the amount and unit (e.g., 100 kWh)
4. Select the date
5. Review the calculated emissions
6. Click "Save Activity"

### 6. Explore the Dashboard

View your carbon footprint with:
- Total emissions KPI
- Monthly averages
- Trend charts showing emissions over time
- Category breakdown pie chart

## Running Tests

Check TypeScript types:
```bash
npm run typecheck
```

Run the linter:
```bash
npm run lint
```

## Building for Production

Create a production build:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Next Steps

- **Update Emission Factors**: Replace example values with authoritative factors for your region
- **Add More Activities**: Track electricity, transportation, food, and waste
- **Explore Categories**: Try different activity types and subcategories
- **Export Data**: Generate reports (CSV/PDF export functionality ready to implement)
- **Customize**: Modify emission factors in the Supabase dashboard

## Troubleshooting

### Port Already in Use

If port 5173 is busy:
```bash
npm run dev -- --port 3000
```

### Database Connection Issues

1. Check `.env` file has correct Supabase credentials
2. Verify internet connection
3. Check Supabase project status at https://supabase.com/dashboard

### Build Errors

Clear cache and reinstall:
```bash
rm -rf node_modules dist
npm install
npm run build
```

## Project Structure Quick Reference

```
src/
├── components/     # Reusable UI components
├── pages/          # Auth and Dashboard pages
├── services/       # Business logic (calculations)
├── contexts/       # React contexts (auth)
├── lib/            # Supabase client and types
└── index.css       # Global styles
```

## Key Features to Try

1. **Multi-step Wizard**: Add activities through an intuitive 3-step process
2. **Real-time Calculations**: See emissions calculated instantly
3. **Visual Analytics**: Interactive charts with hover details
4. **Project Management**: Create multiple projects for different tracking needs
5. **Responsive Design**: Works on desktop, tablet, and mobile

## Getting Help

- Check the main [README.md](./README.md) for detailed documentation
- Review emission factor sources in the database
- Consult the [Supabase documentation](https://supabase.com/docs)

## Important Reminders

⚠️ **Emission Factors**: All included emission factors are EXAMPLE VALUES. Replace with authoritative sources before production use.

📊 **Data Accuracy**: For official carbon reporting, consult with qualified environmental professionals.

🔒 **Security**: Never commit real API keys or secrets to version control.

---

**Ready to track your carbon footprint? Start with Step 1!**
