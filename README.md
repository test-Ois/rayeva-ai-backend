# Rayeva – AI Systems Assignment
### Role: Full Stack / AI Intern  
### Focus: Applied AI for Sustainable Commerce  

---

# 🚀 Project Overview

This project implements AI-powered backend modules to:

- Reduce manual product catalog effort
- Automate B2B sustainable proposal generation
- Enforce business logic validation on AI outputs
- Store structured AI responses in a database

The system is built using production-ready backend architecture with strict JSON enforcement and AI validation layers.

---

# 🛠 Tech Stack

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- Google Gemini AI (API)
- Axios
- Dotenv

---

# 📁 Project Structure

```
rayeva-ai-assignment/
│
├── README.md
│
└── server/
    │
    ├── config/
    │   └── db.js
    │
    ├── controllers/
    │   ├── categoryController.js
    │   └── proposalController.js
    │
    ├── services/
    │   ├── aiService.js
    │   └── impactService.js
    │
    ├── models/
    │   ├── product.js
    │   └── proposal.js
    │
    ├── routes/
    │   ├── categoryRoutes.js
    │   └── proposalRoutes.js
    │
    ├── .env
    ├── package.json
    └── server.js
```

---

# 🏗 Architecture Design

This project follows a clean layered architecture:

- **Routes Layer** → Defines API endpoints
- **Controller Layer** → Handles request validation & response formatting
- **Service Layer** → Handles AI integration logic
- **Model Layer** → Defines MongoDB schemas
- **Config Layer** → Manages database connection

AI logic is strictly separated from business logic to maintain scalability and clarity.

---

# ✅ Implemented Modules

As per assignment requirement, TWO modules are fully implemented.

---

## 🔹 Module 1 – AI Auto Category & Tag Generator

Automatically:

- Assigns primary category
- Suggests sub-category
- Generates 5–10 SEO tags
- Suggests sustainability filters
- Returns structured JSON
- Stores AI logs in database

### Endpoints

- `POST /api/category`
- `GET /api/category`
- `GET /api/category/:id`
- `DELETE /api/category/:id`

---

## 🔹 Module 2 – AI B2B Proposal Generator

Generates:

- Recommended sustainable product mix
- Budget allocation (within limit)
- Estimated cost breakdown
- Impact positioning summary
- Structured JSON output
- AI prompt & response logging

### 🔐 Budget Validation Enforcement

The backend verifies:

- Budget is greater than zero
- AI returns valid cost structure
- Total estimated cost does NOT exceed budget limit

This prevents blindly trusting AI output.

### Endpoints

- `POST /api/proposal`
- `GET /api/proposal`

---

# 🧠 AI Implementation Details

## 1️⃣ Prompt Engineering

Prompts strictly enforce:

- JSON-only responses
- No markdown formatting
- No explanation text
- Structured schema compliance

---

## 2️⃣ Safe JSON Extraction

AI responses are cleaned using:

- Markdown removal
- Regex-based JSON extraction
- Structured parsing checks

---

## 3️⃣ AI Validation Layer

Before storing data:

- Validates numeric cost fields
- Ensures budget constraints
- Prevents malformed AI output

This ensures business logic grounding.

---

# 🗄 Database Schema

## Product Model

- title
- description
- primary_category
- sub_category
- seo_tags
- sustainability_filters
- ai_logs
- timestamps

---

## Proposal Model

- client_name
- budget_limit
- recommended_products
- budget_allocation
- cost_breakdown
- impact_positioning
- ai_logs
- timestamps

---

# 🔐 Environment Variables

Create a `.env` file inside `/server`:

```
MONGO_URI=your_mongodb_connection_string
GEMINI_API_KEY=your_api_key
PORT=5000
```

---

# ▶️ How To Run

```
cd server
npm install
node server.js
```

Server runs at:

```
http://localhost:5000
```

---

# 📊 Technical Requirements Coverage

✔ Structured JSON outputs  
✔ Prompt + response logging  
✔ Environment-based API key management  
✔ Clear separation of AI & business logic  
✔ Error handling and validation  

---

# 🎥 Demo Video

The demo showcases:

- AI product categorization
- B2B proposal generation
- Budget enforcement validation
- Database storage
- Structured API responses

---

# 👨‍💻 Author

**Qayoom Akhtar**  
Computer Science Engineering  
Chandigarh University  

---

# 🚀 Conclusion

This project demonstrates applied AI integrated with real-world business logic using structured, production-ready backend architecture. It ensures reliability, validation, and clean separation of concerns.
