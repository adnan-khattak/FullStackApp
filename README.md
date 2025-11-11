# My Fullstack Project

This is a full-stack authentication app with **Expo frontend** and **Node/Express backend** using **MongoDB**.

---

## 🚀 Project Structure

my-fullstack-project/
├─ app/ ← Expo frontend
├─ server/ ← Node/Express backend


---

## 🛠 Technologies

- **Frontend:** Expo, React Native, TypeScript, AsyncStorage
- **Backend:** Node.js, Express, MongoDB, Mongoose, JWT, bcrypt
- **API Testing:** Postman

---

## ⚡ Setup

### Backend

```bash
cd server
npm install
cp .env.example .env      # then fill values
npm run dev
Server will run on http://localhost:5000

Frontend (Expo App)
cd app
npm install
cp .env.example .env      # then fill BASE_URL
npm start

Use Expo Go or emulator to run the app

Features

User signup & login

JWT authentication

Protected profile route

AsyncStorage token management in frontend