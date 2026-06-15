@echo off
echo Starting Frontend (React)...
start cmd /k "cd Frontend && npm run dev"

echo Starting API Gateway (FastAPI)...
start cmd /k "cd backend\gateway && python -m uvicorn main:app --reload --port 8000"

echo Starting Auth Server (Spring Boot)...
start cmd /k "cd sql-auth-final && mvn spring-boot:run"

echo Starting Node.js Backend Service (Articles)...
start cmd /k "cd backend\node-server && node main.js"

echo All four services are starting in separate windows!
