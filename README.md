# 🏥 MediConnect – Doctor Appointment Booking System

MediConnect is a full-stack healthcare appointment management platform built using the MERN stack. It simplifies appointment booking and healthcare management through dedicated Patient, Doctor and Admin panels integrated into a single website.

## 🌐 Live Demo

**Patient Website:** [Visit MediConnect](https://mediconnect-z5k2.onrender.com/)

**Admin & Doctor Panel:** [Management Portal](https://mediconnect-z5k2.onrender.com/management/)

**Backend Status:** [API Health Check](https://mediconnect-z5k2.onrender.com/api/health)

> The application is hosted on Render's free tier. Initial loading may take longer after a period of inactivity.

## 🛠️ Technology Stack

**Frontend:** React.js, Vite, Tailwind CSS, React Router

**Backend:** Node.js, Express.js

**Database:** MongoDB Atlas, Mongoose

**Authentication:** JWT, bcrypt, Role-Based Access Control

**State Management:** React Context API

**API Integration:** Axios, REST APIs

**Cloud Storage:** Cloudinary, Multer

**Deployment:** Render

**Version Control:** Git, GitHub

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)
![Render](https://img.shields.io/badge/Render-000000?style=for-the-badge&logo=render&logoColor=white)

## ✨ Key Features

### 👤 Patient Panel

- Secure user registration and login.
- Browse doctors by medical specialization.
- View doctor profiles, qualifications and consultation fees.
- Check available appointment slots.
- Book appointments through a seven-day scheduling system.
- View and cancel booked appointments.
- Manage personal profile and profile picture.
- Responsive user interface.

### 🩺 Doctor Panel

- Secure doctor authentication.
- Personalized dashboard with earnings and appointment statistics.
- View and manage patient appointments.
- Mark appointments as completed or cancelled.
- Manage consultation availability.
- Update professional profile, address and consultation fees.

### 🛡️ Admin Panel

- Secure administrator authentication.
- Centralized dashboard with doctor, patient and appointment statistics.
- Add doctors with professional information and profile images.
- View and manage registered doctors.
- Monitor and cancel appointments.
- Manage doctor availability.

## 🔐 Security and Validation

- JWT-based authentication.
- Role-based access control for patients, doctors and administrators.
- Secure password hashing using bcrypt.
- Token expiration and expired-session handling.
- Duplicate email prevention.
- Input validation using Validator.js.
- Atomic appointment slot reservation to reduce double booking.
- Automatic release of appointment slots after cancellation.
- Prevention of past appointment bookings.
- Restriction on completing future appointments.
- Appointment ownership validation.
- Environment-based credential management.

## 🏗️ System Architecture

MediConnect follows a client-server architecture with two React applications served through a common Express backend.

```text
                  MediConnect
                       │
              Single Web Domain
                       │
        ┌──────────────┴──────────────┐
        │                             │
   Patient Website             Management Portal
        │                             │
        │                    ┌────────┴────────┐
        │                    │                 │
        │               Doctor Panel      Admin Panel
        │                    │                 │
        └────────────────────┴─────────────────┘
                             │
                     REST API Layer
                   Node.js + Express.js
                             │
              ┌──────────────┼──────────────┐
              │              │              │
         MongoDB Atlas   Cloudinary    JWT Authentication
```

## ⚙️ Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Frontend development and build tool |
| Tailwind CSS | Responsive UI styling |
| React Router | Client-side navigation |
| Context API | Global state management |
| Axios | HTTP requests and API integration |
| Node.js | Backend runtime |
| Express.js | RESTful API development |
| MongoDB Atlas | Cloud database |
| Mongoose | Database modeling |
| JWT | Authentication and authorization |
| bcrypt | Password hashing |
| Cloudinary | Cloud image storage |
| Multer | File upload handling |
| Validator.js | Input validation |
| React Toastify | User notifications |
| Render | Cloud deployment |
| Git & GitHub | Version control |

## 📂 Project Structure

```text
MediConnect/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── admin/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   │   ├── Admin/
│   │   │   ├── Doctor/
│   │   │   └── Login.jsx
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── config/
│   │   ├── cloudinary.js
│   │   └── mongodb.js
│   ├── controllers/
│   │   ├── adminController.js
│   │   ├── doctorController.js
│   │   └── userController.js
│   ├── middlewares/
│   │   ├── authAdmin.js
│   │   ├── authDoctor.js
│   │   ├── authUser.js
│   │   └── multer.js
│   ├── models/
│   │   ├── appointmentModel.js
│   │   ├── doctorModel.js
│   │   └── userModel.js
│   ├── routes/
│   │   ├── adminRoute.js
│   │   ├── doctorRoute.js
│   │   └── userRoute.js
│   ├── package.json
│   └── server.js
│
├── .gitignore
└── README.md
```

## 🗄️ Database Models

| Model | Description |
|---|---|
| User | Stores patient information, authentication details and profiles. |
| Doctor | Stores doctor qualifications, specialization, availability, consultation fees and booked slots. |
| Appointment | Stores patient and doctor references, appointment schedules, fees and appointment status. |

## 🔗 API Architecture

| API Route | Purpose |
|---|---|
| `/api/user` | Patient authentication, profiles and appointments |
| `/api/doctor` | Doctor authentication, profiles and appointment management |
| `/api/admin` | Administrator authentication and platform management |
| `/api/health` | Backend health check |

## 📅 Appointment Booking Workflow

```text
Patient Registration / Login
              ↓
Browse Available Doctors
              ↓
Select Doctor
              ↓
Select Date and Time Slot
              ↓
Validate Appointment Availability
              ↓
Reserve Appointment Slot
              ↓
Save Appointment in Database
              ↓
Doctor Views Appointment
              ↓
Appointment Completed / Cancelled
```

## 🚀 Local Installation and Setup

### Prerequisites

- Node.js and npm
- Git
- MongoDB Atlas account
- Cloudinary account

### 1. Clone the repository

```bash
git clone https://github.com/palak2762/MediConnect.git
cd MediConnect
```

### 2. Install dependencies

Run the following commands from the root directory:

```bash
npm ci --prefix backend
npm ci --prefix frontend
npm ci --prefix admin
```

### 3. Configure backend environment variables

Create a `.env` file inside the `backend` directory.

```env
PORT=4000

MONGODB_URI=your_mongodb_connection_string

JWT_SECRET=your_secure_jwt_secret

CLOUDINARY_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_SECRET_KEY=your_cloudinary_secret_key

ADMIN_EMAIL=your_admin_email
ADMIN_PASSWORD=your_secure_admin_password
```

Replace the placeholder values with your own credentials.

Never commit actual environment variables or secret credentials to GitHub.

### 4. Configure frontend environment variables

Create a `.env` file inside both the `frontend` and `admin` directories.

```env
VITE_BACKEND_URL=http://localhost:4000
```

For unified production builds, create a `.env.production` file inside both directories:

```env
VITE_BACKEND_URL=
```

### 5. Build both frontend applications

```bash
npm run build --prefix frontend
npm run build --prefix admin
```

### 6. Start the application

```bash
npm start --prefix backend
```

### 7. Access MediConnect

| Application | Local URL |
|---|---|
| Patient Website | `http://localhost:4000/` |
| Admin and Doctor Panel | `http://localhost:4000/management/` |
| API Health Check | `http://localhost:4000/api/health` |

Both frontend applications are served through a single Express server.

## ☁️ Cloud Deployment

MediConnect is deployed as a unified web service on Render.

| Component | Hosting Service |
|---|---|
| Patient Frontend | Render |
| Admin and Doctor Panel | Render |
| Express Backend | Render |
| Database | MongoDB Atlas |
| Image Storage | Cloudinary |
| Source Code | GitHub |

### Production Build Command

```bash
npm ci --include=dev --prefix frontend && npm run build --prefix frontend && npm ci --include=dev --prefix admin && npm run build --prefix admin && npm ci --prefix backend
```

### Production Start Command

```bash
npm start --prefix backend
```

### Deployment Workflow

```text
Local Development
        ↓
Git Commit
        ↓
Push to GitHub
        ↓
Render Auto-Deployment
        ↓
Build React Applications
        ↓
Start Express Server
        ↓
Live Website
```

## 💡 Technical Highlights

- Unified deployment of multiple React applications through a single Express server.
- Role-based authentication and authorization across three user roles.
- Atomic MongoDB updates for appointment slot reservation.
- RESTful API architecture with separate controllers, models and routes.
- Cloud-based database and image storage.
- Automatic deployment through GitHub integration.
- Responsive frontend with reusable React components.

## 🔮 Future Enhancements

- [ ] Android APK using Capacitor.
- [ ] Doctor self-registration.
- [ ] Medical qualification and registration document verification.
- [ ] Admin approval and rejection workflow.
- [ ] Verified Doctor badge.
- [ ] Secure private document storage.
- [ ] Razorpay payment gateway integration.
- [ ] Appointment confirmation emails.
- [ ] Password recovery functionality.
- [ ] API rate limiting and enhanced security.
- [ ] Appointment rescheduling.
- [ ] Doctor ratings and reviews.
- [ ] Online video consultations.
- [ ] Advanced dashboard analytics.

## 📌 Project Status

The core application has been implemented and deployed successfully. Live functionality testing and further enhancements are ongoing.

MediConnect is an educational and portfolio project intended for demonstration purposes. It is not currently intended for real-world clinical use or processing sensitive medical records.

## 👩‍💻 Developer

**Palak Parmar**

B.Tech – Computer Science and Engineering (Artificial Intelligence & Machine Learning)

Oriental Institute of Science and Technology, Bhopal

**GitHub:** [palak2762](https://github.com/palak2762)

---

⭐ If you find this project useful, consider giving the repository a star.

**MediConnect — Simplifying Healthcare, One Appointment at a Time.**