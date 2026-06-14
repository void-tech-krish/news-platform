from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
import requests

app = FastAPI()

# Allow CORS for local frontend during development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000", "http://localhost:8000", "*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

SPRING_BOOT_URL = "http://localhost:8081"
NODE_SERVICE_URL = "http://localhost:5000"

@app.get("/")
def home():
    return {"message": "API Gateway Running"}

# GET USERS
@app.get("/users")
def get_users():
    response = requests.get(f"{SPRING_BOOT_URL}/auth/users")
    return response.json()

# DELETE USER
@app.delete("/users/{user_id}")
async def delete_user(user_id: int, request: Request):
    token = request.headers.get("Authorization", "")
    response = requests.delete(f"{SPRING_BOOT_URL}/auth/{user_id}", headers={"Authorization": token})
    return response.json()

# REGISTER
@app.post("/register")
def register(user: dict):
    response = requests.post(f"{SPRING_BOOT_URL}/auth/register", json=user)
    return response.json()

# LOGIN
@app.post("/login")
def login(user: dict):
    response = requests.post(f"{SPRING_BOOT_URL}/auth/login", json=user)
    return response.json()

# GET ARTICLES
@app.get("/articles")
def get_articles():
    response = requests.get(f"{NODE_SERVICE_URL}/articles")
    return response.json()

# CREATE ARTICLE (Requires Token for RBAC)
@app.post("/articles")
async def create_article(request: Request):
    token = request.headers.get("Authorization", "")
    body = await request.json()
    response = requests.post(f"{NODE_SERVICE_URL}/articles", json=body, headers={"Authorization": token})
    return response.json()

# UPDATE ARTICLE (Requires Token for RBAC)
@app.put("/articles/{article_id}")
async def update_article(article_id: str, request: Request):
    token = request.headers.get("Authorization", "")
    body = await request.json()
    response = requests.put(f"{NODE_SERVICE_URL}/articles/{article_id}", json=body, headers={"Authorization": token})
    return response.json()

# DELETE ARTICLE (Requires Token for RBAC)
@app.delete("/articles/{article_id}")
async def delete_article(article_id: str, request: Request):
    token = request.headers.get("Authorization", "")
    response = requests.delete(f"{NODE_SERVICE_URL}/articles/{article_id}", headers={"Authorization": token})
    return response.json()