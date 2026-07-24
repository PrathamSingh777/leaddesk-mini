# LeadDesk Mini

A premium, full-stack lead management platform built for the **Digital Heroes Training Task**. This project features a high-converting public landing page to capture high-intent leads and a secure admin dashboard to monitor, search, filter, and transition leads through the sales pipeline.

---

## Technical Stack

- **Frontend**: React.js (Vite), React Router, Tailwind CSS, Axios, Lucide Icons
- **Backend**: Node.js, Express.js
- **Database**: Cloud Firestore (NoSQL)
- **Authentication**: Firebase Authentication (Email & Password)
- **Deployment**: Vercel (Frontend), Render (Backend)

---

## Features

- **Public Landing Page**: Responsive layout with Hero, About, Contact, and Lead capture sections.
- **Client-Side Form Validation**: Real-time checking of lengths, email format, and required states.
- **Secure Backend API**: Node/Express server implementing robust endpoint validation.
- **Bearer Token Authentication Middleware**: Protects admin endpoints by verifying Firebase ID Tokens.
- **Admin Dashboard `/admin`**:
  - Live search by Name or Email (client-side debounced).
  - Status filters (All, New, Contacted, Closed).
  - Column sorting by Date.
  - Interactive status controls linked directly to Firestore.
- **Premium UX Enhancements**:
  - Custom floating glassmorphic toast notifications.
  - Interactive spinner loader.
  - Detailed 404 handler page.
  - Fallback error boundary screen.
  - Custom HSL dark-theme typography.

---

## Folder Structure

```text
.
├── backend/
│   ├── config/
│   │   └── firebase.js          # Firebase Admin SDK initialization
│   ├── controllers/
│   │   └── leadController.js    # Lead handlers (Create, List, Update)
│   ├── middleware/
│   │   └── authMiddleware.js    # Bearer token verification middleware
│   ├── routes/
│   │   └── leadRoutes.js        # API routes matching controllers
│   ├── index.js                 # Entry point for Express Server
│   ├── package.json             # Backend dependencies
│   └── .env.example             # Backend environment template
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Common/
│   │   │   │   ├── ErrorBoundary.jsx
│   │   │   │   ├── Spinner.jsx
│   │   │   │   └── Toast.jsx
│   │   │   ├── Layout/
│   │   │   │   ├── Footer.jsx   # Contains "Digital Heroes" task link
│   │   │   │   ├── Navbar.jsx   # Glass navbar with mobile drawer
│   │   │   │   └── ProtectedRoute.jsx # Admin route guard
│   │   │   └── Dashboard/
│   │   ├── context/
│   │   │   └── AuthContext.jsx  # Firebase Auth listener & states
│   │   ├── hooks/
│   │   │   └── useDebounce.js   # Custom search debounce
│   │   ├── pages/
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── LandingPage.jsx
│   │   │   ├── LoginPage.jsx
│   │   │   └── NotFoundPage.jsx
│   │   ├── services/
│   │   │   ├── api.js           # Axios client with interceptors
│   │   │   └── firebase.js      # Client Firebase initialization
│   │   ├── utils/
│   │   │   └── formatters.js    # Date string converter
│   │   ├── App.jsx              # Routing configurations
│   │   ├── main.jsx             # Mounting target
│   │   └── index.css            # Tailwind theme and designs
│   ├── index.html
│   ├── package.json             # Frontend dependencies
│   ├── vite.config.js           # Vite server settings
│   └── .env.example             # Frontend environment template
│
├── package.json                 # Root utility runner scripts
└── README.md
```

---

## Installation & Setup

### Prerequisites
- Node.js (v18+)
- npm

### 1. Database & Authentication Setup (Firebase)
1. Go to the [Firebase Console](https://console.firebase.google.com/) and create a project.
2. Under **Build**, select **Authentication**, enable the **Email/Password** provider, and create an admin user (e.g., `admin@leaddeskmini.com` / `securepassword123`).
3. Under **Build**, select **Firestore Database** and create a database in production mode.
4. Go to **Project Settings** -> **General** -> click the Web icon `</>` to register a web app and copy the config details for your frontend configuration.
5. Go to **Project Settings** -> **Service Accounts** -> click **Generate new private key** to download a JSON file for your backend configuration.

### 2. Configure Environment Variables
Copy the templates and supply your credentials:

#### Backend Config (`backend/.env`):
```ini
PORT=5000
NODE_ENV=development

FIREBASE_PROJECT_ID=your-project-id
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@your-project-id.iam.gserviceaccount.com
# For the private key, replace all actual newlines with \n to form a single line string
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nMIIEvgIBADANBgkqhkiG9w0BAQEFAASCBKgwggSkAgEAAoIBAQ...\n-----END PRIVATE KEY-----\n"
```

#### Frontend Config (`frontend/.env`):
```ini
VITE_API_BASE_URL=http://localhost:5000/api

VITE_FIREBASE_API_KEY=AIzaSyA1xxxxxxxxxxxxxxxxxxxxxxxxxxxx
VITE_FIREBASE_AUTH_DOMAIN=your-project-id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project-id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789012
VITE_FIREBASE_APP_ID=1:123456789012:web:abcdef1234567890
```

### 3. Install Dependencies
Run the installation script from the root directory:
```bash
npm run install:all
```

### 4. Run Locally
To run both the React frontend and Node/Express backend concurrently:
```bash
npm run dev
```
The application will start:
- Frontend: `http://localhost:5173`
- Backend Server: `http://localhost:5000`

---

## Authentication & API Flow

1. **Client Registration**: Admin signs in on `/login` via Firebase Auth client-side SDK.
2. **Token Storage**: Firebase SDK handles session state, storing the JSON Web Token (JWT) securely in memory and local storage.
3. **Axios Interceptor**: For request targets, `api.js` intercepts outbound requests, fetches a fresh Firebase ID Token via `currentUser.getIdToken()`, and appends it to headers: `Authorization: Bearer <idToken>`.
4. **Backend Gateway**: The `protectAdmin` middleware extracts the Bearer token and verifies it using the Google Firebase Admin SDK (`verifyIdToken`). It populates `req.user` with user claims.
5. **Database Interaction**: Authorized requests to list or patch documents are executed by the controller via `firebase-admin` Firestore bindings.

---

## Firestore Schema

### Collection: `Leads`
| Field Name | Type | Description |
| :--- | :--- | :--- |
| `id` | String | Auto-generated document ID |
| `name` | String | Full name of lead prospect |
| `email` | String | Validated email address |
| `budget` | String | Value enum: `Below 50k`, `50k–100k`, `Above 100k` |
| `message` | String | Project requirement description |
| `status` | String | Status enum: `New` (Default), `Contacted`, `Closed` |
| `createdAt` | Timestamp | Server-generated timestamp |
| `updatedAt` | Timestamp | Optional timestamp updated on status change |

---

## API Endpoints

### 1. Submit Lead
- **URL**: `/api/leads`
- **Method**: `POST`
- **Auth Required**: No
- **Request Body**:
  ```json
  {
    "name": "Alex Carter",
    "email": "alex@example.com",
    "budget": "50k–100k",
    "message": "We need to design a CRM dashboard tool."
  }
  ```
- **Success Response** (201 Created):
  ```json
  {
    "success": true,
    "message": "Lead submitted successfully.",
    "leadId": "QkX493nB9z8L"
  }
  ```

### 2. Get All Leads
- **URL**: `/api/leads`
- **Method**: `GET`
- **Auth Required**: Yes (Bearer token in `Authorization` header)
- **Query Parameters**:
  - `page`: Page index (default: `1`)
  - `limit`: Items per page (default: `10`)
  - `search`: Case-insensitive substring match against `name` or `email`
  - `status`: Value of `All`, `New`, `Contacted`, `Closed` (default: `All`)
  - `sortBy`: Field identifier (default: `createdAt`)
  - `sortOrder`: Direction enum `asc` or `desc` (default: `desc`)
- **Success Response** (200 OK):
  ```json
  {
    "success": true,
    "leads": [
      {
        "id": "QkX493nB9z8L",
        "name": "Alex Carter",
        "email": "alex@example.com",
        "budget": "50k–100k",
        "message": "We need to design a CRM dashboard tool.",
        "status": "New",
        "createdAt": 1792610540000
      }
    ],
    "pagination": {
      "totalCount": 1,
      "totalPages": 1,
      "currentPage": 1,
      "limit": 10
    }
  }
  ```

### 3. Update Lead Status
- **URL**: `/api/leads/:id/status`
- **Method**: `PATCH`
- **Auth Required**: Yes (Bearer token in `Authorization` header)
- **Request Body**:
  ```json
  {
    "status": "Contacted"
  }
  ```
- **Success Response** (200 OK):
  ```json
  {
    "success": true,
    "message": "Lead status updated to Contacted successfully.",
    "lead": {
      "id": "QkX493nB9z8L",
      "status": "Contacted"
    }
  }
  ```

---

## Deployment Steps

### Backend on Render
1. Go to [Render](https://render.com/) and create a new **Web Service**.
2. Connect your Git repository.
3. Configure settings:
   - **Environment**: `Node`
   - **Build Command**: `npm install` (within `backend` subfolder: set **Root Directory** to `backend` or use build script command `npm install --prefix backend`)
   - **Start Command**: `npm start`
4. Under **Environment Variables**, add:
   - `NODE_ENV` = `production`
   - `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, and `FIREBASE_PRIVATE_KEY` (copied from Firebase Admin service account JSON).
5. Copy the deployed backend URL (e.g. `https://leaddesk-mini-backend.onrender.com`).

### Frontend on Vercel
1. Go to [Vercel](https://vercel.com/) and create a new project.
2. Select your repository.
3. Configure Project:
   - Set **Root Directory** to `frontend`.
   - Vercel automatically detects the Vite template and configures build settings.
4. Under **Environment Variables**, add:
   - `VITE_API_BASE_URL` = `https://leaddesk-mini-backend.onrender.com/api` (the Render API URL)
   - Add all web client configurations (`VITE_FIREBASE_API_KEY`, etc.).
5. Click **Deploy**.

---

## Demonstration Recording Flow

Follow this flow for your Loom demo recording:

1. **Landing Page**: Start on `/` (public landing page). Point out the responsive layout, Hero, About, and Contact details.
2. **Submit Form**: Fill in the form. Show dynamic client-side error validation (e.g. invalid email format, message under 10 characters). Once fixed, submit it. Show the successful completion toast and form clearing.
3. **Firestore Database**: Show the Firebase Console database panel, highlighting the new document created under the `Leads` collection with fields like `status: "New"` and a server timestamp.
4. **Admin Login**: Navigate to `/admin`. Note the redirection to `/login` since you are unauthenticated. Type in details and click submit.
5. **Dashboard Overview**: Once redirected to `/admin`, show the table loaded with leads. Point out the data columns (Name, Email, Budget, message details, status badges, and date formatting).
6. **Search / Filters**: Type in a query to show the live search. Click status filter buttons (e.g. filtering for "New" or "Contacted") to show lists filtering dynamically.
7. **Status Update**: Select a status option in the dropdown of a lead row (e.g., from `New` to `Contacted` or `Closed`). Note the indicator spinner and the success toast. Show that it updates Firestore in real time.
8. **Footer**: Highlight the required footer text "Built for Digital Heroes Training Task" on all screens.
