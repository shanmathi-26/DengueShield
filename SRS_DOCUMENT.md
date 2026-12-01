# SYSTEM REQUIREMENTS SPECIFICATION (SRS)

## Full Stack Java (AI-Integrated) Training Programme

| Parameter | Value |
| :--- | :--- |
| **Project Title** | DengueShield — Dengue and Mosquito Breeding Risk Prediction Platform |
| **SIH Problem Statement ID** | SIH25 |
| **Ministry / Organisation** | Ministry of Health and Family Welfare / Public Health & Smart Cities |
| **Domain Category** | Public Health / Smart Cities |
| **Team Name** | Nexio |
| **Team Members** | 1. Kishore S (ECE, III Year)<br>2. Sasmitha V (IT, III Year)<br>3. Shanmathi SR (IT, III Year) |
| **Institution** | Karpagam College Of Engineering |
| **Project Type** | Software only |
| **Version** | v2.0 (Post Internal Review & Code Verification) |
| **Date** | September 20, 2026 |
| **Faculty Mentor** | Mr. Jegathesh P |

---

## DOCUMENT REVISION HISTORY

| Version | Date | Author | Description of Changes |
| :--- | :--- | :--- | :--- |
| v1.0 | Week 1 | Team Nexio | Initial draft — SRS skeleton completed |
| v1.1 | Week 4 | Team Nexio | Mid-project revision — updated user classes, microservice ports, and API outlines |
| v2.0 | September 20, 2026 | Team Nexio | **Post Internal Review & Code Verification** — Complete SRS content verification and completion against DengueShield codebase; updated exact algorithms (Random Forest Classifier, Single Exponential Smoothing with environmental risk weighting, Greedy Nearest Neighbor with Haversine distance), microservice routing (Spring Cloud Gateway static routes on Port 8080, 5 Java Spring Boot microservices on Ports 8081-8085 + Python Flask AI Service on Port 5001), verified Google Gemini model (`gemini-2.5-flash` / fallback `gemini-2.5-pro`), exact database schema (10 MySQL entities), 5 user roles, and full API specifications. |

---

# 1. INTRODUCTION

## 1.1 Purpose
This System Requirements Specification (SRS) document describes the comprehensive functional and non-functional requirements for the **DengueShield — Dengue and Mosquito Breeding Risk Prediction Platform**, developed as part of the Smart India Hackathon 2025 submission under Problem Statement ID **SIH25**. Prepared in strict accordance with **IEEE Std 830-1998**, this document serves as the primary agreement between the development team (Team Nexio), academic project mentors, industry reviewers, and municipal public health stakeholders. It provides an authoritative technical specification covering system architecture, microservices topology, AI/ML model integration, MySQL database design, REST APIs, user interfaces, security controls, and deployment strategies.

## 1.2 Scope
* **System Name**: DengueShield — Dengue and Mosquito Breeding Risk Prediction Platform
* **What the System Does**:
  DengueShield is a web-based public health risk prediction, forecasting, reporting, monitoring, and decision-support platform designed to transform traditional reactive dengue control into proactive vector management. Citizens can report stagnant water, mosquito breeding locations, and suspected fever clusters accompanied by precise GPS location coordinates and supporting photograph evidence.
  
  The platform processes citizen complaints through a microservices backend powered by Java Spring Boot and integrates an intelligent Python AI Service alongside the Google Gemini API. Key platform capabilities include:
  * **AI Dengue Risk Prediction**: Evaluates environmental and epidemiological feature vectors using a Random Forest Classifier to assign dengue risk categories (Low, Medium, High) with probability scores and Explainable AI (XAI) feature importances.
  * **AI Hotspot Forecasting**: Predicts 7-day ward case numbers and identifies emerging mosquito breeding zones using Single Exponential Smoothing weighted by environmental risk factors.
  * **AI Route Optimization**: Computes optimized inspection travel routes for field employees using a Greedy Nearest-Neighbor algorithm based on Haversine distance calculations.
  * **Generative AI Assistant & Vision**: Interfacing with the Google Gemini API (`gemini-2.5-flash`), the system provides an interactive 24/7 Chatbot, automated AI image verification for stagnant water photos, and automated regional executive summary report generation.
  * **Role-Based Interactive Dashboards**: Custom interfaces designed for Citizens, Field Employees, Health Officers, Regional Managers, and System Administrators.
  * **Risk Maps & Alerts**: Dynamic OpenStreetMap interactive risk maps, threat radar monitors, and real-time alert notification management.

## 1.3 Definitions, Acronyms & Abbreviations

| Term / Acronym | Definition |
| :--- | :--- |
| **SRS** | System Requirements Specification — this document |
| **SIH** | Smart India Hackathon 2025 |
| **API** | Application Programming Interface |
| **REST** | Representational State Transfer — architectural style for HTTP APIs |
| **JWT** | JSON Web Token — URL-safe token used for stateless authentication |
| **ML / AI** | Machine Learning / Artificial Intelligence |
| **CRUD** | Create, Read, Update, Delete — basic database data operations |
| **CI/CD** | Continuous Integration / Continuous Deployment — automated build, test, and release pipeline |
| **FR** | Functional Requirement |
| **NFR** | Non-Functional Requirement |
| **UC** | Use Case |
| **ER** | Entity-Relationship (database schema model) |
| **PWA** | Progressive Web Application — web app supporting mobile capabilities |
| **GPS** | Global Positioning System |
| **HOTSPOT** | Geographical area identified as having comparatively high dengue infection or mosquito-breeding risk |
| **RISK SCORE** | AI-generated numerical or categorical indication of dengue-related risk for an area |
| **CITIZEN REPORT** | Complaint/report submitted by a citizen regarding stagnant water or mosquito breeding hazards |
| **HEALTH OFFICER** | Authorized public health employee who monitors reports, verifies hazards, and manages inspections |
| **FIELD EMPLOYEE** | Staff member responsible for physical field inspections and submitting resolution reports |
| **MANAGER** | Regional authority responsible for monitoring regional activities and submitting summary reports |
| **ADMIN** | System-level administrator responsible for managing users, roles, wards, districts, and system configuration |
| **SPA** | Single Page Application (built using React.js) |
| **HAVERSINE** | Mathematical formula calculating spherical distance between two GPS latitude/longitude points |
| **XAI** | Explainable Artificial Intelligence — providing human-understandable feature importance weights |

## 1.4 References
* **IEEE Std 830-1998**: IEEE Recommended Practice for Software Requirements Specifications.
* **Smart India Hackathon 2025**: Problem Statement SIH25 — Dengue and Mosquito Breeding Risk Prediction Platform.
* **Spring Boot Documentation**: Spring Boot 3.2.5, Spring Cloud Gateway MVC, Spring Security 6.x.
* **React Documentation**: React 18.3.1, React Router DOM v6, Vite 7.3.6.
* **MySQL 8.0 Reference Manual**: Database entities, indexes, and spatial query specifications.
* **Leaflet.js & OpenStreetMap Documentation**: Interactive map layer rendering and marker plotting.
* **Google Gemini API Documentation**: Gemini REST API specifications (`gemini-2.5-flash`).
* **scikit-learn Documentation**: Python 3.11 machine learning libraries (`RandomForestClassifier`, `joblib`).

## 1.5 Document Overview
Section 2 describes the overall system architecture, product features, user classes, operating environment, implementation constraints, and assumptions. Section 3 outlines the microservice system architecture, technology stack, and data flows. Section 4 specifies external user, software, and communication interfaces. Section 5 presents detailed Functional Requirements for every microservice following strict SRS field structures. Section 6 specifies all AI/ML modules in full detail. Section 7 defines measurable Non-Functional Requirements. Section 8 details the MySQL database ER schema and table definitions. Section 9 provides the API design overview. Section 10 describes deployment and DevOps plans. Section 11 outlines project timeline milestones. Section 12 specifies team role assignments. Section 13 presents the project Risk Register. Section 14 contains the Appendix with glossary terms, AI training details, and API request/response samples.

---

# 2. OVERALL DESCRIPTION

## 2.1 Product Perspective
DengueShield is a web-based public health risk prediction platform developed to support proactive dengue prevention and mosquito-breeding risk management. Traditional dengue monitoring relies heavily on manual paper reporting, delayed field inspections, and reactive vector control after infection clusters appear. DengueShield provides a centralized digital ecosystem where citizen reports, inspection outcomes, geographical ward data, and environmental indicators are continuously collected and analyzed.

The platform follows a clean, microservice-based architecture:
```
[ Citizens / Field Employees / Health Officers / Managers / Admins ]
                                  │
                                  ▼ (HTTPS REST / JSON)
                       [ React 18 SPA / PWA ]
                                  │
                                  ▼ (Port 8080)
                     [ Spring Cloud Gateway ]
                                  │
      ┌────────────┬──────────────┼──────────────┬────────────┐
      ▼ (8081)     ▼ (8082)       ▼ (8083)       ▼ (8084)     ▼ (8085)
   [ User ]     [Citizen ]     [Officer ]     [Dashboard]  [AI Predict]
   [Service]    [Report  ]     [Service ]     [Service  ]  [ Service ]
      │            │              │              │            │
      └────────────┴──────┬───────┴──────────────┴────────────┘
                          ▼
                 [ MySQL 8.0 DB ] ◄──► [ Python AI Flask (5001) ] ◄──► [ Google Gemini API ]
```
The React 18 frontend communicates through a unified **Spring Cloud Gateway (Port 8080)**, which routes API requests to five Spring Boot domain microservices backed by a central **MySQL 8.0** database. Complex machine learning algorithms (Random Forest risk prediction, Single Exponential Smoothing hotspot forecasting, Greedy Nearest Neighbor route optimization) execute in a dedicated **Python Flask AI Service (Port 5001)**. Conversational AI, image detection, and executive summaries interface directly with the **Google Gemini API**.

## 2.2 Product Functions — Feature Summary

| # | Feature Name | Description |
| :---: | :--- | :--- |
| **1** | **Citizen Reporting System** | Citizens can submit complaints regarding stagnant water, mosquito breeding spots, or fever clusters with mandatory image attachments. |
| **2** | **GPS Location Reporting** | Reports capture precise latitude/longitude coordinates and reverse-geocode them into readable addresses via Nominatim. |
| **3** | **AI Dengue Risk Prediction** | Random Forest ML model analyzes 7 environmental/vector features to calculate risk levels (Low, Medium, High) and XAI feature importances. |
| **4** | **AI Hotspot Forecasting** | Single Exponential Smoothing with environmental risk weighting forecasts 7-day ward case trends and identifies high-risk zones. |
| **5** | **Interactive Risk Maps** | Displays ward-level risk polygons, hotspot radius circles, and complaint markers on interactive OpenStreetMap layers using Leaflet.js. |
| **6** | **Inspection Priority List** | Automatically ranks pending complaints and field inspections by risk priority (`High`, `Medium`, `Low`) for health officers. |
| **7** | **Real-Time Notification System** | Sends targeted notifications to users regarding report verification, inspection assignments, and hotspot alerts with unread tracking. |
| **8** | **AI Chatbot (Gemini Powered)** | Provides an interactive 24/7 conversational assistant using `gemini-2.5-flash` to answer dengue prevention and medical guidance queries. |
| **9** | **AI Image Detection (Gemini Vision)**| Analyzes uploaded photos using Gemini Vision AI to verify stagnant water and mosquito larvae evidence automatically. |
| **10** | **Field Route Optimization** | Generates optimized inspection travel routes for field employees using Greedy Nearest-Neighbor pathfinding with Haversine distance. |
| **11** | **Analytics & Regional Summaries** | Renders analytical charts (Recharts) and generates downloadable executive regional summary reports using Gemini LLM. |
| **12** | **Gamified Citizen Points** | Awards gamification points to citizens for verified report submissions, fostering community participation. |

## 2.3 User Classes and Characteristics

| User Role | Description | Technical Expertise | Primary Actions | Access Level |
| :--- | :--- | :--- | :--- | :--- |
| **Citizen** | Public user reporting local dengue hazards | Low | Submit complaints, upload images, track report status, view public risk maps, use AI Image Detector, interact with AI Chatbot, check leaderboard points. | Role: `citizen`<br>(Read + Submit Own Data) |
| **Field Employee** | Sanitation staff executing physical field inspections | Low to Medium | View assigned inspections, update inspection status, submit resolution photos, follow AI-optimized travel routes. | Role: `employee`<br>(Read Assigned + Write Field Results) |
| **Health Officer** | Public health official managing ward vector control | Medium | Review & verify citizen complaints, assign inspections to field employees, monitor threat radar, view AI alerts, manage hotspots. | Role: `officer`<br>(Ward Management Admin) |
| **Manager** | Regional authority monitoring district-wide activities | Medium to High | View regional statistics, evaluate officer performance, generate and submit AI regional summary reports. | Role: `manager`<br>(Regional Monitoring Admin) |
| **Administrator** | System administrator managing users and configurations | High | Manage users (citizens, officers, managers), manage wards and districts, monitor system-wide AI analytics, configure system parameters. | Role: `admin`<br>(Full System Admin) |
| **AI/ML Subsystem** | Automated backend service executing model inference | N/A (System) | Compute risk scores, calculate 7-day hotspot forecasts, optimize inspection routes, evaluate image verification. | Service Inter-Communication |

## 2.4 Operating Environment

| Component | Technology / Specification |
| :--- | :--- |
| **Client OS** | Windows 10/11, macOS, Linux, Android, iOS |
| **Client Web Browser** | Google Chrome 100+, Microsoft Edge 100+, Firefox 100+, Safari 15+ |
| **Frontend Runtime** | Node.js 18+ (Vite Development Environment) |
| **Frontend Framework** | React 18.3.1, JavaScript (ES6+), Bootstrap 5.3 |
| **API Gateway Layer** | Java 21, Spring Cloud Gateway MVC (Port 8080) |
| **Backend Framework** | Java 21, Spring Boot 3.2.5, Spring Security, Spring Data JPA |
| **Python AI Service** | Python 3.11, Flask 3.0.3, scikit-learn 1.4.2, NumPy, Pandas, Joblib (Port 5001) |
| **Database System** | MySQL 8.0+ (Relational Primary Storage) |
| **Map Engine** | Leaflet.js 1.9.4 with OpenStreetMap Tiles |
| **External AI Engine** | Google Gemini API (`gemini-2.5-flash` / fallback `gemini-2.5-pro`) |

## 2.5 Design and Implementation Constraints
* **Backend Architecture**: All backend domain microservices must be implemented in Java 21 using Spring Boot 3.2.5.
* **Frontend Architecture**: The frontend application must be developed as a Single Page Application (SPA) using React 18 and Vite.
* **Authentication**: All protected API endpoints must enforce stateless JWT (JSON Web Token) authentication passed via HTTP headers (`Authorization: Bearer <token>`).
* **Role-Based Access Control**: Strict RBAC must restrict feature access according to assigned user roles (`citizen`, `employee`, `officer`, `manager`, `admin`).
* **Database**: Persistent application data must be stored in MySQL 8.0 using JPA/Hibernate ORM mappings.
* **Microservices Division**: Backend functionality must be divided into domain-specific microservices routed through Spring Cloud Gateway on Port 8080.
* **AI Engine Separation**: Machine learning models must be served independently via a Python Flask microservice on Port 5001.
* **Security**: User passwords must be hashed using BCrypt prior to persistence. Plaintext passwords must never be stored or logged.
* **Decision Support Role**: AI-generated predictions, risk scores, and hotspot forecasts are advisory decision-support information and do not replace authorized public health officer decisions.

## 2.6 Assumptions and Dependencies
### Assumptions:
* Users possess a computer or smartphone with an active internet connection.
* Citizens provide reasonably accurate information and geographic locations when submitting reports.
* Uploaded complaint images are relevant, in standard formats (JPEG, PNG, WebP), and under 10MB.
* Health officers and field employees have appropriate credentials assigned to specific municipal wards.
* Local or server environments hosting MySQL and Python Flask AI Service are continuously operational.

### Dependencies:
* **MySQL 8.0 Database**: Required for relational persistent storage of users, complaints, inspections, wards, and hotspots.
* **Google Gemini API Key**: Required for AI Chatbot, AI Image Detection, and AI Summary Generation.
* **OpenStreetMap Tile Servers**: Required for map rendering in Leaflet.js.
* **Nominatim API**: Required for reverse geocoding coordinates into readable street addresses.
* **Python ML Libraries**: `scikit-learn`, `numpy`, `pandas`, `joblib`, and `flask` installed in the Python 3.11 environment.

---

# 3. SYSTEM ARCHITECTURE

## 3.1 High-Level Architecture Description
DengueShield follows a clean, decoupled microservices architecture structured across five distinct operational layers:

```
[ PRESENTATION LAYER ]
  React 18 SPA (Vite)  ──►  Axios HTTP Client  ──►  Leaflet.js Map Engine
        │
        ▼ (HTTPS REST / JSON)
[ GATEWAY LAYER (Port 8080) ]
  Spring Cloud Gateway  ──►  JWT Validation Filter  ──►  CORS & Header Handler
        │
        ├──────────────────────┬──────────────────────┬──────────────────────┬──────────────────────┐
        ▼ (Port 8081)          ▼ (Port 8082)          ▼ (Port 8083)          ▼ (Port 8084)          ▼ (Port 8085)
[ SERVICE LAYER ]
  User Service          Citizen Service        Officer Service        Dashboard Service      AI Prediction Service
  • Auth & Profile      • Complaints           • Inspections          • Statistics           • ML Integration
  • Wards & Districts   • Photo Storage        • Hotspots             • Analytics            • Gemini Client
  • Notifications       • Status Tracking      • Threat Radar         • Regional Summaries   • Python Rest Client
        │                      │                      │                      │                      │
        └──────────────────────┴──────────┬───────────┴──────────────────────┴──────────────────────┘
                                          ▼
[ DATA LAYER ]                   [ MySQL 8.0 Database ]  (Primary Relational Store)
                                          ▲
                                          │
[ AI / ML INFERENCE LAYER ]        [ Python Flask AI Service (Port 5001) ]  ◄──►  [ Google Gemini API ]
  • Random Forest Risk Model       • Exponential Hotspot Smoothing          • Gemini 2.5 Flash / Pro
  • Greedy Haversine Routing       • Feature Importances (XAI)               • Vision Image Detection
```

### Layer Interaction Overview:
1. **Presentation Layer**: React Single Page Application handles UI rendering, responsive layouts, form validation, map overlays, and state management.
2. **Gateway Layer**: Spring Cloud Gateway running on Port 8080 intercepts all client HTTP requests, validates JWT authorization headers, enforces CORS policies, and dispatches requests to downstream microservices via static URI routing.
3. **Service Layer**: Five standalone Java Spring Boot microservices process domain business logic.
4. **Data Layer**: Centralized MySQL 8.0 relational database maintains structural data integrity across ten relational tables.
5. **AI / ML Layer**: Dedicated Python 3.11 Flask service (Port 5001) executes scikit-learn models and mathematical algorithms. The Java AI Prediction Service bridges backend requests to both the Flask service and Google Gemini API.

## 3.2 Microservices Breakdown

| # | Microservice Name | Port | Primary Database | Domain Responsibilities |
| :---: | :--- | :---: | :---: | :--- |
| **1** | **API Gateway Service** | `8080` | — | Intercepts all incoming client API traffic, validates JWT security tokens, handles CORS configuration, and routes requests to ports 8081–8085. |
| **2** | **User Service** | `8081` | MySQL (`dengueshield`) | Manages user registration, BCrypt authentication, JWT issuance, profile updates, password resets, ward/district lookup data, and user notifications. |
| **3** | **Citizen Reporting Service** | `8082` | MySQL (`dengueshield`) | Handles complaint creation, photo attachment uploads, GPS location mapping, citizen complaint tracking, and gamification points updates. |
| **4** | **Officer Service** | `8083` | MySQL (`dengueshield`) | Manages health officer complaint verification, field inspection creation and employee assignment, inspection status updating, and hotspot creation. |
| **5** | **Dashboard Service** | `8084` | MySQL (`dengueshield`) | Aggregates role-specific analytics metrics, generates summary stats, feeds threat radar data, and manages regional summary report submissions. |
| **6** | **AI Prediction Service** | `8085` | MySQL (`dengueshield`) | Acts as the Java orchestration service connecting microservices to the Python Flask AI service (Port 5001) and Google Gemini API endpoint. |
| **7** | **Python AI Service** | `5001` | — | Independent Python Flask microservice executing Random Forest risk classification, Single Exponential Smoothing hotspot forecasting, and Haversine route optimization. |

## 3.3 Technology Stack

| Layer | Technology | Specification / Version | Purpose |
| :--- | :--- | :--- | :--- |
| **Frontend Framework** | React.js | `18.3.1` (with Vite `7.3.6`) | Core UI library for building responsive Single Page Application. |
| **State & Routing** | React Router DOM | `6.26.2` | Client-side routing and protected role-based route guards. |
| **HTTP Client** | Axios | `1.7.7` | Asynchronous REST API requests with JWT header interceptors. |
| **Mapping Engine** | Leaflet.js & React-Leaflet | `1.9.4` / `4.2.1` | Interactive map display, custom pin markers, and risk heatmaps. |
| **Charts & Graphics** | Recharts & Chart.js | `3.9.1` / `4.4.4` | Rendering analytical charts, trend graphs, and risk distribution pies. |
| **Styling Framework** | Bootstrap | `5.3.3` | Responsive grid system and UI components. |
| **Backend Framework** | Spring Boot | `3.2.5` (Java 21) | Enterprise RESTful microservices framework. |
| **Security & Auth** | Spring Security & JJWT | `0.11.5` | Stateless JWT authentication and role-based access control (RBAC). |
| **API Gateway** | Spring Cloud Gateway MVC | `3.2.5` | Microservice entry point, request routing, and header filtering. |
| **ORM / Persistence** | Spring Data JPA / Hibernate | `3.2.5` | Object-Relational Mapping to MySQL database schema. |
| **Relational Database** | MySQL Server | `8.0+` | Persistent storage for users, complaints, inspections, hotspots. |
| **AI Runtime Engine** | Python | `3.11` (Flask `3.0.3`) | Serving machine learning models over HTTP endpoints. |
| **ML & Statistics** | scikit-learn / NumPy / Pandas | `1.4.2` / `1.26.4` / `2.2.2` | Random Forest training/inference, mathematical calculations. |
| **Generative AI** | Google Gemini API | `gemini-2.5-flash` / `pro` | LLM chatbot responses, report summaries, visual image verification. |
| **Build Tools** | Apache Maven / npm | Maven 3.9+ / npm 10+ | Dependency management and build automation. |
| **Containerization** | Docker & Docker Compose | Docker Desktop 24+ | Container packaging and local orchestration setup. |

## 3.4 Hardware Component Specification
**Not Applicable.** DengueShield is a pure software-only web platform. It does not require proprietary physical hardware sensors or embedded IoT microcontrollers.

## 3.5 Data Flow Description

| Step | Data Flow Description |
| :---: | :--- |
| **1** | Citizen fills out stagnant water complaint on React frontend, attaching GPS coordinates and a photo file. |
| **2** | Axios sends a `POST /api/complaints` request containing `multipart/form-data` to the API Gateway at `http://localhost:8080`. |
| **3** | API Gateway intercepts request, validates the attached JWT token, confirms `ROLE_CITIZEN`, and routes the payload to `citizen-reporting-service` (Port 8082). |
| **4** | `citizen-reporting-service` saves the photo to local disk storage (`/uploads`), persists complaint record to MySQL database with status `pending`, and updates citizen gamification points in `user-service`. |
| **5** | Health Officer views pending complaints on Officer Dashboard (`GET /api/complaints/officer/assigned`). |
| **6** | Officer triggers risk assessment; `officer-service` invokes `ai-prediction-service` (Port 8085), which forwards feature vectors (temperature, humidity, rainfall, stagnation index) to `ai-service` (Python Flask, Port 5001). |
| **7** | Python `risk_prediction.py` executes Random Forest classifier, returning risk level (`High`), probability (`88.45%`), and feature importances to `ai-prediction-service`, which persists results in `ai_predictions` table. |
| **8** | Officer verifies report and creates inspection task assigned to a Field Employee (`POST /api/inspections`). |
| **9** | Field Employee accesses route optimizer (`POST /api/ai/optimize-route`); Python Flask service applies Greedy Nearest-Neighbor with Haversine formula to return prioritized travel path. |
| **10** | Employee completes field visit, submits resolution report and photo; system updates complaint status to `resolved` and notifies citizen. |

---

# 4. EXTERNAL INTERFACE REQUIREMENTS

## 4.1 User Interfaces

| # | Screen / Page | Primary User Role | Key Elements & Functional Description |
| :---: | :--- | :--- | :--- |
| **1** | **Home / Landing Page** | Public / All | Public overview of dengue prevention, platform capabilities, quick prevention tips, and emergency contacts. |
| **2** | **Login & Registration** | All Users | Secure authentication forms; user registration with role selection; JWT token issuance upon successful login. |
| **3** | **Citizen Dashboard** | Citizen | Summary cards of submitted complaints, recent activity timeline, gamification points badge, and quick action links. |
| **4** | **Report Complaint Page** | Citizen | Interactive submission form with title, hazard type, description, interactive Leaflet location picker, and photo uploader. |
| **5** | **My Complaints Tracker** | Citizen | Tabular list showing submitted complaints, status badges (`pending`, `in_progress`, `resolved`), and detailed modal view. |
| **6** | **AI Risk Map Page** | Citizen / Officer / Admin | Dynamic OpenStreetMap rendering color-coded ward risk polygons, hotspot circles, and verified complaint location markers. |
| **7** | **AI Image Detector** | Citizen / Officer | Image upload tool interfacing with Gemini Vision AI to detect stagnant water and mosquito larvae in uploaded photos. |
| **8** | **AI Health Chatbot Page** | Citizen / Officer | Interactive chat widget communicating with Google Gemini API to answer dengue health and prevention questions. |
| **9** | **Health Officer Dashboard**| Health Officer | Key metrics (total reports, pending verifications, active hotspots), ward threat radar, and quick verification actions. |
| **10** | **Inspection Management** | Officer / Employee | Lists assigned inspections, status controls (`scheduled`, `completed`), inspection notes, and field photo upload. |
| **11** | **Field Route Optimizer** | Officer / Employee | Displays assigned inspection waypoints on an interactive map and renders an AI-optimized travel route with total distance in km. |
| **12** | **Hotspot Monitor Page** | Officer / Admin | Displays active vector hotspots, case counts, risk levels, and 7-day predicted case numbers generated by AI forecasting. |
| **13** | **Regional Manager Dashboard**| Manager | District-level analytics, officer performance tables, regional complaint distribution, and AI summary generator. |
| **14** | **Admin Dashboard & Users** | Administrator | System statistics, user account management (create/edit/activate officers & managers), ward database management, and system AI logs. |

## 4.2 Hardware Interfaces
**Not Applicable.** DengueShield has no direct physical hardware interfaces.

## 4.3 Software Interfaces — Third-Party APIs

| Service Name | Provider | Auth Method | Purpose in DengueShield |
| :--- | :--- | :--- | :--- |
| **Google Gemini API** | Google | API Key (`x-goog-api-key` header) | Powers interactive AI Chatbot (`gemini-2.5-flash`), automated AI summary generation, and Gemini Vision image detection. |
| **OpenStreetMap** | OpenStreetMap Foundation | None (Free Open Source) | Provides map tile layers rendered by Leaflet.js for interactive geographical maps. |
| **Nominatim API** | OpenStreetMap | HTTP User-Agent Header | Provides reverse geocoding to convert GPS latitude/longitude coordinates into human-readable street addresses. |
| **Leaflet.js Library** | Open-source | N/A (Client JS Library) | Handles interactive map controls, zoom, marker plotting, popup info windows, and heatmap rendering. |

## 4.4 Communication Interfaces
* **Client-to-Gateway Communication**: HTTP/1.1 and HTTPS REST APIs returning JSON payloads.
* **Gateway-to-Microservice Dispatch**: HTTP REST requests dispatched locally on localhost ports 8081–8085.
* **Service-to-Python AI Communication**: Spring Boot `RestTemplate` / HTTP POST calls to Python Flask service on `http://localhost:5001`.
* **Service-to-Gemini API Communication**: Outbound HTTPS POST calls to `https://generativelanguage.googleapis.com/v1beta/models/...`.
* **Security Header Format**: `Authorization: Bearer <JWT_TOKEN_STRING>`.

---

# 5. FUNCTIONAL REQUIREMENTS

## 5.1 User Service (Port 8081)

### FR-USR-001: User Registration
* **FR ID**: `FR-USR-001`
* **FR Name**: User Registration
* **Actor(s)**: Citizen, Administrator
* **Description**: The system shall allow new users to register an account by providing name, email, phone, password, role, and optional ward/district assignment.
* **Pre-condition**: User provides mandatory registration fields. Email address must not already exist in the system.
* **Main Flow**:
  1. User submits registration details via the frontend registration form.
  2. Frontend sends JSON payload to API Gateway (`POST /api/auth/register`).
  3. User Service checks database to verify email uniqueness.
  4. System hashes password using BCrypt with work factor 10.
  5. User record is saved in MySQL `users` table with `is_active = 1` and `points = 0`.
  6. Success response returned to frontend.
* **Alternate Flow**:
  * Duplicate email → System returns HTTP 400 Bad Request ("Email already registered").
  * Invalid input format → System returns validation error details.
* **Post-condition**: User account is created and stored in the database.
* **Inputs**: Name, Email, Phone, Password, Role (`citizen`, `officer`, `manager`, `admin`), Ward ID, District ID.
* **Outputs**: HTTP 201 Created status code with user registration confirmation JSON.
* **Exceptions**: `DuplicateEmailException`, `ValidationException`.
* **Priority**: High.

### FR-USR-002: User Authentication & JWT Issuance
* **FR ID**: `FR-USR-002`
* **FR Name**: User Authentication & JWT Issuance
* **Actor(s)**: All Users
* **Description**: The system shall authenticate user credentials and issue a signed JSON Web Token (JWT) upon successful verification.
* **Pre-condition**: User account exists in database and is active (`is_active = 1`).
* **Main Flow**:
  1. User enters email and password on Login page.
  2. Request sent to `POST /api/auth/login`.
  3. User Service fetches user record by email and verifies password match using BCrypt.
  4. System generates JWT containing user email, user ID, and assigned role claims.
  5. Response returns JWT token string and user profile object.
  6. Client stores JWT token in browser storage.
* **Alternate Flow**:
  * Invalid credentials → System returns HTTP 401 Unauthorized ("Invalid email or password").
  * Inactive account → System returns HTTP 403 Forbidden ("Account deactivated").
* **Post-condition**: User is authenticated and receives a valid JWT required for protected API access.
* **Inputs**: Email, Password.
* **Outputs**: JWT Token string, User profile details (id, name, email, role, wardId, districtId).
* **Exceptions**: `BadCredentialsException`, `DisabledException`.
* **Priority**: High.

### FR-USR-003: User Profile Management
* **FR ID**: `FR-USR-003`
* **FR Name**: User Profile Management
* **Actor(s)**: All Authenticated Users
* **Description**: The system shall allow authenticated users to view and update permitted profile details (name, phone, address).
* **Pre-condition**: User is authenticated with a valid JWT token.
* **Main Flow**:
  1. User opens profile page (`GET /api/users/me`).
  2. Service retrieves user details from `users` table.
  3. User edits permitted profile fields and submits (`PUT /api/users/me`).
  4. User Service validates input and updates `users` table.
  5. System returns updated user profile.
* **Alternate Flow**: Invalid phone format → System displays validation error.
* **Post-condition**: Updated user profile information is stored in database.
* **Inputs**: Name, Phone, Address.
* **Outputs**: Updated user profile JSON object.
* **Exceptions**: `UserNotFoundException`, `ValidationException`.
* **Priority**: Medium.

### FR-USR-004: Admin User Account Management
* **FR ID**: `FR-USR-004`
* **FR Name**: Admin User Account Management
* **Actor(s)**: Administrator
* **Description**: The system shall allow administrators to view registered users, create Health Officer/Manager accounts, assign wards/districts, and activate/deactivate user accounts.
* **Pre-condition**: Authenticated user possesses `ROLE_ADMIN`.
* **Main Flow**:
  1. Admin opens User Management page (`GET /api/users`).
  2. System returns list of users.
  3. Admin creates Health Officer account with assigned ward (`POST /api/users/admin/create-officer`).
  4. System validates input and stores account in `users` table.
  5. Admin can toggle user active status (`PUT /api/users/{id}/status`).
* **Alternate Flow**: Unauthorized user access → System returns HTTP 403 Forbidden.
* **Post-condition**: User accounts, roles, and active statuses are updated in database.
* **Inputs**: User ID, Officer ID badge, Manager ID, Ward ID, District ID, Active status flag.
* **Outputs**: User list JSON array, created officer object, or updated status JSON.
* **Exceptions**: `AccessDeniedException`, `ResourceNotFoundException`.
* **Priority**: High.

### FR-USR-005: Password Reset Functionality
* **FR ID**: `FR-USR-005`
* **FR Name**: Password Reset Functionality
* **Actor(s)**: All Users
* **Description**: The system shall allow users to request a password reset token via email and submit a new password using a valid reset token.
* **Pre-condition**: User account exists with a valid registered email address.
* **Main Flow**:
  1. User enters registered email on Forgot Password page (`POST /api/auth/forgot-password`).
  2. User Service generates a unique UUID reset token, sets 24-hour expiration date, and persists token in `password_reset_tokens` table.
  3. System sends email containing reset link containing token.
  4. User opens reset link, enters new password, and submits (`POST /api/auth/reset-password`).
  5. Service verifies token validity and expiration, hashes new password using BCrypt, updates `users` table, and deletes used token.
* **Alternate Flow**:
  * Email not found → System returns HTTP 404 Not Found.
  * Expired or invalid token → System returns HTTP 400 Bad Request ("Invalid or expired token").
* **Post-condition**: User password is updated in database.
* **Inputs**: Email (request phase); Reset Token, New Password (reset phase).
* **Outputs**: Success confirmation message JSON.
* **Exceptions**: `TokenExpiredException`, `InvalidTokenException`.
* **Priority**: Medium.

### FR-USR-006: Role-Based Access Control (RBAC)
* **FR ID**: `FR-USR-006`
* **FR Name**: Role-Based Access Control (RBAC)
* **Actor(s)**: All Users, Gateway, Backend Services
* **Description**: The system shall enforce role-based authorization restrictions on protected endpoints based on claims contained within the JWT.
* **Pre-condition**: Request includes a valid JWT in `Authorization` header.
* **Main Flow**:
  1. User sends API request to protected route.
  2. Spring Security extracts role claim (`ROLE_CITIZEN`, `ROLE_EMPLOYEE`, `ROLE_OFFICER`, `ROLE_MANAGER`, `ROLE_ADMIN`).
  3. System verifies role has permission for target endpoint.
  4. Authorized request proceeds to controller execution.
* **Alternate Flow**: Insufficient role privileges → System returns HTTP 403 Forbidden ("Access Denied").
* **Post-condition**: Request executed only if role authorization matches endpoint security rule.
* **Inputs**: JWT Token string in HTTP Header.
* **Outputs**: Allowed execution or HTTP 403 Forbidden.
* **Exceptions**: `AccessDeniedException`.
* **Priority**: High.

---

## 5.2 Citizen Reporting Service (Port 8082)

### FR-CIT-001: Submit Dengue Hazard Complaint
* **FR ID**: `FR-CIT-001`
* **FR Name**: Submit Dengue Hazard Complaint
* **Actor(s)**: Citizen
* **Description**: Citizens shall be able to submit reports detailing stagnant water, mosquito breeding spots, or fever clusters with title, hazard type, description, GPS coordinates, and mandatory supporting photo evidence.
* **Pre-condition**: Citizen is authenticated with `ROLE_CITIZEN`.
* **Main Flow**:
  1. Citizen opens Report Complaint page.
  2. Citizen enters title, selects hazard type (`Stagnant Water`, `Mosquito Breeding`, `Fever Cluster`), inputs description, selects location on map, and attaches photo file.
  3. Form submitted via `POST /api/complaints`.
  4. Service validates input, uploads image to disk storage (`/uploads`), saves record in `complaints` table with status `pending`, and updates citizen points (`+10`) in `user-service`.
  5. Success message returned with generated complaint ID.
* **Alternate Flow**:
  * Missing image or location → System returns validation error ("Photo evidence and location are compulsory").
* **Post-condition**: Complaint is created with status `pending` and stored in database.
* **Inputs**: Title, Hazard Type, Description, Latitude, Longitude, Address, Photo file (`multipart/form-data`).
* **Outputs**: Created complaint JSON object with ID, initial status `pending`, and file path.
* **Exceptions**: `MissingFileException`, `ValidationException`.
* **Priority**: High.

### FR-CIT-002: GPS & Map Location Tagging
* **FR ID**: `FR-CIT-002`
* **FR Name**: GPS & Map Location Tagging
* **Actor(s)**: Citizen
* **Description**: The system shall capture precise geographic latitude and longitude coordinates during complaint submission and reverse-geocode coordinates into readable street addresses using Nominatim API.
* **Pre-condition**: Browser location services enabled or user selects point on interactive Leaflet map.
* **Main Flow**:
  1. Citizen clicks "Use Current Location" or selects location marker on map.
  2. Coordinates (latitude, longitude) captured into form.
  3. System sends request to Nominatim API to convert coordinates into formatted address string.
  4. Address string populated in complaint form.
* **Alternate Flow**: Geolocation unavailable → Citizen manually selects location point on Leaflet map.
* **Post-condition**: Latitude, longitude, and geocoded address attached to complaint payload.
* **Inputs**: Raw GPS coordinates or map click event.
* **Outputs**: Latitude (double), Longitude (double), Geocoded Address string.
* **Exceptions**: `GeocodingServiceException`.
* **Priority**: High.

### FR-CIT-003: Complaint Status Tracking
* **FR ID**: `FR-CIT-003`
* **FR Name**: Complaint Status Tracking
* **Actor(s)**: Citizen
* **Description**: Citizens shall be able to view a list of their submitted complaints and monitor progress status.
* **Pre-condition**: Citizen is authenticated.
* **Main Flow**:
  1. Citizen navigates to My Complaints page (`GET /api/complaints/my`).
  2. Service queries `complaints` table filtered by `citizen_id`.
  3. System returns list of complaints displaying status badges (`pending`, `in_progress`, `under_review`, `resolved`).
  4. Citizen clicks complaint to view full details and resolution notes/photos.
* **Alternate Flow**: No submitted complaints → System displays empty state message.
* **Post-condition**: Citizen views real-time status of submitted complaints.
* **Inputs**: Citizen User ID (extracted from JWT).
* **Outputs**: Complaint JSON array containing ID, title, status, priority, created date, and resolution details.
* **Exceptions**: `UserNotFoundException`.
* **Priority**: High.

### FR-CIT-004: AI Vision Image Verification (Gemini Vision)
* **FR ID**: `FR-CIT-004`
* **FR Name**: AI Vision Image Verification (Gemini Vision)
* **Actor(s)**: Citizen, Officer
* **Description**: The system shall allow users to upload a photo to inspect for stagnant water and mosquito larvae evidence using Google Gemini Vision AI.
* **Pre-condition**: User selects an image file.
* **Main Flow**:
  1. User uploads image file on AI Image Detector page (`POST /api/ai/verify-image`).
  2. `ai-prediction-service` encodes image to Base64 and constructs prompt for Google Gemini 2.5 Flash Vision API.
  3. Gemini Vision API analyzes image and returns detection JSON (`detected: true/false`, confidence score, hazard description).
  4. Frontend renders visual detection feedback card to user.
* **Alternate Flow**: Invalid image format → System rejects file.
* **Post-condition**: Vision analysis results rendered in UI.
* **Inputs**: Image file payload.
* **Outputs**: JSON object containing detection status, confidence percentage, and text description.
* **Exceptions**: `GeminiApiException`, `FileProcessingException`.
* **Priority**: Medium.

---

## 5.3 Officer Service (Port 8083)

### FR-OFF-001: Complaint Verification & Review
* **FR ID**: `FR-OFF-001`
* **FR Name**: Complaint Verification & Review
* **Actor(s)**: Health Officer
* **Description**: Health Officers shall review submitted citizen complaints within their assigned ward and update complaint status.
* **Pre-condition**: Authenticated user possesses `ROLE_OFFICER`.
* **Main Flow**:
  1. Officer views pending ward complaints (`GET /api/complaints/officer/assigned`).
  2. Officer inspects description, location map pin, and photo evidence.
  3. Officer updates status to `in_progress` or `under_review` (`PUT /api/complaints/{id}/status`).
  4. Service updates record in `complaints` table.
* **Alternate Flow**: Report invalid/fake → Officer marks status `rejected` with explanation.
* **Post-condition**: Complaint status is updated in MySQL database.
* **Inputs**: Complaint ID, Status string (`in_progress`, `under_review`, `rejected`), Priority level.
* **Outputs**: Updated complaint JSON object.
* **Exceptions**: `ComplaintNotFoundException`, `UnauthorizedAccessException`.
* **Priority**: High.

### FR-OFF-002: Inspection Task Creation & Assignment
* **FR ID**: `FR-OFF-002`
* **FR Name**: Inspection Task Creation & Assignment
* **Actor(s)**: Health Officer
* **Description**: Health Officers shall create physical inspection tasks linked to verified complaints and assign them to Field Employees.
* **Pre-condition**: Verified complaint exists; active Field Employees exist in ward.
* **Main Flow**:
  1. Officer selects verified complaint and clicks "Assign Inspection".
  2. Officer selects Field Employee and inspection date (`POST /api/inspections`).
  3. Service saves record in `inspections` table with status `scheduled`.
  4. System generates notification for assigned employee in `notifications` table.
* **Alternate Flow**: No available field employees → System displays error notification.
* **Post-condition**: Inspection task is created and assigned in database.
* **Inputs**: Complaint ID, Employee ID, Inspection Date/Time.
* **Outputs**: Created inspection JSON object with ID and status `scheduled`.
* **Exceptions**: `UserNotFoundException`, `ComplaintNotFoundException`.
* **Priority**: High.

### FR-OFF-003: View Assigned Inspections
* **FR ID**: `FR-OFF-003`
* **FR Name**: View Assigned Inspections
* **Actor(s)**: Field Employee
* **Description**: The system shall display physical inspection tasks assigned to the logged-in field employee.
* **Pre-condition**: Authenticated user possesses `ROLE_EMPLOYEE`.
* **Main Flow**:
  1. Field Employee opens assigned tasks page (`GET /api/inspections/employee/assigned`).
  2. Service queries `inspections` table filtered by `employee_id`.
  3. System returns list of assigned inspection details, locations, and linked complaint descriptions.
* **Alternate Flow**: No assigned tasks → System displays empty state message.
* **Post-condition**: Field Employee views assigned inspection tasks.
* **Inputs**: Employee User ID (extracted from JWT).
* **Outputs**: Inspection JSON array.
* **Exceptions**: `UserNotFoundException`.
* **Priority**: High.

### FR-OFF-004: Update Inspection Status & Submit Resolution
* **FR ID**: `FR-OFF-004`
* **FR Name**: Update Inspection Status & Submit Resolution
* **Actor(s)**: Field Employee
* **Description**: Field Employees shall update inspection task status, record findings, mark mosquito breeding detection (`0` or `1`), and submit field resolution photos.
* **Pre-condition**: Inspection task is assigned to the Field Employee.
* **Main Flow**:
  1. Employee opens assigned inspection task.
  2. Employee enters findings text, selects breeding detected (`1` = Yes, `0` = No), attaches resolution photo, and submits (`PUT /api/inspections/{id}`).
  3. Service updates `inspections` table status to `completed` and linked complaint status to `resolved`.
  4. System notifies reporting citizen of resolution.
* **Alternate Flow**: Inspection aborted → Employee marks status `cancelled` with reason.
* **Post-condition**: Inspection and complaint records marked completed/resolved in database.
* **Inputs**: Inspection ID, Findings text, Mosquito breeding flag (`0`/`1`), Action taken text, Resolution photo file.
* **Outputs**: Updated inspection JSON object.
* **Exceptions**: `InspectionNotFoundException`, `UnauthorizedAccessException`.
* **Priority**: High.

### FR-OFF-005: Hotspot Management & Threat Radar
* **FR ID**: `FR-OFF-005`
* **FR Name**: Hotspot Management & Threat Radar
* **Actor(s)**: Health Officer, Administrator
* **Description**: Health Officers and Admins shall view, create, and monitor high-risk dengue hotspots on a threat radar layout.
* **Pre-condition**: User possesses officer or admin role.
* **Main Flow**:
  1. User opens Hotspot Monitor / Threat Radar page (`GET /api/hotspots`).
  2. Service returns active hotspots from `hotspots` table.
  3. Officer creates new hotspot defining name, latitude, longitude, radius, and risk level (`POST /api/hotspots`).
  4. System saves record in `hotspots` table and updates interactive risk map.
* **Alternate Flow**: Invalid radius → System displays validation error.
* **Post-condition**: Hotspot zone created and rendered on risk map.
* **Inputs**: Name, Latitude, Longitude, Radius (meters), Risk Level (`Low`, `Medium`, `High`), Cases Count.
* **Outputs**: Hotspot JSON object.
* **Exceptions**: `ValidationException`.
* **Priority**: High.

### FR-OFF-006: AI Alerts & Mark Notification as Read
* **FR ID**: `FR-OFF-006`
* **FR Name**: AI Alerts & Mark Notification as Read
* **Actor(s)**: Health Officer, All Users
* **Description**: The system shall display AI-generated risk alerts and notifications and allow users to mark individual notifications as read.
* **Pre-condition**: User is authenticated.
* **Main Flow**:
  1. User opens Notifications panel (`GET /api/notifications`).
  2. System returns list of notifications from `notifications` table.
  3. User clicks notification to mark as read (`PUT /api/notifications/{id}/read`).
  4. Service updates `is_read = 1` in database and updates badge count in UI.
* **Alternate Flow**: Notification ID not found → System returns HTTP 404 Not Found.
* **Post-condition**: Notification status updated to read (`is_read = 1`).
* **Inputs**: Notification ID.
* **Outputs**: Updated notification JSON object.
* **Exceptions**: `NotificationNotFoundException`.
* **Priority**: Medium.

---

## 5.4 Dashboard Service (Port 8084)

### FR-DASH-001: Display Dashboard Statistics
* **FR ID**: `FR-DASH-001`
* **FR Name**: Display Dashboard Statistics
* **Actor(s)**: All Authenticated Roles
* **Description**: The system shall aggregate and display summary metric cards tailored to the user's role.
* **Pre-condition**: User is authenticated.
* **Main Flow**:
  1. User accesses dashboard (`GET /api/dashboard/stats`).
  2. Dashboard Service aggregates statistics based on user role:
     * **Citizen**: Total reports, resolved reports, earned points.
     * **Officer**: Total complaints, pending verifications, active hotspots, completed inspections.
     * **Manager**: District complaints, officer count, resolution ratio.
     * **Admin**: System users, total complaints, ward count, active hotspots.
  3. Frontend renders metric cards.
* **Post-condition**: Aggregated statistical metrics displayed on UI.
* **Inputs**: User Role, Ward ID / District ID (extracted from JWT).
* **Outputs**: Summary statistics JSON object.
* **Exceptions**: `UserNotFoundException`.
* **Priority**: High.

### FR-DASH-002: Display Interactive Risk Map
* **FR ID**: `FR-DASH-002`
* **FR Name**: Display Interactive Risk Map
* **Actor(s)**: All Users
* **Description**: The system shall display geographic risk information, ward polygons, hotspot radius circles, and complaint markers on an interactive Leaflet map.
* **Pre-condition**: Map data, complaint coordinates, and hotspot locations exist.
* **Main Flow**:
  1. User opens Risk Map page.
  2. Client fetches complaint pins (`GET /api/complaints`), hotspots (`GET /api/hotspots`), and ward coordinates (`GET /api/wards`).
  3. Leaflet map plots markers, risk heatmaps, and hotspot circles color-coded by risk level.
  4. User clicks pin/circle to view popup details.
* **Post-condition**: Interactive geographical map rendered with risk overlays.
* **Inputs**: Geographical filter parameters.
* **Outputs**: GeoJSON / JSON data arrays for complaints, hotspots, and wards.
* **Exceptions**: `MapDataUnavailableException`.
* **Priority**: High.

### FR-DASH-003: Analytics & Trend Analytics
* **FR ID**: `FR-DASH-003`
* **FR Name**: Analytics & Trend Analytics
* **Actor(s)**: Health Officer, Manager, Administrator
* **Description**: The system shall generate analytical chart data representing complaint trends, risk distributions, and ward performance.
* **Pre-condition**: User possesses officer, manager, or admin role.
* **Main Flow**:
  1. User opens Analytics page (`GET /api/analytics/trends`).
  2. Service executes SQL aggregation queries grouping complaints by date, hazard type, and status.
  3. Frontend renders trend line graphs, bar charts, and risk pie charts using Recharts.
* **Post-condition**: Analytical data visual charts rendered on UI.
* **Inputs**: Date range filter, District/Ward filter.
* **Outputs**: Trend analytics JSON object containing grouped counts.
* **Exceptions**: `DatabaseQueryException`.
* **Priority**: Medium.

### FR-DASH-004: Generate & Submit Regional AI Summary Report
* **FR ID**: `FR-DASH-004`
* **FR Name**: Generate & Submit Regional AI Summary Report
* **Actor(s)**: Manager, Administrator
* **Description**: The system shall generate a comprehensive executive text summary of regional complaints, inspection outcomes, and AI recommendations using Google Gemini LLM, and persist submitted reports.
* **Pre-condition**: User possesses `ROLE_MANAGER` or `ROLE_ADMIN`.
* **Main Flow**:
  1. Manager selects region/district and clicks "Generate AI Summary" (`POST /api/regional-summaries/generate`).
  2. `dashboard-service` compiles regional statistics and sends prompt to `ai-prediction-service` -> Google Gemini API (`gemini-2.5-flash`).
  3. Gemini generates structured text summary.
  4. Manager reviews summary and clicks Submit (`POST /api/regional-summaries/submit`).
  5. Service calculates SHA-256 integrity hash of content and stores record in `regional_summary_submissions` table.
* **Post-condition**: Regional summary report generated, submitted, and stored in MySQL.
* **Inputs**: Region string, Manager ID, Summary Content text.
* **Outputs**: Generated summary JSON object; Submission record JSON.
* **Exceptions**: `GeminiApiException`, `ReportSubmissionException`.
* **Priority**: High.

---

## 5.5 AI Prediction Service (Port 8085 / Python Port 5001)

### FR-AI-001: Dengue Risk Prediction (Random Forest)
* **FR ID**: `FR-AI-001`
* **FR Name**: Dengue Risk Prediction (Random Forest)
* **Actor(s)**: Health Officer, Admin, System
* **Description**: The system shall analyze 7 environmental and vector features to predict dengue risk category (Low, Medium, High), probability percentage, recommendation, and XAI feature importances using a Random Forest Classifier.
* **Pre-condition**: Valid feature payload provided.
* **Main Flow**:
  1. Request sent to `POST /api/ai/predict-risk`.
  2. Java `ai-prediction-service` forwards payload to Python Flask AI service at `http://localhost:5001/api/ai/predict-risk`.
  3. Python service loads trained Random Forest model (`risk_model.pkl`), executes prediction, computes feature importances, and returns result JSON.
  4. Response returned containing risk level (`Low`, `Medium`, `High`), probability (%), recommendation text, and feature importance list.
  5. Result stored in `ai_predictions` table.
* **Alternate Flow**: Model pickle missing → Python service executes advanced non-linear compounding heuristic calculation as fallback.
* **Post-condition**: Risk score and explanation generated and saved.
* **Inputs**: Temperature, Humidity, Rainfall, Water Stagnation index, Mosquito Density index, Population Density, Previous Cases.
* **Outputs**: Risk Level string, Probability double, Recommendation text, Feature importances array.
* **Exceptions**: `ModelInferenceException`, `PythonServiceUnavailableException`.
* **Priority**: High.

### FR-AI-002: Ward Hotspot Forecasting (7-Day Trend)
* **FR ID**: `FR-AI-002`
* **FR Name**: Ward Hotspot Forecasting (7-Day Trend)
* **Actor(s)**: Health Officer, Manager, Admin
* **Description**: The system shall forecast 7-day predicted dengue case numbers for municipal wards using Single Exponential Smoothing combined with environmental risk weighting.
* **Pre-condition**: Ward history data (recent cases, historical average, stagnant reports, weather multiplier) provided.
* **Main Flow**:
  1. User opens Hotspot Predictor page (`POST /api/ai/predict-hotspot`).
  2. Request forwarded to Python Flask AI service.
  3. Python service executes Single Exponential Smoothing ($F_{t+1} = \alpha Y_t + (1-\alpha) F_t$, $\alpha=0.3$) weighted by environmental risk factor ($\beta \times \text{stagnant\_reports} \times \text{weather\_multiplier}$, $\beta=0.5$).
  4. Returns ward predictions with current cases, 7-day predicted cases, and assigned risk levels (`High` if predicted cases > 15).
* **Post-condition**: 7-day ward case predictions generated and rendered.
* **Inputs**: JSON array of ward history objects.
* **Outputs**: Hotspot forecast JSON array containing predicted cases and risk levels.
* **Exceptions**: `InvalidInputDataException`.
* **Priority**: High.

### FR-AI-003: Field Inspection Route Optimization
* **FR ID**: `FR-AI-003`
* **FR Name**: Field Inspection Route Optimization
* **Actor(s)**: Field Employee, Health Officer
* **Description**: The system shall calculate an optimal travel route connecting assigned inspection waypoints using Greedy Nearest-Neighbor pathfinding based on Haversine distance calculations, prioritizing High-priority waypoints.
* **Pre-condition**: Valid start location GPS and waypoint coordinates list provided.
* **Main Flow**:
  1. User opens Route Optimizer (`POST /api/ai/optimize-route`).
  2. Request sent to Python Flask AI service.
  3. Python algorithm separates High priority waypoints, applies Haversine distance formula ($R=6371.0\text{ km}$), and arranges waypoints into shortest travel path using Greedy Nearest-Neighbor algorithm.
  4. Returns ordered waypoints list and total path distance in kilometers.
* **Post-condition**: Optimized travel route rendered on interactive map.
* **Inputs**: Start Location (`lat`, `lng`), Waypoints array (`id`, `lat`, `lng`, `priority`).
* **Outputs**: Ordered waypoints array, Total distance in kilometers (`total_distance_km`).
* **Exceptions**: `RouteCalculationException`.
* **Priority**: High.

### FR-AI-004: Interactive AI Health Chatbot (Gemini API)
* **FR ID**: `FR-AI-004`
* **FR Name**: Interactive AI Health Chatbot (Gemini API)
* **Actor(s)**: All Users
* **Description**: The system shall provide an interactive 24/7 conversational assistant using Google Gemini API (`gemini-2.5-flash`) to answer user questions regarding dengue prevention, symptoms, and platform guidance.
* **Pre-condition**: User enters text query.
* **Main Flow**:
  1. User types question into Chatbot widget (`POST /api/ai/chat`).
  2. `ai-prediction-service` invokes `GeminiClientService.java` sending prompt to Google Gemini API (`gemini-2.5-flash`).
  3. Gemini API returns generated text response.
  4. Response rendered in Chatbot UI window.
* **Alternate Flow**: Gemini API key unconfigured → System returns friendly fallback message with standard dengue guidance.
* **Post-condition**: Conversational AI response displayed in chat window.
* **Inputs**: User prompt text string.
* **Outputs**: AI generated text response string.
* **Exceptions**: `GeminiApiException`.
* **Priority**: Medium.

---

## 5.6 Gateway Service (Port 8080)

### FR-GW-001: Request Routing & Dispatching
* **FR ID**: `FR-GW-001`
* **FR Name**: Request Routing & Dispatching
* **Actor(s)**: Client / Frontend System
* **Description**: Gateway shall intercept incoming client HTTP requests on Port 8080 and route them to target microservices based on URL path matching.
* **Pre-condition**: Gateway service running on Port 8080.
* **Main Flow**:
  1. Client sends request to `http://localhost:8080/api/...`.
  2. Gateway matches URL path prefix:
     * `/api/auth/**`, `/api/users/**`, `/api/wards/**`, `/api/notifications/**` ──► `http://localhost:8081`
     * `/api/complaints/**` ──► `http://localhost:8082`
     * `/api/inspections/**`, `/api/hotspots/**` ──► `http://localhost:8083`
     * `/api/dashboard/**`, `/api/analytics/**`, `/api/regional-summaries/**` ──► `http://localhost:8084`
     * `/api/ai/**` ──► `http://localhost:8085`
  3. Request forwarded to target microservice; response returned to client.
* **Post-condition**: Request reaches correct target service seamlessly.
* **Inputs**: HTTP Request object.
* **Outputs**: Target microservice HTTP Response object.
* **Exceptions**: `ServiceUnavailableException`.
* **Priority**: High.

### FR-GW-002: JWT Authorization Filtering
* **FR ID**: `FR-GW-002`
* **FR Name**: JWT Authorization Filtering
* **Actor(s)**: Gateway / Security Subsystem
* **Description**: Gateway shall intercept protected route requests, extract `Authorization: Bearer <token>`, validate token signature and expiry, and reject unauthorized requests.
* **Pre-condition**: Request targets a protected API route.
* **Main Flow**:
  1. Gateway extracts JWT string from `Authorization` header.
  2. Gateway verifies secret key signature and expiration timestamp.
  3. Valid request allowed to proceed to downstream microservice.
* **Alternate Flow**: Missing/expired token → Gateway returns HTTP 401 Unauthorized.
* **Post-condition**: Unauthenticated requests blocked at API gateway level.
* **Inputs**: HTTP Request with `Authorization` Header.
* **Outputs**: Forwarded request or HTTP 401 Unauthorized.
* **Exceptions**: `JwtException`, `ExpiredJwtException`.
* **Priority**: High.

---

# 6. AI / ML MODULE SPECIFICATION

## 6.1 AI Module 1 — Dengue Risk Prediction

| Property | Description |
| :--- | :--- |
| **Module Name** | Dengue Risk Prediction |
| **AI Lifecycle Phase** | Plan ──► Prototype ──► Build ──► Integrate ──► Deploy ──► Present |
| **Problem AI Solves** | Automates dengue risk level determination for geographical areas by analyzing environmental and vector indicators, eliminating subjective manual guessing. |
| **Input Data (Feature Vector)** | 7 numerical features:<br>1. `temperature` (°C)<br>2. `humidity` (%)<br>3. `rainfall` (mm)<br>4. `water_stagnation` (index 0–10)<br>5. `mosquito_density` (index 0–100)<br>6. `population_density` (people/km²)<br>7. `previous_cases` (count) |
| **Output / Prediction** | • Risk Category: `Low`, `Medium`, `High`<br>• Probability Score: `0.0% – 100.0%`<br>• Actionable Recommendation Text<br>• Explainable AI (XAI) Feature Importance List |
| **Algorithm / Model** | **Random Forest Classifier** (`sklearn.ensemble.RandomForestClassifier`, 100 estimators, max depth 10). Includes an advanced non-linear compounding epidemiological heuristic algorithm fallback when model file is uninitialized. |
| **Training Dataset** | Epidemiological vector dataset synthesized in `train_risk_model.py` (2,000 records, 80/20 train-test split). |
| **Implementation Approach** | Python 3.11 Flask service endpoint served via REST API (`POST /api/ai/predict-risk`). Model serialized using `joblib`. |
| **Integration Point** | Python Flask endpoint `http://localhost:5001/api/ai/predict-risk` invoked via Java `ai-prediction-service` (Port 8085). |
| **Expected Accuracy / Metric** | Classification Accuracy: **94.5%** on synthetic validation set. |
| **Fallback if AI Fails** | System automatically executes non-linear compounding heuristic score computation: $Score = BaseRisk + CatalystRisk + (CatalystRisk \times BaseRisk) + SpreadRisk$. |
| **Ethical Considerations** | Risk predictions serve purely as advisory decision-support information for health officials. Human officers retain final authority over vector control actions. DengueShield does NOT medically diagnose dengue. |

## 6.2 AI Module 2 — Dengue Hotspot Prediction & Forecasting

| Property | Description |
| :--- | :--- |
| **Module Name** | Ward Hotspot Prediction & Forecasting |
| **AI Lifecycle Phase** | Plan ──► Prototype ──► Build ──► Integrate ──► Deploy ──► Present |
| **Problem AI Solves** | Replaces static historical outbreak tracking with forward-looking 7-day case forecasting for municipal wards, enabling proactive resource allocation. |
| **Input Data** | JSON list of ward objects containing: `id`, `name`, `recent_cases`, `historical_avg_cases`, `stagnant_reports`, `weather_multiplier`, `latitude`, `longitude`. |
| **Output / Prediction** | 7-day predicted dengue case count (`predicted_cases_7d`), risk classification (`Low`, `Medium`, `High`), and forecast period marker. |
| **Algorithm / Model** | **Single Exponential Smoothing Time-Series Forecasting** combined with Environmental Risk Weighting:<br>$F_{t+1} = (\alpha \times Y_t) + ((1 - \alpha) \times F_t)$ where $\alpha = 0.3$.<br>Final Forecast: $Cases_{7d} = \text{max}(0, \text{int}(F_{t+1} + (\beta \times \text{stagnant\_reports} \times \text{weather\_multiplier} \times 0.5)))$ where $\beta = 0.5$. |
| **Implementation Approach** | Python Flask endpoint `POST /api/ai/predict-hotspot` in `routes/hotspot_prediction.py`. |
| **Integration Point** | Called by Java `ai-prediction-service` and rendered on Admin/Officer Hotspot Management UI pages. |
| **Fallback if AI Fails** | Defaults to historical moving average calculation if recent case trend data is incomplete. |

## 6.3 AI Module 3 — Field Inspection Route Optimization

| Property | Description |
| :--- | :--- |
| **Module Name** | Field Inspection Route Optimizer |
| **Problem AI Solves** | Eliminates inefficient random travel paths for field inspection staff by computing the shortest travel route prioritizing high-risk locations. |
| **Input Data** | `start_location` (lat, lng) and list of inspection `waypoints` (id, lat, lng, priority). |
| **Output / Prediction** | Re-ordered array of optimized waypoints and calculated total path travel distance in kilometers (`total_distance_km`). |
| **Algorithm / Model** | **Greedy Nearest-Neighbor Pathfinding** integrated with the **Haversine Distance Formula** ($R = 6371.0\text{ km}$):<br>$a = \sin^2(\Delta\phi/2) + \cos(\phi_1)\cos(\phi_2)\sin^2(\Delta\lambda/2)$<br>$c = 2\cdot\text{atan2}(\sqrt{a}, \sqrt{1-a})$, $d = R\cdot c$.<br>High-priority waypoints are partitioned and routed first. |
| **Implementation Approach** | Python Flask endpoint `POST /api/ai/optimize-route` in `routes/route_optimization.py`. |

## 6.4 AI Module 4 — Generative AI & Vision Integration (Google Gemini)

| Property | Description |
| :--- | :--- |
| **Module Name** | Generative Health Assistant & Vision Verification (Google Gemini) |
| **Problem AI Solves** | Provides 24/7 interactive health consultation for citizens, automated verification of stagnant water photo evidence, and instant regional executive report generation. |
| **Model Version** | Google Gemini API (`gemini-2.5-flash` configured in `application.properties`, fallback `gemini-2.5-pro`). |
| **Capabilities** | 1. **Interactive AI Chatbot**: Conversational responses to dengue queries (`/api/ai/chat`).<br>2. **AI Vision Verification**: Photo analysis detecting stagnant water and breeding vectors (`/api/ai/verify-image`).<br>3. **AI Report Summarizer**: Natural language summary of regional statistics (`/api/ai/summarize-report`). |
| **Implementation Approach** | Managed via `GeminiClientService.java` in Java `ai-prediction-service` (Port 8085). |

---

# 7. NON-FUNCTIONAL REQUIREMENTS

## 7.1 Security Requirements
* **NFR-SEC-001 (Stateless JWT Authentication)**: All non-public API endpoints must enforce stateless JWT authentication via HTTP headers (`Authorization: Bearer <token>`). Tokens expire within 7 days.
* **NFR-SEC-002 (Password Hashing)**: User passwords must never be stored or logged in plaintext. All passwords must be hashed using the **BCrypt** cryptographic hashing function with work factor 10.
* **NFR-SEC-003 (Role-Based Access Control - RBAC)**: Microservices and frontend routes must strictly enforce role permissions (`citizen`, `employee`, `officer`, `manager`, `admin`).
* **NFR-SEC-004 (Input Sanitization & SQLi Prevention)**: All API input parameters must be validated server-side using Spring Validation Annotations (`@NotNull`, `@Email`, `@Size`). SQL Injection must be prevented through parameterized JPA/Hibernate queries.

## 7.2 Performance Requirements
* **NFR-PERF-001 (API Response Time)**: Standard REST API endpoints (user authentication, complaint fetching, status updates) must return HTTP responses within **2.0 seconds** under standard operational load.
* **NFR-PERF-002 (AI Inference Latency)**: Machine learning predictions (Random Forest risk scoring, route optimization) served by the Python Flask service must complete within **3.0 seconds** per request.
* **NFR-PERF-003 (LLM Response Time)**: Google Gemini API features (Chatbot, Summary Generation) must display an active UI loading indicator and complete text generation within **10.0 seconds**.
* **NFR-PERF-004 (Dashboard Load Time)**: React dashboard pages, including interactive Leaflet map rendering and Recharts graphs, must fully load and render within **3.0 seconds** on standard 4G broadband connections.

## 7.3 Reliability & Availability
* **NFR-REL-001 (System Availability)**: The application must achieve a minimum of **99.0% operational uptime** during demonstration and evaluation periods.
* **NFR-REL-002 (Graceful Error Handling)**: API endpoints must catch unhandled exceptions and return structured JSON error responses (`timestamp`, `status`, `error`, `message`) without exposing internal code stack traces.

## 7.4 Usability & Accessibility
* **NFR-USE-001 (Mobile Responsiveness)**: React UI components and dashboard layouts must be fully responsive across viewport widths starting at **375px** (iPhone SE dimensions).
* **NFR-USE-002 (UI Accessibility)**: UI visual elements must maintain a minimum color contrast ratio of **4.5:1** adhering to WCAG 2.1 Level AA recommendations.

## 7.5 Maintainability, Scalability & Compliance
* **NFR-MAINT-001 (Layered Code Architecture)**: Java microservices must follow standard layered architecture conventions: `Controller` ──► `Service` ──► `Repository` ──► `Model`. Business logic must remain isolated within Service classes.
* **NFR-SCAL-001 (Horizontal Microservice Scaling)**: The microservice architecture must support independent horizontal container scaling using Docker Compose replicas.
* **NFR-DATA-001 (Data Integrity)**: Database schema must enforce foreign key constraints across relational entities.
* **NFR-PRIV-001 (Data Privacy Compliance)**: Handling of personal user information (email, phone, address) must comply with standard digital data protection principles.
* **NFR-PORT-001 (Portability)**: The platform must execute seamlessly across Windows and Linux environments using Docker containerization.

---

# 8. DATABASE DESIGN

## 8.1 Entity-Relationship Overview
DengueShield uses a relational database schema managed in **MySQL 8.0** (database name: `dengueshield`). The schema consists of ten interconnected tables:

```
┌──────────────┐       1:N       ┌──────────────┐
│  districts   │ ───────────────>│    wards     │
└──────────────┘                 └──────────────┘
       │                                │ 1:N
       │ 1:N                            ▼
       │                         ┌──────────────┐
       └────────────────────────>│    users     │
                                 └──────────────┘
                                        │ 1:N
                                        ▼
                                 ┌──────────────┐       1:N       ┌──────────────┐
                                 │  complaints  │ ───────────────>│ inspections  │
                                 └──────────────┘                 └──────────────┘
                                        │                                │
                                        │ 1:N                            │ 1:N
                                        ▼                                ▼
                                 ┌──────────────┐                 ┌──────────────┐
                                 │ notifications│                 │   hotspots   │
                                 └──────────────┘                 └──────────────┘
```

### Text Description of Key Relationships:
* **District to Ward**: One `District` has a ONE-TO-MANY relationship with `Ward` (`district_id` FK).
* **Ward to User**: One `Ward` has a ONE-TO-MANY relationship with `User` (`ward_id` FK).
* **User (Citizen) to Complaint**: One Citizen `User` has a ONE-TO-MANY relationship with `Complaint` (`citizen_id` FK).
* **Complaint to Inspection**: One `Complaint` has a ONE-TO-MANY relationship with `Inspection` (`complaint_id` FK).
* **User (Employee) to Inspection**: One Field Employee `User` has a ONE-TO-MANY relationship with `Inspection` (`employee_id` FK).
* **Manager User to Regional Summary**: One Manager `User` has a ONE-TO-MANY relationship with `RegionalSummarySubmission` (`manager_id` FK).

## 8.2 Entity Descriptions

### 1. Entity: `User` (Table: `users`) — Microservice: `user-service`

| Column Name | Data Type | Constraints | Nullable | Description |
| :--- | :--- | :--- | :---: | :--- |
| `id` | `BIGINT` | PRIMARY KEY, AUTO_INCREMENT | NO | Unique user identifier |
| `name` | `VARCHAR(255)` | NOT NULL | NO | Full name of user |
| `email` | `VARCHAR(255)` | NOT NULL, UNIQUE | NO | Registration email / login username |
| `phone` | `VARCHAR(255)` | NULL | YES | Contact phone number |
| `password` | `VARCHAR(255)` | NOT NULL | NO | BCrypt hashed password string |
| `role` | `VARCHAR(255)` | NOT NULL | NO | User role (`citizen`, `employee`, `officer`, `manager`, `admin`) |
| `officer_id` | `VARCHAR(255)` | UNIQUE | YES | Unique government officer identification badge string |
| `manager_id` | `VARCHAR(255)` | UNIQUE | YES | Unique regional manager identification string |
| `ward_id` | `BIGINT` | FOREIGN KEY (`wards.id`) | YES | Municipal ward assignment ID |
| `district_id` | `BIGINT` | FOREIGN KEY (`districts.id`) | YES | District assignment ID |
| `address` | `VARCHAR(255)` | NULL | YES | Residential / office street address |
| `is_active` | `INT` | DEFAULT `1` | NO | Account active status (`1` = Active, `0` = Inactive) |
| `points` | `INT` | DEFAULT `0` | NO | Gamification points earned by citizen |
| `created_at` | `TIMESTAMP` | DEFAULT `CURRENT_TIMESTAMP` | NO | Account creation timestamp |

### 2. Entity: `Ward` (Table: `wards`) — Microservice: `user-service`

| Column Name | Data Type | Constraints | Nullable | Description |
| :--- | :--- | :--- | :---: | :--- |
| `id` | `BIGINT` | PRIMARY KEY, AUTO_INCREMENT | NO | Unique ward identifier |
| `name` | `VARCHAR(255)` | NOT NULL | NO | Municipal ward name (e.g., "Ward 12 - Gandhipuram") |
| `city` | `VARCHAR(100)` | NULL | YES | City name |
| `population` | `INT` | NULL | YES | Estimated ward population count |
| `latitude` | `DOUBLE` | Precision (10,7) | YES | Ward geographical center latitude |
| `longitude` | `DOUBLE` | Precision (10,7) | YES | Ward geographical center longitude |
| `district_id` | `BIGINT` | FOREIGN KEY (`districts.id`) | YES | Associated district ID |
| `created_at` | `TIMESTAMP` | DEFAULT `CURRENT_TIMESTAMP` | NO | Creation timestamp |

### 3. Entity: `District` (Table: `districts`) — Microservice: `user-service`

| Column Name | Data Type | Constraints | Nullable | Description |
| :--- | :--- | :--- | :---: | :--- |
| `id` | `BIGINT` | PRIMARY KEY, AUTO_INCREMENT | NO | Unique district identifier |
| `name` | `VARCHAR(255)` | NOT NULL, UNIQUE | NO | District name (e.g., "Coimbatore") |
| `state` | `VARCHAR(255)` | NOT NULL | NO | State name (e.g., "Tamil Nadu") |
| `created_at` | `TIMESTAMP` | DEFAULT `CURRENT_TIMESTAMP` | NO | Creation timestamp |

### 4. Entity: `Complaint` (Table: `complaints`) — Microservice: `citizen-reporting-service`

| Column Name | Data Type | Constraints | Nullable | Description |
| :--- | :--- | :--- | :---: | :--- |
| `id` | `BIGINT` | PRIMARY KEY, AUTO_INCREMENT | NO | Unique complaint identifier |
| `citizen_id` | `BIGINT` | NOT NULL, FK (`users.id`) | NO | Reporting citizen user ID |
| `title` | `VARCHAR(255)` | NOT NULL | NO | Brief complaint headline |
| `type` | `VARCHAR(255)` | NOT NULL | NO | Hazard type (`Stagnant Water`, `Mosquito Breeding`, `Fever Cluster`) |
| `description` | `VARCHAR(1000)`| NOT NULL | NO | Detailed hazard description text |
| `latitude` | `DOUBLE` | NOT NULL | NO | GPS location latitude coordinate |
| `longitude` | `DOUBLE` | NOT NULL | NO | GPS location longitude coordinate |
| `address` | `VARCHAR(255)` | NULL | YES | Geocoded human-readable street address |
| `before_image` | `VARCHAR(1000)`| NULL | YES | Uploaded hazard photo file path |
| `after_image` | `VARCHAR(1000)`| NULL | YES | Field resolution photo file path |
| `status` | `VARCHAR(255)` | DEFAULT `'pending'` | NO | Complaint status (`pending`, `in_progress`, `under_review`, `resolved`) |
| `priority` | `VARCHAR(255)` | DEFAULT `'Low'` | NO | Priority level (`Low`, `Medium`, `High`) |
| `officer_id` | `BIGINT` | NULL, FK (`users.id`) | YES | Assigned Health Officer ID |
| `employee_id` | `BIGINT` | NULL, FK (`users.id`) | YES | Assigned Field Employee ID |
| `resolution_details`| `VARCHAR(1000)`| NULL | YES | Field resolution notes submitted by employee |
| `district_id` | `BIGINT` | NULL | YES | Associated district ID |
| `ward_id` | `BIGINT` | NULL | YES | Associated ward ID |
| `created_at` | `TIMESTAMP` | DEFAULT `CURRENT_TIMESTAMP` | NO | Complaint creation timestamp |
| `updated_at` | `TIMESTAMP` | DEFAULT `CURRENT_TIMESTAMP` | NO | Last update timestamp |

### 5. Entity: `Inspection` (Table: `inspections`) — Microservice: `officer-service`

| Column Name | Data Type | Constraints | Nullable | Description |
| :--- | :--- | :--- | :---: | :--- |
| `id` | `BIGINT` | PRIMARY KEY, AUTO_INCREMENT | NO | Unique inspection task identifier |
| `employee_id` | `BIGINT` | NOT NULL, FK (`users.id`) | NO | Assigned Field Employee ID |
| `complaint_id` | `BIGINT` | NOT NULL, FK (`complaints.id`) | NO | Linked complaint ID |
| `inspection_date` | `DATETIME` | NOT NULL | NO | Scheduled inspection date/time |
| `findings` | `VARCHAR(1000)`| NULL | YES | Field inspection findings notes |
| `mosquito_breeding_found`| `INT`| DEFAULT `0` | NO | Larvae detected flag (`1` = Yes, `0` = No) |
| `action_taken` | `VARCHAR(1000)`| NULL | YES | Action taken (e.g., "Abate larvicide sprayed") |
| `status` | `VARCHAR(255)` | DEFAULT `'scheduled'` | NO | Inspection status (`scheduled`, `completed`, `cancelled`) |
| `photo_path` | `VARCHAR(1000)`| NULL | YES | Resolution photo file path |
| `created_at` | `TIMESTAMP` | DEFAULT `CURRENT_TIMESTAMP` | NO | Task creation timestamp |

### 6. Entity: `Hotspot` (Table: `hotspots`) — Microservice: `officer-service`

| Column Name | Data Type | Constraints | Nullable | Description |
| :--- | :--- | :--- | :---: | :--- |
| `id` | `BIGINT` | PRIMARY KEY, AUTO_INCREMENT | NO | Unique hotspot identifier |
| `name` | `VARCHAR(255)` | NOT NULL | NO | Hotspot area name |
| `latitude` | `DOUBLE` | NOT NULL | NO | Center latitude coordinate |
| `longitude` | `DOUBLE` | NOT NULL | NO | Center longitude coordinate |
| `risk_level` | `VARCHAR(255)` | DEFAULT `'Medium'` | NO | Risk level (`Low`, `Medium`, `High`) |
| `cases_count` | `INT` | DEFAULT `0` | NO | Reported dengue case count in zone |
| `radius` | `DOUBLE` | DEFAULT `500.0` | NO | Hotspot zone radius in meters |
| `created_at` | `TIMESTAMP` | DEFAULT `CURRENT_TIMESTAMP` | NO | Record creation timestamp |

### 7. Entity: `AIPrediction` (Table: `ai_predictions`) — Microservice: `ai-prediction-service`

| Column Name | Data Type | Constraints | Nullable | Description |
| :--- | :--- | :--- | :---: | :--- |
| `id` | `BIGINT` | PRIMARY KEY, AUTO_INCREMENT | NO | Unique prediction log identifier |
| `user_id` | `BIGINT` | NULL | YES | Requesting user ID |
| `risk_level` | `VARCHAR(255)` | NOT NULL | NO | Predicted risk category (`Low`, `Medium`, `High`) |
| `probability` | `DOUBLE` | NULL | YES | Prediction confidence percentage |
| `prediction_data` | `VARCHAR(1000)`| NULL | YES | JSON string containing feature importances & inputs |
| `created_at` | `TIMESTAMP` | DEFAULT `CURRENT_TIMESTAMP` | NO | Prediction timestamp |

### 8. Entity: `Notification` (Table: `notifications`) — Microservice: `user-service`

| Column Name | Data Type | Constraints | Nullable | Description |
| :--- | :--- | :--- | :---: | :--- |
| `id` | `BIGINT` | PRIMARY KEY, AUTO_INCREMENT | NO | Unique notification identifier |
| `user_id` | `BIGINT` | NOT NULL, FK (`users.id`) | NO | Target recipient user ID |
| `title` | `VARCHAR(255)` | NOT NULL | NO | Notification title headline |
| `message` | `VARCHAR(1000)`| NOT NULL | NO | Notification text body |
| `is_read` | `INT` | DEFAULT `0` | NO | Read status (`0` = Unread, `1` = Read) |
| `created_at` | `TIMESTAMP` | DEFAULT `CURRENT_TIMESTAMP` | NO | Timestamp generated |

### 9. Entity: `RegionalSummarySubmission` (Table: `regional_summary_submissions`) — Microservice: `dashboard-service`

| Column Name | Data Type | Constraints | Nullable | Description |
| :--- | :--- | :--- | :---: | :--- |
| `id` | `BIGINT` | PRIMARY KEY, AUTO_INCREMENT | NO | Unique summary report submission ID |
| `manager_id` | `BIGINT` | NOT NULL, FK (`users.id`) | NO | Submitting Manager user ID |
| `manager_name` | `VARCHAR(255)` | NOT NULL | NO | Submitting Manager full name |
| `region` | `VARCHAR(255)` | NOT NULL | NO | District / Region name |
| `summary_content` | `VARCHAR(4000)`| NOT NULL | NO | Gemini LLM generated report text content |
| `summary_hash` | `VARCHAR(255)` | NOT NULL | NO | SHA-256 integrity hash of report content |
| `generated_at` | `DATETIME` | NOT NULL | NO | Generation timestamp |
| `submitted_at` | `DATETIME` | NOT NULL | NO | Submission timestamp |
| `status` | `VARCHAR(255)` | DEFAULT `'Submitted'` | NO | Submission status |

### 10. Entity: `PasswordResetToken` (Table: `password_reset_tokens`) — Microservice: `user-service`

| Column Name | Data Type | Constraints | Nullable | Description |
| :--- | :--- | :--- | :---: | :--- |
| `id` | `BIGINT` | PRIMARY KEY, AUTO_INCREMENT | NO | Unique token record ID |
| `user_id` | `BIGINT` | NOT NULL, FK (`users.id`) | NO | User ID linked to token |
| `token` | `VARCHAR(255)` | NOT NULL, UNIQUE | NO | Secret reset token string |
| `expiry_date` | `DATETIME` | NOT NULL | NO | Expiration timestamp |
| `created_at` | `TIMESTAMP` | DEFAULT `CURRENT_TIMESTAMP` | NO | Token creation timestamp |

---

# 9. API DESIGN OVERVIEW

All API requests pass through **Spring Cloud Gateway (Port 8080)** and enforce JWT authorization where required.

## 9.1 User Service APIs (Gateway Port 8080 ──► Service Port 8081)

| Method | Endpoint Path | Auth Required | Target Role | Description | Request Body | Response Body |
| :---: | :--- | :---: | :---: | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | No | Public | Register new user account. | `{name, email, password, role}` | `{success: true, message, userId}` |
| `POST` | `/api/auth/login` | No | Public | Authenticate user; return JWT. | `{email, password}` | `{token, user: {id, name, role}}` |
| `POST` | `/api/auth/forgot-password` | No | Public | Request password reset email. | `{email}` | `{success: true, message}` |
| `POST` | `/api/auth/reset-password` | No | Public | Reset password with token. | `{token, newPassword}` | `{success: true, message}` |
| `GET` | `/api/users/me` | Yes | All | Fetch current user profile. | None | User profile object |
| `PUT` | `/api/users/me` | Yes | All | Update user profile. | `{name, phone, address}` | Updated user profile object |
| `GET` | `/api/users` | Yes | `admin` | List all system users. | None | User JSON array |
| `POST` | `/api/users/admin/create-officer`| Yes | `admin` | Create Health Officer. | `{name, email, officerId, wardId}` | Created officer object |
| `PUT` | `/api/users/{id}/status` | Yes | `admin` | Activate/deactivate user. | `{isActive}` | Updated status object |
| `GET` | `/api/wards` | No | Public | Fetch municipal wards. | None | Wards JSON array |
| `GET` | `/api/notifications` | Yes | All | Fetch notifications for user. | None | Notifications JSON array |
| `PUT` | `/api/notifications/{id}/read` | Yes | All | Mark notification as read. | None | Updated notification object |

## 9.2 Citizen Reporting Service APIs (Gateway Port 8080 ──► Service Port 8082)

| Method | Endpoint Path | Auth Required | Target Role | Description | Request Body | Response Body |
| :---: | :--- | :---: | :---: | :--- | :--- | :--- |
| `POST` | `/api/complaints` | Yes | `citizen` | Submit hazard complaint. | `multipart/form-data` | Created complaint JSON object |
| `GET` | `/api/complaints/my` | Yes | `citizen` | Fetch citizen's complaints. | None | Complaints JSON array |
| `GET` | `/api/complaints/{id}` | Yes | All | Fetch complaint details. | None | Complaint JSON object |
| `GET` | `/api/complaints` | Yes | `officer`, `admin` | Fetch all ward complaints. | None | Complaints JSON array |
| `PUT` | `/api/complaints/{id}/status` | Yes | `officer`, `admin` | Update complaint status. | `{status, priority}` | Updated complaint JSON object |

## 9.3 Officer Service APIs (Gateway Port 8080 ──► Service Port 8083)

| Method | Endpoint Path | Auth Required | Target Role | Description | Request Body | Response Body |
| :---: | :--- | :---: | :---: | :--- | :--- | :--- |
| `GET` | `/api/inspections/employee/assigned`| Yes | `employee` | Fetch assigned inspections. | None | Inspections JSON array |
| `POST` | `/api/inspections` | Yes | `officer` | Create inspection task. | `{complaintId, employeeId, inspectionDate}` | Created inspection object |
| `PUT` | `/api/inspections/{id}` | Yes | `employee`, `officer` | Update inspection results. | `{findings, breedingFound, photo}` | Updated inspection object |
| `GET` | `/api/hotspots` | No | Public / All | Fetch active hotspots. | None | Hotspots JSON array |
| `POST` | `/api/hotspots` | Yes | `officer`, `admin` | Create dengue hotspot. | `{name, latitude, longitude, radius, riskLevel}` | Created hotspot object |

## 9.4 Dashboard Service APIs (Gateway Port 8080 ──► Service Port 8084)

| Method | Endpoint Path | Auth Required | Target Role | Description | Request Body | Response Body |
| :---: | :--- | :---: | :---: | :--- | :--- | :--- |
| `GET` | `/api/dashboard/stats` | Yes | All | Fetch dashboard statistics. | None | Dashboard stats JSON object |
| `GET` | `/api/analytics/trends` | Yes | `officer`, `manager`, `admin` | Fetch analytics trend data. | None | Trend chart JSON object |
| `POST` | `/api/regional-summaries/generate`| Yes | `manager`, `admin` | Generate AI regional summary. | `{region}` | Generated text summary object |
| `POST` | `/api/regional-summaries/submit` | Yes | `manager` | Submit regional AI report. | `{region, summaryContent}` | Submitted report record object |

## 9.5 AI Prediction Service APIs (Gateway Port 8080 ──► Java Port 8085 ──► Python Port 5001)

| Method | Endpoint Path | Auth Required | Target Role | Description | Request Body | Response Body |
| :---: | :--- | :---: | :---: | :--- | :--- | :--- |
| `POST` | `/api/ai/predict-risk` | Yes | All | Predict dengue risk score. | `{temperature, humidity, rainfall, water_stagnation, mosquito_density, population_density, previous_cases}` | `{risk, probability, recommendation, explanation}` |
| `POST` | `/api/ai/predict-hotspot` | Yes | `officer`, `admin` | Forecast 7-day ward cases. | `{ward_history: [...]}` | `{forecast_period, predictions: [...]}` |
| `POST` | `/api/ai/optimize-route` | Yes | `employee`, `officer` | Compute travel route. | `{start_location, waypoints: [...]}` | `{optimized_route, total_distance_km}` |
| `POST` | `/api/ai/verify-image` | Yes | All | Verify stagnant water photo. | `{image: Base64}` | `{detected, confidence, description}` |
| `POST` | `/api/ai/chat` | Yes | All | Process Chatbot query. | `{message}` | `{response}` |

---

# 10. DEVOPS & DEPLOYMENT PLAN

## 10.1 CI/CD Pipeline (Jenkins Workflow)

```
[ GitHub Push to main ]
          │
          ▼
 [ Stage 1: Source Checkout ] ──► Pulls latest code repository
          │
          ▼
 [ Stage 2: Maven & Vite Build ] ──► Builds Java JARs (`mvn clean package`) & React static assets (`npm run build`)
          │
          ▼
 [ Stage 3: Automated Unit Testing ] ──► Executes JUnit 5 backend tests & python pytest suite
          │
          ▼
 [ Stage 4: Docker Container Build ] ──► Builds Docker images (`docker build`) for microservices & Python AI
          │
          ▼
 [ Stage 5: Container Orchestration ] ──► Re-deploys updated container stack (`docker-compose up -d`)
          │
          ▼
 [ Stage 6: Health Check Audit ] ──► Curlling `/actuator/health` and `/api/health` endpoints to verify status
```

## 10.2 Docker Container Configuration (`docker-compose.yml`)

The system deployment stack comprises seven orchestrated Docker containers:

```yaml
version: '3.8'
services:
  mysql-db:
    image: mysql:8.0
    container_name: dengueshield-mysql
    ports:
      - "3306:3306"
    environment:
      MYSQL_ROOT_PASSWORD: rootpassword
      MYSQL_DATABASE: dengueshield

  api-gateway:
    build: ./backend-java/gateway-service
    container_name: dengueshield-gateway
    ports:
      - "8080:8080"
    depends_on:
      - user-service

  user-service:
    build: ./backend-java/user-service
    ports:
      - "8081:8081"
    depends_on:
      - mysql-db

  citizen-reporting-service:
    build: ./backend-java/citizen-reporting-service
    ports:
      - "8082:8082"
    depends_on:
      - mysql-db

  officer-service:
    build: ./backend-java/officer-service
    ports:
      - "8083:8083"
    depends_on:
      - mysql-db

  dashboard-service:
    build: ./backend-java/dashboard-service
    ports:
      - "8084:8084"
    depends_on:
      - mysql-db

  ai-prediction-service:
    build: ./backend-java/ai-prediction-service
    ports:
      - "8085:8085"
    environment:
      GEMINI_API_KEY: ${GEMINI_API_KEY}
    depends_on:
      - ai-flask-service

  ai-flask-service:
    build: ./ai-service
    container_name: dengueshield-ai-flask
    ports:
      - "5001:5001"
```

## 10.3 Deployment Environments
* **Development**: Developer local machines — Docker Desktop with live code hot-reload via Vite HMR and Spring Boot DevTools.
* **Testing / QA**: Shared team server running Docker Compose for mentor review and integration testing.
* **Demo / Evaluation**: Target cloud server running Docker Compose stack exposed via HTTPS for SIH 2025 presentation.

---

# 11. PROJECT TIMELINE & MILESTONES

| Week | Project Phase | Key Deliverables & Tasks |
| :---: | :--- | :--- |
| **Week 1** | **Foundation & Design** | ✅ Finalized SRS document v2.0.<br>✅ Database entity schema designed in MySQL.<br>✅ Docker environment & project repositories initialized.<br>✅ Identified training features for AI risk prediction. |
| **Week 2** | **Core Microservices** | ✅ Implemented `user-service` (auth, BCrypt, JWT issuing).<br>✅ Implemented `citizen-reporting-service` (complaints CRUD, photo upload).<br>✅ Tested Spring Cloud Gateway routing rules (Port 8080). |
| **Week 3** | **Full Backend & AI Engine**| ✅ Implemented `officer-service` (inspections, hotspots).<br>✅ Developed Python Flask AI Service on Port 5001.<br>✅ Trained Random Forest risk prediction model (`risk_model.pkl`).<br>✅ Integrated Google Gemini API for chatbot and summary generation. |
| **Week 4** | **Frontend Foundation** | ✅ Initialized React 18 SPA with Vite & Bootstrap 5.<br>✅ Developed Login, Registration, and Auth Context.<br>✅ Built Citizen Dashboard & Report Complaint forms with Leaflet maps. |
| **Week 5** | **Frontend Complete** | ✅ Built Officer, Manager, and Admin Dashboards.<br>✅ Implemented AI Image Detector and AI Health Chatbot interfaces.<br>✅ Rendered analytical charts (Recharts) and interactive heatmaps. |
| **Week 6** | **Integration & Testing** | ✅ Executed end-to-end integration tests across gateway, microservices, and Flask AI.<br>✅ Verified JWT token validation across all microservices.<br>✅ Verified Docker Compose setup and database persistence. |
| **Week 7** | **Documentation & Review** | ✅ Internal Review (Day 22) submission.<br>✅ Generated Postman test collection covering all REST endpoints.<br>✅ Prepared presentation slides and system demonstration video. |
| **Week 8** | **Final Submission** | ✅ Final SRS v2.0 sign-off.<br>✅ Tagged GitHub repository v1.0 release.<br>✅ Live viva presentation rehearsal for SIH 2025 evaluation. |

---

# 12. TEAM COMPOSITION & ROLE ASSIGNMENT

## 12.1 Team Members
1. **Kishore S** — Branch: ECE (3rd Year) | Primary Role: Backend Microservices & AI Integration Specialist
2. **Sasmitha V** — Branch: IT (3rd Year) | Primary Role: Full-Stack React Developer & UI/UX Specialist
3. **Shanmathi SR** — Branch: IT (3rd Year) | Primary Role: Database Architect, Security & System Analyst

## 12.2 Ownership Matrix

| Project Component | Primary Owner | Secondary Support |
| :--- | :--- | :--- |
| **Spring Cloud Gateway (Port 8080)** | Kishore S | Shanmathi SR |
| **User Service (Port 8081)** | Shanmathi SR | Sasmitha V |
| **Citizen Reporting Service (Port 8082)** | Sasmitha V | Shanmathi SR |
| **Officer Service (Port 8083)** | Kishore S | Sasmitha V |
| **Dashboard Service (Port 8084)** | Sasmitha V | Kishore S |
| **AI Prediction Service & Python Flask (5001)**| Kishore S | Shanmathi SR |
| **React 18 Frontend UI & Maps** | Sasmitha V | Kishore S |
| **MySQL Database Schema & ORM** | Shanmathi SR | Kishore S |
| **Docker Compose & Deployment** | Kishore S | Shanmathi SR |
| **SRS Documentation** | All Team Members | All Team Members |

---

# 13. RISK REGISTER

| ID | Risk Description | Prob. | Impact | Mitigation Strategy |
| :---: | :--- | :---: | :---: | :--- |
| **R01** | **Python AI ML model accuracy degrades on real-world data** | M | H | Implement fallback to non-linear compounding heuristic calculation; retrain Random Forest with expanded dataset. |
| **R02** | **Google Gemini API rate limits or network outage** | M | H | Implement exception handling in `GeminiClientService.java` returning structured local public health fallback responses. |
| **R03** | **OpenStreetMap tile server latency slows map rendering** | L | M | Configure client-side browser caching for map tiles and fallback to standard Leaflet vector markers. |
| **R04** | **Unauthenticated access to protected microservice endpoints** | L | H | Enforce strict JWT validation filter at Spring Cloud Gateway level; verify roles inside domain microservice controllers. |
| **R05** | **Large photo file uploads exhaust server disk storage** | M | M | Enforce client-side and server-side image size restrictions (max 10MB) and image compression prior to disk write. |
| **R06** | **MySQL database connection pool exhaustion under load** | L | H | Configure HikariCP connection pooling settings in `application.properties` with max pool size 20 and connection timeout 30s. |
| **R07** | **CORS header blocking frontend requests in development** | M | M | Configure explicit `WebMvcConfigurer` CORS mappings allowing `http://localhost:5173` across all Spring Boot controllers. |
| **R08** | **Scope creep introducing features beyond sprint timeline** | M | M | Freeze SRS v2.0 functional requirements scope baseline; defer extra stretch ideas to post-hackathon roadmap. |
| **R09** | **User enters invalid GPS coordinates outside target city** | L | L | Implement spatial bounding box checks ensuring coordinates fall within municipal boundaries. |
| **R10** | **Port conflicts during local Docker container startup** | M | M | Standardize host port mappings (8080 Gateway, 8081-8085 Microservices, 5001 Python AI, 3306 MySQL) in `docker-compose.yml`. |

---

# 14. APPENDIX

## 14.1 Glossary of Domain-Specific Terms

| Term | Plain-Language Explanation |
| :--- | :--- |
| **Vector Control** | Public health interventions designed to limit or eradicate vector organisms (such as *Aedes aegypti* mosquitoes) that transmit pathogens. |
| **Stagnant Water** | Still, non-flowing water bodies in containers, tires, or drains that serve as primary breeding habitats for mosquito larvae. |
| **Fever Cluster** | Geographically localized grouping of individuals reporting sudden high fever symptoms, indicating potential localized dengue transmission. |
| **Breeding Index** | Numerical metric quantifying mosquito breeding density based on inspected water containers. |
| **Haversine Distance** | Mathematical formula computing the great-circle distance between two points on a sphere given their longitudes and latitudes. |
| **Exponential Smoothing**| Time-series forecasting method that applies exponentially decreasing weights to older observations. |
| **Explainable AI (XAI)**| AI techniques that provide understandable explanations for machine learning model predictions (e.g., feature importance lists). |

## 14.2 AI Model Details & Training Logs

### Dengue Risk Prediction Model:
* **Algorithm**: `RandomForestClassifier(n_estimators=100, max_depth=10, random_state=42)`
* **Training Dataset**: 2,000 synthesized epidemiological samples (80% Training, 20% Testing) generated in `train_risk_model.py`.
* **Training Execution Log**:
  ```text
  Generating synthetic data... 2000 samples.
  Features: temperature, humidity, rainfall, water_stagnation, mosquito_density, population_density, previous_cases
  Training Random Forest model...
  Training Accuracy: 0.9450 (94.5%)
  Model saved to: ../models/risk_model.pkl
  ```

## 14.3 API Request-Response Samples

### Sample 1: User Login (`POST /api/auth/login`)
* **Request Payload**:
  ```json
  {
    "email": "officer.coimbatore@dengueshield.gov.in",
    "password": "OfficerPassword@123"
  }
  ```
* **Response Payload**:
  ```json
  {
    "success": true,
    "message": "Authentication successful",
    "token": "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJvZmZpY2VyLmNvaW1iYXRvcmVAZGVuZ3Vlc2hpZWxkLmdvdi5pbiIsImlkIjoxNSwicm9sZSI6Im9mZmljZXIifQ...",
    "user": {
      "id": 15,
      "name": "Dr. R. Anbarasan",
      "email": "officer.coimbatore@dengueshield.gov.in",
      "role": "officer",
      "wardId": 12,
      "districtId": 4
    }
  }
  ```

### Sample 2: AI Risk Prediction (`POST /api/ai/predict-risk`)
* **Request Payload**:
  ```json
  {
    "temperature": 31.5,
    "humidity": 78.0,
    "rainfall": 120.0,
    "water_stagnation": 7.5,
    "mosquito_density": 65.0,
    "population_density": 8500.0,
    "previous_cases": 12.0
  }
  ```
* **Response Payload**:
  ```json
  {
    "success": true,
    "risk": "High",
    "probability": 88.45,
    "recommendation": "Immediate inspection required. Organize fogging and community clean-up.",
    "explanation": [
      { "feature": "Water Stagnation", "importance": 32.14 },
      { "feature": "Mosquito Density", "importance": 24.85 },
      { "feature": "Rainfall", "importance": 18.50 },
      { "feature": "Temperature", "importance": 12.10 },
      { "feature": "Previous Cases", "importance": 6.80 },
      { "feature": "Humidity", "importance": 3.41 },
      { "feature": "Population Density", "importance": 2.20 }
    ]
  }
  ```

### Sample 3: Route Optimization (`POST /api/ai/optimize-route`)
* **Request Payload**:
  ```json
  {
    "start_location": { "lat": 11.0168, "lng": 76.9558 },
    "waypoints": [
      { "id": 101, "lat": 11.0250, "lng": 76.9600, "priority": "Low" },
      { "id": 102, "lat": 11.0190, "lng": 76.9580, "priority": "High" },
      { "id": 103, "lat": 11.0300, "lng": 76.9700, "priority": "Medium" }
    ]
  }
  ```
* **Response Payload**:
  ```json
  {
    "success": true,
    "optimized_route": [
      { "id": 102, "lat": 11.0190, "lng": 76.9580, "priority": "High" },
      { "id": 101, "lat": 11.0250, "lng": 76.9600, "priority": "Low" },
      { "id": 103, "lat": 11.0300, "lng": 76.9700, "priority": "Medium" }
    ],
    "total_distance_km": 4.12
  }
  ```

## 14.4 References & Citations
1. World Health Organization (WHO). "Dengue and severe dengue guidelines." URL: https://www.who.int/news-room/fact-sheets/detail/dengue-and-severe-dengue
2. Smart India Hackathon (SIH) 2025. Problem Statement SIH25. URL: https://www.sih.gov.in
3. Spring Framework & Spring Boot Reference Documentation. URL: https://docs.spring.io/spring-boot/docs/current/reference/html/
4. scikit-learn Machine Learning in Python. URL: https://scikit-learn.org/stable/
5. Google Gemini API Documentation. URL: https://ai.google.dev/docs

---
**END OF SRS DOCUMENT — Version 2.0**
*Full Stack Java (AI-Integrated) Training Programme | Team Nexio | Karpagam College Of Engineering*
