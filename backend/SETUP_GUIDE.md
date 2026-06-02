# NewsNexus - Full Stack Setup Guide

This guide explains how to set up and run the complete NewsNexus platform with the API Gateway, Frontend, Java Authentication Service, and Node.js News Service.

## Architecture Overview

```
Frontend (React) - Port 5173
    ↓
API Gateway (FastAPI) - Port 8000
    ├─→ Java Auth Service - Port 8081
    └─→ Node.js News Service - Port 5000
```

## Prerequisites

- Node.js 16+ and npm
- Python 3.8+
- Java 11+
- Maven
- Git

## Setup Instructions

### 1. Frontend Setup

```bash
cd api-gateway/frontend/frontend

# Install dependencies
npm install

# Create .env file (already created with default values)
# Verify VITE_API_URL=http://localhost:8000

# Start development server
npm run dev
```

Frontend will run at: **http://localhost:5173**

### 2. API Gateway Setup

```bash
cd api-gateway/backend/gateway

# Install Python dependencies
pip install fastapi uvicorn requests python-multipart

# Run the gateway
python main.py
# or
uvicorn main:app --reload --port 8000
```

Gateway will run at: **http://localhost:8000**

Available endpoints:
- `POST /login` - User login
- `POST /register` - User registration
- `GET /users` - Get all users
- `GET /articles` - Get all articles
- `POST /articles` - Create new article

### 3. Java Authentication Service Setup

```bash
cd sql-auth-final

# Build with Maven
mvn clean install

# Run the Spring Boot application
mvn spring-boot:run
# or
java -jar target/sql-auth-final-*.jar
```

Service will run at: **http://localhost:8081**

Endpoints (called by gateway):
- `POST /auth/register`
- `POST /auth/login`
- `GET /auth/users`

### 4. Node.js News Service Setup

```bash
# Navigate to your Node.js news service directory
cd <node-news-service>

# Install dependencies
npm install

# Start the service
npm start
# or
node server.js
```

Service will run at: **http://localhost:5000**

Endpoints (called by gateway):
- `GET /articles` - Get all articles
- `POST /articles` - Create article
- `GET /articles/:id` - Get article by ID

## Environment Variables

### Frontend (.env)
```
VITE_API_URL=http://localhost:8000
```

### API Gateway (main.py)
Update URLs if services run on different ports:
```python
SPRING_BOOT_URL = "http://localhost:8081"
NODE_SERVICE_URL = "http://localhost:5000"
```

### Java Service (application.properties)
Configure database and JWT settings:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/news_db
spring.datasource.username=root
spring.datasource.password=your_password
jwt.secret=your-secret-key
jwt.expiration=86400000
```

## Running the Complete Stack

### Option 1: Run all services separately in different terminals

**Terminal 1 - Frontend:**
```bash
cd api-gateway/frontend/frontend
npm run dev
```

**Terminal 2 - API Gateway:**
```bash
cd api-gateway/backend/gateway
python main.py
```

**Terminal 3 - Java Service:**
```bash
cd sql-auth-final
mvn spring-boot:run
```

**Terminal 4 - Node Service:**
```bash
cd <node-service>
npm start
```

### Option 2: Use Docker (optional)

Create docker-compose.yml for orchestrated startup:
```yaml
version: '3.8'
services:
  gateway:
    build: ./api-gateway/backend/gateway
    ports:
      - "8000:8000"
    depends_on:
      - java-auth
      - node-news

  java-auth:
    build: ./sql-auth-final
    ports:
      - "8081:8080"

  node-news:
    build: ./node-service
    ports:
      - "5000:5000"

  frontend:
    build: ./api-gateway/frontend/frontend
    ports:
      - "5173:5173"
    depends_on:
      - gateway
```

## API Integration

### Authentication Flow

1. User registers via frontend → POST `/register`
2. Gateway forwards to Java service → `POST /auth/register`
3. Java service returns JWT token
4. Frontend stores token in localStorage
5. All subsequent requests include `Authorization: Bearer <token>`

### News Fetching Flow

1. Frontend requests news → GET `/articles`
2. Gateway forwards to Node service → `GET /articles`
3. Node service returns articles array
4. Frontend caches and displays data

### Sample API Calls

**Login:**
```bash
curl -X POST http://localhost:8000/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123"}'
```

**Get Articles:**
```bash
curl -X GET http://localhost:8000/articles \
  -H "Authorization: Bearer <your-jwt-token>"
```

**Get Specific Article:**
```bash
curl -X GET "http://localhost:8000/articles?category=Technology" \
  -H "Authorization: Bearer <your-jwt-token>"
```

## Troubleshooting

### CORS Issues
If frontend can't connect to gateway, ensure CORS is enabled in `api-gateway/backend/gateway/main.py`:
```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

### Connection Refused
Ensure all services are running and on correct ports:
```bash
# Check if ports are in use
lsof -i :5173  # Frontend
lsof -i :8000  # Gateway
lsof -i :8081  # Java Service
lsof -i :5000  # Node Service
```

### Token Issues
- Check if token is stored in localStorage
- Verify JWT secret matches between services
- Check token expiration time

## Features Implemented

✅ User Registration & Login
✅ JWT Authentication
✅ Protected Routes
✅ Logout Functionality
✅ News Articles CRUD
✅ Category Filtering
✅ Dark/Light Theme
✅ Bookmarks
✅ Profile Management
✅ API Gateway Pattern

## Next Steps

1. Test all endpoints using Postman or Insomnia
2. Set up database for Java service
3. Implement Node.js news service endpoints
4. Add error handling and validation
5. Deploy to production

## Support

For issues or questions, please check the logs of each service for detailed error messages.
