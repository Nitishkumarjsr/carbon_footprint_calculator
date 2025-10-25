# EcoTrack Features

Complete overview of all features in the EcoTrack Carbon Footprint Calculator.

## User Authentication

### Sign Up / Sign In
- Email and password authentication
- Secure session management with Supabase Auth
- Automatic profile creation on registration
- Password validation
- Clear error messaging

### Session Management
- Persistent sessions across browser refreshes
- Automatic token refresh
- Secure logout
- Protected routes

## Dashboard

### Key Performance Indicators (KPIs)
- **Total CO₂e**: Lifetime emissions across all activities
- **Monthly Average**: Average emissions per month
- **Top Category**: Highest emitting activity category
- Animated counter displays with spring animations
- Color-coded by category (emerald, teal, cyan)

### Visualizations

#### Emissions Over Time Chart
- Line chart showing 6-month emission trends
- Interactive tooltips with exact values
- Responsive design adapts to screen size
- Proper axis labels and grid
- Smooth animations on data updates

#### Category Breakdown Chart
- Pie chart showing emissions by category
- Percentage labels on segments
- Color-coded categories (6 distinct colors)
- Interactive legend
- Hover tooltips with detailed information

### Activity Management
- Quick access to add new activities
- Real-time dashboard updates after adding activities
- Empty state with call-to-action when no data exists

## Activity Entry Wizard

### Multi-Step Process

#### Step 1: Category Selection
- Choose main category (electricity, fuel, transport, food, waste, office, shipping)
- Select optional subcategory for detailed tracking
- Dynamic subcategory options based on main category
- Clear labels and descriptions

#### Step 2: Details Entry
- Amount input with validation (must be > 0)
- Unit selection (appropriate to category)
- Date picker for activity date
- Optional notes field for additional context
- Real-time input validation

#### Step 3: Review & Confirm
- Large, prominent display of calculated emissions
- Summary of all entered information
- Formatted date display
- Confirmation before saving

### Features
- Progress indicator showing current step
- Back/Next navigation
- Validation before proceeding
- Error handling with clear messages
- Smooth transitions between steps
- Keyboard navigation support

## Emission Calculations

### Calculation Engine

#### Supported Categories
1. **Electricity**
   - Grid electricity (US, UK, Global averages)
   - Renewable energy (Solar, Wind)
   - Unit: kWh

2. **Fuel**
   - Petrol/Gasoline
   - Diesel
   - Natural Gas
   - LPG
   - Units: Liters, kWh

3. **Transportation**
   - Cars (Petrol, Diesel, Electric, Hybrid)
   - Motorcycles
   - Bus
   - Train
   - Subway
   - Flights (Short, Medium, Long haul)
   - Units: Kilometers, Miles

4. **Food**
   - Meats (Beef, Lamb, Pork, Chicken)
   - Seafood
   - Dairy (Cheese, Milk)
   - Eggs
   - Grains (Rice)
   - Vegetables
   - Fruits
   - Unit: Kilograms

5. **Waste**
   - Landfill
   - Recycling (negative emissions)
   - Composting
   - Incineration
   - Unit: Kilograms

6. **Office**
   - Paper
   - Water
   - Units: kg, m³

7. **Shipping**
   - Ground freight
   - Air freight
   - Unit: kg·km

#### Calculation Features
- Automatic emission factor matching
- Unit conversion support
- Regional factor selection
- Scope classification (Scope 1, 2, 3)
- Batch calculation support
- Aggregation by category and scope

#### Emission Factors
- 40+ pre-loaded example factors
- Clearly marked as EXAMPLE VALUES
- Source URLs provided
- Regional variations (US, UK, Global)
- Last updated timestamps
- Editable through Supabase dashboard

## Export Functionality

### CSV Export
- Complete activity breakdown
- Project and period information
- Category summary with percentages
- Formatted for Excel/Google Sheets
- Download with timestamped filename

### PDF Export
- Professional formatted report
- Company/project branding area
- Total emissions highlighted
- Category breakdown section
- Up to 50 detailed activities
- Footer with disclaimer about example values
- Download with timestamped filename

### Export Features
- Available when activities exist
- Quick access from navigation bar
- Instant download (no server processing)
- Includes summary statistics
- Period information

## Projects

### Multi-Project Support
- Create multiple projects (personal, business)
- Each project tracks activities independently
- Automatic default project creation
- Project switching capability (architecture ready)

### Project Types
- **Personal**: Individual carbon tracking
- **Business**: Company/organization tracking

## User Interface

### Design System

#### Colors
- Primary: Emerald green (#059669)
- Secondary: Teal (#0d9488)
- Accent: Cyan (#0891b2)
- Background: Gradient (emerald → teal → cyan)
- Text: Slate gray scale

#### Components
- **Buttons**: 5 variants (primary, secondary, outline, ghost, danger)
- **Cards**: 3 variants (default, glass, elevated)
- **Inputs**: Consistent styling with labels and validation
- **Selects**: Dropdown with proper options
- **Modals**: Centered with backdrop blur
- **Stepper**: Visual progress indicator

#### Typography
- System font stack for performance
- Multiple font sizes (text-sm to text-5xl)
- Font weights (normal, medium, semibold, bold)
- Line height optimized for readability

### Animations

#### Framer Motion Integration
- Card entrance animations (fade + slide)
- Button hover and tap effects
- KPI counter animations
- Modal open/close transitions
- Stepper step transitions

#### Performance
- Spring-based animations for natural feel
- Duration: 200-500ms for most animations
- Reduced motion support via CSS media query
- No continuous heavy animations
- Optimized for 60fps

### Responsive Design

#### Breakpoints
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

#### Adaptations
- Single column layout on mobile
- 2-3 column grid on desktop
- Collapsible navigation on mobile
- Touch-friendly buttons (min 44px)
- Responsive charts and tables

### Accessibility

#### WCAG AA Compliance
- Color contrast ratios > 4.5:1
- Keyboard navigation support
- Focus indicators on all interactive elements
- ARIA labels and roles
- Semantic HTML structure

#### Screen Reader Support
- Descriptive alt text
- Landmark regions
- Skip to content links
- Form labels properly associated
- Error messages announced

#### Keyboard Navigation
- Tab order follows visual flow
- Enter/Space to activate buttons
- Escape to close modals
- Arrow keys in complex components

#### Reduced Motion
- Respects `prefers-reduced-motion` preference
- Reduces animation duration to 0.01ms
- Disables decorative animations
- Maintains functional transitions

## Data Management

### Database Architecture
- PostgreSQL via Supabase
- Row Level Security (RLS) enabled
- User data isolation
- Automatic timestamps
- Foreign key constraints
- Indexes for performance

### Data Security
- User can only access own data
- Secure authentication required
- Environment variables for secrets
- Input validation
- SQL injection prevention

### Performance
- Emission factor caching (5 min TTL)
- Optimized queries with indexes
- Batch operations support
- Lazy loading where appropriate

## Development Features

### Code Quality
- TypeScript throughout
- ESLint configuration
- Type-safe Supabase client
- Modular architecture
- Clear separation of concerns

### Testing
- Test structure ready
- Example unit tests included
- Integration test patterns
- Type checking with TSC

### Build & Deploy
- Vite for fast builds
- Code splitting automatic
- Production optimizations
- Source maps for debugging
- Bundle size analysis

## Documentation

### Included Guides
- README: Complete project overview
- GETTING_STARTED: 6-step quick start
- DEPLOYMENT: Multi-platform deployment
- FEATURES: This comprehensive feature list
- CHANGELOG: Version history
- LICENSE: MIT license with emissions disclaimer

### Code Comments
- Function documentation
- Complex logic explained
- TODO markers for future work
- Type definitions documented

## Future Enhancements

See CHANGELOG.md for complete roadmap. Key planned features:

- Scenario comparison tool
- Goal setting and tracking
- Dark mode toggle
- Multi-language support
- Map visualizations
- CSV import
- PWA/Offline support
- Mobile apps

---

**Note**: For the most up-to-date feature list and roadmap, see CHANGELOG.md and GitHub issues.
