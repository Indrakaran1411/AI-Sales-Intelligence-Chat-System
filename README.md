# 🚀 AI-Powered Sales Intelligence Chat System

A full-stack, local AI chat application that provides real-time business intelligence, trend analysis, and sales metrics without relying on external API keys. It features a React frontend, an Express/SQLite backend, and a Machine Learning layer for predictive analytics.

---

## ✨ Features

* **💬 Interactive Chat Interface:** A clean, React-based UI for querying sales data via natural language keywords.
* **📊 Real-time Data Insights:** Instant aggregations for top agents, revenue summaries, and high-value orders.
* **🤖 Rule-Based Intelligence:** A custom engine that maps conversational queries to complex SQLite database operations.
* **🧠 Machine Learning Integration:** Includes trained Linear Regression models (Scikit-Learn) to analyze sales trends and predict future revenue.
* **🔒 Fully Local:** Zero external dependencies for data processing—everything runs securely on your machine.

---

## 🛠️ Tech Stack

* **Frontend:** React.js, Lucide-React (Icons)
* **Backend:** Node.js, Express.js, CORS
* **Database:** SQLite3
* **Machine Learning:** Python, Pandas, Scikit-Learn, Pickle

---

## 📂 Project Structure

\`\`\`text
AI-Sales-Intelligence-Chat-System/
├── backend/
│   ├── db/
│   │   ├── setup.js       # Creates the SQLite schema
│   │   ├── seed.js        # Ingests and normalizes raw JSON data
│   │   └── queries.js     # Database access functions
│   ├── utils/
│   │   ├── cleanData.js   # Data sanitization layer
│   │   └── insights.js    # Business logic & aggregation engine
│   ├── ml/
│   │   ├── train.py       # Trains the Linear Regression models
│   │   ├── predict.py     # Inference script for revenue prediction
│   │   └── *.pkl          # Saved model weights
│   └── server.js          # Express API server (Port 5001)
│
├── frontend/
│   ├── src/
│   │   └── App.js         # Main Chat UI component
│   └── package.json
└── README.md
\`\`\`

---

## 🚀 Getting Started

### 1. Clone the Repository
\`\`\`bash
git clone https://github.com/Indrakaran1411/AI-Sales-Intelligence-Chat-System.git
cd AI-Sales-Intelligence-Chat-System
\`\`\`

### 2. Setup the Backend (Terminal 1)
Open a terminal and navigate to the backend directory:
\`\`\`bash
cd backend
npm install
\`\`\`

Initialize and seed the database:
\`\`\`bash
node db/setup.js
node db/seed.js
\`\`\`

Start the backend server (runs on port 5001 to avoid macOS AirPlay Receiver conflicts):
\`\`\`bash
node server.js
\`\`\`

### 3. Setup the Frontend (Terminal 2)
Open a new terminal window and navigate to the frontend directory:
\`\`\`bash
cd frontend
npm install
npm start
\`\`\`
The application will automatically open in your browser at `http://localhost:3000`.

---

## 💬 Supported Chat Queries

Try typing these into the chat interface to test the intelligence engine:

| Query Intent | Example Command | Expected Insight |
| :--- | :--- | :--- |
| **Top Performer** | `"top agent"` | Identifies the agent with the highest total revenue. |
| **Leaderboard** | `"compare agents"` | Returns a ranked list of top agents and their earnings. |
| **Business Health** | `"revenue summary"` | Calculates total revenue, average order value, and deal count. |
| **Sales Velocity** | `"sales trend"` | Analyzes chronological data to determine if sales are increasing or decreasing. |
| **Deal Sizing** | `"high value orders"` | Counts the number of deals exceeding ₹5,00,000. |
| **Inventory** | `"fabric quality"` | Provides a breakdown of sales by material type. |
| **VIP Clients** | `"best customer"` | Identifies the highest-spending customer. |

---

## 🧠 Machine Learning Details
The project includes a Python-based ML pipeline located in the `backend/ml/` directory. 
* **`train.py`**: Cleans the dataset, applies Label Encoding to categorical variables (quality, weave, agent), and trains a Linear Regression model to predict revenue based on quantity, rate, and time features.
* **`predict.py`**: Loads the serialized `model.pkl` to run inference on new, unseen data points.

---
*Developed by Indra Karan Gajula*
