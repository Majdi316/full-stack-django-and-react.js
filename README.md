# 📰 Article Management Fullstack Application

![License: MIT](https://img.shields.io/badge/License-MIT-green) ![Python](https://img.shields.io/badge/Python-3.11-blue) ![React](https://img.shields.io/badge/React-19.2.0-blue) ![Django](https://img.shields.io/badge/Django-6.0.2-green)

A **fullstack web application** built with **Django** and **React + Vite** for managing articles and comments with **role-based access control**.  

> Built for seamless content management with user-friendly UI and secure authentication.

---

## 🌟 Features

- 🔐 JWT-based authentication & role management  
- 📝 CRUD operations for articles (Admin only)  
- 💬 Comment system with edit/delete for users  
- 👁️ Visitors can browse articles without login  
- 📱 Responsive UI with **Material-UI**, **TailwindCSS**, and **Framer Motion**  
- ⚡ Fast frontend with **Vite**  

---

## 🎨 Screenshots

**Homepage / Article List**  

**Article Detail & Comments**  

**Admin Article Management**  

---

## 🛠 Technologies Used

### Backend

- **Python 3.x**, **Django 6.0**, **Django REST Framework**  
- **JWT Authentication** with `djangorestframework-simplejwt`  
- **Filtering** with `django-filter`  
- **CORS** handled via `django-cors-headers`  

**Backend Dependencies:**
asgiref, certifi, charset-normalizer, Django, django-cors-headers, django-filter, djangorestframework, djangorestframework_simplejwt, Faker, idna, PyJWT, requests, sqlparse, tzdata, urllib3


### Frontend

- **React 19.x** + **Vite**  
- **Material-UI (MUI)**, **TailwindCSS**, **Framer Motion**  
- **React Router v7**, **Axios**  
- **React Toastify** for notifications  

---



## 🚀 Installation

### Backend

```bash
git clone <your-repo-url>
cd backend
python -m venv venv
source venv/bin/activate      # Linux/Mac
venv\Scripts\activate         # Windows
pip install -r requirements.txt
cd ./serverSide/
python manage.py migrate
python manage.py runserver
cd ..
py test.py
```

### Frontend

```bash
cd client
npm install
npm run dev
```

---

## 📌 API Endpoints

### Authentication
- `POST /register/` → Register user  
- `POST /login/` → Obtain JWT  
- `GET /profile/` → Get user profile  
- `POST /token/refresh/` → Refresh JWT token  

### Articles
- `GET /latest/` → Latest articles  
- `GET /articles/` → All articles  
- `GET /articles/<id>/` → Article detail  
- `POST /article/create/` → Create article (Admin)  
- `PUT /articles/<id>/` → Update article (Admin)  
- `DELETE /articles/<id>/` → Delete article (Admin)  

### Comments
- `POST /articles/<id>/comment/` → Add comment (User)  
- `PUT /comment/<id>/edit/` → Edit comment (User)  
- `DELETE /comment/<id>/delete/` → Delete comment (User/Admin)  

---

## 👥 Roles & Permissions

| Role     | Permissions |
|----------|-------------|
| Visitor  | View articles |
| User     | View articles, Add/Edit/Delete own comments |
| Admin    | Manage articles, Delete any comment |

---


