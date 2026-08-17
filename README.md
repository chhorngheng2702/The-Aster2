<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# The Aster — Luxury Automotive Site

A React + Firebase site for a luxury car atelier: public marketing pages, a
customer/admin auth flow, and an admin dashboard with full CRUD over the
fleet inventory.

## Features

- **Public site** — Home, Fleet (inventory), Vision (about), Contact
- **Auth** — Email/password Login, Register, and Forgot Password (Firebase
  Authentication)
- **Admin dashboard** (`/admin`, admin-only) — Create, read, update, and
  delete vehicles in the live Firestore inventory, and review Customer
  Inquiries submitted from the Contact page
- **Contact form** — Opens the visitor's email client (mailto:) *and* saves
  a copy of the inquiry to Firestore so admins can review it in the
  dashboard, mark it read, or delete it without needing email access
- **Two-way replies** — Admins can write a reply to an inquiry from the
  dashboard. If the customer was signed in when they submitted it, they can
  read that reply on their own **My Inquiries** page (`/my-inquiries`)
- **Frontend** — React 19 + React Router + Tailwind CSS
- **Backend** — Google Firebase (Authentication + Firestore)

## Run Locally

**Prerequisites:** Node.js, a Firebase project

### 1. Install dependencies
```
npm install
```

### 2. Create a Firebase project
1. Go to the [Firebase Console](https://console.firebase.google.com/) and create a project.
2. **Authentication** → Sign-in method → enable **Email/Password**.
3. **Firestore Database** → create a database (start in production mode).
4. In **Project settings → General → Your apps**, add a Web app and copy the
   config values.
5. In **Firestore → Rules**, paste the contents of `firestore.rules` from
   this repo and publish. (Re-paste and publish again if you already have
   an earlier version — it now covers the `inquiries` collection, including
   letting a customer read replies to their own submissions.)

### 3. Configure environment variables
Copy `.env.example` to `.env.local` and fill in the `VITE_FIREBASE_*` values
from step 2, plus `GEMINI_API_KEY` if you use the AI features.

### 4. Run the app
```
npm run dev
```

### 5. Create your admin account
1. Visit the site and **Register** a normal account.
2. In the Firebase Console, open **Firestore → users → `<your uid>`** and
   change the `role` field from `customer` to `admin`.
3. Sign out and back in — a **Dashboard** link now appears in the nav, and
   `/admin` is accessible.
4. Inside the dashboard, click **Load Sample Fleet** to copy the bundled
   demo cars into Firestore, or **Add Vehicle** to start from scratch.

## Project structure

```
src/
  context/AuthContext.jsx      # Firebase Auth: login, register, logout, reset
  firebase/config.js           # Firebase app initialization
  services/carsService.js      # Firestore CRUD for the fleet ("cars" collection)
  components/ProtectedRoute.jsx
  components/AdminCarFormModal.jsx
  pages/
    HomePage.jsx  FleetPage.jsx  VisionPage.jsx  ContactPage.jsx
    LoginPage.jsx  RegisterPage.jsx  ForgotPasswordPage.jsx
    AdminDashboardPage.jsx
```

Adding another manageable collection (e.g. "services") follows the same
pattern as `carsService.js` + `AdminCarFormModal.jsx`.
