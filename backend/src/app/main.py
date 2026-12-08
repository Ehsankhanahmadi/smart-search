from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes.search import router as search_router



app = FastAPI(title="AutoFind API",description="AI-powered car search API",version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000","https://ehsankhanahmadi.github.io"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(search_router,prefix="/api",)


@app.get("/")
async def root():
    return {"message": "AutoFind API is running.",}


@app.get("/health")
async def health_check():
    return {"status": "ok",}
