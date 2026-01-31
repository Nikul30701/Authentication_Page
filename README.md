# 🔐 Authentication System

A modern, full-stack Authentication System built with **Django REST Framework** and **React**. This project features a robust backend for user management and a sleek, responsive frontend with **Glassmorphism** UI design.

![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Django](https://img.shields.io/badge/django-%23092E20.svg?style=for-the-badge&logo=django&logoColor=white)
![DjangoREST](https://img.shields.io/badge/DJANGO-REST-ff1709?style=for-the-badge&logo=django&logoColor=white&color=ff1709&labelColor=gray)

## ✨ Features

*   **User Registration**: Secure signup with username, email, gender, and password validation.
*   **User Login**: JWT-based authentication (Access & Refresh tokens).
*   **Modern UI/UX**:
    *   Responsive Glassmorphism design.
    *   Smooth transitions and hover effects.
    *   Form validation feedback.
*   **Secure Navigation**: Protected routes (ready for implementation) and auto-redirects.

## 🛠️ Tech Stack

### Frontend
*   **Framework**: React (Vite)
*   **Styling**: Tailwind CSS v4
*   **Routing**: React Router DOM
*   **HTTP Client**: Axios

### Backend
*   **Framework**: Django
*   **API**: Django REST Framework (DRF)
*   **Authentication**: Simple JWT
*   **Database**: SQLite (default) / PostgreSQL (configurable)

---

## 🚀 Getting Started

Follow these steps to set up the project locally.

### Prerequisites
*   Python 3.x
*   Node.js & npm

### 1️⃣ Backend Setup (Django)

Navigate to the project root:

```bash
cd Auth_Page
```

Create and activate a virtual environment:

```bash
# Windows
python -m venv .venv
.venv\Scripts\activate

# Mac/Linux
python3 -m venv .venv
source .venv/bin/activate
```

Install dependencies:
*(Ensure you have django, djangorestframework, django-cors-headers, djangorestframework-simplejwt installed)*

```bash
pip install django djangorestframework django-cors-headers djangorestframework-simplejwt
```

Run migrations and start the server:

```bash
python manage.py migrate
python manage.py runserver
```

The backend will run at `http://127.0.0.1:8000/`.

### 2️⃣ Frontend Setup (React)

Open a new terminal and navigate to the frontend directory:

```bash
cd Auth_Page/Login_Frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The frontend will run at `http://localhost:5173/` (or similar).

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/users/` | Register a new user |
| `POST` | `/api/token/` | Obtain Access & Refresh tokens (Login) |
| `POST` | `/api/token/refresh/` | Refresh Access token |

---

## 📂 Project Structure

```
Auth_Page/
├── Login_Frontend/      # React Frontend
│   ├── src/
│   │   ├── components/  # Signin.jsx, Signup.jsx
│   │   ├── App.jsx
│   │   └── ...
├── Login_Page/          # Django Project Settings
├── my_app/              # Django App (Models, Views, Serializers)
├── manage.py
└── README.md
```

## 🎨 Screenshots

*(Add your screenshots here)*

| Sign In | Sign Up |
| :---: | :---: |
| ![Signin Preview](path/to/signin-screenshot.png) | ![Signup Preview](path/to/signup-screenshot.png) |

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.
