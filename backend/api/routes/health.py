from fastapi import APIRouter
import torch
import platform

from src.languages import LANGUAGES, SUPPORTED_TRANSLATION_LANGUAGES
from backend.api.schemas import HealthResponse
from backend.services.pipeline_service import pipeline_service

router = APIRouter()

@router.get("/health", response_model=HealthResponse)
def health_check():
    """
    Returns system status, active inference device, and loaded models.
    """
    # Determine device
    device = "cuda" if torch.cuda.is_available() else "cpu"
    if device == "cuda":
        device_name = torch.cuda.get_device_name(0)
        device = f"{device} ({device_name})"

    return HealthResponse(
        status="ok",
        device=device,
        loaded_models=pipeline_service.get_loaded_models(),
        model_versions={
            "faster-whisper": "large-v3",
            "nllb": "nllb-200-distilled-600M",
            "mms-tts": "mms-tts-*"
        },
        supported_languages=SUPPORTED_TRANSLATION_LANGUAGES
    )

@router.get("/languages")
def get_languages():
    """
    Returns the complete language registry mapping.
    """
    return LANGUAGES
