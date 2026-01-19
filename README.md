# CityMate

CityMate is an intelligent onboarding platform for people connected to a new city. It provides role-based features for Students and General Users to find accommodation, jobs, colleges, and coaching centers.

## Tech Stack
- **Frontend:** Next.js, Tailwind CSS, Framer Motion, Leaflet
- **Backend:** Node.js, Express, MongoDB
- **Authentication:** JWT (JSON Web Tokens)
- **Maps:** OpenStreetMap + Leaflet

## Features
- **Student Dashboard:** Find colleges, coaching, and student-friendly housing. Onboarding wizard for personalization.
- **User Dashboard:** Find jobs and housing near workplace.
- **Admin Panel:** Manage platform data (Colleges, Jobs, Accommodation).
- **Interactive Map:** Visualize all locations on a map.
- **AI/Smart Recommendations:** Logic to filter and recommend based on user profile.

## Setup Instructions

### Prerequisites
- Node.js installed
- MongoDB installed and running locally

### Installation

1. **Clone the repository**
   ```bash
   git clone <repo-url>
   cd citymate
   ```

2. **Backend Setup**
   ```bash
   cd server
   npm install
   # Create .env file (already included in source)
   npm run seed # Seed the database with sample data
   npm run dev # Runs on http://localhost:5000
   ```

3. **Frontend Setup**
   Open a new terminal:
   ```bash
   cd client
   npm install
   npm run dev # Runs on http://localhost:3000
   ```

4. **Access the App**
   Open [http://localhost:3000](http://localhost:3000)

## Sample Login Credentials (from Seeder)
- **Admin:** admin@citymate.com / 123456
- **Student:** student@test.com / 123456
- **User:** user@test.com / 123456
