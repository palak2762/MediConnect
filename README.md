# 🏥 MediConnect – Doctor Appointment Booking System

MediConnect is a full-stack healthcare appointment management platform built using the MERN stack. It simplifies interactions between patients, doctors and administrators through dedicated role-based panels.

## ✨ Features

### Patient Panel

- Secure registration and login
- Browse doctors by medical specialization
- View doctor profiles and availability
- Real-time appointment slot availability
- Book and cancel appointments
- View appointment history
- Manage personal profile

### Doctor Panel

- Secure doctor authentication
- Dashboard with appointment and earnings statistics
- View and manage patient appointments
- Complete or cancel appointments
- Manage availability
- Update professional profile and consultation fees

### Admin Panel

- Secure admin authentication
- Centralized management dashboard
- Add and manage doctors
- Monitor all appointments
- Manage doctor availability
- View patient and appointment statistics

## 🔐 Security and Validation

- JWT-based authentication
- Role-based access control
- Password hashing using bcrypt
- JWT expiration and expired-session handling
- Duplicate email validation
- Past appointment booking restrictions
- Atomic slot reservation to reduce double bookings
- Automatic slot release after cancellation
- Future appointment completion restrictions

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Frontend build tool |
| Tailwind CSS | UI styling |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB Atlas | Cloud database |
| Mongoose | Database modeling |
| JWT | Authentication |
| bcrypt | Password hashing |
| Cloudinary | Image storage |
| Multer | File uploads |
| Axios | API communication |
| React Router | Client-side routing |
| Context API | State management |
| React Toastify | Notifications |

## 📂 Project Structure

```text
MediConnect/
├── admin/
│   └── src/
│       ├── assets/
│       ├── components/
│       ├── context/
│       └── pages/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   └── server.js
├── frontend/
│   └── src/
│       ├── assets/
│       ├── components/
│       ├── context/
│       └── pages/
├── .gitignore
└── README.md
```

## 🏗️ System Architecture

```text
Patient Panel ──────┐
Doctor Panel ───────┼── REST API (Node.js + Express.js)
Admin Panel ────────┘              │
                                   ├── MongoDB Atlas
                                   ├── Cloudinary
                                   └── JWT Authentication
```

## 🚀 Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/palak2762/MediConnect.git
cd MediConnect
```

### 2. Backend setup

```bash
cd backend
npm install
```

Create a `.env` file and configure the MongoDB connection, JWT secret, Cloudinary credentials and admin credentials according to the backend configuration.

Start the backend using the appropriate script in `package.json`.

### 3. Patient frontend setup

```bash
cd frontend
npm install
npm run dev
```

### 4. Admin and Doctor Panel setup

```bash
cd admin
npm install
npm run dev
```

Configure `VITE_BACKEND_URL` in both frontend applications to point to the backend server.

Run all three applications in separate terminals.

## 📸 Project Screenshots

- Patient Home Page
- Doctor Listing Page
- Appointment Booking Page
- My Appointments
- Patient Profile
- Admin Dashboard
- Doctor Dashboard
- Doctor Management

## 🔮 Future Enhancements

- Razorpay payment gateway integration
- Appointment confirmation emails
- Password recovery functionality
- API rate limiting
- Appointment rescheduling
- Doctor ratings and reviews
- Video consultation
- Advanced dashboard analytics

## 👩‍💻 Developer

**Palak Parmar**

B.Tech – Computer Science and Engineering (AI & ML)

Oriental Institute of Science and Technology, Bhopal

GitHub: palak2762

---

MediConnect aims to simplify healthcare appointment management through a centralized, accessible and user-friendly digital platform.