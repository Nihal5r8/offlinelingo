from pydantic import BaseModel, Field
from typing import List, Dict, Optional


class HealthResponse(BaseModel):
    """Schema for the health check response."""
    status: str
    device: str
    loaded_models: List[str]
    model_versions: Dict[str, str]
    supported_languages: List[str]


class TranslationRequest(BaseModel):
    """Schema for the translation request payload."""
    source_language: str = Field(
        ..., 
        description="The source language name (e.g., 'English')",
        example="English"
    )
    target_language: str = Field(
        ..., 
        description="The target language name (e.g., 'Hindi')",
        example="Hindi"
    )
    mode: str = Field(
        default="manual",
        description="The translation mode ('manual' or 'automatic')",
        example="manual"
    )


class TranslationResponse(BaseModel):
    """Schema for the translation response."""
    recognized_text: str
    detected_language: str
    confidence: float
    translated_text: str
    generated_audio_path: str
    processing_time: float
    stage_timings: Dict[str, float]


class RecordResponse(BaseModel):
    """Schema for the microphone recording response."""
    audio_path: str
