@echo off
echo Starting Frontend (React)...
start cmd /k "cd Frontend && npm install && npm run dev"

echo Starting API Gateway (FastAPI)...
start cmd /k "cd backend && python -m pip install -r requirements.txt && python -m uvicorn main:app --reload --port 8000"

echo Starting Spring Boot Auth Service...
start cmd /k "cd sql-auth-final && ..\maven\apache-maven-3.9.6\bin\mvn.cmd spring-boot:run"

echo All three services are starting in separate windows.
