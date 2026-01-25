from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.db.db import engine, Base
from app.db.redis import get_redis, close_redis
from app.api.v1.auth import router as auth_router

app = FastAPI(title = "ThinkAloud.ai")

# CORS - allow frontend to call API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router, prefix = "/api/v1", tags = ["auth"])



@app.on_event("startup")
async def startup():
    async with engine.begin() as conn:
        await conn.run_sync(lambda c: print("Database connected"))
    redis = await get_redis()
    await redis.ping()
    print("Redis conected")

@app.get("/health")
async def health():
    return {"status": "ok"}


@app.on_event("shutdown")
async def shutdown():
    await close_redis()
    print("Redis disconnected")
