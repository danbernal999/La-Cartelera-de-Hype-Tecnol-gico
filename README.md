# 🔥 Cartelera de Hype Tecnológico

Aplicación fullstack que procesa datos simulados de YouTube y los presenta en una cartelera visual con un sistema de puntuación llamado **Nivel de Hype**.

## 🧱 Tecnologías

- **Backend:** NestJS + TypeScript
- **Frontend:** React + Vite

## 📁 Estructura
hype-board/
├── backend/   → API REST con NestJS
└── frontend/  → Interfaz con React

## 🚀 Cómo correr el proyecto

### Backend

```bash
cd backend
npm install
npm run start:dev
```

El servidor corre en: `http://localhost:3001`
Endpoint disponible: `GET /api/videos`

### Frontend

```bash
cd frontend
npm install
npm run dev
```

La app corre en: `http://localhost:5173`

> ⚠️ El backend debe estar corriendo antes de abrir el frontend.