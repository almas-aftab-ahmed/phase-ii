from fastapi import FastAPI
from app.middleware.error_handler import add_exception_handlers
from app.auth.jwt_handler import security
from app.database import engine
from sqlmodel import SQLModel

# Create FastAPI app instance
app = FastAPI(
    title="Todo API",
    description="A simple todo application API",
    version="1.0.0"
)

# Add exception handlers
add_exception_handlers(app)

# Import and include routers
from app.auth.router import auth_router
from app.routes.todos import todos_router

app.include_router(auth_router, prefix="/auth", tags=["auth"])
app.include_router(todos_router, prefix="/todos", tags=["todos"])

# Root endpoint
@app.get("/")
def read_root():
    return {"message": "Welcome to the Todo API"}

# Health check endpoint
@app.get("/health")
def health_check():
    return {"status": "healthy"}

# Create database tables
@app.on_event("startup")
def on_startup():
    SQLModel.metadata.create_all(bind=engine)