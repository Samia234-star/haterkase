"# HaterKache (হাতের কাছে) 🛠️

An online local service marketplace platform connecting everyday customers with nearby skilled service providers across Bangladesh.

---

## 🚀 Key Features

* **Role-Based Authentication:** Separate workflows for general Customers, Service Providers, and Administrators.
* **Service Provider Profiles:** Extended profiles with NID (National ID) numbers, years of experience, service areas, and verification status (`PENDING`, `APPROVED`, `REJECTED`).
* **Admin Dashboard:** Dedicated panel for administrators to review and verify service provider credentials.
* **Cookie-Based Auth:** Secure session handling using JWT cookies.
* **Neobrutalist UI Design:** Vibrant, bold interface featuring high-contrast borders and sharp box shadows.

---

## 📂 Route Structure

```text
app/
├── page.tsx               # Landing Page
├── auth/
│   ├── login/             # User Login
│   └── register/          # User & Provider Registration
├── profile/               # Customer & Provider Profile Page
├── admin/
│   ├── login/             # Admin Login Page
│   └── dashboard/         # Admin Management Dashboard
└── api/
    ├── auth/
    │   ├── login/         # Login API Route
    │   ├── logout/        # Logout API Route
    │   └── register/      # Registration API Route
    ├── user/
    │   └── profile/       # User Profile Data API Route
    └── admin/
        └── users/         # Admin Management API Route

```

---

## 🛠️ Tech Stack

* **Framework:** Next.js (App Router)
* **Language:** TypeScript
* **Styling:** Tailwind CSS
* **State Management:** React Hooks (`useState`, `useEffect`)
* **Authentication:** Cookies & JWT

---

## ⚡ Getting Started

### 1. Installation

Clone the repository and install the dependencies:

```bash
git clone [https://github.com/your-username/haterkache.git](https://github.com/your-username/haterkache.git)
cd haterkache
npm install

```

### 2. Environment Variables

Create a `.env.local` file in the root directory and configure your environment variables:

```env
DATABASE_URL="your_database_connection_string"
JWT_SECRET="your_secret_key"

```

### 3. Run Development Server

Start the local development server:

```bash
npm run dev

```

Open [http://localhost:3000](http://localhost:3000) with your browser to view the application."