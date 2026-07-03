import logging
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from backend.api.routes import health, translation

# Configure global logging
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s"
)

logger = logging.getLogger("offlinelingo.api")

app = FastAPI(
    title="OfflineLingo API",
    description="FastAPI backend exposing the OfflineLingo local AI translation pipeline.",
    version="1.0.0",
)

# CORS configuration for the React frontend or Electron
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Adjust for production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(health.router, tags=["Health & Status"])
app.include_router(translation.router, tags=["Translation Pipeline"])

@app.on_event("startup")
async def startup_event():
    """
    On startup, we optionally pre-load the models by instantiating the pipeline_service.
    This prevents the first translation request from taking an additional 5-10 seconds to load.
    """
    logger.info("Starting OfflineLingo API server...")
    
    # Importing here ensures config paths and environment are ready
    from backend.services.pipeline_service import pipeline_service
    # Just referencing it ensures __init__ runs and models are loaded
    _ = pipeline_service.get_loaded_models()
    
    logger.info("OfflineLingo API is fully initialized and ready to accept requests.")
