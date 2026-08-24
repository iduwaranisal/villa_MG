# Greenland Sanctuary Hotel & Villa Management System (villa_MG)

A luxury eco-resort web application and administrative management portal built with **Next.js 16 (Turbopack)**, **React 19**, **Tailwind CSS**, **Redux Toolkit**, **MongoDB Atlas**, and **Cloudinary**.

---

## Features

- **Modern Eco-Luxury Guest Portal**:
  - Interactive auto-cycling Hero slideshow with real-time timecode tickers.
  - Interactive multi-angle photo gallery and room category filtering.
  - Live availability calendar with discrete indicators for already-booked dates.
  - Dynamic pricing calculator (per-adult and per-child rate calculations).
  - Testimonials, wellness facilities showcase, and rainforest heritage sections.

- **Admin Management Suite (`/admin`)**:
  - Secure authentication gate.
  - Full CRUD operations for Villas & Residences.
  - Real-time image upload directly to Cloudinary from local devices.
  - Reservation management with status transitions (`confirmed`, `checked-in`, `completed`, `cancelled`).
  - Hero slideshow and facilities editor.
  - Global rate controls (adult/child base rates, resort contact details, weather ticker).
  - One-click database seeder and reset tool.

- **Full-Stack Backend Architecture**:
  - **MongoDB Atlas** persistence with Mongoose ODM.
  - **Cloudinary SDK** integration for image management.
  - RESTful API endpoints for `/api/rooms`, `/api/bookings`, `/api/hero`, `/api/facilities`, `/api/testimonials`, `/api/settings`, and `/api/upload`.

---

## Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (Turbopack)
- **UI Library**: [React 19](https://react.dev/)
- **State Management**: [Redux Toolkit](https://redux-toolkit.js.org/) & React-Redux
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Database**: [MongoDB Atlas](https://www.mongodb.com/atlas) with [Mongoose](https://mongoosejs.com/)
- **Media Storage**: [Cloudinary](https://cloudinary.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Date Utilities**: [date-fns](https://date-fns.org/)

---

## Getting Started

### 1. Clone the Repository
```bash
git clone https://github.com/iduwaranisal/villa_MG.git
cd villa_MG
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Variables Setup
Create a `.env.local` file in the root directory (see `.env.example`):

```env
# MongoDB Atlas Connection String
MONGODB_URI=your_mongodb_connection_string

# Cloudinary Configuration
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# App URL
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Admin Portal Credentials
NEXT_PUBLIC_ADMIN_USERNAME=admin
NEXT_PUBLIC_ADMIN_PASSWORD=admin
ADMIN_USERNAME=admin
ADMIN_PASSWORD=admin
```

### 4. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Build for Production
```bash
npm run build
npm run start
```
