# Folder and Module Structure

## Project Structure

\`\`\`
src/
├── app/
│   ├── admin/              # Admin module components
│   │   ├── components/
│   │   │   ├── dashboard/
│   │   │   ├── booking/
│   │   │   ├── analytics/
│   │   │   ├── patients/
│   │   │   ├── notifications/
│   │   │   └── lab-reports/
│   │   └── admin.routes.ts
│   ├── auth/               # Authentication module
│   │   ├── components/
│   │   │   └── login/
│   │   ├── services/
│   │   │   └── auth.service.ts
│   │   └── auth.routes.ts
│   ├── core/               # Core services and interfaces
│   │   ├── interfaces/
│   │   └── services/
│   │       └── data.service.ts
│   ├── patient/            # Patient module components
│   │   ├── components/
│   │   │   ├── dashboard/
│   │   │   ├── appointments/
│   │   │   ├── appointment-detail/
│   │   │   └── lab-reports/
│   │   └── patient.routes.ts
│   ├── shared/             # Shared components and services
│   │   ├── components/
│   │   │   └── theme-switcher/
│   │   └── services/
│   │       └── theme.service.ts
│   ├── app.component.ts
│   ├── app.config.ts
│   └── app.routes.ts
├── data/                   # Mock data JSON files
│   ├── patients.json
│   ├── appointments.json
│   ├── lab-reports.json
│   ├── notifications.json
│   └── analytics.json
├── assets/                 # Static assets
├── index.html
├── main.ts
└── styles.scss
\`\`\`

## Module Overview

### Admin Module
- Dashboard with statistics and quick actions
- Appointment booking with form validation
- Analytics with charts
- Patient management (CRUD)
- Notifications center
- Lab reports management

### Patient Module
- Personal dashboard
- Appointment booking and viewing
- Appointment detail with prescriptions
- Lab reports access

### Auth Module
- Role-based login
- Session management
- Route guards (to be implemented)

### Core Module
- Data service for mock API
- Type interfaces
- Shared utilities

## Routing

All routes use lazy loading for optimal performance:
- `/` - Login page
- `/admin/*` - Admin features (requires admin role)
- `/patient/*` - Patient features (requires patient role)

