# Redressal System Project Documentation

## 1. Project Overview
The **Redressal System** is a web-based application designed to handle grievances and complaints. It consists of a **Node.js/Express Backend** (`server`) and a **React/Vite Frontend** (`grievance-frontend`).

---

## 2. Folder Structure

```
New_final/
├── grievance-frontend/      # Frontend Application (React + Vite)
│   ├── public/              # Static assets
│   ├── src/                 # Source code (Components, Pages, etc.)
│   ├── index.html           # Entry HTML file
│   ├── vite.config.js       # Vite configuration
│   └── package.json         # Frontend dependencies and scripts
│
├── server/                  # Backend Application (Node.js + Express)
│   ├── config/              # Database configuration (MongoDB)
│   ├── middleware/          # Express middleware (Auth, Logging)
│   ├── models/              # Mongoose Data Models
│   ├── routes/              # API Routes (Auth, Complaints)
│   ├── server.js            # Server entry point
│   └── package.json         # Backend dependencies and scripts
│
└── setup.bat                # Setup script to install dependencies
```

---

## 3. Technology Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB (via Mongoose)
- **Authentication**: JWT (JSON Web Tokens) & bcryptjs
- **Environment**: dotenv for configuration

### Frontend
- **Framework**: React.js (v19) with Vite
- **Language**: JavaScript (ES6+)
- **Styling**: Tailwind CSS (v4)
- **Internationalization**: i18next & react-i18next
- **Routing**: react-router-dom

---

## 4. Work Flow & Architecture

### System Architecture Diagram

```mermaid
graph TD
    User[👤 User / Student] -->|Opens Website| FE[💻 Frontend (React)]
    Admin[👮 Admin] -->|Opens Dashboard| FE
    
    subgraph "Client Side"
        FE
    end

    FE -->|HTTP Requests (API)| BE[⚙️ Backend API (Express.js)]

    subgraph "Server Side"
        BE
    end

    BE <-->|Read/Write Data| DB[(🗄️ MongoDB Database)]

    style FE fill:#e1f5fe,stroke:#01579b
    style BE fill:#fff3e0,stroke:#e65100
    style DB fill:#e8f5e9,stroke:#1b5e20
```

### Detailed Workflow Step-by-Step

#### 1. Registration & Login
```mermaid
sequenceDiagram
    participant U as 👤 User
    participant F as 💻 Frontend
    participant B as ⚙️ Backend
    participant D as 🗄️ Database

    U->>F: Enters Credentials
    F->>B: POST /api/auth/login
    B->>D: Check User Exists?
    D-->>B: User Data
    B-->>F: Returns Success + Token 🔑
    F-->>U: Redirects to Dashboard
```
**Explanation**: When you log in, the *Frontend* sends your password to the *Backend*. The *Backend* asks the *Database* "Is this user real?". If yes, it gives the *Frontend* a digital "key" (Token) so you stay logged in.

#### 2. Submitting a Complaint
```mermaid
sequenceDiagram
    participant U as 👤 Student
    participant F as 💻 Frontend
    participant B as ⚙️ Backend
    participant D as 🗄️ Database

    U->>F: Fills Complaint Form
    F->>B: POST /api/complaints
    B->>D: Save Complaint Data
    D-->>B: Confirm Saved
    B-->>F: "Complaint Registered!"
    F-->>U: Shows Success Message
```
**Explanation**: You type your problem. The *Frontend* packages it up and sends it to the *Backend*. The *Backend* safely stores it in the *Database* filing cabinet.

#### 3. Admin Resolution
1.  **Admin logs in** and sees a list of complaints.
2.  **Admin clicks "Resolve"** on a complaint.
3.  **Backend updates** the status in the database.
4.  **Student sees** the status change to "Resolved" on their dashboard.

---

## 5. Setup & Installation

### Prerequisites
- [Node.js](https://nodejs.org/) (Installed and added to PATH)
- [MongoDB Atlas Account](https://www.mongodb.com/atlas) or a local MongoDB instance.

### Automatic Setup (Windows)
1.  Double-click the `setup.bat` file in the root directory.
2.  Wait for the script to install dependencies for both Backend and Frontend.

### Manual Setup

**Backend:**
1.  Open terminal in `server` folder.
2.  Run `npm install`.
3.  Ensure `.env` file exists in `server/` with valid `MONGO_URI` and `PORT`.

**Frontend:**
1.  Open terminal in `grievance-frontend` folder.
2.  Run `npm install`.

---

## 6. Running the Project

You need to run **both** the backend and frontend simultaneously (in separate terminals).

### Step 1: Start Backend
1.  Navigate to the `server` folder.
2.  Run:
    ```bash
    npm run dev
    ```
    *   *This will start the server (usually on port 5000) and connect to MongoDB.*

### Step 2: Start Frontend
1.  Navigate to the `grievance-frontend` folder.
2.  Run:
    ```bash
    npm run dev
    ```
    *   *This will start the development server (usually at http://localhost:5173).*
3.  Open the link shown in the terminal (e.g., `http://localhost:5173`) in your browser.

---

## 7. Troubleshooting

*   **"MongoDB connection error"**: Check your `.env` file in the `server` directory. Ensure `MONGO_URI` is correct and your IP is whitelisted in MongoDB Atlas.
*   **"CORS error"**: Ensure the backend allows the frontend origin. Check `server.js` CORS settings.
*   **"Module not found"**: Run `setup.bat` again or manually run `npm install` in the respective directory.
