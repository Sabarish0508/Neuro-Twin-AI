# NeuroTwin AI
### Smart Manufacturing & Supply Chain Analytics Platform for MSMEs

NeuroTwin AI is a full-stack intelligent manufacturing platform designed to help Micro, Small, and Medium Enterprises (MSMEs) optimize production, monitor machine performance, minimize operational waste, and improve sustainability through AI-powered insights and data-driven analytics.

## Key Features

- **Dashboard:** Monitor production KPIs, operational performance, and factory activities.
- **Digital Twin:** Visualize machine operations and monitor equipment performance.
- **AI Assistant:** Receive intelligent insights and recommendations for manufacturing operations.
- **AI Optimization:** Improve production efficiency and support smarter operational decisions.
- **Machine Monitoring:** Track machine health, status, and performance.
- **WasteDNA:** Analyze waste generation and identify opportunities for waste reduction.
- **Energy & Sustainability:** Monitor energy consumption and sustainability metrics.
- **Inventory & Supply Chain:** Manage inventory, orders, suppliers, and factory resources.
- **Maintenance Management:** Track maintenance activities and machine-related issues.
- **Reports & Analytics:** Generate analytical reports to support informed decision-making.

## Technology Stack

**Frontend**
- React.js
- Vite
- JavaScript
- CSS
- Recharts
- Framer Motion
- Lucide React

**Backend**
- Java
- Spring Boot
- Maven

**Database**
- MySQL
- H2 Database (Fallback)

**AI Integration**
- Google Gemini API

## Project Structure

```text
NeuroTwin-AI/
├── backend/       Spring Boot backend application
├── database/      Database resources
├── frontend/      Frontend application copy
├── src/           React application source
└── public/        Static assets
```

## Getting Started

### Prerequisites

Ensure the following tools are installed:

- Node.js and npm
- Java JDK
- Maven
- MySQL (optional when using the H2 fallback)

### Frontend Setup

```bash
npm install
npm run dev
```

### Backend Setup

Configure the required environment variables and database settings before starting the backend.

```bash
mvn spring-boot:run -f backend/pom.xml
```

## Environment Configuration

Configure the following environment variables:

```env
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-3.5-flash-lite
```

Refer to `backend/src/main/resources/application.properties.template` for configuration details.

**Security Note:** Never commit actual API keys, database passwords, or other sensitive credentials to the repository.

## Project Objective

NeuroTwin AI aims to empower MSMEs with intelligent manufacturing insights, improved resource utilization, reduced operational waste, and sustainable production practices.

---

**NeuroTwin AI | Smarter Manufacturing. Less Waste. Sustainable Growth.**
