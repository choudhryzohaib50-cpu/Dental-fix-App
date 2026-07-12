# 🦷 Dental AI – Smart Dental Diagnosis App

> AI-powered dental diagnosis application built with **React Native (Expo)** frontend and **FastAPI (Python)** backend. Capture or upload tooth images, receive instant AI diagnosis with medication recommendations, book appointments, and manage your dental health history.

---

## 📐 Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                    React Native / Expo                          │
│  Login → Home → Camera → Preview → Result (AI Diagnosis)       │
│                   → Appointments → History → Profile            │
│                                                                 │
│  src/services/api.js  ──── HTTP + JWT Token ─────────┐         │
└──────────────────────────────────────────────────────┼─────────┘
                                                       │
                                                       ▼
┌─────────────────────────────────────────────────────────────────┐
│                    FastAPI Backend (Python)                      │
│                                                                 │
│  Routes:  /api/auth/*  /api/scan/*  /api/appointments/*         │
│           /api/profile/*  /api/health                           │
│                                                                 │
│  AI Core: TensorFlow CNN (MobileNetV2) + Medication Database    │
│  Database: MongoDB (Motor async) + In-Memory Fallback           │
│  Security: JWT + bcrypt password hashing                        │
└─────────────────────────────────────────────────────────────────┘
```

---

## 📁 Project Structure

```
dental-app-clean/
│
├── App.js                              # Navigation container (Stack Navigator)
├── index.js                            # Expo entry point
├── package.json                        # Frontend dependencies
├── README.md                           # ← You are here
│
├── src/
│   ├── screens/
│   │   ├── Login.js                    # Email/password login with role selection
│   │   ├── Register.js                 # New account registration
│   │   ├── Home.js                     # Dashboard with scan, appointments, history, tips
│   │   ├── Camera.js                   # Live camera capture + gallery upload
│   │   ├── Preview.js                  # Image preview → triggers AI analysis
│   │   ├── Result.js                   # AI diagnosis result + medications + severity
│   │   ├── Appointment.js              # Book / reschedule / cancel appointments
│   │   ├── History.js                  # Browse past scan reports
│   │   └── Profile.js                  # Edit profile, change password, logout
│   ├── services/
│   │   └── api.js                      # Centralized HTTP client (platform-aware)
│   └── utils/
│       └── alert.js                    # Cross-platform alert (web + native)
│
└── backend/
    ├── main.py                         # FastAPI app entry point
    ├── config.py                       # Environment configuration (.env)
    ├── database.py                     # MongoDB (Motor) + in-memory fallback
    ├── requirements.txt                # Python dependencies
    ├── .env                            # JWT_SECRET_KEY, MONGODB_URI, MODEL_PATH
    │
    ├── ai_core/
    │   ├── predictor.py                # CNN inference + medication database (7 diseases)
    │   └── train_model.py              # Training script (MobileNetV2 transfer learning)
    │
    ├── models/
    │   └── schemas.py                  # Pydantic request/response schemas
    │
    ├── routes/
    │   ├── auth.py                     # POST /register, /login  ·  GET /me
    │   ├── profile.py                  # GET/PUT profile  ·  POST /change-password
    │   ├── scan.py                     # POST /analyze  ·  GET /history, /report/{id}
    │   └── appointments.py             # CRUD appointments  ·  GET /doctors
    │
    ├── utils/
    │   └── security.py                 # JWT token creation/verification + bcrypt
    │
    ├── trained_model/                  # .keras model file (after training)
    └── uploads/                        # Uploaded scan images
```

---

## ✅ What Has Been Done

### Backend (FastAPI)

| Feature | Status | Details |
|---------|--------|---------|
| REST API | ✅ Done | Full CRUD for auth, scans, appointments, profile, admin |
| JWT Authentication | ✅ Done | Token-based auth with configurable expiry |
| bcrypt Password Hashing | ✅ Done | 12-round salt, direct bcrypt (no passlib compat issues) |
| MongoDB Data Layer | ✅ Done | Async Motor driver connected to MongoDB Atlas |
| AI Inference Engine | ✅ Done | PyTorch ResNet-50 loading + rule-based fallback |
| Medication Database | ✅ Done | 7 diseases × 2-3 medications each with dosage/precautions |
| CNN Training Script | ✅ Done | PyTorch ResNet-50 transfer learning, data augmentation |
| Doctor Seeding | ✅ Done | 6 doctors auto-seeded on startup |
| CORS Middleware | ✅ Done | Cross-origin requests allowed for web/mobile |
| Swagger API Docs | ✅ Done | Auto-generated at `/docs` |
| File Upload Handling | ✅ Done | JPEG/PNG/WebP validation, static file serving |

### Frontend (React Native / Expo)

| Feature | Status | Details |
|---------|--------|---------|
| Login Screen | ✅ Done | Email/password, role selection (User/Doctor/Admin) |
| Registration Screen | ✅ Done | Full form with validation |
| Token Persistence | ✅ Done | `AsyncStorage` implemented via `AuthContext` |
| Home Dashboard | ✅ Done | Greeting, scan banner, quick-action cards, dental tips |
| Camera Screen | ✅ Done | Live camera + gallery upload |
| Preview Screen | ✅ Done | Image preview → analyze button |
| Result Screen | ✅ Done | Diagnosis, severity badge, confidence, medications list |
| Appointments Screen | ✅ Done | Book, reschedule, cancel with doctor selection |
| History Screen | ✅ Done | Past scans list with delete support |
| Profile Screen | ✅ Done | Edit name/email/phone, change password, logout |
| Admin Dashboard | ✅ Done | Manage users, doctors, feedback, and deletion requests |
| Platform-Aware API Client | ✅ Done | Auto-detects web/Android/iOS for correct backend URL |
| Cross-Platform Alerts | ✅ Done | `window.alert()` on web, `Alert.alert()` on native |
| Web-Compatible File Upload | ✅ Done | Blob conversion for web, RN FormData for native |
| Error Handling | ✅ Done | All errors properly stringified, never shows `[object Object]` |

### API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `GET` | `/` | ❌ | Health check |
| `GET` | `/api/health` | ❌ | Detailed health (DB + AI status) |
| `POST` | `/api/auth/register` | ❌ | Register new user |
| `POST` | `/api/auth/login` | ❌ | Login → JWT token |
| `GET` | `/api/auth/me` | ✅ | Current user info |
| `GET` | `/api/profile/` | ✅ | Get profile |
| `PUT` | `/api/profile/` | ✅ | Update profile |
| `POST` | `/api/profile/change-password` | ✅ | Change password |
| `POST` | `/api/scan/analyze` | ✅ | Upload image → AI diagnosis |
| `GET` | `/api/scan/history` | ✅ | Scan history |
| `GET` | `/api/scan/report/{id}` | ✅ | Specific report |
| `DELETE` | `/api/scan/report/{id}` | ✅ | Delete report |
| `GET` | `/api/scan/model-status` | ✅ | AI model info |
| `GET` | `/api/appointments/doctors` | ✅ | List doctors |
| `POST` | `/api/appointments/` | ✅ | Book appointment |
| `GET` | `/api/appointments/` | ✅ | List appointments |
| `PUT` | `/api/appointments/{id}` | ✅ | Reschedule |
| `DELETE` | `/api/appointments/{id}` | ✅ | Cancel |
| `GET` | `/api/admin/users` | ✅ | List all users |
| `GET` | `/api/admin/doctors` | ✅ | List all doctors |
| `GET` | `/api/admin/feedbacks` | ✅ | List all feedbacks |
| `GET` | `/api/admin/deletion-requests` | ✅ | List all deletion requests |

### AI Disease Classification

| Disease | Severity | Medications Provided |
|---------|----------|---------------------|
| Healthy | None | — |
| Calculus | Low | Chlorhexidine Mouthwash, Fluoride Toothpaste |
| Tooth Discoloration | Low | Hydrogen Peroxide Gel, Potassium Nitrate Toothpaste |
| Caries | Medium | Fluoride Varnish, Ibuprofen 400mg, Amoxicillin 500mg |
| Gingivitis | Medium | Metronidazole 400mg, Chlorhexidine 0.2%, Vitamin C |
| Mouth Ulcer | Medium | Triamcinolone Paste, Benzocaine Gel, Vitamin B Complex |
| Hypodontia | High | Calcium + Vitamin D3, Fluoride Gel |

---

## ❌ What You Still Need To Do

### 1. 📱 Test on Physical Device

```bash
# Start backend (Terminal 1)
cd backend && python3 main.py

# Start frontend (Terminal 2)
cd dental-app-clean && npx expo start
```

- **Web browser**: Press `w` or go to `http://localhost:8081`
- **Android emulator**: Press `a`
- **Physical phone**: Install **Expo Go** app → scan QR code

> **Note:** For physical devices, the `BASE_URL` in `src/services/api.js` auto-detects platform, but you may need to update the iOS/physical-device fallback IP to match your computer's LAN address.

### 2. 🚀 Optional Enhancements

| Enhancement | Effort | Description |
|-------------|--------|-------------|
| Push notifications | Medium | Appointment reminders via Expo Notifications |
| Doctor dashboard | Medium | Separate screens for doctors to view patient scans |
| PDF report export | Low | Generate downloadable scan reports |
| Dark mode | Low | Toggle dark/light theme |
| Offline support | Medium | Cache scans locally when no internet |
| Production deployment | Medium | Deploy backend to cloud (Railway, Render, AWS) |

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- Python 3.10+
- (Optional) MongoDB

### Backend
```bash
cd backend
pip install -r requirements.txt
python3 main.py
# ✅ Running at http://localhost:8000
# 📖 API docs at http://localhost:8000/docs
```

### Frontend
```bash
npm install
npx expo start
# Press 'w' for web, 'a' for Android, or scan QR with Expo Go
```

### Test Account
```
Email:    admin@dental.com
Password: 123456
Role:     User
```

> Register a new account anytime via the Sign Up screen.

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React Native, Expo SDK 54, React Navigation 7 |
| Backend | FastAPI, Uvicorn, Python 3.10+ |
| Database | MongoDB Atlas (Motor async driver) |
| AI/ML | PyTorch, ResNet-50, timm |
| Auth | JWT (python-jose), bcrypt, AsyncStorage |
| Camera | Expo Camera, Expo Image Picker |
| HTTP | Fetch API (platform-aware) |

---

## 📝 Known Limitations

- **Web camera**: Expo Camera has limited web support. Use the **Upload from Gallery** button on web.
- **In-memory mode**: Without MongoDB, all data resets when the backend restarts.

---

*Built as a Final Year Project (FYP) — Dental AI Diagnostic System*
