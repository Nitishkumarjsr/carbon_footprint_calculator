# Changelog

All notable changes to EcoTrack will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2025-10-25

### Added

#### Core Features
- Full-stack carbon footprint tracking application
- User authentication with Supabase (email/password)
- Multi-project support (personal and business)
- Activity entry wizard with 3-step process
- Real-time emission calculations
- Interactive dashboard with KPIs and visualizations

#### UI Components
- Reusable component library (Button, Card, Input, Select, Modal, Stepper)
- Responsive design with mobile-first approach
- Glassmorphism card design with backdrop blur
- Smooth animations with Framer Motion
- WCAG AA accessibility compliance
- Reduced motion support for accessibility

#### Data Visualization
- Line chart for emissions over time (6-month view)
- Pie chart for category breakdown
- KPI cards with trend indicators
- Interactive tooltips and legends

#### Calculation Engine
- Modular emission factor system
- Support for multiple categories: electricity, fuel, transport, food, waste, office, shipping
- Unit conversion support
- GHG Protocol scope classification (Scope 1, 2, 3)
- Batch calculation support
- Category and scope aggregation

#### Export Functionality
- CSV export with detailed activity breakdown
- PDF export with formatted reports
- Summary statistics and category breakdowns

#### Database
- PostgreSQL with Supabase
- Row Level Security (RLS) for data isolation
- 6 core tables: profiles, projects, activity_entries, emission_factors, saved_scenarios, reports
- Automated timestamps and triggers
- Example emission factors for 40+ activities

#### Developer Experience
- TypeScript throughout
- ESLint and Prettier configuration
- Comprehensive type definitions
- Modular service architecture
- Clear separation of concerns

#### Documentation
- Comprehensive README with setup instructions
- GETTING_STARTED quick guide
- DEPLOYMENT guide for multiple platforms
- Inline code comments
- Emission factor source references

#### Deployment
- Dockerfile for containerization
- nginx configuration for production
- docker-compose for local development
- Vercel, Netlify, Railway deployment guides
- GitHub Actions CI/CD example

### Example Data

#### Emission Factors (ALL EXAMPLE VALUES)
- Electricity: Grid (US, UK, Global), Solar, Wind
- Fuels: Petrol, Diesel, Natural Gas, LPG
- Transportation: Cars (petrol, diesel, electric, hybrid), Bus, Train, Subway, Flights
- Food: Meats, Dairy, Vegetables, Fruits
- Waste: Landfill, Recycling, Composting, Incineration
- Office: Paper, Water
- Shipping: Ground, Air freight

### Known Limitations

- No offline support (PWA planned for future)
- No dark mode toggle (responsive to system preference)
- Limited to 50 activities in PDF export
- No real-time collaboration features
- No mobile native apps

### Security

- Environment variables for sensitive data
- Supabase RLS policies on all tables
- Secure authentication with JWT
- HTTPS enforcement in production
- Input validation and sanitization

### Performance

- Code splitting with Vite
- Lazy loading of heavy components
- Optimized bundle size
- CDN-ready static assets
- Gzip compression enabled

### Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari 14+, Chrome Android 90+)

---

## Future Roadmap

### v1.1.0 (Planned)
- [ ] Scenario comparison tool
- [ ] Goal setting and tracking
- [ ] Reduction suggestions engine
- [ ] Multi-language support (i18n)
- [ ] Dark mode toggle

### v1.2.0 (Planned)
- [ ] Map visualization for travel
- [ ] CSV import for bulk activities
- [ ] API for third-party integrations
- [ ] Advanced filtering and search
- [ ] Custom emission factors per project

### v2.0.0 (Future)
- [ ] PWA support with offline mode
- [ ] Real-time collaboration
- [ ] Mobile apps (React Native)
- [ ] AI-powered recommendations
- [ ] Carbon offset marketplace integration

---

For detailed release notes and migration guides, see individual version tags.
