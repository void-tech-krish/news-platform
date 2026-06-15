from fastapi import FastAPI, Request, Response
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
import requests
import os

app = FastAPI()

@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    return JSONResponse(
        status_code=500,
        content={"detail": str(exc)},
    )

# Allow CORS for local frontend during development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*", "*", "*", "*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

SPRING_BOOT_URL = os.getenv("SPRING_BOOT_URL", "http://127.0.0.1:8080")
NODE_SERVICE_URL = os.getenv("NODE_SERVICE_URL", "http://127.0.0.1:5000")

@app.get("/")
def home():
    return {"message": "API Gateway Running"}

# GET USERS
@app.get("/users")
async def get_users(request: Request):
    token = request.headers.get("Authorization", "")
    try:
        response = requests.get(f"{SPRING_BOOT_URL}/auth/users", headers={"Authorization": token}, timeout=5)
        return response.json()
    except Exception as e:
        return []

# DELETE USER
@app.delete("/users/{user_id}")
async def delete_user(user_id: int, request: Request):
    token = request.headers.get("Authorization", "")
    response = requests.delete(f"{SPRING_BOOT_URL}/auth/{user_id}", headers={"Authorization": token})
    return response.json()

# REGISTER
@app.post("/register")
def register(user: dict, response: Response):
    try:
        res = requests.post(f"{SPRING_BOOT_URL}/auth/register", json=user, timeout=5)
        response.status_code = res.status_code
        try:
            return res.json()
        except:
            return {"message": res.text}
    except Exception as e:
        response.status_code = 500
        return {"error": str(e)}

# LOGIN
@app.post("/login")
def login(user: dict, response: Response):
    try:
        res = requests.post(f"{SPRING_BOOT_URL}/auth/login", json=user, timeout=5)
        response.status_code = res.status_code
        try:
            return res.json()
        except:
            return {"message": res.text}
    except Exception as e:
        response.status_code = 500
        return {"error": str(e)}

# GET ARTICLES (Published only)
@app.get("/articles")
def get_articles():
    try:
        response = requests.get(f"{NODE_SERVICE_URL}/articles", timeout=5)
        return response.json()
    except Exception as e:
        return []

# GET PENDING ARTICLES (Requires Token for RBAC)
@app.get("/articles/pending")
async def get_pending_articles(request: Request):
    token = request.headers.get("Authorization", "")
    try:
        response = requests.get(f"{NODE_SERVICE_URL}/articles/pending", headers={"Authorization": token}, timeout=5)
        return response.json()
    except Exception as e:
        return []

# TRIGGER FETCH EXTERNAL NEWS
@app.post("/articles/fetch-external")
async def trigger_fetch_external_news(request: Request):
    token = request.headers.get("Authorization", "")
    response = requests.post(f"{NODE_SERVICE_URL}/articles/fetch-external", headers={"Authorization": token})
    return response.json()

# VERIFY ARTICLE AUTHENTICITY WITH AI
@app.post("/articles/{article_id}/verify")
async def verify_article(article_id: str, request: Request):
    token = request.headers.get("Authorization", "")
    response = requests.post(f"{NODE_SERVICE_URL}/articles/{article_id}/verify", headers={"Authorization": token})
    return response.json()

# APPROVE ARTICLE
@app.put("/articles/{article_id}/approve")
async def approve_article(article_id: str, request: Request, response: Response):
    token = request.headers.get("Authorization", "")
    try:
        res = requests.put(f"{NODE_SERVICE_URL}/articles/{article_id}/approve", headers={"Authorization": token}, timeout=5)
        response.status_code = res.status_code
        try:
            return res.json()
        except:
            return {"message": res.text}
    except Exception as e:
        response.status_code = 500
        return {"error": str(e)}

# REJECT ARTICLE
@app.put("/articles/{article_id}/reject")
async def reject_article(article_id: str, request: Request, response: Response):
    token = request.headers.get("Authorization", "")
    try:
        res = requests.put(f"{NODE_SERVICE_URL}/articles/{article_id}/reject", headers={"Authorization": token}, timeout=5)
        response.status_code = res.status_code
        try:
            return res.json()
        except:
            return {"message": res.text}
    except Exception as e:
        response.status_code = 500
        return {"error": str(e)}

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

# CATEGORIES
@app.get("/categories")
def get_categories():
    try:
        response = requests.get(f"{NODE_SERVICE_URL}/categories", timeout=5)
        return response.json()
    except Exception as e:
        return []

@app.post("/categories")
async def create_category(request: Request):
    token = request.headers.get("Authorization", "")
    body = await request.json()
    response = requests.post(f"{NODE_SERVICE_URL}/categories", json=body, headers={"Authorization": token})
    return response.json()

# NEWS
@app.get("/news")
def get_news():
    response = requests.get(f"{NODE_SERVICE_URL}/news")
    return response.json()

@app.post("/news")
async def create_news(request: Request):
    token = request.headers.get("Authorization", "")
    body = await request.json()
    response = requests.post(f"{NODE_SERVICE_URL}/news", json=body, headers={"Authorization": token})
    return response.json()

# EMBEDDINGS
@app.get("/embeddings")
def get_embeddings():
    response = requests.get(f"{NODE_SERVICE_URL}/embeddings")
    return response.json()

@app.post("/embeddings")
async def create_embedding(request: Request):
    token = request.headers.get("Authorization", "")
    body = await request.json()
    response = requests.post(f"{NODE_SERVICE_URL}/embeddings", json=body, headers={"Authorization": token})
    return response.json()

# ACTIVITIES
@app.get("/activities")
def get_activities():
    response = requests.get(f"{NODE_SERVICE_URL}/activities")
    return response.json()

@app.post("/activities")
async def create_activity(request: Request):
    token = request.headers.get("Authorization", "")
    body = await request.json()
    response = requests.post(f"{NODE_SERVICE_URL}/activities", json=body, headers={"Authorization": token})
    return response.json()