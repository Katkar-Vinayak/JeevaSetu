# BloodBridge Sentinel

An AI-powered blood donor coordination system dashboard for thalassemia patients in India, built on AWS.

## Project Overview

BloodBridge Sentinel is a hackathon demo dashboard that helps coordinate blood donations for thalassemia patients. It features real-time agent activity monitoring, churn risk analysis, and panel health management.

## Tech Stack

- **React 18** - UI framework
- **Vite** - Lightning-fast build tool
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Recharts** - Data visualization
- **Lucide React** - Icon library

## Features

### Navigation
- **Shared Navbar** across all pages with active link indicators
- Smooth routing between Dashboard, Donor, and Patient pages

### Admin Dashboard (`/`)
- **Header**: Branding with Blood Warriors Foundation
- **LIVE DEMO Button**: Interactive demo of the self-healing system
  - Shows 3-step modal simulation
  - Adds healing events to the live activity feed
  - Demonstrates AI-powered healing without backend
- **Stats Cards**: 
  - Total Donors (6,791)
  - Active Panels (1,240)
  - Transfusions This Month (847)
  - High Churn Risk Donors (234)
- **Live Agent Activity Feed**: Real-time event stream
  - Updates every 4 seconds with new AI agent actions
  - Shows panel healing, donor matching, alerts, scheduling
  - Dynamic timestamps and smooth animations
- **Churn Risk Chart**: Bar chart by city with color-coded severity
  - Red: High risk (>50)
  - Amber: Medium risk (>30)
  - Green: Low risk
- **Panel Health Table**: 5 sample patient records with status indicators

### Donor App (`/donor`)
- **Donor Profile Card**: 
  - Name, blood group, Bridge ID
  - Donation count and next eligible date
  - Active status badge
- **Incoming Request Card**: 
  - Red border with pulse animation
  - Patient needs, distance, match score
  - Confirm/Unavailable buttons
  - Success message on confirmation
- **Impact Stats**: Lives impacted, years donating, reliability score
- **Achievement Badges**: Colored badges with emojis (Champion, Quick Responder, Life Saver)

### Patient Portal (`/patient`)
- **Patient Info Card**: Name, ID, blood group, next transfusion date, hospital
- **Self-Healing Alert**: Sentinel status showing automatic panel healing
- **Your Donor Panel**:
  - Donut chart showing 8/10 active donors
  - Grid of 8 donor cards with:
    - Colored avatar circles with initials
    - Donor IDs and blood groups
    - Distance and match scores
    - Churn risk badges (LOW/MEDIUM)
- **Transfusion History**: Timeline with checkmarks and dates

## Loading States

All pages include loading skeletons that display for 500ms before showing content, demonstrating responsive design patterns.

## Color Scheme

- **Primary Red**: #B91C1C
- **Dark Red**: #991B1B
- **Light Red**: #DC2626
- **Backgrounds**: White with gray accents

## Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The app will be available at `http://localhost:5173`

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx              # Navigation bar with active links
│   ├── Header.jsx              # Main header with LIVE DEMO button
│   ├── StatCard.jsx            # Metric card component
│   ├── LiveActivityFeed.jsx     # Real-time activity stream
│   ├── ChurnRiskChart.jsx       # Bar chart visualization
│   ├── PanelHealthTable.jsx     # Panel data table
│   ├── DonorProfile.jsx         # Donor profile information
│   ├── IncomingRequestCard.jsx  # Urgent request with pulse animation
│   ├── ImpactStats.jsx          # Donor impact metrics
│   ├── AchievementBadges.jsx    # Achievement badges display
│   ├── PanelRing.jsx            # Donut chart for donor panel
│   ├── DonorCard.jsx            # Individual donor card
│   └── LiveDemoModal.jsx        # Live demo simulation modal
├── pages/
│   ├── AdminDashboard.jsx       # Admin dashboard page
│   ├── DonorApp.jsx             # Donor mobile app page
│   └── PatientPortal.jsx        # Patient portal page
├── App.jsx                      # Router setup with all routes
├── main.jsx                     # Entry point
└── index.css                    # Tailwind styles + custom animations
```

## Customization

### Adding New Pages
1. Create a new file in `src/pages/`
2. Add a route in `src/App.jsx`
3. Import React Router components as needed

### Modifying Colors
Update `tailwind.config.js` to change the color scheme:

```javascript
theme: {
  extend: {
    colors: {
      'blood-red': '#YOUR_COLOR',
      // ... other colors
    },
  },
}
```

### Updating Sample Data
- **Stats**: Update values in `AdminDashboard.jsx`
- **Activity Events**: Modify `SAMPLE_EVENTS` array in `LiveActivityFeed.jsx`
- **Churn Data**: Update `CHURN_DATA` array in `ChurnRiskChart.jsx`
- **Panel Data**: Modify `PANEL_DATA` array in `PanelHealthTable.jsx`

## Deployment

### AWS Deployment (Recommended)

```bash
# Build the project
npm run build

# Deploy to AWS S3 + CloudFront
# Option 1: Using AWS CLI
aws s3 sync dist/ s3://your-bucket-name/

# Option 2: Using AWS Amplify
amplify publish
```

### Other Platforms

- **Vercel**: Connect your GitHub repo and deploy
- **Netlify**: Similar to Vercel, connect and deploy
- **Docker**: Create a Dockerfile for containerization

## License

MIT License - Feel free to use for educational and commercial purposes.

## Support

For issues or questions, please open a GitHub issue or contact the Blood Warriors Foundation.
