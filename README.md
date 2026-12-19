# 🌾 AgriAI — AI-Powered Smart Agriculture Platform

**AgriAI** is an advanced, full-stack smart farming web application designed to empower farmers and agricultural experts with real-time machine learning predictions, computer vision disease diagnosis, crop recommendations, meteorological advisories, soil balancing, multi-horizon mandi market price forecasting with AI selling advice, and multilingual AI consultation.

---

## 🖥️ App Preview

<p align="center">
  <img src="./frontend/src/assets/ss1.png" alt="AgriAI" width="100%" style="border-radius: 12px;" />
</p>

---

## ✨ Live Demo

<p align="center">
  <a href="https://agri-ai-5.vercel.app/" target="_blank" rel="noopener noreferrer">
    <img src="https://img.shields.io/badge/LIVE_DEMO-VISIT_AGRIAI-22C55E?style=for-the-badge&logo=vercel&logoColor=white&labelColor=000000" alt="Live Demo" height="38" />
  </a>
</p>

---

## 🌟 Core Features

- **🍃 AI Leaf Disease Detection** — Upload a leaf photo or capture one live using the webcam scanner to classify 15 plant conditions across Bell Pepper, Potato, and Tomato. Powered by a custom Deep CNN exported to TensorFlow Lite (`disease_model.tflite`) and executed via LiteRT (`ai-edge-litert`) for lightweight inference. Returns the top diagnosis, confidence score, top-3 ranked predictions, and treatment guidance, while persisting scan history per user in PostgreSQL (`DiseaseHistory`).
- **🌾 Crop Yield Prediction** — Estimates expected harvest yield in tonnes per hectare for 10 staple crops using a Scikit-Learn Random Forest Regressor (`yield_model.joblib`) trained on historical FAO datasets. Takes country/region, crop type, year, average rainfall, pesticide usage, and average temperature as inputs, and logs predictions for later review.
- **🌱 AI Crop Recommendation** — Predicts the best-suited crop along with the top-3 ranked alternatives and probability scores using a Scikit-Learn Random Forest Classifier (`crop_model.joblib`). Analyzes soil macronutrients (N, P, K), pH level, temperature, humidity, and rainfall to help farmers pick high-viability crops for their field conditions.
- **🧪 Soil Nutrient & pH Analyzer** — Evaluates lab soil test inputs (Nitrogen, Phosphorus, Potassium, and pH) through a rule-based chemistry balancing engine. Flags deficiencies or imbalances and provides targeted dosage/application recommendations for fertilizers (urea, SSP/DAP, MOP) and pH amendments (lime for acidic soil, gypsum for alkaline soil).
- **☀️ Weather & Spraying Advisory** — Integrates live meteorological data and a 3-day forecast from the Open-Meteo API, supporting both automatic GPS detection and manual location search. Computes a spraying window status (`Optimal`, `Marginal`, or `Avoid`) alongside practical field advisories to help time pesticide and fertilizer application.
- **📈 Mandi Market Price Forecasting** — Predicts APMC mandi prices (`₹/quintal`) across 100+ Indian agricultural commodities over selectable 7, 14, or 30-day horizons using a Random Forest Regressor (`market_forecast_model.joblib`) and `market_metadata.json`. Features commodity/mandi filtering, interactive charts (7-day carousel and full-horizon view), confidence ranges, peak-price windows, a daily breakdown table, and actionable `HOLD` / `SELL NOW` / `MONITOR MARKET` selling advice.
- **💬 Multilingual AI Chatbot** — Provides a conversational farming assistant powered by the Groq AI API (`openai/gpt-oss-120b` with automatic `openai/gpt-oss-20b` fallback). Answers agronomy, pest, soil, and market questions with Markdown-formatted responses in English, Hindi (हिंदी), and Bengali (বাংলা).
- **🛡️ Auth, History & Adaptive UI** — Includes user registration and login with PBKDF2 password hashing and Bearer token authentication, centralized PostgreSQL logging for disease scans and prediction history (filterable by tool via `/api/predictions/history`), full EN/HI/BN interface localization (`i18next`), and a responsive glassmorphic Light/Dark mode UI.

---

## 🛠️ Technology Stack

| Domain                      | Technology              | Version              | Purpose                                                                                         |
| :-------------------------- | :---------------------- | :------------------- | :---------------------------------------------------------------------------------------------- |
| **Frontend Core**           | React 19                | `v19.2.8`            | Declarative component UI library                                                                |
| **Build System**            | Vite                    | `v8.2.0`             | Ultra-fast development server & bundler                                                         |
| **Icons & UI**              | Lucide React            | `v1.31.0`            | Modern, lightweight icon library                                                                |
| **Internationalization**    | i18next / react-i18next | `v23.14.0 / v15.0.1` | Multilingual support (EN, HI, BN)                                                               |
| **Routing**                 | React Router DOM        | `v6.26.0`            | Client-side SPA routing                                                                         |
| **Backend Core**            | Flask                   | `v3.0.3`             | Python micro-framework for RESTful API                                                          |
| **ML Inference**            | LiteRT (ai-edge-litert) | `>=2.0.0`            | Lightweight TensorFlow Lite inference engine for Custom Deep CNN disease model (`~19 MB` model) |
| **Model Training & Export** | TensorFlow              | `v2.16+`             | Custom Deep CNN architecture on PlantVillage dataset & TFLite export                            |
| **Machine Learning**        | Scikit-Learn            | `v1.6.1`             | Random Forest Crop Yield, Crop Recommender & Multi-Horizon Mandi Price Forecaster               |
| **Model Serialization**     | Joblib                  | `v1.4.2`             | High-efficiency model persistence & compression for Random Forest estimators (`.joblib`)        |
| **Data Processing**         | NumPy & Pandas          | `v1.26.4 / v2.2.2`   | Dataset transformations & array calculations                                                    |
| **AI Assistant**            | Groq AI API             | `>=0.18.0`           | Multilingual agricultural LLM chatbot (`openai/gpt-oss-120b` / `openai/gpt-oss-20b`)            |
| **Database ORM**            | Flask-SQLAlchemy        | `v3.1.1`             | Unified PostgreSQL ORM (Neon / Cloud / Docker)                                                  |
| **DB Driver**               | psycopg2-binary         | `v2.9.9`             | PostgreSQL Python connector                                                                     |
| **Production Server**       | Gunicorn                | `v22.0.0`            | Python WSGI HTTP server                                                                         |
| **Containerization**        | Docker                  | —                    | Python 3.11.9-slim locked runtime for cloud services                                            |
| **Deployment (Backend)**    | Render                  | —                    | Free Docker web service (Flask API)                                                             |
| **Deployment (Database)**   | Neon                    | —                    | Free Serverless PostgreSQL (500 MB)                                                             |
| **Deployment (Frontend)**   | Vercel                  | —                    | Free static React SPA hosting                                                                   |

---

## 🔄 System Architecture

AgriAI is built following an enterprise-grade **3-Tier Architecture**, establishing clear separation between user presentation, business logic & AI inference, and database persistence.

```mermaid
graph TB
    subgraph Tier1["Tier 1: Presentation Tier (Client Layer - Vercel)"]
        direction TB
        UI["React 19 SPA (Vite Engine)"]
        Cam["WebCam Scanner & Image Capture"]
        I18N["i18next Engine (EN / HI / BN)"]
        APIClient["REST API Client (client.js)"]

        UI --- Cam
        UI --- I18N
        UI --> APIClient
    end

    subgraph Tier2["Tier 2: Application Tier (Business & AI Logic Layer - Render Docker)"]
        direction TB
        Flask["Flask REST API Gateway (Gunicorn WSGI)"]
        Auth["PBKDF2 Auth & Security Guard"]

        subgraph ML_AI["AI / ML Inference & Analytical Engines"]
            LiteRT["LiteRT Inference Engine (Custom Deep CNN)"]
            CropRF["Crop Recommender (Random Forest Classifier)"]
            YieldRF["Yield Predictor (Random Forest Regressor)"]
            MarketRF["Market Forecaster (Random Forest Regressor)"]
            SoilEng["Soil Chemistry N-P-K Balancer"]
            LLM["Groq AI Multilingual LLM Client (GPT-OSS)"]
        end

        subgraph ExternalAPIs["External Data Integrations"]
            Weather["Live Meteorology Weather API"]
        end

        Flask --> Auth
        Flask --> ML_AI
        Flask --> ExternalAPIs
    end

    subgraph Tier3["Tier 3: Data Tier (Persistence & Model Storage - Neon)"]
        direction TB
        DB[("PostgreSQL Database (Neon Cloud)")]
        Models[("Serialized Model Artifacts (.tflite & .joblib)")]
    end

    %% Tier Data Flow
    APIClient ==>|HTTPS / REST Requests| Flask
    Auth -->|ORM User Operations| DB
    ML_AI -->|Audit & Prediction Logs| DB
    ML_AI -->|Load Weights & Class Labels| Models
```

### 🏢 3-Tier Layer Breakdown

| Tier | Layer | Deployment Environment | Key Technologies | Core Responsibilities |
| :--: | :-- | :-- | :-- | :-- |
| **Tier 1** | **Presentation Tier** _(Client Layer)_ | Vercel Static Cloud | React 19, Vite 8, React Router DOM, Lucide React, Vanilla CSS3 (Glassmorphism), i18next / react-i18next | Renders the responsive SPA with Light/Dark mode and EN/HI/BN localization, handles camera capture and image uploads for leaf scanning, displays interactive price forecast charts and advisories, and communicates with the backend via a Bearer-authenticated REST API client (`client.js`). |
| **Tier 2** | **Application Tier** _(Business & AI Logic Layer)_ | Render Web Service (Docker — Python 3.11.9-slim) | Flask 3, Gunicorn WSGI, LiteRT (`ai-edge-litert`), Scikit-Learn, Joblib, NumPy & Pandas, Groq AI API (`gpt-oss-120b` / `20b`), Open-Meteo API | Serves the RESTful API gateway with PBKDF2 password hashing and token-based auth, executes local ML inference (`.tflite` CNN disease detection, Random Forest crop recommendation, yield prediction, and 7/14/30-day mandi price forecasting), runs rule-based soil N-P-K/pH balancing, fetches live 3-day weather and spraying advisories, and powers the multilingual AI chatbot. |
| **Tier 3** | **Data Tier** _(Persistence & Model Storage Layer)_ | Neon Serverless PostgreSQL Cloud + Container Disk | PostgreSQL RDBMS, Flask-SQLAlchemy ORM, `psycopg2-binary`, Serialized Artifacts (`.tflite`, `.joblib`, `.json`) | Persists user accounts, disease scan records, and prediction logs (`User`, `DiseaseHistory`, `PredictionHistory`) via SQLAlchemy ORM, and stores trained model artifacts (`disease_model.tflite`, `crop_model.joblib`, `yield_model.joblib`, `market_forecast_model.joblib`) along with class labels (`class_indices.json`) and market metadata (`market_metadata.json`). |

---

## 📂 Project Structure

```text
AgriAI/
├── backend/
│   ├── Dockerfile            # Docker image — locks Python 3.11.9-slim runtime
│   ├── app.py                # Flask Application Factory, Routes & Error Handlers
│   ├── models_db.py          # SQLAlchemy Models (User, DiseaseHistory, PredictionHistory)
│   ├── requirements.txt      # Python Dependencies (LiteRT, Flask, Gunicorn, psycopg2, scikit-learn, pandas)
│   ├── models/
│   │   ├── disease_model.tflite          # Custom Deep CNN disease detection model (TFLite format)
│   │   ├── crop_model.joblib             # Scikit-Learn Random Forest crop recommender
│   │   ├── yield_model.joblib            # Scikit-Learn Random Forest yield predictor
│   │   ├── market_forecast_model.joblib  # Scikit-Learn Random Forest multi-horizon mandi price forecaster
│   │   ├── market_metadata.json          # Metadata & features for 100+ commodities & APMC mandis
│   │   └── class_indices.json           # Disease class label mapping (15 plant/disease classes)
│   ├── routes/
│   │   ├── auth.py           # User Authentication Routes & Profile Context
│   │   ├── disease.py        # TFLite Image Scanner & Leaf Disease API
│   │   ├── crop_recommend.py # Soil & Climate Crop Recommender API
│   │   ├── yield_predict.py  # FAO Harvest Yield Predictor API
│   │   ├── soil.py           # Soil N-P-K & Acidic/Alkaline Fertilizer Balancer API
│   │   ├── weather.py        # Live Meteorology & 3-Day Farming Advisory API
│   │   ├── market.py         # Multi-Horizon APMC Mandi Price Forecaster & AI Selling Advisory API
│   │   └── chatbot.py        # Multilingual Farmer Assistant (GPT-OSS LLM) API
│   └── ml_training/          # ML Model Training Notebooks
│       ├── disease_detection.ipynb          # Clean 6-step Custom CNN trainer & TFLite exporter (15 classes, 10 epochs)
│       ├── crop_recommendation.ipynb         # Scikit-Learn Crop Recommender trainer
│       ├── yield_prediction.ipynb           # Scikit-Learn FAO Yield Predictor trainer
│       └── Market_Price_Forecasting.ipynb   # Scikit-Learn Multi-Horizon Mandi Price Forecaster trainer
├── frontend/
│   ├── src/
│   │   ├── api/client.js     # Fetch-based API client with Bearer token authorization
│   │   ├── components/       # Reusable UI Components (Navbar, ThemeToggle, LanguageSwitcher)
│   │   ├── pages/            # View Pages
│   │   │   ├── LandingPage.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── DiseaseDetection.jsx
│   │   │   ├── CropRecommendation.jsx
│   │   │   ├── YieldPrediction.jsx
│   │   │   ├── SoilAnalysis.jsx
│   │   │   ├── WeatherAdvice.jsx
│   │   │   ├── MarketPrices.jsx            # Multi-Horizon Mandi Price Forecasting UI & Carousel Charts
│   │   │   ├── Chatbot.jsx
│   │   │   ├── LoginPage.jsx
│   │   │   ├── SignupPage.jsx
│   │   │   └── LoadingPage.jsx
│   │   ├── i18n/             # Locale Translations (en, hi, bn)
│   │   └── index.css         # Global Glassmorphic Design System & CSS Variables
│   ├── vercel.json           # Vercel SPA Client-Side Routing Configuration
│   └── package.json          # Frontend Dependencies & Scripts
├── .gitattributes            # Excludes .ipynb notebooks from GitHub language stats
├── .gitignore                # Environment & Build Ignore Rules
└── README.md                 # Project Documentation
```

---

## 🚀 Local Development Setup

### 1. Backend Setup

```bash
cd backend

# Install Python dependencies
pip install -r requirements.txt

# Create a .env file with your credentials
echo "GROQ_API_KEY=your_groq_api_key" > .env
echo "DATABASE_URL=postgresql://user:password@host:5432/dbname" >> .env

# Run the Flask development server
python app.py
```

Backend starts at `http://localhost:5000`

### 2. Frontend Setup

```bash
cd frontend

# Install Node dependencies
npm install

# Create .env.local with backend URL
echo "VITE_API_URL=http://localhost:5000/api" > .env.local

# Start the Vite development server
npm run dev
```

Frontend starts at `http://localhost:5173`

### Demo Account

| Email             | Password   |
| ----------------- | ---------- |
| `demo@agriai.org` | `demo1234` |

---

## 🌐 Production Deployment

The application can be deployed using a **free-forever cloud stack**:

| Service      | Platform                     | Notes                                                         |
| ------------ | ---------------------------- | ------------------------------------------------------------- |
| **Frontend** | [Vercel](https://vercel.com) | Auto-deploys static SPA from `main` branch                    |
| **Backend**  | [Render](https://render.com) | Docker web service (spins down after inactivity on free tier) |
| **Database** | [Neon](https://neon.tech)    | Free Serverless PostgreSQL (500 MB limit)                     |

### Backend — Render (Docker)

1. Create a **Web Service** on Render.
2. Connect your GitHub repo → set **Root Directory**: `backend`, **Runtime**: `Docker`.
3. Add environment variables:
   - `DATABASE_URL` → Neon connection pooler URI.
   - `GROQ_API_KEY` → Your Groq API key (from console.groq.com).

### Database — Neon

1. Create a free project at [neon.tech](https://neon.tech).
2. Enable connection pooling in the project dashboard.
3. Copy the pooled URI and set it as `DATABASE_URL` in `backend/.env` (and Render for deployment).

### Frontend — Vercel

1. Import your GitHub repo to [vercel.com](https://vercel.com).
2. Set **Root Directory**: `frontend`, **Framework**: `Vite`.
3. Add environment variable:
   - `VITE_API_URL` → Your Render backend URL (e.g. `https://agriai-backend-xxxx.onrender.com`).

---

## 🔑 Environment Variables

| Variable       | Location                       | Description                                      |
| -------------- | ------------------------------ | ------------------------------------------------ |
| `GROQ_API_KEY` | `backend/.env` + Render        | Groq API key for AI chatbot                      |
| `DATABASE_URL` | `backend/.env` + Render        | Neon PostgreSQL connection pooler URI            |
| `VITE_API_URL` | `frontend/.env.local` + Vercel | Backend API base URL (trailing `/api` is appended automatically if omitted) |

---

## 📡 API Endpoints

| Method | Endpoint                   | Description                                                                                            |
| ------ | -------------------------- | ------------------------------------------------------------------------------------------------------ |
| `GET`  | `/api/health`              | Service health check                                                                                   |
| `POST` | `/api/auth/register`       | User registration                                                                                      |
| `POST` | `/api/auth/login`          | User authentication & token issuance                                                                   |
| `GET`  | `/api/auth/me`             | Fetch authenticated user profile                                                                       |
| `POST` | `/api/disease/predict`     | Leaf disease diagnosis from photo scan                                                                 |
| `GET`  | `/api/disease/history`     | Retrieve past disease diagnosis history                                                                |
| `POST` | `/api/crop/recommend`      | Crop recommendation based on soil N-P-K & weather inputs                                               |
| `POST` | `/api/yield/predict`       | Crop harvest yield prediction (tonnes/hectare)                                                         |
| `POST` | `/api/soil/recommend`      | Rule-based soil N-P-K & pH fertilizer/amendment recommendations                                        |
| `GET`  | `/api/weather/advice`      | Live weather forecast & 3-day farming advisory                                                         |
| `GET`  | `/api/market/commodities`  | List 100+ supported agricultural commodities with average modal prices & market counts                 |
| `GET`  | `/api/market/mandis`       | Query APMC mandis, districts, states & modal prices for a selected crop (`?crop=Wheat`)                |
| `GET/POST` | `/api/market/predict`  | Multi-horizon price forecast (7/14/30 days), peak window & AI selling advice (`?crop=&mandi=&period=`) |
| `GET/POST` | `/api/market/trend`    | Alias to `/api/market/predict`                                                                         |
| `GET/POST` | `/api/market/forecast` | Alias to `/api/market/predict`                                                                         |
| `POST` | `/api/chatbot/message`     | Multilingual AI farming assistant (Groq LLM)                                                           |
| `GET`  | `/api/predictions/history` | Retrieve recent prediction logs, optionally filtered by `?tool=`                                       |
