# keptive-service - Home Service Booking App

A modern, high-performance home service booking platform inspired by Yes Madam. Built with **React.js**, **Redux**, and bundled with **Parcel**.

## 🚀 Key Features

### 📍 Smart Location Logic
* **Geolocation Integration:** Uses the Browser Geolocation API to fetch user coordinates.
* **Proximity Filtering:** If location permission is granted, the app automatically filters and shows only professionals within a **15 KM radius**.
* **Global Fallback:** If permission is denied or unavailable, the app intelligently switches to show the full list of available professionals so the user experience is never broken.

### 💇 Expert Management
* **Hybrid Data Source:** The app comes pre-loaded with a **Mock Barber & Service list** to ensure UI consistency and immediate usability.
* **Dynamic Registration:** Users can "Join as an Expert." Newly registered professionals are merged with the mock data and persisted via **LocalStorage**.
* **Category Sync:** Automatic filtering between "Man" and "Woman" categories for both mock and registered data.

### 🛒 Seamless Booking
* **Redux State Management:** All cart operations, total price calculations, and active bookings are handled via Redux for lightning-fast UI updates.
* **Slot Booking:** Choose specific time slots for services with integrated validation.
* **Offline Protection:** A dedicated status page monitors network connectivity to prevent data loss during checkout.



## 🛠️ Tech Stack
* **Frontend:** React.js (Hooks, Functional Components)
* **State Management:** Redux Toolkit
* **Bundler:** Parcel (Zero-config build tool)
* **Styling:** Tailwind CSS & React Icons
* **APIs:** Browser Geolocation API
* **Persistence:** LocalStorage (for Expert Registrations)

## 💻 Getting Started

### Installation
1. Clone the repository:
   ```bash
   git clone [https://github.com/PankajKShahi/keptive-service.git](https://github.com/PankajKShahi/keptive-service.git)

2. Navigate to the project folder:
   cd keptive-service

3. Install dependencies:
    npm install

4. Run Development Server:
    npm run start

5. Build for Production:
   npm run build
