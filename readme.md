# Full-Stack Task & Notes Manager Application

A complete full-stack web application featuring a secure Node.js API backend and a responsive React frontend interface. Users can create accounts, securely log in, add new tasks with image uploads, and filter tasks based on completion status.

## 🚀 Live Links
* **Frontend Application:** [Deploy your frontend link here later]
* **Backend API Server:** [Paste your Vercel/Render API link here]

## 🛠️ Tech Stack

### Frontend
* **React.js** - UI Component library
* **Axios** - HTTP client for API requests
* **CSS3** - Custom UI styling and layouts

### Backend
* **Node.js & Express.js** - Server framework and routing
* **MongoDB Atlas** - Cloud database storage
* **Mongoose** - Database modeling and validation
* **JSON Web Tokens (JWT)** - Secure user authentication
* **Bcryptjs** - Password encryption and hashing

## ✨ Key Features
* **User Authentication:** Complete signup and login registration system with password encryption.
* **Task Management:** Create, read, update, and delete (CRUD) operations for tasks and user notes.
* **File Uploads:** Capability to attach screenshots or file images directly to individual tasks.
* **Dynamic Status Filtering:** Sort through your dashboard instantly to view pending, completed, or all tasks.
* **Universal Database Sync:** Saves data globally using cloud-hosted MongoDB storage.

## 📁 Project Structure
```text
week3/
├── backend/            # Express server files, models, and database configs
├── frontend/           # Static asset assets and main HTML/CSS
└── task-manager-app/   # React.js application components and source code
```

## ⚙️ Local Setup Instructions

### 1. Setup the Backend
1. Move into the backend folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file and add your MongoDB database credentials:
   ```text
   MONGO_URI=your_mongodb_atlas_connection_string
   PORT=5000
   JWT_SECRET=your_secret_login_key
   ```
4. Start the backend server:
   ```bash
   node server.js
   ```

### 2. Setup the Frontend React App
1. Open a new terminal and move into the React app folder:
   ```bash
   cd task-manager-app
   ```
2. Install front-end dependencies:
   ```bash
   npm install
   ```
3. Boot up the local development website:
   ```bash
   npm start
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your web browser to interact with the full app!
