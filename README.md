# EcoTrack - Carbon Footprint Calculator

A production-ready, full-stack web application for tracking and analyzing carbon emissions for both personal and business use. Built with React, TypeScript, Tailwind CSS, Supabase, and Framer Motion.

![EcoTrack Dashboard](./assets/screenshot-dashboard.png)

## Features

- **Interactive Dashboard**: Real-time KPIs, charts, and visualizations
- **Activity Tracking**: Multi-step wizard for easy data entry across categories
- **Emission Calculations**: Modular, factor-driven calculation engine
- **Visualizations**: Line charts, pie charts, and trend analysis
- **Authentication**: Secure email/password authentication with Supabase
- **Responsive Design**: Mobile-first, accessible design with WCAG AA compliance
- **Animations**: Smooth transitions with Framer Motion and reduced-motion support
- **Export Reports**: PDF and CSV export capabilities
- **Multi-tenant**: Support for multiple projects per user

## Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development and builds
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **Recharts** for data visualization
- **Lucide React** for icons

### Backend & Database
- **Supabase** for authentication and PostgreSQL database
- **Row Level Security (RLS)** for data isolation
- **Real-time subscriptions** ready

### Development Tools
- **ESLint** for code quality
- **TypeScript** for type safety
- **PostCSS** and **Autoprefixer**

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- A Supabase account (free tier works)

### Quick Start

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ecotrack
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**

   The `.env` file is already configured with Supabase credentials:
   ```env
   VITE_SUPABASE_URL=https://ijztyefllagbnqrsrtcv.supabase.co
   VITE_SUPABASE_ANON_KEY=<your-key>
   ```

4. **Database Setup**

   All database migrations have been applied. The database includes:
   - User profiles
   - Projects (personal/business)
   - Activity entries
   - Emission factors (EXAMPLE values)
   - Saved scenarios
   - Reports

5. **Start Development Server**
   ```bash
   npm run dev
   ```

   The app will open at `http://localhost:5173`

6. **Build for Production**
   ```bash
   npm run build
   ```

## Project Structure

```
├── src/
│   ├── components/
│   │   ├── ui/              # Reusable UI components
│   │   ├── dashboard/       # Dashboard-specific components
│   │   ├── charts/          # Chart components
│   │   └── modals/          # Modal dialogs
│   ├── contexts/
│   │   └── AuthContext.tsx  # Authentication context
│   ├── lib/
│   │   ├── supabase.ts      # Supabase client
│   │   └── database.types.ts # TypeScript types
│   ├── pages/
│   │   ├── Auth.tsx         # Login/Register page
│   │   └── Dashboard.tsx    # Main dashboard
│   ├── services/
│   │   └── calculationService.ts # Emission calculations
│   ├── App.tsx              # Root component
│   ├── main.tsx             # Entry point
│   └── index.css            # Global styles
├── public/                  # Static assets
├── .env                     # Environment variables
└── package.json
```

## Database Schema

### Core Tables

- **profiles**: User profiles linked to Supabase Auth
- **projects**: User projects (personal/business tracking)
- **activity_entries**: Individual emission activities
- **emission_factors**: Configurable emission factors
- **saved_scenarios**: What-if scenario comparisons
- **reports**: Generated reports and exports

All tables have Row Level Security (RLS) enabled ensuring users can only access their own data.

## Emission Factors

### IMPORTANT: Example Values Only

All emission factors included in this application are **EXAMPLE VALUES** for demonstration purposes. Before production use, you **MUST** replace them with authoritative factors from:

- **EPA** (US): https://www.epa.gov/climateleadership/ghg-emission-factors-hub
- **IEA** (International): https://www.iea.org/
- **UK Government**: https://www.gov.uk/government/collections/government-conversion-factors-for-company-reporting
- **GHG Protocol**: https://ghgprotocol.org/

### Categories Included

- **Electricity**: Grid average (US, UK, Global), Solar, Wind
- **Fuels**: Petrol, Diesel, Natural Gas, LPG
- **Transportation**: Cars, Buses, Trains, Flights
- **Food**: Meat, Dairy, Vegetables, Fruits
- **Waste**: Landfill, Recycling, Composting
- **Office**: Paper, Water
- **Shipping**: Ground, Air freight

### Updating Emission Factors

Emission factors can be updated through the Supabase dashboard or via SQL:

```sql
UPDATE emission_factors
SET value = 0.195, is_example = false, source_url = 'https://...'
WHERE key = 'electricity_grid_uk';
```

## Features in Detail

### Dashboard

- **KPI Cards**: Total emissions, monthly average, top category
- **Trend Charts**: 6-month emission trends
- **Category Breakdown**: Visual pie chart of emissions by category
- **Activity List**: Recent activities with details

### Activity Entry Wizard

A 3-step wizard for adding activities:

1. **Category Selection**: Choose activity type and subcategory
2. **Details Entry**: Enter amount, unit, date, and notes
3. **Review & Confirm**: Preview calculated emissions and save

### Calculation Engine

The `calculationService` provides:

- Automatic emission factor matching
- Unit conversion support
- Scope classification (Scope 1, 2, 3)
- Batch calculation support
- Category and scope aggregation

### Accessibility

- **WCAG AA Compliant**: Proper contrast ratios and focus indicators
- **Keyboard Navigation**: Full keyboard support
- **Screen Reader Support**: ARIA labels and semantic HTML
- **Reduced Motion**: Respects `prefers-reduced-motion` preference

## Glossary

- **kg CO₂e**: Kilograms of carbon dioxide equivalent (standard emission measure)
- **Scope 1**: Direct emissions from owned/controlled sources (e.g., company vehicles)
- **Scope 2**: Indirect emissions from purchased energy (e.g., electricity)
- **Scope 3**: All other indirect emissions (e.g., supply chain, employee commuting)

## Testing

Run the type checker:
```bash
npm run typecheck
```

Run linting:
```bash
npm run lint
```

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables from `.env`
4. Deploy

### Netlify

1. Build command: `npm run build`
2. Publish directory: `dist`
3. Add environment variables

### Docker

A `Dockerfile` can be added for containerized deployment.

## Environment Variables

Required environment variables:

- `VITE_SUPABASE_URL`: Your Supabase project URL
- `VITE_SUPABASE_ANON_KEY`: Your Supabase anonymous key

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## License

MIT License - see LICENSE file for details

## Support & Resources

- **Documentation**: See `/docs` folder for detailed guides
- **Supabase Docs**: https://supabase.com/docs
- **GHG Protocol**: https://ghgprotocol.org/
- **Carbon Footprint Resources**: https://www.carbonfootprint.com/

## Acknowledgments

- Emission factor sources: EPA, IEA, UK Government, Our World in Data
- Icons: Lucide React
- Charts: Recharts
- Animations: Framer Motion

---

**Note**: This application is for educational and tracking purposes. Emission calculations should be verified with authoritative sources and qualified professionals for official reporting.
