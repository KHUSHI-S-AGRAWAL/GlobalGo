# WayGood Study Abroad Program - React Native App

A sleek, responsive, and modern React Native application built with **Expo**, **TypeScript**, **React Navigation**, and a **Nodemailer OTP Authentication Server** for the WayGood React Native Internship assignment.

## Features

- **Passwordless Email OTP Authentication**:
  - Send real verification emails using Nodemailer (configured with Ethereal SMTP).
  - Verify 6-digit codes to securely log in.
  - Generates clickable mailbox links in development for easy access to verification codes.
- **Home Screen & Filter Controls**:
  - Displays a beautifully styled list of study abroad programs.
  - Interactive search bar to filter programs by university, country, or description.
  - Category filters spanning **15 different countries**.
  - Fully responsive grid layout for tablet devices and list layout for mobile.
- **Detailed Program Views**:
  - Renders detailed description profiles with dynamic visual headers showing university campuses.
  - Stats grids displaying core program details (Tuition Fees, Course Duration, Intakes, Eligibility Requirements).
- **Interactive Saved Bookmarks & Portals**:
  - Save universities to your bookmark list with state updating dynamically across screens.
  - **My Student Portal (Profile Screen)** displays all submitted inquiry forms alongside saved universities.
- **TypeScript Support**: Complete type-safety across all components, navigation paths, and dataset definitions.

## Project Structure

```
├── App.tsx             # Application entry point with navigation routes
├── server/
│   └── index.js        # Express authentication server with Nodemailer SMTP integrations
├── src/
│   ├── components/
│   │   └── ProgramCard.tsx   # Custom, responsive university card component
│   ├── context/
│   │   └── AppContext.tsx    # React Context governing global auth & application data
│   ├── data/
│   │   └── programs.ts       # Database containing study abroad programs
│   ├── screens/
│   │   ├── LoginScreen.tsx   # OTP requester and code verifier
│   │   ├── HomeScreen.tsx    # Program list, filter bar, and search
│   │   ├── DetailsScreen.tsx # Full program information page
│   │   └── ProfileScreen.tsx # User portal (Applications & Bookmarks tracker)
│   └── types/
│       └── index.ts          # TypeScript type declarations & Navigation Param Types
```

## Get Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed.

### Setup Instructions

1. **Clone the repository & install packages**:
   ```bash
   git clone <repository-url>
   cd GlobalGo
   npm install
   ```

2. **Start the Nodemailer Authentication Server**:
   Open a separate terminal window and launch the Express OTP server:
   ```bash
   node server/index.js
   ```
   *The server runs at `http://localhost:3000` and generates temporary test email mailboxes dynamically.*

3. **Start the Expo Metro Bundler**:
   In your primary terminal, start the frontend bundle:
   ```bash
   npx expo start
   ```

4. **Running the App**:
   - **Expo Go (Mobile)**: Scan the QR code in the terminal using the Expo Go app.
   - **Web Browser**: Press `w` in the terminal to run the web version.
   - **Android Emulator / iOS Simulator**: Press `a` or `i` in the terminal.

## How the OTP Login Works
1. Enter your name and email on the Login screen and press **"Send OTP Code"**.
2. The Node server generates a 6-digit OTP and sends an email.
3. **In Development**: A button called **"Open Ethereal Mailbox"** appears on the app screen (and the preview link prints in the server terminal logs). Click it to open the mock mailbox, see the incoming email, and copy the 6-digit code!
4. Enter the code and click **"Verify & Log In"** to successfully enter the dashboard.
