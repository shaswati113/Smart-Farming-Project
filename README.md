# Smart-Farming-Project

🌱 Smart Farming platform combining ML, crop, soil, and weather data to support intelligent irrigation and data-driven farming decisions.

👉An ongoing team project that combines machine learning, weather, soil, crop, and farmer data to build intelligent tools for data-driven farming decisions.

## 📌 **Overview**

Smart Farming is a team-based project focused on combining machine learning and agricultural data to build intelligent tools for data-driven farming decisions.

The system consists of backend services, machine learning components, agricultural data processing, authentication, farmer profiles, and a frontend application currently under development.

A major focus of the project is an irrigation prediction system that uses agricultural and environmental features to predict whether irrigation may be required with evidence.

The machine learning model is trained locally using a CSV dataset containing approximately 10,000 records across training and testing data. The model is still being improved as new features and experiments are introduced.

🚧 Status: Active Development

The repository is being updated progressively. Some components, particularly the frontend, are still under development and will be added in upcoming updates.

## ✨ **Current Features**

🤖 **Machine Learning**

Locally trained machine learning model (**Coming soon**)  
CSV dataset with approximately 10,000 records (**Coming soon**)  
Training and testing data  
Continuous model improvement

💧 **Irrigation Prediction**

Predicts whether irrigation may be required  
Uses agricultural and environmental features  
Prediction model is actively being refined

🌦️ **Weather Services**

Weather data integration using Open-Meteo  
Weather information can be used as part of agricultural analysis

🌱 **Soil Services**

Soil-related data and services  
Designed to support agricultural analysis and ML-based predictions

🌾 **Crop & Farm Services**

Services for crop and farming-related information

👨‍🌾 **Farmer Profile**

Farmer-specific profile management  
Foundation for personalized agricultural functionality

🔐 **Authentication**

User registration  
User login  
JWT-based authentication  
Protected backend resources (**Coming soon**)  
Additional backend security measures (**Coming soon**)

🧪 **Automated Testing**

Jest-based testing  
100+ tests currently implemented  
Testing continues alongside feature development

🏗️ **System Architecture**

The project is being developed using a multi-component architecture:

                    ┌─────────────────────┐
                    │   Next.js / React   │
                    │   Frontend          │
                    │   🚧 In Development |
                    └──────────┬──────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │   Node.js / Express  │
                    │   Backend Services   │
                    └──────────┬──────────┘
                               │
             ┌─────────────────┼─────────────────┐
             │                 │                 │
             ▼                 ▼                 ▼
       ┌───────────┐    ┌─────────────┐   ┌─────────────┐
       │ MongoDB   │    │ FastAPI     │   │ Open-Meteo  │
       │ Database  │    │ ML Service  │   │ Weather API │
       └───────────┘    └──────┬──────┘   └─────────────┘
                               │
                               ▼
                        ┌─────────────┐
                        │ Local ML    │
                        │ Model       │
                        └─────────────┘

The architecture may evolve as additional features and services are introduced.

### 🛠️ **Technology Stack**

**Frontend**  
Next.js  
React

🚧 The frontend is currently under development and will be pushed to the repository in a later update.

**Backend**  
Node.js  
Express.js

The Node/Express layer handles application-level backend services, authentication, farmer-related functionality, and communication with other components.

**Machine Learning Service**  
Python  
FastAPI  
Locally trained ML model  
CSV-based training/testing dataset

FastAPI is used to expose machine learning functionality as a service that can be consumed by the application backend.

**Database**  
MongoDB

Used for application data such as users, authentication-related information, farmer profiles, and other persistent application data.

**Authentication**  
JWT (JSON Web Tokens)

**Testing**  
Jest  
100+ automated tests

**External Services**  
Open-Meteo — weather data

### 🧠 **Machine Learning**

The project includes a dedicated machine learning component developed in Python and exposed through a FastAPI service.

**Dataset**

The current dataset contains approximately: 10,000 records

The dataset is stored in CSV format and is divided into training and testing data.

**Current Objective**

One of the **primary ML objectives** is:

**Predict whether irrigation is required or not.**

The model uses relevant agricultural and environmental features to generate the prediction.

The model is not considered final. Training, feature selection, experimentation, and evaluation are ongoing.

As development progresses, the model and its input features may change.

### 🔐 **Authentication**

The backend implements JWT-based authentication.

Current authentication functionality includes:

User registration  
User login  
JWT token generation

<!--Authentication of protected resources
Farmer-specific account functionality-->

### 🧪 **Testing**

Testing is performed using Jest.

The project currently contains:

100+ automated tests

Tests are being added and updated as new services and features are introduced.

The testing strategy covers different backend services and application functionality, with additional coverage planned as development continues.

## 🚧 **Development Status**

This project is actively being developed by the team.

**Implemented / In Progress**

Backend foundation  
Node.js / Express services  
MongoDB integration  
User registration  
JWT authentication  
Farmer profile  
Crop/farm services  
Soil-related services  
Open-Meteo weather integration  
Python ML service  
FastAPI ML API  
Initial local ML model  
~10,000-record dataset  
100+ Jest tests  
ML model improvements  
Irrigation prediction refinement  
Frontend development  
Next.js / React frontend integration  
Additional agricultural features  
Further testing and validation  
Production/deployment preparation

**📅 Roadmap**

**Phase 1 — Backend & Core Services**  
Backend architecture  
Authentication  
Farmer profiles  
Crop services  
Soil services  
Weather integration

**Phase 2 — Machine Learning**  
Dataset preparation  
Initial model training  
ML service  
FastAPI integration  
Improve model performance  
Experiment with additional features  
Refine irrigation prediction

**Phase 3 — Frontend**  
Next.js application  
React UI  
Authentication interface  
Farmer dashboard  
Crop and soil information  
Weather information  
Irrigation prediction interface

**Phase 4 — Refinement**  
Expand test coverage  
Improve ML predictions  
Improve user experience  
Documentation  
Deployment

## 👥 **Team Project**

Smart Farming is being developed as a team project.

The project combines work across:

Backend development  
Frontend development  
Machine learning  
Data processing  
Database management  
API development  
Testing

Team member and contribution information can be added as the project progresses.

## ⚠️ **Project Status & Disclaimer**

This is an ongoing development project.

The machine learning model is still being trained, evaluated, and improved. Therefore, irrigation predictions should currently be treated as experimental outputs rather than definitive agricultural recommendations.

Features, APIs, model architecture, datasets, and application structure may change during development.

## 📄 **License**

License information will be added when finalized.

## 🙏 **Acknowledgements**

Open-Meteo for weather data services  
Jest for automated testing

## 📚 References & Resources

The following resources were used for learning, research, and reference during development:

- _Modern Full-Stack React Projects_ — Daneil Bugl
<!--- *Book Name* — Author Name
- [Open-Meteo Documentation](...) -->
  (Other relevant documentation and research papers will be added later)

All team members contributing to the project.

⭐ More features and components will be added as development continues.
