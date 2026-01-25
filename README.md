# CETgo 🎓  
KCET College Prediction & Counselling Assistant App

CETgo is a mobile application developed using React Native and Expo that helps
students predict suitable engineering colleges based on their KCET rank,
category, quota, and preferences.

The application focuses on user-friendly design, counselling workflow, and
visual representation of seat distributions to support informed decision-making.

---

## 🎨 UI / UX Design (Figma)

The user interface was designed using Figma before development.

🔗 Figma Design Link:  
[UI/UX figma link](https://www.figma.com/design/9KMdNpSUlVLENJus3KM9FW/Untitled?node-id=0-338&t=z7Wxf2k4sNJ9RnmU-0
)<img width="1142" height="905" alt="image" src="https://github.com/user-attachments/assets/721487c3-45a6-4bce-84b4-244f727f8cde" />


---

## 📱 Demo Video

▶️ Watch Demo:  
https://drive.google.com/file/d/1NnH3Z7moZAHTF68JUXMZDuOjZtdo36-S/view?usp=sharing

---

## ✨ Features

- 🔐 User Authentication (Login & Signup)
- 📊 Rank-based College Prediction
- 🏫 College and Branch Suggestions
- 🧩 Category and Quota Filtering
- 🥧 Seat Distribution Visualization
- 📝 Counselling Mistakes & Guidance
- 🎨 Clean and Responsive UI

---

## 🛠️ Tech Stack

### Frontend
- React Native (Expo SDK 53)
- TypeScript
- React Navigation
- Context API

### Backend
- Node.js
- Express.js
- Drizzle ORM

### Database
- PostgreSQL (Neon – Production Mode)
- In-Memory Mock Storage (Demo Mode)

---

## 📁 Project Structure

CETgo/
│
├── assets/ # Images and illustrations
├── components/ # Reusable UI components
├── screens/ # App screens
├── context/ # Authentication & state management
├── api/ # API helpers
├── server/ # Backend source
├── data/ # Sample / seed data
└── README.md


---

## 🚀 How to Run the Project (Mock Mode - Recommended)

Mock mode allows running the project without an external database.
This is the default and recommended mode for demos.

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/AnuSaiShreeR/CETgo.git
cd CETgo
2️⃣ Install Dependencies
npm install --legacy-peer-deps
cd server
npm install --legacy-peer-deps
3️⃣ Environment Setup
Create the file:

server/.env.local
Add the following:

USE_MOCK=true
PORT=3001
HOST=0.0.0.0
4️⃣ Start Backend
cd server
npm run dev
5️⃣ Start Frontend
Open a new terminal:

cd CETgo
npx expo start
Scan the QR code using Expo Go.

📡 Network Configuration (Expo)
This application uses a local backend server.
When running on a physical mobile device:
Laptop and mobile must be connected to the same Wi-Fi network
Backend runs on port 3001
API base URL is auto-detected using Expo Constants
The API host is automatically resolved in:
api/index.ts
Using:
import Constants from 'expo-constants';
This avoids manual IP configuration.

Alternative: Tunnel Mode
You may also use:
npx expo start --tunnel
This allows remote access without the same local network (may be slower).

🗄️ Using Real Database (Neon - Optional)
The project supports Neon PostgreSQL for production usage.

Steps:
Create a Neon project
Obtain connection string
Update server/.env.local:
USE_MOCK=false
DATABASE_URL=your_neon_connection_string
Ensure tables are seeded

Restart backend

Note: Free-tier Neon instances may auto-suspend.
Mock mode is recommended for consistent demos.

🎯 Motivation
KCET counselling can be confusing for students due to multiple parameters such as
rank, category, quota, and college availability.

*CETgo aims to simplify this process by providing:
*Clear predictions
*Visual insights
*Easy comparison
*Practical guidance
