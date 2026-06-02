@echo off
echo Starting Frontend (React)...
start cmd /k "cd Frontend && npm install && npm run dev"

echo Starting API Gateway (FastAPI in Python 3.12)...
start cmd /k "cd backend && py -3.12 -m pip install -r requirements.txt && py -3.12 -m uvicorn main:app --reload --port 8000"

echo Starting Spring Boot Auth Service...
start cmd /k "cd sql-auth-final && mvn spring-boot:run"

echo All three services are starting in separate windows.
